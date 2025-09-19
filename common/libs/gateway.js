const httpBuildQuery = require('http-build-query');
const crypto = require('crypto');

const gateway = {
  RC_SUCCESS: 0, // Transaction successful
  RC_DO_NOT_HONOR: 5, // Transaction declined
  RC_3DS_AUTHENTICATION_REQUIRED: 0x1010a, // 3DS Authentication Required
  hostedUrl: 'https://gw1.tponlinepayments.com/paymentform/',
  directUrl: 'https://gw1.tponlinepayments.com/direct/',
  merchantID: '235347',
  merchantPwd: null,

  merchantSecret: 'V828hQZHD4RHYN1nPNfT',

  proxyUrl: null,

  hostedRequest: function (request, options = {}) {
    if (typeof request != 'object') {
      throw new TypeError('request must be an object');
    }

    let requestSettings = {};
    this.prepareRequest(request, options, requestSettings);
    if (!('redirectURL' in request)) {
      throw new Error(
        'redirectURL not set in request and unable to set from environment',
      );
    }

    if (requestSettings['secret']) {
      request['signature'] = this.sign(
        request,
        requestSettings['secret'],
        true,
      );
    }
    let ret =
      '<form method="post" ' +
      ('formAttrs' in options ? options['formAttrs'] : '') +
      ' action="' +
      htmlentities(requestSettings['hostedUrl']) +
      '">\n';

    for (const [name, value] of Object.entries(request)) {
      ret += fieldToHtml(name, value);
    }
    if ('submitAttrs' in options) {
      ret += options['submitAttrs'];
    }

    if ('submitImage' in options) {
      ret +=
        '<input ' + ('submitAttrs' in options)
          ? options['submitAttrs']
          : '' +
            ' type="image" src="' +
            htmlentities(options['submitImage']) +
            '">\n';
    } else if ('submitHtml' in options) {
      ret +=
        '<button type="submit" ' +
        ('submitAttrs' in options ? options['submitAttrs'] : '') +
        '>' +
        options['submitHtml'] +
        '</button>\n';
    } else {
      ret += '<input ';
      ret += 'submitAttrs' in options ? options['submitAttrs'] : '';
      ret +=
        ' type="submit" value="' +
        ('submitText' in options
          ? htmlentities(options['submitText'])
          : 'Pay by Takepayments') +
        '">\n';
    }

    ret += '</form>\n';
    return ret;
  },

  prepareRequest: function (request, options = null, requestSettings) {
    if (typeof request != 'object') {
      throw new Error('Request must be an object.');
    }

    if (typeof requestSettings != 'object') {
      throw new Error('requestSettings must be an object.');
    }

    if (!'action' in request) {
      throw new Error("Request must contain an 'action'.");
    }

    if (request['merchantID'] === undefined && this.merchantID !== undefined) {
      request['merchantID'] = this.merchantID;
    }

    if (
      request['merchantPwd'] === undefined &&
      this.merchantPwd !== undefined
    ) {
      request['merchantPwd'] = this.merchantPwd;
    }

    if (request['merchantID'] === undefined) {
      throw 'Merchant ID or Alias must be provided.';
    }

    if ('merchantSecret' in request) {
      requestSettings['secret'] = request['merchantSecret'];
      delete request['merchantSecret'];
    } else {
      requestSettings['secret'] = this.merchantSecret;
    }

    if ('hostedUrl' in request) {
      requestSettings['hostedUrl'] = request['hostedUrl'];
      delete request['hostedUrl'];
    } else {
      requestSettings['hostedUrl'] = this.hostedUrl;
    }

    if ('directUrl' in request) {
      requestSettings['directUrl'] = request['directUrl'];
      delete request['directUrl'];
    } else {
      requestSettings['directUrl'] = this.directUrl;
    }

    const keysToRemove = [
      'responseCode',
      'responseMessage',
      'responseStatus',
      'state',
      'signature',
      'merchantAlias',
      'merchantID2',
    ];

    keysToRemove.forEach((k) => delete request[k]);
  },

  sign: function (data, secret, partial = false) {
    if (partial) {
      if (typeof partial === 'string') {
        partial = partial.split(',');
      }

      if (typeof partial == 'array') {
        for (const key of Object.keys(data)) {
          if (!key in partial) {
            delete data[key];
          }
        }
      }
      partial = Object.keys(data).join(',');
    }

    const orderedFields = {};
    Object.keys(data)
      .sort(sort)
      .forEach(function (key) {
        if (typeof data[key] == 'string') {
          orderedFields[key] = data[key].replace(
            /\*/g,
            'STAR-httpbuildquery-removes-STAR',
          );
        } else {
          orderedFields[key] = data[key];
        }
      });
    let body = httpBuildQuery(orderedFields);
    body = body.replace('&threeDSResponse=', '&threeDSResponse');
    body = body.replace(/__EQUAL__SIGN__/g, '=');
    body = body.replace(/STAR\-httpbuildquery\-removes\-STAR/g, '%2A');
    body = body.replace(/%0D%0A|%0A%0D|%0D/gi, '%0A');

    const hash = crypto.createHash('sha512');
    hash.update(body);
    hash.update(secret);
    return hash.digest('hex');
  },
};

function fieldToHtml(name, value) {
  let ret = '';
  if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      ret += fieldToHtml(`${name}[${nestedKey}]`, nestedValue);
    });
  } else {
    // Convert all applicable characters or none printable characters to HTML entities
    value = ordEntities(htmlentities(value));
    ret = `<input type="hidden" name="${name}" value="${value}" />\n`;
  }

  return ret;
}

function ordEntities(str) {
  return str.replace(/[(\x00-\x1f)]/g, (match) => {
    return '&#' + match.codePointAt(0) + ';';
  });
}

function htmlentities(str) {
  if (typeof str == 'number') {
    return str.toString();
  }

  if (str === null) {
    return '';
  }

  return str.replace(
    /[&<>'"]/g,
    (tag) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;',
      }[tag]),
  );
}

function sort(a, b) {
  let pos = 0;
  let rtn;
  let foundSqr = false;

  do {
    let achr = a.codePointAt(pos);
    let bchr = b.codePointAt(pos);

    if (achr === undefined) {
      //We don't need to check b at all.
      return -1;
    }
    if (bchr === undefined) {
      return 1;
    }

    // Swap [ for 0.
    if (achr === '['.codePointAt(0)) {
      achr = '0'.codePointAt(0);
      foundSqr = true;
    }
    if (bchr === '['.codePointAt(0)) {
      bchr = '0'.codePointAt(0);
      foundSqr = true;
    }

    rtn = achr - bchr;
    pos++;
  } while (rtn === 0 && foundSqr === false);

  return rtn;
}

export default gateway;
