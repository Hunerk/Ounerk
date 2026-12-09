var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node-built-in-modules:net
import libDefault from "net";
var require_net = __commonJS({
  "node-built-in-modules:net"(exports, module) {
    module.exports = libDefault;
  }
});

// node-built-in-modules:stream
import libDefault2 from "stream";
var require_stream = __commonJS({
  "node-built-in-modules:stream"(exports, module) {
    module.exports = libDefault2;
  }
});

// node-built-in-modules:path
import libDefault3 from "path";
var require_path = __commonJS({
  "node-built-in-modules:path"(exports, module) {
    module.exports = libDefault3;
  }
});

// node-built-in-modules:fs
import libDefault4 from "fs";
var require_fs = __commonJS({
  "node-built-in-modules:fs"(exports, module) {
    module.exports = libDefault4;
  }
});

// node-built-in-modules:child_process
import libDefault5 from "child_process";
var require_child_process = __commonJS({
  "node-built-in-modules:child_process"(exports, module) {
    module.exports = libDefault5;
  }
});

// node-built-in-modules:crypto
import libDefault6 from "crypto";
var require_crypto = __commonJS({
  "node-built-in-modules:crypto"(exports, module) {
    module.exports = libDefault6;
  }
});

// node_modules/asn1/lib/ber/errors.js
var require_errors = __commonJS({
  "node_modules/asn1/lib/ber/errors.js"(exports, module) {
    module.exports = {
      newInvalidAsn1Error: /* @__PURE__ */ __name(function(msg) {
        var e = new Error();
        e.name = "InvalidAsn1Error";
        e.message = msg || "";
        return e;
      }, "newInvalidAsn1Error")
    };
  }
});

// node_modules/asn1/lib/ber/types.js
var require_types = __commonJS({
  "node_modules/asn1/lib/ber/types.js"(exports, module) {
    module.exports = {
      EOC: 0,
      Boolean: 1,
      Integer: 2,
      BitString: 3,
      OctetString: 4,
      Null: 5,
      OID: 6,
      ObjectDescriptor: 7,
      External: 8,
      Real: 9,
      // float
      Enumeration: 10,
      PDV: 11,
      Utf8String: 12,
      RelativeOID: 13,
      Sequence: 16,
      Set: 17,
      NumericString: 18,
      PrintableString: 19,
      T61String: 20,
      VideotexString: 21,
      IA5String: 22,
      UTCTime: 23,
      GeneralizedTime: 24,
      GraphicString: 25,
      VisibleString: 26,
      GeneralString: 28,
      UniversalString: 29,
      CharacterString: 30,
      BMPString: 31,
      Constructor: 32,
      Context: 128
    };
  }
});

// node-built-in-modules:assert
import libDefault7 from "assert";
var require_assert = __commonJS({
  "node-built-in-modules:assert"(exports, module) {
    module.exports = libDefault7;
  }
});

// node-built-in-modules:buffer
import libDefault8 from "buffer";
var require_buffer = __commonJS({
  "node-built-in-modules:buffer"(exports, module) {
    module.exports = libDefault8;
  }
});

// node_modules/safer-buffer/safer.js
var require_safer = __commonJS({
  "node_modules/safer-buffer/safer.js"(exports, module) {
    "use strict";
    var buffer = require_buffer();
    var Buffer2 = buffer.Buffer;
    var safer = {};
    var key2;
    for (key2 in buffer) {
      if (!buffer.hasOwnProperty(key2)) continue;
      if (key2 === "SlowBuffer" || key2 === "Buffer") continue;
      safer[key2] = buffer[key2];
    }
    var Safer = safer.Buffer = {};
    for (key2 in Buffer2) {
      if (!Buffer2.hasOwnProperty(key2)) continue;
      if (key2 === "allocUnsafe" || key2 === "allocUnsafeSlow") continue;
      Safer[key2] = Buffer2[key2];
    }
    safer.Buffer.prototype = Buffer2.prototype;
    if (!Safer.from || Safer.from === Uint8Array.from) {
      Safer.from = function(value, encodingOrOffset, length) {
        if (typeof value === "number") {
          throw new TypeError('The "value" argument must not be of type number. Received type ' + typeof value);
        }
        if (value && typeof value.length === "undefined") {
          throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
        }
        return Buffer2(value, encodingOrOffset, length);
      };
    }
    if (!Safer.alloc) {
      Safer.alloc = function(size, fill, encoding) {
        if (typeof size !== "number") {
          throw new TypeError('The "size" argument must be of type number. Received type ' + typeof size);
        }
        if (size < 0 || size >= 2 * (1 << 30)) {
          throw new RangeError('The value "' + size + '" is invalid for option "size"');
        }
        var buf = Buffer2(size);
        if (!fill || fill.length === 0) {
          buf.fill(0);
        } else if (typeof encoding === "string") {
          buf.fill(fill, encoding);
        } else {
          buf.fill(fill);
        }
        return buf;
      };
    }
    if (!safer.kStringMaxLength) {
      try {
        safer.kStringMaxLength = process.binding("buffer").kStringMaxLength;
      } catch (e) {
      }
    }
    if (!safer.constants) {
      safer.constants = {
        MAX_LENGTH: safer.kMaxLength
      };
      if (safer.kStringMaxLength) {
        safer.constants.MAX_STRING_LENGTH = safer.kStringMaxLength;
      }
    }
    module.exports = safer;
  }
});

// node_modules/asn1/lib/ber/reader.js
var require_reader = __commonJS({
  "node_modules/asn1/lib/ber/reader.js"(exports, module) {
    var assert = require_assert();
    var Buffer2 = require_safer().Buffer;
    var ASN1 = require_types();
    var errors = require_errors();
    var newInvalidAsn1Error = errors.newInvalidAsn1Error;
    function Reader(data) {
      if (!data || !Buffer2.isBuffer(data))
        throw new TypeError("data must be a node Buffer");
      this._buf = data;
      this._size = data.length;
      this._len = 0;
      this._offset = 0;
    }
    __name(Reader, "Reader");
    Object.defineProperty(Reader.prototype, "length", {
      enumerable: true,
      get: /* @__PURE__ */ __name(function() {
        return this._len;
      }, "get")
    });
    Object.defineProperty(Reader.prototype, "offset", {
      enumerable: true,
      get: /* @__PURE__ */ __name(function() {
        return this._offset;
      }, "get")
    });
    Object.defineProperty(Reader.prototype, "remain", {
      get: /* @__PURE__ */ __name(function() {
        return this._size - this._offset;
      }, "get")
    });
    Object.defineProperty(Reader.prototype, "buffer", {
      get: /* @__PURE__ */ __name(function() {
        return this._buf.slice(this._offset);
      }, "get")
    });
    Reader.prototype.readByte = function(peek) {
      if (this._size - this._offset < 1)
        return null;
      var b = this._buf[this._offset] & 255;
      if (!peek)
        this._offset += 1;
      return b;
    };
    Reader.prototype.peek = function() {
      return this.readByte(true);
    };
    Reader.prototype.readLength = function(offset) {
      if (offset === void 0)
        offset = this._offset;
      if (offset >= this._size)
        return null;
      var lenB = this._buf[offset++] & 255;
      if (lenB === null)
        return null;
      if ((lenB & 128) === 128) {
        lenB &= 127;
        if (lenB === 0)
          throw newInvalidAsn1Error("Indefinite length not supported");
        if (lenB > 4)
          throw newInvalidAsn1Error("encoding too long");
        if (this._size - offset < lenB)
          return null;
        this._len = 0;
        for (var i = 0; i < lenB; i++)
          this._len = (this._len << 8) + (this._buf[offset++] & 255);
      } else {
        this._len = lenB;
      }
      return offset;
    };
    Reader.prototype.readSequence = function(tag) {
      var seq = this.peek();
      if (seq === null)
        return null;
      if (tag !== void 0 && tag !== seq)
        throw newInvalidAsn1Error("Expected 0x" + tag.toString(16) + ": got 0x" + seq.toString(16));
      var o = this.readLength(this._offset + 1);
      if (o === null)
        return null;
      this._offset = o;
      return seq;
    };
    Reader.prototype.readInt = function() {
      return this._readTag(ASN1.Integer);
    };
    Reader.prototype.readBoolean = function() {
      return this._readTag(ASN1.Boolean) === 0 ? false : true;
    };
    Reader.prototype.readEnumeration = function() {
      return this._readTag(ASN1.Enumeration);
    };
    Reader.prototype.readString = function(tag, retbuf) {
      if (!tag)
        tag = ASN1.OctetString;
      var b = this.peek();
      if (b === null)
        return null;
      if (b !== tag)
        throw newInvalidAsn1Error("Expected 0x" + tag.toString(16) + ": got 0x" + b.toString(16));
      var o = this.readLength(this._offset + 1);
      if (o === null)
        return null;
      if (this.length > this._size - o)
        return null;
      this._offset = o;
      if (this.length === 0)
        return retbuf ? Buffer2.alloc(0) : "";
      var str = this._buf.slice(this._offset, this._offset + this.length);
      this._offset += this.length;
      return retbuf ? str : str.toString("utf8");
    };
    Reader.prototype.readOID = function(tag) {
      if (!tag)
        tag = ASN1.OID;
      var b = this.readString(tag, true);
      if (b === null)
        return null;
      var values = [];
      var value = 0;
      for (var i = 0; i < b.length; i++) {
        var byte = b[i] & 255;
        value <<= 7;
        value += byte & 127;
        if ((byte & 128) === 0) {
          values.push(value);
          value = 0;
        }
      }
      value = values.shift();
      values.unshift(value % 40);
      values.unshift(value / 40 >> 0);
      return values.join(".");
    };
    Reader.prototype._readTag = function(tag) {
      assert.ok(tag !== void 0);
      var b = this.peek();
      if (b === null)
        return null;
      if (b !== tag)
        throw newInvalidAsn1Error("Expected 0x" + tag.toString(16) + ": got 0x" + b.toString(16));
      var o = this.readLength(this._offset + 1);
      if (o === null)
        return null;
      if (this.length > 4)
        throw newInvalidAsn1Error("Integer too long: " + this.length);
      if (this.length > this._size - o)
        return null;
      this._offset = o;
      var fb = this._buf[this._offset];
      var value = 0;
      for (var i = 0; i < this.length; i++) {
        value <<= 8;
        value |= this._buf[this._offset++] & 255;
      }
      if ((fb & 128) === 128 && i !== 4)
        value -= 1 << i * 8;
      return value >> 0;
    };
    module.exports = Reader;
  }
});

// node_modules/asn1/lib/ber/writer.js
var require_writer = __commonJS({
  "node_modules/asn1/lib/ber/writer.js"(exports, module) {
    var assert = require_assert();
    var Buffer2 = require_safer().Buffer;
    var ASN1 = require_types();
    var errors = require_errors();
    var newInvalidAsn1Error = errors.newInvalidAsn1Error;
    var DEFAULT_OPTS = {
      size: 1024,
      growthFactor: 8
    };
    function merge(from, to) {
      assert.ok(from);
      assert.equal(typeof from, "object");
      assert.ok(to);
      assert.equal(typeof to, "object");
      var keys = Object.getOwnPropertyNames(from);
      keys.forEach(function(key2) {
        if (to[key2])
          return;
        var value = Object.getOwnPropertyDescriptor(from, key2);
        Object.defineProperty(to, key2, value);
      });
      return to;
    }
    __name(merge, "merge");
    function Writer(options) {
      options = merge(DEFAULT_OPTS, options || {});
      this._buf = Buffer2.alloc(options.size || 1024);
      this._size = this._buf.length;
      this._offset = 0;
      this._options = options;
      this._seq = [];
    }
    __name(Writer, "Writer");
    Object.defineProperty(Writer.prototype, "buffer", {
      get: /* @__PURE__ */ __name(function() {
        if (this._seq.length)
          throw newInvalidAsn1Error(this._seq.length + " unended sequence(s)");
        return this._buf.slice(0, this._offset);
      }, "get")
    });
    Writer.prototype.writeByte = function(b) {
      if (typeof b !== "number")
        throw new TypeError("argument must be a Number");
      this._ensure(1);
      this._buf[this._offset++] = b;
    };
    Writer.prototype.writeInt = function(i, tag) {
      if (typeof i !== "number")
        throw new TypeError("argument must be a Number");
      if (typeof tag !== "number")
        tag = ASN1.Integer;
      var sz = 4;
      while (((i & 4286578688) === 0 || (i & 4286578688) === 4286578688 >> 0) && sz > 1) {
        sz--;
        i <<= 8;
      }
      if (sz > 4)
        throw newInvalidAsn1Error("BER ints cannot be > 0xffffffff");
      this._ensure(2 + sz);
      this._buf[this._offset++] = tag;
      this._buf[this._offset++] = sz;
      while (sz-- > 0) {
        this._buf[this._offset++] = (i & 4278190080) >>> 24;
        i <<= 8;
      }
    };
    Writer.prototype.writeNull = function() {
      this.writeByte(ASN1.Null);
      this.writeByte(0);
    };
    Writer.prototype.writeEnumeration = function(i, tag) {
      if (typeof i !== "number")
        throw new TypeError("argument must be a Number");
      if (typeof tag !== "number")
        tag = ASN1.Enumeration;
      return this.writeInt(i, tag);
    };
    Writer.prototype.writeBoolean = function(b, tag) {
      if (typeof b !== "boolean")
        throw new TypeError("argument must be a Boolean");
      if (typeof tag !== "number")
        tag = ASN1.Boolean;
      this._ensure(3);
      this._buf[this._offset++] = tag;
      this._buf[this._offset++] = 1;
      this._buf[this._offset++] = b ? 255 : 0;
    };
    Writer.prototype.writeString = function(s, tag) {
      if (typeof s !== "string")
        throw new TypeError("argument must be a string (was: " + typeof s + ")");
      if (typeof tag !== "number")
        tag = ASN1.OctetString;
      var len = Buffer2.byteLength(s);
      this.writeByte(tag);
      this.writeLength(len);
      if (len) {
        this._ensure(len);
        this._buf.write(s, this._offset);
        this._offset += len;
      }
    };
    Writer.prototype.writeBuffer = function(buf, tag) {
      if (typeof tag !== "number")
        throw new TypeError("tag must be a number");
      if (!Buffer2.isBuffer(buf))
        throw new TypeError("argument must be a buffer");
      this.writeByte(tag);
      this.writeLength(buf.length);
      this._ensure(buf.length);
      buf.copy(this._buf, this._offset, 0, buf.length);
      this._offset += buf.length;
    };
    Writer.prototype.writeStringArray = function(strings) {
      if (!strings instanceof Array)
        throw new TypeError("argument must be an Array[String]");
      var self2 = this;
      strings.forEach(function(s) {
        self2.writeString(s);
      });
    };
    Writer.prototype.writeOID = function(s, tag) {
      if (typeof s !== "string")
        throw new TypeError("argument must be a string");
      if (typeof tag !== "number")
        tag = ASN1.OID;
      if (!/^([0-9]+\.){3,}[0-9]+$/.test(s))
        throw new Error("argument is not a valid OID string");
      function encodeOctet(bytes2, octet) {
        if (octet < 128) {
          bytes2.push(octet);
        } else if (octet < 16384) {
          bytes2.push(octet >>> 7 | 128);
          bytes2.push(octet & 127);
        } else if (octet < 2097152) {
          bytes2.push(octet >>> 14 | 128);
          bytes2.push((octet >>> 7 | 128) & 255);
          bytes2.push(octet & 127);
        } else if (octet < 268435456) {
          bytes2.push(octet >>> 21 | 128);
          bytes2.push((octet >>> 14 | 128) & 255);
          bytes2.push((octet >>> 7 | 128) & 255);
          bytes2.push(octet & 127);
        } else {
          bytes2.push((octet >>> 28 | 128) & 255);
          bytes2.push((octet >>> 21 | 128) & 255);
          bytes2.push((octet >>> 14 | 128) & 255);
          bytes2.push((octet >>> 7 | 128) & 255);
          bytes2.push(octet & 127);
        }
      }
      __name(encodeOctet, "encodeOctet");
      var tmp = s.split(".");
      var bytes = [];
      bytes.push(parseInt(tmp[0], 10) * 40 + parseInt(tmp[1], 10));
      tmp.slice(2).forEach(function(b) {
        encodeOctet(bytes, parseInt(b, 10));
      });
      var self2 = this;
      this._ensure(2 + bytes.length);
      this.writeByte(tag);
      this.writeLength(bytes.length);
      bytes.forEach(function(b) {
        self2.writeByte(b);
      });
    };
    Writer.prototype.writeLength = function(len) {
      if (typeof len !== "number")
        throw new TypeError("argument must be a Number");
      this._ensure(4);
      if (len <= 127) {
        this._buf[this._offset++] = len;
      } else if (len <= 255) {
        this._buf[this._offset++] = 129;
        this._buf[this._offset++] = len;
      } else if (len <= 65535) {
        this._buf[this._offset++] = 130;
        this._buf[this._offset++] = len >> 8;
        this._buf[this._offset++] = len;
      } else if (len <= 16777215) {
        this._buf[this._offset++] = 131;
        this._buf[this._offset++] = len >> 16;
        this._buf[this._offset++] = len >> 8;
        this._buf[this._offset++] = len;
      } else {
        throw newInvalidAsn1Error("Length too long (> 4 bytes)");
      }
    };
    Writer.prototype.startSequence = function(tag) {
      if (typeof tag !== "number")
        tag = ASN1.Sequence | ASN1.Constructor;
      this.writeByte(tag);
      this._seq.push(this._offset);
      this._ensure(3);
      this._offset += 3;
    };
    Writer.prototype.endSequence = function() {
      var seq = this._seq.pop();
      var start = seq + 3;
      var len = this._offset - start;
      if (len <= 127) {
        this._shift(start, len, -2);
        this._buf[seq] = len;
      } else if (len <= 255) {
        this._shift(start, len, -1);
        this._buf[seq] = 129;
        this._buf[seq + 1] = len;
      } else if (len <= 65535) {
        this._buf[seq] = 130;
        this._buf[seq + 1] = len >> 8;
        this._buf[seq + 2] = len;
      } else if (len <= 16777215) {
        this._shift(start, len, 1);
        this._buf[seq] = 131;
        this._buf[seq + 1] = len >> 16;
        this._buf[seq + 2] = len >> 8;
        this._buf[seq + 3] = len;
      } else {
        throw newInvalidAsn1Error("Sequence too long");
      }
    };
    Writer.prototype._shift = function(start, len, shift) {
      assert.ok(start !== void 0);
      assert.ok(len !== void 0);
      assert.ok(shift);
      this._buf.copy(this._buf, start + shift, start, start + len);
      this._offset += shift;
    };
    Writer.prototype._ensure = function(len) {
      assert.ok(len);
      if (this._size - this._offset < len) {
        var sz = this._size * this._options.growthFactor;
        if (sz - this._offset < len)
          sz += len;
        var buf = Buffer2.alloc(sz);
        this._buf.copy(buf, 0, 0, this._offset);
        this._buf = buf;
        this._size = sz;
      }
    };
    module.exports = Writer;
  }
});

// node_modules/asn1/lib/ber/index.js
var require_ber = __commonJS({
  "node_modules/asn1/lib/ber/index.js"(exports, module) {
    var errors = require_errors();
    var types = require_types();
    var Reader = require_reader();
    var Writer = require_writer();
    module.exports = {
      Reader,
      Writer
    };
    for (t in types) {
      if (types.hasOwnProperty(t))
        module.exports[t] = types[t];
    }
    var t;
    for (e in errors) {
      if (errors.hasOwnProperty(e))
        module.exports[e] = errors[e];
    }
    var e;
  }
});

// node_modules/asn1/lib/index.js
var require_lib = __commonJS({
  "node_modules/asn1/lib/index.js"(exports, module) {
    var Ber = require_ber();
    module.exports = {
      Ber,
      BerReader: Ber.Reader,
      BerWriter: Ber.Writer
    };
  }
});

// node_modules/tweetnacl/nacl-fast.js
var require_nacl_fast = __commonJS({
  "node_modules/tweetnacl/nacl-fast.js"(exports, module) {
    (function(nacl) {
      "use strict";
      var gf = /* @__PURE__ */ __name(function(init) {
        var i, r = new Float64Array(16);
        if (init) for (i = 0; i < init.length; i++) r[i] = init[i];
        return r;
      }, "gf");
      var randombytes = /* @__PURE__ */ __name(function() {
        throw new Error("no PRNG");
      }, "randombytes");
      var _0 = new Uint8Array(16);
      var _9 = new Uint8Array(32);
      _9[0] = 9;
      var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
      function ts64(x, i, h, l) {
        x[i] = h >> 24 & 255;
        x[i + 1] = h >> 16 & 255;
        x[i + 2] = h >> 8 & 255;
        x[i + 3] = h & 255;
        x[i + 4] = l >> 24 & 255;
        x[i + 5] = l >> 16 & 255;
        x[i + 6] = l >> 8 & 255;
        x[i + 7] = l & 255;
      }
      __name(ts64, "ts64");
      function vn(x, xi, y, yi, n) {
        var i, d = 0;
        for (i = 0; i < n; i++) d |= x[xi + i] ^ y[yi + i];
        return (1 & d - 1 >>> 8) - 1;
      }
      __name(vn, "vn");
      function crypto_verify_16(x, xi, y, yi) {
        return vn(x, xi, y, yi, 16);
      }
      __name(crypto_verify_16, "crypto_verify_16");
      function crypto_verify_32(x, xi, y, yi) {
        return vn(x, xi, y, yi, 32);
      }
      __name(crypto_verify_32, "crypto_verify_32");
      function core_salsa20(o, p2, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p2[0] & 255 | (p2[1] & 255) << 8 | (p2[2] & 255) << 16 | (p2[3] & 255) << 24, j7 = p2[4] & 255 | (p2[5] & 255) << 8 | (p2[6] & 255) << 16 | (p2[7] & 255) << 24, j8 = p2[8] & 255 | (p2[9] & 255) << 8 | (p2[10] & 255) << 16 | (p2[11] & 255) << 24, j9 = p2[12] & 255 | (p2[13] & 255) << 8 | (p2[14] & 255) << 16 | (p2[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        x0 = x0 + j0 | 0;
        x1 = x1 + j1 | 0;
        x2 = x2 + j2 | 0;
        x3 = x3 + j3 | 0;
        x4 = x4 + j4 | 0;
        x5 = x5 + j5 | 0;
        x6 = x6 + j6 | 0;
        x7 = x7 + j7 | 0;
        x8 = x8 + j8 | 0;
        x9 = x9 + j9 | 0;
        x10 = x10 + j10 | 0;
        x11 = x11 + j11 | 0;
        x12 = x12 + j12 | 0;
        x13 = x13 + j13 | 0;
        x14 = x14 + j14 | 0;
        x15 = x15 + j15 | 0;
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x1 >>> 0 & 255;
        o[5] = x1 >>> 8 & 255;
        o[6] = x1 >>> 16 & 255;
        o[7] = x1 >>> 24 & 255;
        o[8] = x2 >>> 0 & 255;
        o[9] = x2 >>> 8 & 255;
        o[10] = x2 >>> 16 & 255;
        o[11] = x2 >>> 24 & 255;
        o[12] = x3 >>> 0 & 255;
        o[13] = x3 >>> 8 & 255;
        o[14] = x3 >>> 16 & 255;
        o[15] = x3 >>> 24 & 255;
        o[16] = x4 >>> 0 & 255;
        o[17] = x4 >>> 8 & 255;
        o[18] = x4 >>> 16 & 255;
        o[19] = x4 >>> 24 & 255;
        o[20] = x5 >>> 0 & 255;
        o[21] = x5 >>> 8 & 255;
        o[22] = x5 >>> 16 & 255;
        o[23] = x5 >>> 24 & 255;
        o[24] = x6 >>> 0 & 255;
        o[25] = x6 >>> 8 & 255;
        o[26] = x6 >>> 16 & 255;
        o[27] = x6 >>> 24 & 255;
        o[28] = x7 >>> 0 & 255;
        o[29] = x7 >>> 8 & 255;
        o[30] = x7 >>> 16 & 255;
        o[31] = x7 >>> 24 & 255;
        o[32] = x8 >>> 0 & 255;
        o[33] = x8 >>> 8 & 255;
        o[34] = x8 >>> 16 & 255;
        o[35] = x8 >>> 24 & 255;
        o[36] = x9 >>> 0 & 255;
        o[37] = x9 >>> 8 & 255;
        o[38] = x9 >>> 16 & 255;
        o[39] = x9 >>> 24 & 255;
        o[40] = x10 >>> 0 & 255;
        o[41] = x10 >>> 8 & 255;
        o[42] = x10 >>> 16 & 255;
        o[43] = x10 >>> 24 & 255;
        o[44] = x11 >>> 0 & 255;
        o[45] = x11 >>> 8 & 255;
        o[46] = x11 >>> 16 & 255;
        o[47] = x11 >>> 24 & 255;
        o[48] = x12 >>> 0 & 255;
        o[49] = x12 >>> 8 & 255;
        o[50] = x12 >>> 16 & 255;
        o[51] = x12 >>> 24 & 255;
        o[52] = x13 >>> 0 & 255;
        o[53] = x13 >>> 8 & 255;
        o[54] = x13 >>> 16 & 255;
        o[55] = x13 >>> 24 & 255;
        o[56] = x14 >>> 0 & 255;
        o[57] = x14 >>> 8 & 255;
        o[58] = x14 >>> 16 & 255;
        o[59] = x14 >>> 24 & 255;
        o[60] = x15 >>> 0 & 255;
        o[61] = x15 >>> 8 & 255;
        o[62] = x15 >>> 16 & 255;
        o[63] = x15 >>> 24 & 255;
      }
      __name(core_salsa20, "core_salsa20");
      function core_hsalsa20(o, p2, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p2[0] & 255 | (p2[1] & 255) << 8 | (p2[2] & 255) << 16 | (p2[3] & 255) << 24, j7 = p2[4] & 255 | (p2[5] & 255) << 8 | (p2[6] & 255) << 16 | (p2[7] & 255) << 24, j8 = p2[8] & 255 | (p2[9] & 255) << 8 | (p2[10] & 255) << 16 | (p2[11] & 255) << 24, j9 = p2[12] & 255 | (p2[13] & 255) << 8 | (p2[14] & 255) << 16 | (p2[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x5 >>> 0 & 255;
        o[5] = x5 >>> 8 & 255;
        o[6] = x5 >>> 16 & 255;
        o[7] = x5 >>> 24 & 255;
        o[8] = x10 >>> 0 & 255;
        o[9] = x10 >>> 8 & 255;
        o[10] = x10 >>> 16 & 255;
        o[11] = x10 >>> 24 & 255;
        o[12] = x15 >>> 0 & 255;
        o[13] = x15 >>> 8 & 255;
        o[14] = x15 >>> 16 & 255;
        o[15] = x15 >>> 24 & 255;
        o[16] = x6 >>> 0 & 255;
        o[17] = x6 >>> 8 & 255;
        o[18] = x6 >>> 16 & 255;
        o[19] = x6 >>> 24 & 255;
        o[20] = x7 >>> 0 & 255;
        o[21] = x7 >>> 8 & 255;
        o[22] = x7 >>> 16 & 255;
        o[23] = x7 >>> 24 & 255;
        o[24] = x8 >>> 0 & 255;
        o[25] = x8 >>> 8 & 255;
        o[26] = x8 >>> 16 & 255;
        o[27] = x8 >>> 24 & 255;
        o[28] = x9 >>> 0 & 255;
        o[29] = x9 >>> 8 & 255;
        o[30] = x9 >>> 16 & 255;
        o[31] = x9 >>> 24 & 255;
      }
      __name(core_hsalsa20, "core_hsalsa20");
      function crypto_core_salsa20(out, inp, k, c) {
        core_salsa20(out, inp, k, c);
      }
      __name(crypto_core_salsa20, "crypto_core_salsa20");
      function crypto_core_hsalsa20(out, inp, k, c) {
        core_hsalsa20(out, inp, k, c);
      }
      __name(crypto_core_hsalsa20, "crypto_core_hsalsa20");
      var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
      function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = m[mpos + i] ^ x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
          mpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = m[mpos + i] ^ x[i];
        }
        return 0;
      }
      __name(crypto_stream_salsa20_xor, "crypto_stream_salsa20_xor");
      function crypto_stream_salsa20(c, cpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = x[i];
        }
        return 0;
      }
      __name(crypto_stream_salsa20, "crypto_stream_salsa20");
      function crypto_stream(c, cpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20(c, cpos, d, sn, s);
      }
      __name(crypto_stream, "crypto_stream");
      function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
      }
      __name(crypto_stream_xor, "crypto_stream_xor");
      var poly1305 = /* @__PURE__ */ __name(function(key2) {
        this.buffer = new Uint8Array(16);
        this.r = new Uint16Array(10);
        this.h = new Uint16Array(10);
        this.pad = new Uint16Array(8);
        this.leftover = 0;
        this.fin = 0;
        var t0, t1, t2, t3, t4, t5, t6, t7;
        t0 = key2[0] & 255 | (key2[1] & 255) << 8;
        this.r[0] = t0 & 8191;
        t1 = key2[2] & 255 | (key2[3] & 255) << 8;
        this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
        t2 = key2[4] & 255 | (key2[5] & 255) << 8;
        this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
        t3 = key2[6] & 255 | (key2[7] & 255) << 8;
        this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
        t4 = key2[8] & 255 | (key2[9] & 255) << 8;
        this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
        this.r[5] = t4 >>> 1 & 8190;
        t5 = key2[10] & 255 | (key2[11] & 255) << 8;
        this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
        t6 = key2[12] & 255 | (key2[13] & 255) << 8;
        this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
        t7 = key2[14] & 255 | (key2[15] & 255) << 8;
        this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
        this.r[9] = t7 >>> 5 & 127;
        this.pad[0] = key2[16] & 255 | (key2[17] & 255) << 8;
        this.pad[1] = key2[18] & 255 | (key2[19] & 255) << 8;
        this.pad[2] = key2[20] & 255 | (key2[21] & 255) << 8;
        this.pad[3] = key2[22] & 255 | (key2[23] & 255) << 8;
        this.pad[4] = key2[24] & 255 | (key2[25] & 255) << 8;
        this.pad[5] = key2[26] & 255 | (key2[27] & 255) << 8;
        this.pad[6] = key2[28] & 255 | (key2[29] & 255) << 8;
        this.pad[7] = key2[30] & 255 | (key2[31] & 255) << 8;
      }, "poly1305");
      poly1305.prototype.blocks = function(m, mpos, bytes) {
        var hibit = this.fin ? 0 : 1 << 11;
        var t0, t1, t2, t3, t4, t5, t6, t7, c;
        var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
        var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
        var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
        while (bytes >= 16) {
          t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
          h0 += t0 & 8191;
          t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
          h1 += (t0 >>> 13 | t1 << 3) & 8191;
          t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
          h2 += (t1 >>> 10 | t2 << 6) & 8191;
          t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
          h3 += (t2 >>> 7 | t3 << 9) & 8191;
          t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
          h4 += (t3 >>> 4 | t4 << 12) & 8191;
          h5 += t4 >>> 1 & 8191;
          t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
          h6 += (t4 >>> 14 | t5 << 2) & 8191;
          t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
          h7 += (t5 >>> 11 | t6 << 5) & 8191;
          t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
          h8 += (t6 >>> 8 | t7 << 8) & 8191;
          h9 += t7 >>> 5 | hibit;
          c = 0;
          d0 = c;
          d0 += h0 * r0;
          d0 += h1 * (5 * r9);
          d0 += h2 * (5 * r8);
          d0 += h3 * (5 * r7);
          d0 += h4 * (5 * r6);
          c = d0 >>> 13;
          d0 &= 8191;
          d0 += h5 * (5 * r5);
          d0 += h6 * (5 * r4);
          d0 += h7 * (5 * r3);
          d0 += h8 * (5 * r2);
          d0 += h9 * (5 * r1);
          c += d0 >>> 13;
          d0 &= 8191;
          d1 = c;
          d1 += h0 * r1;
          d1 += h1 * r0;
          d1 += h2 * (5 * r9);
          d1 += h3 * (5 * r8);
          d1 += h4 * (5 * r7);
          c = d1 >>> 13;
          d1 &= 8191;
          d1 += h5 * (5 * r6);
          d1 += h6 * (5 * r5);
          d1 += h7 * (5 * r4);
          d1 += h8 * (5 * r3);
          d1 += h9 * (5 * r2);
          c += d1 >>> 13;
          d1 &= 8191;
          d2 = c;
          d2 += h0 * r2;
          d2 += h1 * r1;
          d2 += h2 * r0;
          d2 += h3 * (5 * r9);
          d2 += h4 * (5 * r8);
          c = d2 >>> 13;
          d2 &= 8191;
          d2 += h5 * (5 * r7);
          d2 += h6 * (5 * r6);
          d2 += h7 * (5 * r5);
          d2 += h8 * (5 * r4);
          d2 += h9 * (5 * r3);
          c += d2 >>> 13;
          d2 &= 8191;
          d3 = c;
          d3 += h0 * r3;
          d3 += h1 * r2;
          d3 += h2 * r1;
          d3 += h3 * r0;
          d3 += h4 * (5 * r9);
          c = d3 >>> 13;
          d3 &= 8191;
          d3 += h5 * (5 * r8);
          d3 += h6 * (5 * r7);
          d3 += h7 * (5 * r6);
          d3 += h8 * (5 * r5);
          d3 += h9 * (5 * r4);
          c += d3 >>> 13;
          d3 &= 8191;
          d4 = c;
          d4 += h0 * r4;
          d4 += h1 * r3;
          d4 += h2 * r2;
          d4 += h3 * r1;
          d4 += h4 * r0;
          c = d4 >>> 13;
          d4 &= 8191;
          d4 += h5 * (5 * r9);
          d4 += h6 * (5 * r8);
          d4 += h7 * (5 * r7);
          d4 += h8 * (5 * r6);
          d4 += h9 * (5 * r5);
          c += d4 >>> 13;
          d4 &= 8191;
          d5 = c;
          d5 += h0 * r5;
          d5 += h1 * r4;
          d5 += h2 * r3;
          d5 += h3 * r2;
          d5 += h4 * r1;
          c = d5 >>> 13;
          d5 &= 8191;
          d5 += h5 * r0;
          d5 += h6 * (5 * r9);
          d5 += h7 * (5 * r8);
          d5 += h8 * (5 * r7);
          d5 += h9 * (5 * r6);
          c += d5 >>> 13;
          d5 &= 8191;
          d6 = c;
          d6 += h0 * r6;
          d6 += h1 * r5;
          d6 += h2 * r4;
          d6 += h3 * r3;
          d6 += h4 * r2;
          c = d6 >>> 13;
          d6 &= 8191;
          d6 += h5 * r1;
          d6 += h6 * r0;
          d6 += h7 * (5 * r9);
          d6 += h8 * (5 * r8);
          d6 += h9 * (5 * r7);
          c += d6 >>> 13;
          d6 &= 8191;
          d7 = c;
          d7 += h0 * r7;
          d7 += h1 * r6;
          d7 += h2 * r5;
          d7 += h3 * r4;
          d7 += h4 * r3;
          c = d7 >>> 13;
          d7 &= 8191;
          d7 += h5 * r2;
          d7 += h6 * r1;
          d7 += h7 * r0;
          d7 += h8 * (5 * r9);
          d7 += h9 * (5 * r8);
          c += d7 >>> 13;
          d7 &= 8191;
          d8 = c;
          d8 += h0 * r8;
          d8 += h1 * r7;
          d8 += h2 * r6;
          d8 += h3 * r5;
          d8 += h4 * r4;
          c = d8 >>> 13;
          d8 &= 8191;
          d8 += h5 * r3;
          d8 += h6 * r2;
          d8 += h7 * r1;
          d8 += h8 * r0;
          d8 += h9 * (5 * r9);
          c += d8 >>> 13;
          d8 &= 8191;
          d9 = c;
          d9 += h0 * r9;
          d9 += h1 * r8;
          d9 += h2 * r7;
          d9 += h3 * r6;
          d9 += h4 * r5;
          c = d9 >>> 13;
          d9 &= 8191;
          d9 += h5 * r4;
          d9 += h6 * r3;
          d9 += h7 * r2;
          d9 += h8 * r1;
          d9 += h9 * r0;
          c += d9 >>> 13;
          d9 &= 8191;
          c = (c << 2) + c | 0;
          c = c + d0 | 0;
          d0 = c & 8191;
          c = c >>> 13;
          d1 += c;
          h0 = d0;
          h1 = d1;
          h2 = d2;
          h3 = d3;
          h4 = d4;
          h5 = d5;
          h6 = d6;
          h7 = d7;
          h8 = d8;
          h9 = d9;
          mpos += 16;
          bytes -= 16;
        }
        this.h[0] = h0;
        this.h[1] = h1;
        this.h[2] = h2;
        this.h[3] = h3;
        this.h[4] = h4;
        this.h[5] = h5;
        this.h[6] = h6;
        this.h[7] = h7;
        this.h[8] = h8;
        this.h[9] = h9;
      };
      poly1305.prototype.finish = function(mac, macpos) {
        var g = new Uint16Array(10);
        var c, mask, f, i;
        if (this.leftover) {
          i = this.leftover;
          this.buffer[i++] = 1;
          for (; i < 16; i++) this.buffer[i] = 0;
          this.fin = 1;
          this.blocks(this.buffer, 0, 16);
        }
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        for (i = 2; i < 10; i++) {
          this.h[i] += c;
          c = this.h[i] >>> 13;
          this.h[i] &= 8191;
        }
        this.h[0] += c * 5;
        c = this.h[0] >>> 13;
        this.h[0] &= 8191;
        this.h[1] += c;
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        this.h[2] += c;
        g[0] = this.h[0] + 5;
        c = g[0] >>> 13;
        g[0] &= 8191;
        for (i = 1; i < 10; i++) {
          g[i] = this.h[i] + c;
          c = g[i] >>> 13;
          g[i] &= 8191;
        }
        g[9] -= 1 << 13;
        mask = (c ^ 1) - 1;
        for (i = 0; i < 10; i++) g[i] &= mask;
        mask = ~mask;
        for (i = 0; i < 10; i++) this.h[i] = this.h[i] & mask | g[i];
        this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
        this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
        this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
        this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
        this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
        this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
        this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
        this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
        f = this.h[0] + this.pad[0];
        this.h[0] = f & 65535;
        for (i = 1; i < 8; i++) {
          f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
          this.h[i] = f & 65535;
        }
        mac[macpos + 0] = this.h[0] >>> 0 & 255;
        mac[macpos + 1] = this.h[0] >>> 8 & 255;
        mac[macpos + 2] = this.h[1] >>> 0 & 255;
        mac[macpos + 3] = this.h[1] >>> 8 & 255;
        mac[macpos + 4] = this.h[2] >>> 0 & 255;
        mac[macpos + 5] = this.h[2] >>> 8 & 255;
        mac[macpos + 6] = this.h[3] >>> 0 & 255;
        mac[macpos + 7] = this.h[3] >>> 8 & 255;
        mac[macpos + 8] = this.h[4] >>> 0 & 255;
        mac[macpos + 9] = this.h[4] >>> 8 & 255;
        mac[macpos + 10] = this.h[5] >>> 0 & 255;
        mac[macpos + 11] = this.h[5] >>> 8 & 255;
        mac[macpos + 12] = this.h[6] >>> 0 & 255;
        mac[macpos + 13] = this.h[6] >>> 8 & 255;
        mac[macpos + 14] = this.h[7] >>> 0 & 255;
        mac[macpos + 15] = this.h[7] >>> 8 & 255;
      };
      poly1305.prototype.update = function(m, mpos, bytes) {
        var i, want;
        if (this.leftover) {
          want = 16 - this.leftover;
          if (want > bytes)
            want = bytes;
          for (i = 0; i < want; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          bytes -= want;
          mpos += want;
          this.leftover += want;
          if (this.leftover < 16)
            return;
          this.blocks(this.buffer, 0, 16);
          this.leftover = 0;
        }
        if (bytes >= 16) {
          want = bytes - bytes % 16;
          this.blocks(m, mpos, want);
          mpos += want;
          bytes -= want;
        }
        if (bytes) {
          for (i = 0; i < bytes; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          this.leftover += bytes;
        }
      };
      function crypto_onetimeauth(out, outpos, m, mpos, n, k) {
        var s = new poly1305(k);
        s.update(m, mpos, n);
        s.finish(out, outpos);
        return 0;
      }
      __name(crypto_onetimeauth, "crypto_onetimeauth");
      function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
        var x = new Uint8Array(16);
        crypto_onetimeauth(x, 0, m, mpos, n, k);
        return crypto_verify_16(h, hpos, x, 0);
      }
      __name(crypto_onetimeauth_verify, "crypto_onetimeauth_verify");
      function crypto_secretbox(c, m, d, n, k) {
        var i;
        if (d < 32) return -1;
        crypto_stream_xor(c, 0, m, 0, d, n, k);
        crypto_onetimeauth(c, 16, c, 32, d - 32, c);
        for (i = 0; i < 16; i++) c[i] = 0;
        return 0;
      }
      __name(crypto_secretbox, "crypto_secretbox");
      function crypto_secretbox_open(m, c, d, n, k) {
        var i;
        var x = new Uint8Array(32);
        if (d < 32) return -1;
        crypto_stream(x, 0, 32, n, k);
        if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0) return -1;
        crypto_stream_xor(m, 0, c, 0, d, n, k);
        for (i = 0; i < 32; i++) m[i] = 0;
        return 0;
      }
      __name(crypto_secretbox_open, "crypto_secretbox_open");
      function set25519(r, a) {
        var i;
        for (i = 0; i < 16; i++) r[i] = a[i] | 0;
      }
      __name(set25519, "set25519");
      function car25519(o) {
        var i, v, c = 1;
        for (i = 0; i < 16; i++) {
          v = o[i] + c + 65535;
          c = Math.floor(v / 65536);
          o[i] = v - c * 65536;
        }
        o[0] += c - 1 + 37 * (c - 1);
      }
      __name(car25519, "car25519");
      function sel25519(p2, q, b) {
        var t, c = ~(b - 1);
        for (var i = 0; i < 16; i++) {
          t = c & (p2[i] ^ q[i]);
          p2[i] ^= t;
          q[i] ^= t;
        }
      }
      __name(sel25519, "sel25519");
      function pack25519(o, n) {
        var i, j, b;
        var m = gf(), t = gf();
        for (i = 0; i < 16; i++) t[i] = n[i];
        car25519(t);
        car25519(t);
        car25519(t);
        for (j = 0; j < 2; j++) {
          m[0] = t[0] - 65517;
          for (i = 1; i < 15; i++) {
            m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
            m[i - 1] &= 65535;
          }
          m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
          b = m[15] >> 16 & 1;
          m[14] &= 65535;
          sel25519(t, m, 1 - b);
        }
        for (i = 0; i < 16; i++) {
          o[2 * i] = t[i] & 255;
          o[2 * i + 1] = t[i] >> 8;
        }
      }
      __name(pack25519, "pack25519");
      function neq25519(a, b) {
        var c = new Uint8Array(32), d = new Uint8Array(32);
        pack25519(c, a);
        pack25519(d, b);
        return crypto_verify_32(c, 0, d, 0);
      }
      __name(neq25519, "neq25519");
      function par25519(a) {
        var d = new Uint8Array(32);
        pack25519(d, a);
        return d[0] & 1;
      }
      __name(par25519, "par25519");
      function unpack25519(o, n) {
        var i;
        for (i = 0; i < 16; i++) o[i] = n[2 * i] + (n[2 * i + 1] << 8);
        o[15] &= 32767;
      }
      __name(unpack25519, "unpack25519");
      function A(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] + b[i];
      }
      __name(A, "A");
      function Z(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] - b[i];
      }
      __name(Z, "Z");
      function M(o, a, b) {
        var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
        v = a[0];
        t0 += v * b0;
        t1 += v * b1;
        t2 += v * b2;
        t3 += v * b3;
        t4 += v * b4;
        t5 += v * b5;
        t6 += v * b6;
        t7 += v * b7;
        t8 += v * b8;
        t9 += v * b9;
        t10 += v * b10;
        t11 += v * b11;
        t12 += v * b12;
        t13 += v * b13;
        t14 += v * b14;
        t15 += v * b15;
        v = a[1];
        t1 += v * b0;
        t2 += v * b1;
        t3 += v * b2;
        t4 += v * b3;
        t5 += v * b4;
        t6 += v * b5;
        t7 += v * b6;
        t8 += v * b7;
        t9 += v * b8;
        t10 += v * b9;
        t11 += v * b10;
        t12 += v * b11;
        t13 += v * b12;
        t14 += v * b13;
        t15 += v * b14;
        t16 += v * b15;
        v = a[2];
        t2 += v * b0;
        t3 += v * b1;
        t4 += v * b2;
        t5 += v * b3;
        t6 += v * b4;
        t7 += v * b5;
        t8 += v * b6;
        t9 += v * b7;
        t10 += v * b8;
        t11 += v * b9;
        t12 += v * b10;
        t13 += v * b11;
        t14 += v * b12;
        t15 += v * b13;
        t16 += v * b14;
        t17 += v * b15;
        v = a[3];
        t3 += v * b0;
        t4 += v * b1;
        t5 += v * b2;
        t6 += v * b3;
        t7 += v * b4;
        t8 += v * b5;
        t9 += v * b6;
        t10 += v * b7;
        t11 += v * b8;
        t12 += v * b9;
        t13 += v * b10;
        t14 += v * b11;
        t15 += v * b12;
        t16 += v * b13;
        t17 += v * b14;
        t18 += v * b15;
        v = a[4];
        t4 += v * b0;
        t5 += v * b1;
        t6 += v * b2;
        t7 += v * b3;
        t8 += v * b4;
        t9 += v * b5;
        t10 += v * b6;
        t11 += v * b7;
        t12 += v * b8;
        t13 += v * b9;
        t14 += v * b10;
        t15 += v * b11;
        t16 += v * b12;
        t17 += v * b13;
        t18 += v * b14;
        t19 += v * b15;
        v = a[5];
        t5 += v * b0;
        t6 += v * b1;
        t7 += v * b2;
        t8 += v * b3;
        t9 += v * b4;
        t10 += v * b5;
        t11 += v * b6;
        t12 += v * b7;
        t13 += v * b8;
        t14 += v * b9;
        t15 += v * b10;
        t16 += v * b11;
        t17 += v * b12;
        t18 += v * b13;
        t19 += v * b14;
        t20 += v * b15;
        v = a[6];
        t6 += v * b0;
        t7 += v * b1;
        t8 += v * b2;
        t9 += v * b3;
        t10 += v * b4;
        t11 += v * b5;
        t12 += v * b6;
        t13 += v * b7;
        t14 += v * b8;
        t15 += v * b9;
        t16 += v * b10;
        t17 += v * b11;
        t18 += v * b12;
        t19 += v * b13;
        t20 += v * b14;
        t21 += v * b15;
        v = a[7];
        t7 += v * b0;
        t8 += v * b1;
        t9 += v * b2;
        t10 += v * b3;
        t11 += v * b4;
        t12 += v * b5;
        t13 += v * b6;
        t14 += v * b7;
        t15 += v * b8;
        t16 += v * b9;
        t17 += v * b10;
        t18 += v * b11;
        t19 += v * b12;
        t20 += v * b13;
        t21 += v * b14;
        t22 += v * b15;
        v = a[8];
        t8 += v * b0;
        t9 += v * b1;
        t10 += v * b2;
        t11 += v * b3;
        t12 += v * b4;
        t13 += v * b5;
        t14 += v * b6;
        t15 += v * b7;
        t16 += v * b8;
        t17 += v * b9;
        t18 += v * b10;
        t19 += v * b11;
        t20 += v * b12;
        t21 += v * b13;
        t22 += v * b14;
        t23 += v * b15;
        v = a[9];
        t9 += v * b0;
        t10 += v * b1;
        t11 += v * b2;
        t12 += v * b3;
        t13 += v * b4;
        t14 += v * b5;
        t15 += v * b6;
        t16 += v * b7;
        t17 += v * b8;
        t18 += v * b9;
        t19 += v * b10;
        t20 += v * b11;
        t21 += v * b12;
        t22 += v * b13;
        t23 += v * b14;
        t24 += v * b15;
        v = a[10];
        t10 += v * b0;
        t11 += v * b1;
        t12 += v * b2;
        t13 += v * b3;
        t14 += v * b4;
        t15 += v * b5;
        t16 += v * b6;
        t17 += v * b7;
        t18 += v * b8;
        t19 += v * b9;
        t20 += v * b10;
        t21 += v * b11;
        t22 += v * b12;
        t23 += v * b13;
        t24 += v * b14;
        t25 += v * b15;
        v = a[11];
        t11 += v * b0;
        t12 += v * b1;
        t13 += v * b2;
        t14 += v * b3;
        t15 += v * b4;
        t16 += v * b5;
        t17 += v * b6;
        t18 += v * b7;
        t19 += v * b8;
        t20 += v * b9;
        t21 += v * b10;
        t22 += v * b11;
        t23 += v * b12;
        t24 += v * b13;
        t25 += v * b14;
        t26 += v * b15;
        v = a[12];
        t12 += v * b0;
        t13 += v * b1;
        t14 += v * b2;
        t15 += v * b3;
        t16 += v * b4;
        t17 += v * b5;
        t18 += v * b6;
        t19 += v * b7;
        t20 += v * b8;
        t21 += v * b9;
        t22 += v * b10;
        t23 += v * b11;
        t24 += v * b12;
        t25 += v * b13;
        t26 += v * b14;
        t27 += v * b15;
        v = a[13];
        t13 += v * b0;
        t14 += v * b1;
        t15 += v * b2;
        t16 += v * b3;
        t17 += v * b4;
        t18 += v * b5;
        t19 += v * b6;
        t20 += v * b7;
        t21 += v * b8;
        t22 += v * b9;
        t23 += v * b10;
        t24 += v * b11;
        t25 += v * b12;
        t26 += v * b13;
        t27 += v * b14;
        t28 += v * b15;
        v = a[14];
        t14 += v * b0;
        t15 += v * b1;
        t16 += v * b2;
        t17 += v * b3;
        t18 += v * b4;
        t19 += v * b5;
        t20 += v * b6;
        t21 += v * b7;
        t22 += v * b8;
        t23 += v * b9;
        t24 += v * b10;
        t25 += v * b11;
        t26 += v * b12;
        t27 += v * b13;
        t28 += v * b14;
        t29 += v * b15;
        v = a[15];
        t15 += v * b0;
        t16 += v * b1;
        t17 += v * b2;
        t18 += v * b3;
        t19 += v * b4;
        t20 += v * b5;
        t21 += v * b6;
        t22 += v * b7;
        t23 += v * b8;
        t24 += v * b9;
        t25 += v * b10;
        t26 += v * b11;
        t27 += v * b12;
        t28 += v * b13;
        t29 += v * b14;
        t30 += v * b15;
        t0 += 38 * t16;
        t1 += 38 * t17;
        t2 += 38 * t18;
        t3 += 38 * t19;
        t4 += 38 * t20;
        t5 += 38 * t21;
        t6 += 38 * t22;
        t7 += 38 * t23;
        t8 += 38 * t24;
        t9 += 38 * t25;
        t10 += 38 * t26;
        t11 += 38 * t27;
        t12 += 38 * t28;
        t13 += 38 * t29;
        t14 += 38 * t30;
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        o[0] = t0;
        o[1] = t1;
        o[2] = t2;
        o[3] = t3;
        o[4] = t4;
        o[5] = t5;
        o[6] = t6;
        o[7] = t7;
        o[8] = t8;
        o[9] = t9;
        o[10] = t10;
        o[11] = t11;
        o[12] = t12;
        o[13] = t13;
        o[14] = t14;
        o[15] = t15;
      }
      __name(M, "M");
      function S(o, a) {
        M(o, a, a);
      }
      __name(S, "S");
      function inv25519(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 253; a >= 0; a--) {
          S(c, c);
          if (a !== 2 && a !== 4) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      __name(inv25519, "inv25519");
      function pow2523(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 250; a >= 0; a--) {
          S(c, c);
          if (a !== 1) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      __name(pow2523, "pow2523");
      function crypto_scalarmult(q, n, p2) {
        var z = new Uint8Array(32);
        var x = new Float64Array(80), r, i;
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
        for (i = 0; i < 31; i++) z[i] = n[i];
        z[31] = n[31] & 127 | 64;
        z[0] &= 248;
        unpack25519(x, p2);
        for (i = 0; i < 16; i++) {
          b[i] = x[i];
          d[i] = a[i] = c[i] = 0;
        }
        a[0] = d[0] = 1;
        for (i = 254; i >= 0; --i) {
          r = z[i >>> 3] >>> (i & 7) & 1;
          sel25519(a, b, r);
          sel25519(c, d, r);
          A(e, a, c);
          Z(a, a, c);
          A(c, b, d);
          Z(b, b, d);
          S(d, e);
          S(f, a);
          M(a, c, a);
          M(c, b, e);
          A(e, a, c);
          Z(a, a, c);
          S(b, a);
          Z(c, d, f);
          M(a, c, _121665);
          A(a, a, d);
          M(c, c, a);
          M(a, d, f);
          M(d, b, x);
          S(b, e);
          sel25519(a, b, r);
          sel25519(c, d, r);
        }
        for (i = 0; i < 16; i++) {
          x[i + 16] = a[i];
          x[i + 32] = c[i];
          x[i + 48] = b[i];
          x[i + 64] = d[i];
        }
        var x32 = x.subarray(32);
        var x16 = x.subarray(16);
        inv25519(x32, x32);
        M(x16, x16, x32);
        pack25519(q, x16);
        return 0;
      }
      __name(crypto_scalarmult, "crypto_scalarmult");
      function crypto_scalarmult_base(q, n) {
        return crypto_scalarmult(q, n, _9);
      }
      __name(crypto_scalarmult_base, "crypto_scalarmult_base");
      function crypto_box_keypair(y, x) {
        randombytes(x, 32);
        return crypto_scalarmult_base(y, x);
      }
      __name(crypto_box_keypair, "crypto_box_keypair");
      function crypto_box_beforenm(k, y, x) {
        var s = new Uint8Array(32);
        crypto_scalarmult(s, x, y);
        return crypto_core_hsalsa20(k, _0, s, sigma);
      }
      __name(crypto_box_beforenm, "crypto_box_beforenm");
      var crypto_box_afternm = crypto_secretbox;
      var crypto_box_open_afternm = crypto_secretbox_open;
      function crypto_box(c, m, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_afternm(c, m, d, n, k);
      }
      __name(crypto_box, "crypto_box");
      function crypto_box_open(m, c, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_open_afternm(m, c, d, n, k);
      }
      __name(crypto_box_open, "crypto_box_open");
      var K = [
        1116352408,
        3609767458,
        1899447441,
        602891725,
        3049323471,
        3964484399,
        3921009573,
        2173295548,
        961987163,
        4081628472,
        1508970993,
        3053834265,
        2453635748,
        2937671579,
        2870763221,
        3664609560,
        3624381080,
        2734883394,
        310598401,
        1164996542,
        607225278,
        1323610764,
        1426881987,
        3590304994,
        1925078388,
        4068182383,
        2162078206,
        991336113,
        2614888103,
        633803317,
        3248222580,
        3479774868,
        3835390401,
        2666613458,
        4022224774,
        944711139,
        264347078,
        2341262773,
        604807628,
        2007800933,
        770255983,
        1495990901,
        1249150122,
        1856431235,
        1555081692,
        3175218132,
        1996064986,
        2198950837,
        2554220882,
        3999719339,
        2821834349,
        766784016,
        2952996808,
        2566594879,
        3210313671,
        3203337956,
        3336571891,
        1034457026,
        3584528711,
        2466948901,
        113926993,
        3758326383,
        338241895,
        168717936,
        666307205,
        1188179964,
        773529912,
        1546045734,
        1294757372,
        1522805485,
        1396182291,
        2643833823,
        1695183700,
        2343527390,
        1986661051,
        1014477480,
        2177026350,
        1206759142,
        2456956037,
        344077627,
        2730485921,
        1290863460,
        2820302411,
        3158454273,
        3259730800,
        3505952657,
        3345764771,
        106217008,
        3516065817,
        3606008344,
        3600352804,
        1432725776,
        4094571909,
        1467031594,
        275423344,
        851169720,
        430227734,
        3100823752,
        506948616,
        1363258195,
        659060556,
        3750685593,
        883997877,
        3785050280,
        958139571,
        3318307427,
        1322822218,
        3812723403,
        1537002063,
        2003034995,
        1747873779,
        3602036899,
        1955562222,
        1575990012,
        2024104815,
        1125592928,
        2227730452,
        2716904306,
        2361852424,
        442776044,
        2428436474,
        593698344,
        2756734187,
        3733110249,
        3204031479,
        2999351573,
        3329325298,
        3815920427,
        3391569614,
        3928383900,
        3515267271,
        566280711,
        3940187606,
        3454069534,
        4118630271,
        4000239992,
        116418474,
        1914138554,
        174292421,
        2731055270,
        289380356,
        3203993006,
        460393269,
        320620315,
        685471733,
        587496836,
        852142971,
        1086792851,
        1017036298,
        365543100,
        1126000580,
        2618297676,
        1288033470,
        3409855158,
        1501505948,
        4234509866,
        1607167915,
        987167468,
        1816402316,
        1246189591
      ];
      function crypto_hashblocks_hl(hh, hl, m, n) {
        var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
        var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
        var pos = 0;
        while (n >= 128) {
          for (i = 0; i < 16; i++) {
            j = 8 * i + pos;
            wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
            wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
          }
          for (i = 0; i < 80; i++) {
            bh0 = ah0;
            bh1 = ah1;
            bh2 = ah2;
            bh3 = ah3;
            bh4 = ah4;
            bh5 = ah5;
            bh6 = ah6;
            bh7 = ah7;
            bl0 = al0;
            bl1 = al1;
            bl2 = al2;
            bl3 = al3;
            bl4 = al4;
            bl5 = al5;
            bl6 = al6;
            bl7 = al7;
            h = ah7;
            l = al7;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
            l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah4 & ah5 ^ ~ah4 & ah6;
            l = al4 & al5 ^ ~al4 & al6;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = K[i * 2];
            l = K[i * 2 + 1];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = wh[i % 16];
            l = wl[i % 16];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            th = c & 65535 | d << 16;
            tl = a & 65535 | b << 16;
            h = th;
            l = tl;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
            l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
            l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh7 = c & 65535 | d << 16;
            bl7 = a & 65535 | b << 16;
            h = bh3;
            l = bl3;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = th;
            l = tl;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh3 = c & 65535 | d << 16;
            bl3 = a & 65535 | b << 16;
            ah1 = bh0;
            ah2 = bh1;
            ah3 = bh2;
            ah4 = bh3;
            ah5 = bh4;
            ah6 = bh5;
            ah7 = bh6;
            ah0 = bh7;
            al1 = bl0;
            al2 = bl1;
            al3 = bl2;
            al4 = bl3;
            al5 = bl4;
            al6 = bl5;
            al7 = bl6;
            al0 = bl7;
            if (i % 16 === 15) {
              for (j = 0; j < 16; j++) {
                h = wh[j];
                l = wl[j];
                a = l & 65535;
                b = l >>> 16;
                c = h & 65535;
                d = h >>> 16;
                h = wh[(j + 9) % 16];
                l = wl[(j + 9) % 16];
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 1) % 16];
                tl = wl[(j + 1) % 16];
                h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
                l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 14) % 16];
                tl = wl[(j + 14) % 16];
                h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
                l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                b += a >>> 16;
                c += b >>> 16;
                d += c >>> 16;
                wh[j] = c & 65535 | d << 16;
                wl[j] = a & 65535 | b << 16;
              }
            }
          }
          h = ah0;
          l = al0;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[0];
          l = hl[0];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[0] = ah0 = c & 65535 | d << 16;
          hl[0] = al0 = a & 65535 | b << 16;
          h = ah1;
          l = al1;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[1];
          l = hl[1];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[1] = ah1 = c & 65535 | d << 16;
          hl[1] = al1 = a & 65535 | b << 16;
          h = ah2;
          l = al2;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[2];
          l = hl[2];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[2] = ah2 = c & 65535 | d << 16;
          hl[2] = al2 = a & 65535 | b << 16;
          h = ah3;
          l = al3;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[3];
          l = hl[3];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[3] = ah3 = c & 65535 | d << 16;
          hl[3] = al3 = a & 65535 | b << 16;
          h = ah4;
          l = al4;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[4];
          l = hl[4];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[4] = ah4 = c & 65535 | d << 16;
          hl[4] = al4 = a & 65535 | b << 16;
          h = ah5;
          l = al5;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[5];
          l = hl[5];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[5] = ah5 = c & 65535 | d << 16;
          hl[5] = al5 = a & 65535 | b << 16;
          h = ah6;
          l = al6;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[6];
          l = hl[6];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[6] = ah6 = c & 65535 | d << 16;
          hl[6] = al6 = a & 65535 | b << 16;
          h = ah7;
          l = al7;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[7];
          l = hl[7];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[7] = ah7 = c & 65535 | d << 16;
          hl[7] = al7 = a & 65535 | b << 16;
          pos += 128;
          n -= 128;
        }
        return n;
      }
      __name(crypto_hashblocks_hl, "crypto_hashblocks_hl");
      function crypto_hash(out, m, n) {
        var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
        hh[0] = 1779033703;
        hh[1] = 3144134277;
        hh[2] = 1013904242;
        hh[3] = 2773480762;
        hh[4] = 1359893119;
        hh[5] = 2600822924;
        hh[6] = 528734635;
        hh[7] = 1541459225;
        hl[0] = 4089235720;
        hl[1] = 2227873595;
        hl[2] = 4271175723;
        hl[3] = 1595750129;
        hl[4] = 2917565137;
        hl[5] = 725511199;
        hl[6] = 4215389547;
        hl[7] = 327033209;
        crypto_hashblocks_hl(hh, hl, m, n);
        n %= 128;
        for (i = 0; i < n; i++) x[i] = m[b - n + i];
        x[n] = 128;
        n = 256 - 128 * (n < 112 ? 1 : 0);
        x[n - 9] = 0;
        ts64(x, n - 8, b / 536870912 | 0, b << 3);
        crypto_hashblocks_hl(hh, hl, x, n);
        for (i = 0; i < 8; i++) ts64(out, 8 * i, hh[i], hl[i]);
        return 0;
      }
      __name(crypto_hash, "crypto_hash");
      function add(p2, q) {
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
        Z(a, p2[1], p2[0]);
        Z(t, q[1], q[0]);
        M(a, a, t);
        A(b, p2[0], p2[1]);
        A(t, q[0], q[1]);
        M(b, b, t);
        M(c, p2[3], q[3]);
        M(c, c, D2);
        M(d, p2[2], q[2]);
        A(d, d, d);
        Z(e, b, a);
        Z(f, d, c);
        A(g, d, c);
        A(h, b, a);
        M(p2[0], e, f);
        M(p2[1], h, g);
        M(p2[2], g, f);
        M(p2[3], e, h);
      }
      __name(add, "add");
      function cswap(p2, q, b) {
        var i;
        for (i = 0; i < 4; i++) {
          sel25519(p2[i], q[i], b);
        }
      }
      __name(cswap, "cswap");
      function pack(r, p2) {
        var tx = gf(), ty = gf(), zi = gf();
        inv25519(zi, p2[2]);
        M(tx, p2[0], zi);
        M(ty, p2[1], zi);
        pack25519(r, ty);
        r[31] ^= par25519(tx) << 7;
      }
      __name(pack, "pack");
      function scalarmult(p2, q, s) {
        var b, i;
        set25519(p2[0], gf0);
        set25519(p2[1], gf1);
        set25519(p2[2], gf1);
        set25519(p2[3], gf0);
        for (i = 255; i >= 0; --i) {
          b = s[i / 8 | 0] >> (i & 7) & 1;
          cswap(p2, q, b);
          add(q, p2);
          add(p2, p2);
          cswap(p2, q, b);
        }
      }
      __name(scalarmult, "scalarmult");
      function scalarbase(p2, s) {
        var q = [gf(), gf(), gf(), gf()];
        set25519(q[0], X);
        set25519(q[1], Y);
        set25519(q[2], gf1);
        M(q[3], X, Y);
        scalarmult(p2, q, s);
      }
      __name(scalarbase, "scalarbase");
      function crypto_sign_keypair(pk, sk, seeded) {
        var d = new Uint8Array(64);
        var p2 = [gf(), gf(), gf(), gf()];
        var i;
        if (!seeded) randombytes(sk, 32);
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        scalarbase(p2, d);
        pack(pk, p2);
        for (i = 0; i < 32; i++) sk[i + 32] = pk[i];
        return 0;
      }
      __name(crypto_sign_keypair, "crypto_sign_keypair");
      var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
      function modL(r, x) {
        var carry, i, j, k;
        for (i = 63; i >= 32; --i) {
          carry = 0;
          for (j = i - 32, k = i - 12; j < k; ++j) {
            x[j] += carry - 16 * x[i] * L[j - (i - 32)];
            carry = x[j] + 128 >> 8;
            x[j] -= carry * 256;
          }
          x[j] += carry;
          x[i] = 0;
        }
        carry = 0;
        for (j = 0; j < 32; j++) {
          x[j] += carry - (x[31] >> 4) * L[j];
          carry = x[j] >> 8;
          x[j] &= 255;
        }
        for (j = 0; j < 32; j++) x[j] -= carry * L[j];
        for (i = 0; i < 32; i++) {
          x[i + 1] += x[i] >> 8;
          r[i] = x[i] & 255;
        }
      }
      __name(modL, "modL");
      function reduce(r) {
        var x = new Float64Array(64), i;
        for (i = 0; i < 64; i++) x[i] = r[i];
        for (i = 0; i < 64; i++) r[i] = 0;
        modL(r, x);
      }
      __name(reduce, "reduce");
      function crypto_sign(sm, m, n, sk) {
        var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
        var i, j, x = new Float64Array(64);
        var p2 = [gf(), gf(), gf(), gf()];
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        var smlen = n + 64;
        for (i = 0; i < n; i++) sm[64 + i] = m[i];
        for (i = 0; i < 32; i++) sm[32 + i] = d[32 + i];
        crypto_hash(r, sm.subarray(32), n + 32);
        reduce(r);
        scalarbase(p2, r);
        pack(sm, p2);
        for (i = 32; i < 64; i++) sm[i] = sk[i];
        crypto_hash(h, sm, n + 64);
        reduce(h);
        for (i = 0; i < 64; i++) x[i] = 0;
        for (i = 0; i < 32; i++) x[i] = r[i];
        for (i = 0; i < 32; i++) {
          for (j = 0; j < 32; j++) {
            x[i + j] += h[i] * d[j];
          }
        }
        modL(sm.subarray(32), x);
        return smlen;
      }
      __name(crypto_sign, "crypto_sign");
      function unpackneg(r, p2) {
        var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
        set25519(r[2], gf1);
        unpack25519(r[1], p2);
        S(num, r[1]);
        M(den, num, D);
        Z(num, num, r[2]);
        A(den, r[2], den);
        S(den2, den);
        S(den4, den2);
        M(den6, den4, den2);
        M(t, den6, num);
        M(t, t, den);
        pow2523(t, t);
        M(t, t, num);
        M(t, t, den);
        M(t, t, den);
        M(r[0], t, den);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) M(r[0], r[0], I);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) return -1;
        if (par25519(r[0]) === p2[31] >> 7) Z(r[0], gf0, r[0]);
        M(r[3], r[0], r[1]);
        return 0;
      }
      __name(unpackneg, "unpackneg");
      function crypto_sign_open(m, sm, n, pk) {
        var i, mlen;
        var t = new Uint8Array(32), h = new Uint8Array(64);
        var p2 = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
        mlen = -1;
        if (n < 64) return -1;
        if (unpackneg(q, pk)) return -1;
        for (i = 0; i < n; i++) m[i] = sm[i];
        for (i = 0; i < 32; i++) m[i + 32] = pk[i];
        crypto_hash(h, m, n);
        reduce(h);
        scalarmult(p2, q, h);
        scalarbase(q, sm.subarray(32));
        add(p2, q);
        pack(t, p2);
        n -= 64;
        if (crypto_verify_32(sm, 0, t, 0)) {
          for (i = 0; i < n; i++) m[i] = 0;
          return -1;
        }
        for (i = 0; i < n; i++) m[i] = sm[i + 64];
        mlen = n;
        return mlen;
      }
      __name(crypto_sign_open, "crypto_sign_open");
      var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
      nacl.lowlevel = {
        crypto_core_hsalsa20,
        crypto_stream_xor,
        crypto_stream,
        crypto_stream_salsa20_xor,
        crypto_stream_salsa20,
        crypto_onetimeauth,
        crypto_onetimeauth_verify,
        crypto_verify_16,
        crypto_verify_32,
        crypto_secretbox,
        crypto_secretbox_open,
        crypto_scalarmult,
        crypto_scalarmult_base,
        crypto_box_beforenm,
        crypto_box_afternm,
        crypto_box,
        crypto_box_open,
        crypto_box_keypair,
        crypto_hash,
        crypto_sign,
        crypto_sign_keypair,
        crypto_sign_open,
        crypto_secretbox_KEYBYTES,
        crypto_secretbox_NONCEBYTES,
        crypto_secretbox_ZEROBYTES,
        crypto_secretbox_BOXZEROBYTES,
        crypto_scalarmult_BYTES,
        crypto_scalarmult_SCALARBYTES,
        crypto_box_PUBLICKEYBYTES,
        crypto_box_SECRETKEYBYTES,
        crypto_box_BEFORENMBYTES,
        crypto_box_NONCEBYTES,
        crypto_box_ZEROBYTES,
        crypto_box_BOXZEROBYTES,
        crypto_sign_BYTES,
        crypto_sign_PUBLICKEYBYTES,
        crypto_sign_SECRETKEYBYTES,
        crypto_sign_SEEDBYTES,
        crypto_hash_BYTES
      };
      function checkLengths(k, n) {
        if (k.length !== crypto_secretbox_KEYBYTES) throw new Error("bad key size");
        if (n.length !== crypto_secretbox_NONCEBYTES) throw new Error("bad nonce size");
      }
      __name(checkLengths, "checkLengths");
      function checkBoxLengths(pk, sk) {
        if (pk.length !== crypto_box_PUBLICKEYBYTES) throw new Error("bad public key size");
        if (sk.length !== crypto_box_SECRETKEYBYTES) throw new Error("bad secret key size");
      }
      __name(checkBoxLengths, "checkBoxLengths");
      function checkArrayTypes() {
        var t, i;
        for (i = 0; i < arguments.length; i++) {
          if ((t = Object.prototype.toString.call(arguments[i])) !== "[object Uint8Array]")
            throw new TypeError("unexpected type " + t + ", use Uint8Array");
        }
      }
      __name(checkArrayTypes, "checkArrayTypes");
      function cleanup(arr) {
        for (var i = 0; i < arr.length; i++) arr[i] = 0;
      }
      __name(cleanup, "cleanup");
      if (!nacl.util) {
        nacl.util = {};
        nacl.util.decodeUTF8 = nacl.util.encodeUTF8 = nacl.util.encodeBase64 = nacl.util.decodeBase64 = function() {
          throw new Error("nacl.util moved into separate package: https://github.com/dchest/tweetnacl-util-js");
        };
      }
      nacl.randomBytes = function(n) {
        var b = new Uint8Array(n);
        randombytes(b, n);
        return b;
      };
      nacl.secretbox = function(msg, nonce, key2) {
        checkArrayTypes(msg, nonce, key2);
        checkLengths(key2, nonce);
        var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
        var c = new Uint8Array(m.length);
        for (var i = 0; i < msg.length; i++) m[i + crypto_secretbox_ZEROBYTES] = msg[i];
        crypto_secretbox(c, m, m.length, nonce, key2);
        return c.subarray(crypto_secretbox_BOXZEROBYTES);
      };
      nacl.secretbox.open = function(box, nonce, key2) {
        checkArrayTypes(box, nonce, key2);
        checkLengths(key2, nonce);
        var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
        var m = new Uint8Array(c.length);
        for (var i = 0; i < box.length; i++) c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
        if (c.length < 32) return false;
        if (crypto_secretbox_open(m, c, c.length, nonce, key2) !== 0) return false;
        return m.subarray(crypto_secretbox_ZEROBYTES);
      };
      nacl.secretbox.keyLength = crypto_secretbox_KEYBYTES;
      nacl.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
      nacl.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
      nacl.scalarMult = function(n, p2) {
        checkArrayTypes(n, p2);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        if (p2.length !== crypto_scalarmult_BYTES) throw new Error("bad p size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult(q, n, p2);
        return q;
      };
      nacl.scalarMult.base = function(n) {
        checkArrayTypes(n);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult_base(q, n);
        return q;
      };
      nacl.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
      nacl.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
      nacl.box = function(msg, nonce, publicKey, secretKey) {
        var k = nacl.box.before(publicKey, secretKey);
        return nacl.secretbox(msg, nonce, k);
      };
      nacl.box.before = function(publicKey, secretKey) {
        checkArrayTypes(publicKey, secretKey);
        checkBoxLengths(publicKey, secretKey);
        var k = new Uint8Array(crypto_box_BEFORENMBYTES);
        crypto_box_beforenm(k, publicKey, secretKey);
        return k;
      };
      nacl.box.after = nacl.secretbox;
      nacl.box.open = function(msg, nonce, publicKey, secretKey) {
        var k = nacl.box.before(publicKey, secretKey);
        return nacl.secretbox.open(msg, nonce, k);
      };
      nacl.box.open.after = nacl.secretbox.open;
      nacl.box.keyPair = function() {
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
        crypto_box_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl.box.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_box_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        crypto_scalarmult_base(pk, secretKey);
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
      nacl.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
      nacl.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
      nacl.box.nonceLength = crypto_box_NONCEBYTES;
      nacl.box.overheadLength = nacl.secretbox.overheadLength;
      nacl.sign = function(msg, secretKey) {
        checkArrayTypes(msg, secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
        crypto_sign(signedMsg, msg, msg.length, secretKey);
        return signedMsg;
      };
      nacl.sign.open = function(signedMsg, publicKey) {
        if (arguments.length !== 2)
          throw new Error("nacl.sign.open accepts 2 arguments; did you mean to use nacl.sign.detached.verify?");
        checkArrayTypes(signedMsg, publicKey);
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var tmp = new Uint8Array(signedMsg.length);
        var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
        if (mlen < 0) return null;
        var m = new Uint8Array(mlen);
        for (var i = 0; i < m.length; i++) m[i] = tmp[i];
        return m;
      };
      nacl.sign.detached = function(msg, secretKey) {
        var signedMsg = nacl.sign(msg, secretKey);
        var sig = new Uint8Array(crypto_sign_BYTES);
        for (var i = 0; i < sig.length; i++) sig[i] = signedMsg[i];
        return sig;
      };
      nacl.sign.detached.verify = function(msg, sig, publicKey) {
        checkArrayTypes(msg, sig, publicKey);
        if (sig.length !== crypto_sign_BYTES)
          throw new Error("bad signature size");
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
        var m = new Uint8Array(crypto_sign_BYTES + msg.length);
        var i;
        for (i = 0; i < crypto_sign_BYTES; i++) sm[i] = sig[i];
        for (i = 0; i < msg.length; i++) sm[i + crypto_sign_BYTES] = msg[i];
        return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
      };
      nacl.sign.keyPair = function() {
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        crypto_sign_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl.sign.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        for (var i = 0; i < pk.length; i++) pk[i] = secretKey[32 + i];
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl.sign.keyPair.fromSeed = function(seed) {
        checkArrayTypes(seed);
        if (seed.length !== crypto_sign_SEEDBYTES)
          throw new Error("bad seed size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        for (var i = 0; i < 32; i++) sk[i] = seed[i];
        crypto_sign_keypair(pk, sk, true);
        return { publicKey: pk, secretKey: sk };
      };
      nacl.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
      nacl.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
      nacl.sign.seedLength = crypto_sign_SEEDBYTES;
      nacl.sign.signatureLength = crypto_sign_BYTES;
      nacl.hash = function(msg) {
        checkArrayTypes(msg);
        var h = new Uint8Array(crypto_hash_BYTES);
        crypto_hash(h, msg, msg.length);
        return h;
      };
      nacl.hash.hashLength = crypto_hash_BYTES;
      nacl.verify = function(x, y) {
        checkArrayTypes(x, y);
        if (x.length === 0 || y.length === 0) return false;
        if (x.length !== y.length) return false;
        return vn(x, 0, y, 0, x.length) === 0 ? true : false;
      };
      nacl.setPRNG = function(fn) {
        randombytes = fn;
      };
      (function() {
        var crypto2 = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
        if (crypto2 && crypto2.getRandomValues) {
          var QUOTA = 65536;
          nacl.setPRNG(function(x, n) {
            var i, v = new Uint8Array(n);
            for (i = 0; i < n; i += QUOTA) {
              crypto2.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
            }
            for (i = 0; i < n; i++) x[i] = v[i];
            cleanup(v);
          });
        } else if (typeof __require !== "undefined") {
          crypto2 = require_crypto();
          if (crypto2 && crypto2.randomBytes) {
            nacl.setPRNG(function(x, n) {
              var i, v = crypto2.randomBytes(n);
              for (i = 0; i < n; i++) x[i] = v[i];
              cleanup(v);
            });
          }
        }
      })();
    })(typeof module !== "undefined" && module.exports ? module.exports : self.nacl = self.nacl || {});
  }
});

// node_modules/bcrypt-pbkdf/index.js
var require_bcrypt_pbkdf = __commonJS({
  "node_modules/bcrypt-pbkdf/index.js"(exports, module) {
    "use strict";
    var crypto_hash_sha512 = require_nacl_fast().lowlevel.crypto_hash;
    var BLF_J = 0;
    var Blowfish = /* @__PURE__ */ __name(function() {
      this.S = [
        new Uint32Array([
          3509652390,
          2564797868,
          805139163,
          3491422135,
          3101798381,
          1780907670,
          3128725573,
          4046225305,
          614570311,
          3012652279,
          134345442,
          2240740374,
          1667834072,
          1901547113,
          2757295779,
          4103290238,
          227898511,
          1921955416,
          1904987480,
          2182433518,
          2069144605,
          3260701109,
          2620446009,
          720527379,
          3318853667,
          677414384,
          3393288472,
          3101374703,
          2390351024,
          1614419982,
          1822297739,
          2954791486,
          3608508353,
          3174124327,
          2024746970,
          1432378464,
          3864339955,
          2857741204,
          1464375394,
          1676153920,
          1439316330,
          715854006,
          3033291828,
          289532110,
          2706671279,
          2087905683,
          3018724369,
          1668267050,
          732546397,
          1947742710,
          3462151702,
          2609353502,
          2950085171,
          1814351708,
          2050118529,
          680887927,
          999245976,
          1800124847,
          3300911131,
          1713906067,
          1641548236,
          4213287313,
          1216130144,
          1575780402,
          4018429277,
          3917837745,
          3693486850,
          3949271944,
          596196993,
          3549867205,
          258830323,
          2213823033,
          772490370,
          2760122372,
          1774776394,
          2652871518,
          566650946,
          4142492826,
          1728879713,
          2882767088,
          1783734482,
          3629395816,
          2517608232,
          2874225571,
          1861159788,
          326777828,
          3124490320,
          2130389656,
          2716951837,
          967770486,
          1724537150,
          2185432712,
          2364442137,
          1164943284,
          2105845187,
          998989502,
          3765401048,
          2244026483,
          1075463327,
          1455516326,
          1322494562,
          910128902,
          469688178,
          1117454909,
          936433444,
          3490320968,
          3675253459,
          1240580251,
          122909385,
          2157517691,
          634681816,
          4142456567,
          3825094682,
          3061402683,
          2540495037,
          79693498,
          3249098678,
          1084186820,
          1583128258,
          426386531,
          1761308591,
          1047286709,
          322548459,
          995290223,
          1845252383,
          2603652396,
          3431023940,
          2942221577,
          3202600964,
          3727903485,
          1712269319,
          422464435,
          3234572375,
          1170764815,
          3523960633,
          3117677531,
          1434042557,
          442511882,
          3600875718,
          1076654713,
          1738483198,
          4213154764,
          2393238008,
          3677496056,
          1014306527,
          4251020053,
          793779912,
          2902807211,
          842905082,
          4246964064,
          1395751752,
          1040244610,
          2656851899,
          3396308128,
          445077038,
          3742853595,
          3577915638,
          679411651,
          2892444358,
          2354009459,
          1767581616,
          3150600392,
          3791627101,
          3102740896,
          284835224,
          4246832056,
          1258075500,
          768725851,
          2589189241,
          3069724005,
          3532540348,
          1274779536,
          3789419226,
          2764799539,
          1660621633,
          3471099624,
          4011903706,
          913787905,
          3497959166,
          737222580,
          2514213453,
          2928710040,
          3937242737,
          1804850592,
          3499020752,
          2949064160,
          2386320175,
          2390070455,
          2415321851,
          4061277028,
          2290661394,
          2416832540,
          1336762016,
          1754252060,
          3520065937,
          3014181293,
          791618072,
          3188594551,
          3933548030,
          2332172193,
          3852520463,
          3043980520,
          413987798,
          3465142937,
          3030929376,
          4245938359,
          2093235073,
          3534596313,
          375366246,
          2157278981,
          2479649556,
          555357303,
          3870105701,
          2008414854,
          3344188149,
          4221384143,
          3956125452,
          2067696032,
          3594591187,
          2921233993,
          2428461,
          544322398,
          577241275,
          1471733935,
          610547355,
          4027169054,
          1432588573,
          1507829418,
          2025931657,
          3646575487,
          545086370,
          48609733,
          2200306550,
          1653985193,
          298326376,
          1316178497,
          3007786442,
          2064951626,
          458293330,
          2589141269,
          3591329599,
          3164325604,
          727753846,
          2179363840,
          146436021,
          1461446943,
          4069977195,
          705550613,
          3059967265,
          3887724982,
          4281599278,
          3313849956,
          1404054877,
          2845806497,
          146425753,
          1854211946
        ]),
        new Uint32Array([
          1266315497,
          3048417604,
          3681880366,
          3289982499,
          290971e4,
          1235738493,
          2632868024,
          2414719590,
          3970600049,
          1771706367,
          1449415276,
          3266420449,
          422970021,
          1963543593,
          2690192192,
          3826793022,
          1062508698,
          1531092325,
          1804592342,
          2583117782,
          2714934279,
          4024971509,
          1294809318,
          4028980673,
          1289560198,
          2221992742,
          1669523910,
          35572830,
          157838143,
          1052438473,
          1016535060,
          1802137761,
          1753167236,
          1386275462,
          3080475397,
          2857371447,
          1040679964,
          2145300060,
          2390574316,
          1461121720,
          2956646967,
          4031777805,
          4028374788,
          33600511,
          2920084762,
          1018524850,
          629373528,
          3691585981,
          3515945977,
          2091462646,
          2486323059,
          586499841,
          988145025,
          935516892,
          3367335476,
          2599673255,
          2839830854,
          265290510,
          3972581182,
          2759138881,
          3795373465,
          1005194799,
          847297441,
          406762289,
          1314163512,
          1332590856,
          1866599683,
          4127851711,
          750260880,
          613907577,
          1450815602,
          3165620655,
          3734664991,
          3650291728,
          3012275730,
          3704569646,
          1427272223,
          778793252,
          1343938022,
          2676280711,
          2052605720,
          1946737175,
          3164576444,
          3914038668,
          3967478842,
          3682934266,
          1661551462,
          3294938066,
          4011595847,
          840292616,
          3712170807,
          616741398,
          312560963,
          711312465,
          1351876610,
          322626781,
          1910503582,
          271666773,
          2175563734,
          1594956187,
          70604529,
          3617834859,
          1007753275,
          1495573769,
          4069517037,
          2549218298,
          2663038764,
          504708206,
          2263041392,
          3941167025,
          2249088522,
          1514023603,
          1998579484,
          1312622330,
          694541497,
          2582060303,
          2151582166,
          1382467621,
          776784248,
          2618340202,
          3323268794,
          2497899128,
          2784771155,
          503983604,
          4076293799,
          907881277,
          423175695,
          432175456,
          1378068232,
          4145222326,
          3954048622,
          3938656102,
          3820766613,
          2793130115,
          2977904593,
          26017576,
          3274890735,
          3194772133,
          1700274565,
          1756076034,
          4006520079,
          3677328699,
          720338349,
          1533947780,
          354530856,
          688349552,
          3973924725,
          1637815568,
          332179504,
          3949051286,
          53804574,
          2852348879,
          3044236432,
          1282449977,
          3583942155,
          3416972820,
          4006381244,
          1617046695,
          2628476075,
          3002303598,
          1686838959,
          431878346,
          2686675385,
          1700445008,
          1080580658,
          1009431731,
          832498133,
          3223435511,
          2605976345,
          2271191193,
          2516031870,
          1648197032,
          4164389018,
          2548247927,
          300782431,
          375919233,
          238389289,
          3353747414,
          2531188641,
          2019080857,
          1475708069,
          455242339,
          2609103871,
          448939670,
          3451063019,
          1395535956,
          2413381860,
          1841049896,
          1491858159,
          885456874,
          4264095073,
          4001119347,
          1565136089,
          3898914787,
          1108368660,
          540939232,
          1173283510,
          2745871338,
          3681308437,
          4207628240,
          3343053890,
          4016749493,
          1699691293,
          1103962373,
          3625875870,
          2256883143,
          3830138730,
          1031889488,
          3479347698,
          1535977030,
          4236805024,
          3251091107,
          2132092099,
          1774941330,
          1199868427,
          1452454533,
          157007616,
          2904115357,
          342012276,
          595725824,
          1480756522,
          206960106,
          497939518,
          591360097,
          863170706,
          2375253569,
          3596610801,
          1814182875,
          2094937945,
          3421402208,
          1082520231,
          3463918190,
          2785509508,
          435703966,
          3908032597,
          1641649973,
          2842273706,
          3305899714,
          1510255612,
          2148256476,
          2655287854,
          3276092548,
          4258621189,
          236887753,
          3681803219,
          274041037,
          1734335097,
          3815195456,
          3317970021,
          1899903192,
          1026095262,
          4050517792,
          356393447,
          2410691914,
          3873677099,
          3682840055
        ]),
        new Uint32Array([
          3913112168,
          2491498743,
          4132185628,
          2489919796,
          1091903735,
          1979897079,
          3170134830,
          3567386728,
          3557303409,
          857797738,
          1136121015,
          1342202287,
          507115054,
          2535736646,
          337727348,
          3213592640,
          1301675037,
          2528481711,
          1895095763,
          1721773893,
          3216771564,
          62756741,
          2142006736,
          835421444,
          2531993523,
          1442658625,
          3659876326,
          2882144922,
          676362277,
          1392781812,
          170690266,
          3921047035,
          1759253602,
          3611846912,
          1745797284,
          664899054,
          1329594018,
          3901205900,
          3045908486,
          2062866102,
          2865634940,
          3543621612,
          3464012697,
          1080764994,
          553557557,
          3656615353,
          3996768171,
          991055499,
          499776247,
          1265440854,
          648242737,
          3940784050,
          980351604,
          3713745714,
          1749149687,
          3396870395,
          4211799374,
          3640570775,
          1161844396,
          3125318951,
          1431517754,
          545492359,
          4268468663,
          3499529547,
          1437099964,
          2702547544,
          3433638243,
          2581715763,
          2787789398,
          1060185593,
          1593081372,
          2418618748,
          4260947970,
          69676912,
          2159744348,
          86519011,
          2512459080,
          3838209314,
          1220612927,
          3339683548,
          133810670,
          1090789135,
          1078426020,
          1569222167,
          845107691,
          3583754449,
          4072456591,
          1091646820,
          628848692,
          1613405280,
          3757631651,
          526609435,
          236106946,
          48312990,
          2942717905,
          3402727701,
          1797494240,
          859738849,
          992217954,
          4005476642,
          2243076622,
          3870952857,
          3732016268,
          765654824,
          3490871365,
          2511836413,
          1685915746,
          3888969200,
          1414112111,
          2273134842,
          3281911079,
          4080962846,
          172450625,
          2569994100,
          980381355,
          4109958455,
          2819808352,
          2716589560,
          2568741196,
          3681446669,
          3329971472,
          1835478071,
          660984891,
          3704678404,
          4045999559,
          3422617507,
          3040415634,
          1762651403,
          1719377915,
          3470491036,
          2693910283,
          3642056355,
          3138596744,
          1364962596,
          2073328063,
          1983633131,
          926494387,
          3423689081,
          2150032023,
          4096667949,
          1749200295,
          3328846651,
          309677260,
          2016342300,
          1779581495,
          3079819751,
          111262694,
          1274766160,
          443224088,
          298511866,
          1025883608,
          3806446537,
          1145181785,
          168956806,
          3641502830,
          3584813610,
          1689216846,
          3666258015,
          3200248200,
          1692713982,
          2646376535,
          4042768518,
          1618508792,
          1610833997,
          3523052358,
          4130873264,
          2001055236,
          3610705100,
          2202168115,
          4028541809,
          2961195399,
          1006657119,
          2006996926,
          3186142756,
          1430667929,
          3210227297,
          1314452623,
          4074634658,
          4101304120,
          2273951170,
          1399257539,
          3367210612,
          3027628629,
          1190975929,
          2062231137,
          2333990788,
          2221543033,
          2438960610,
          1181637006,
          548689776,
          2362791313,
          3372408396,
          3104550113,
          3145860560,
          296247880,
          1970579870,
          3078560182,
          3769228297,
          1714227617,
          3291629107,
          3898220290,
          166772364,
          1251581989,
          493813264,
          448347421,
          195405023,
          2709975567,
          677966185,
          3703036547,
          1463355134,
          2715995803,
          1338867538,
          1343315457,
          2802222074,
          2684532164,
          233230375,
          2599980071,
          2000651841,
          3277868038,
          1638401717,
          4028070440,
          3237316320,
          6314154,
          819756386,
          300326615,
          590932579,
          1405279636,
          3267499572,
          3150704214,
          2428286686,
          3959192993,
          3461946742,
          1862657033,
          1266418056,
          963775037,
          2089974820,
          2263052895,
          1917689273,
          448879540,
          3550394620,
          3981727096,
          150775221,
          3627908307,
          1303187396,
          508620638,
          2975983352,
          2726630617,
          1817252668,
          1876281319,
          1457606340,
          908771278,
          3720792119,
          3617206836,
          2455994898,
          1729034894,
          1080033504
        ]),
        new Uint32Array([
          976866871,
          3556439503,
          2881648439,
          1522871579,
          1555064734,
          1336096578,
          3548522304,
          2579274686,
          3574697629,
          3205460757,
          3593280638,
          3338716283,
          3079412587,
          564236357,
          2993598910,
          1781952180,
          1464380207,
          3163844217,
          3332601554,
          1699332808,
          1393555694,
          1183702653,
          3581086237,
          1288719814,
          691649499,
          2847557200,
          2895455976,
          3193889540,
          2717570544,
          1781354906,
          1676643554,
          2592534050,
          3230253752,
          1126444790,
          2770207658,
          2633158820,
          2210423226,
          2615765581,
          2414155088,
          3127139286,
          673620729,
          2805611233,
          1269405062,
          4015350505,
          3341807571,
          4149409754,
          1057255273,
          2012875353,
          2162469141,
          2276492801,
          2601117357,
          993977747,
          3918593370,
          2654263191,
          753973209,
          36408145,
          2530585658,
          25011837,
          3520020182,
          2088578344,
          530523599,
          2918365339,
          1524020338,
          1518925132,
          3760827505,
          3759777254,
          1202760957,
          3985898139,
          3906192525,
          674977740,
          4174734889,
          2031300136,
          2019492241,
          3983892565,
          4153806404,
          3822280332,
          352677332,
          2297720250,
          60907813,
          90501309,
          3286998549,
          1016092578,
          2535922412,
          2839152426,
          457141659,
          509813237,
          4120667899,
          652014361,
          1966332200,
          2975202805,
          55981186,
          2327461051,
          676427537,
          3255491064,
          2882294119,
          3433927263,
          1307055953,
          942726286,
          933058658,
          2468411793,
          3933900994,
          4215176142,
          1361170020,
          2001714738,
          2830558078,
          3274259782,
          1222529897,
          1679025792,
          2729314320,
          3714953764,
          1770335741,
          151462246,
          3013232138,
          1682292957,
          1483529935,
          471910574,
          1539241949,
          458788160,
          3436315007,
          1807016891,
          3718408830,
          978976581,
          1043663428,
          3165965781,
          1927990952,
          4200891579,
          2372276910,
          3208408903,
          3533431907,
          1412390302,
          2931980059,
          4132332400,
          1947078029,
          3881505623,
          4168226417,
          2941484381,
          1077988104,
          1320477388,
          886195818,
          18198404,
          3786409e3,
          2509781533,
          112762804,
          3463356488,
          1866414978,
          891333506,
          18488651,
          661792760,
          1628790961,
          3885187036,
          3141171499,
          876946877,
          2693282273,
          1372485963,
          791857591,
          2686433993,
          3759982718,
          3167212022,
          3472953795,
          2716379847,
          445679433,
          3561995674,
          3504004811,
          3574258232,
          54117162,
          3331405415,
          2381918588,
          3769707343,
          4154350007,
          1140177722,
          4074052095,
          668550556,
          3214352940,
          367459370,
          261225585,
          2610173221,
          4209349473,
          3468074219,
          3265815641,
          314222801,
          3066103646,
          3808782860,
          282218597,
          3406013506,
          3773591054,
          379116347,
          1285071038,
          846784868,
          2669647154,
          3771962079,
          3550491691,
          2305946142,
          453669953,
          1268987020,
          3317592352,
          3279303384,
          3744833421,
          2610507566,
          3859509063,
          266596637,
          3847019092,
          517658769,
          3462560207,
          3443424879,
          370717030,
          4247526661,
          2224018117,
          4143653529,
          4112773975,
          2788324899,
          2477274417,
          1456262402,
          2901442914,
          1517677493,
          1846949527,
          2295493580,
          3734397586,
          2176403920,
          1280348187,
          1908823572,
          3871786941,
          846861322,
          1172426758,
          3287448474,
          3383383037,
          1655181056,
          3139813346,
          901632758,
          1897031941,
          2986607138,
          3066810236,
          3447102507,
          1393639104,
          373351379,
          950779232,
          625454576,
          3124240540,
          4148612726,
          2007998917,
          544563296,
          2244738638,
          2330496472,
          2058025392,
          1291430526,
          424198748,
          50039436,
          29584100,
          3605783033,
          2429876329,
          2791104160,
          1057563949,
          3255363231,
          3075367218,
          3463963227,
          1469046755,
          985887462
        ])
      ];
      this.P = new Uint32Array([
        608135816,
        2242054355,
        320440878,
        57701188,
        2752067618,
        698298832,
        137296536,
        3964562569,
        1160258022,
        953160567,
        3193202383,
        887688300,
        3232508343,
        3380367581,
        1065670069,
        3041331479,
        2450970073,
        2306472731
      ]);
    }, "Blowfish");
    function F(S, x8, i) {
      return (S[0][x8[i + 3]] + S[1][x8[i + 2]] ^ S[2][x8[i + 1]]) + S[3][x8[i]];
    }
    __name(F, "F");
    Blowfish.prototype.encipher = function(x, x8) {
      if (x8 === void 0) {
        x8 = new Uint8Array(x.buffer);
        if (x.byteOffset !== 0)
          x8 = x8.subarray(x.byteOffset);
      }
      x[0] ^= this.P[0];
      for (var i = 1; i < 16; i += 2) {
        x[1] ^= F(this.S, x8, 0) ^ this.P[i];
        x[0] ^= F(this.S, x8, 4) ^ this.P[i + 1];
      }
      var t = x[0];
      x[0] = x[1] ^ this.P[17];
      x[1] = t;
    };
    Blowfish.prototype.decipher = function(x) {
      var x8 = new Uint8Array(x.buffer);
      if (x.byteOffset !== 0)
        x8 = x8.subarray(x.byteOffset);
      x[0] ^= this.P[17];
      for (var i = 16; i > 0; i -= 2) {
        x[1] ^= F(this.S, x8, 0) ^ this.P[i];
        x[0] ^= F(this.S, x8, 4) ^ this.P[i - 1];
      }
      var t = x[0];
      x[0] = x[1] ^ this.P[0];
      x[1] = t;
    };
    function stream2word(data, databytes) {
      var i, temp = 0;
      for (i = 0; i < 4; i++, BLF_J++) {
        if (BLF_J >= databytes) BLF_J = 0;
        temp = temp << 8 | data[BLF_J];
      }
      return temp;
    }
    __name(stream2word, "stream2word");
    Blowfish.prototype.expand0state = function(key2, keybytes) {
      var d = new Uint32Array(2), i, k;
      var d8 = new Uint8Array(d.buffer);
      for (i = 0, BLF_J = 0; i < 18; i++) {
        this.P[i] ^= stream2word(key2, keybytes);
      }
      BLF_J = 0;
      for (i = 0; i < 18; i += 2) {
        this.encipher(d, d8);
        this.P[i] = d[0];
        this.P[i + 1] = d[1];
      }
      for (i = 0; i < 4; i++) {
        for (k = 0; k < 256; k += 2) {
          this.encipher(d, d8);
          this.S[i][k] = d[0];
          this.S[i][k + 1] = d[1];
        }
      }
    };
    Blowfish.prototype.expandstate = function(data, databytes, key2, keybytes) {
      var d = new Uint32Array(2), i, k;
      for (i = 0, BLF_J = 0; i < 18; i++) {
        this.P[i] ^= stream2word(key2, keybytes);
      }
      for (i = 0, BLF_J = 0; i < 18; i += 2) {
        d[0] ^= stream2word(data, databytes);
        d[1] ^= stream2word(data, databytes);
        this.encipher(d);
        this.P[i] = d[0];
        this.P[i + 1] = d[1];
      }
      for (i = 0; i < 4; i++) {
        for (k = 0; k < 256; k += 2) {
          d[0] ^= stream2word(data, databytes);
          d[1] ^= stream2word(data, databytes);
          this.encipher(d);
          this.S[i][k] = d[0];
          this.S[i][k + 1] = d[1];
        }
      }
      BLF_J = 0;
    };
    Blowfish.prototype.enc = function(data, blocks) {
      for (var i = 0; i < blocks; i++) {
        this.encipher(data.subarray(i * 2));
      }
    };
    Blowfish.prototype.dec = function(data, blocks) {
      for (var i = 0; i < blocks; i++) {
        this.decipher(data.subarray(i * 2));
      }
    };
    var BCRYPT_BLOCKS = 8;
    var BCRYPT_HASHSIZE = 32;
    function bcrypt_hash(sha2pass, sha2salt, out) {
      var state = new Blowfish(), cdata = new Uint32Array(BCRYPT_BLOCKS), i, ciphertext = new Uint8Array([
        79,
        120,
        121,
        99,
        104,
        114,
        111,
        109,
        97,
        116,
        105,
        99,
        66,
        108,
        111,
        119,
        102,
        105,
        115,
        104,
        83,
        119,
        97,
        116,
        68,
        121,
        110,
        97,
        109,
        105,
        116,
        101
      ]);
      state.expandstate(sha2salt, 64, sha2pass, 64);
      for (i = 0; i < 64; i++) {
        state.expand0state(sha2salt, 64);
        state.expand0state(sha2pass, 64);
      }
      for (i = 0; i < BCRYPT_BLOCKS; i++)
        cdata[i] = stream2word(ciphertext, ciphertext.byteLength);
      for (i = 0; i < 64; i++)
        state.enc(cdata, cdata.byteLength / 8);
      for (i = 0; i < BCRYPT_BLOCKS; i++) {
        out[4 * i + 3] = cdata[i] >>> 24;
        out[4 * i + 2] = cdata[i] >>> 16;
        out[4 * i + 1] = cdata[i] >>> 8;
        out[4 * i + 0] = cdata[i];
      }
    }
    __name(bcrypt_hash, "bcrypt_hash");
    function bcrypt_pbkdf(pass, passlen, salt, saltlen, key2, keylen, rounds) {
      var sha2pass = new Uint8Array(64), sha2salt = new Uint8Array(64), out = new Uint8Array(BCRYPT_HASHSIZE), tmpout = new Uint8Array(BCRYPT_HASHSIZE), countsalt = new Uint8Array(saltlen + 4), i, j, amt, stride, dest, count, origkeylen = keylen;
      if (rounds < 1)
        return -1;
      if (passlen === 0 || saltlen === 0 || keylen === 0 || keylen > out.byteLength * out.byteLength || saltlen > 1 << 20)
        return -1;
      stride = Math.floor((keylen + out.byteLength - 1) / out.byteLength);
      amt = Math.floor((keylen + stride - 1) / stride);
      for (i = 0; i < saltlen; i++)
        countsalt[i] = salt[i];
      crypto_hash_sha512(sha2pass, pass, passlen);
      for (count = 1; keylen > 0; count++) {
        countsalt[saltlen + 0] = count >>> 24;
        countsalt[saltlen + 1] = count >>> 16;
        countsalt[saltlen + 2] = count >>> 8;
        countsalt[saltlen + 3] = count;
        crypto_hash_sha512(sha2salt, countsalt, saltlen + 4);
        bcrypt_hash(sha2pass, sha2salt, tmpout);
        for (i = out.byteLength; i--; )
          out[i] = tmpout[i];
        for (i = 1; i < rounds; i++) {
          crypto_hash_sha512(sha2salt, tmpout, tmpout.byteLength);
          bcrypt_hash(sha2pass, sha2salt, tmpout);
          for (j = 0; j < out.byteLength; j++)
            out[j] ^= tmpout[j];
        }
        amt = Math.min(amt, keylen);
        for (i = 0; i < amt; i++) {
          dest = i * stride + (count - 1);
          if (dest >= origkeylen)
            break;
          key2[dest] = out[i];
        }
        keylen -= i;
      }
      return 0;
    }
    __name(bcrypt_pbkdf, "bcrypt_pbkdf");
    module.exports = {
      BLOCKS: BCRYPT_BLOCKS,
      HASHSIZE: BCRYPT_HASHSIZE,
      hash: bcrypt_hash,
      pbkdf: bcrypt_pbkdf
    };
  }
});

// node_modules/ssh2/lib/protocol/constants.js
var require_constants = __commonJS({
  "node_modules/ssh2/lib/protocol/constants.js"(exports, module) {
    "use strict";
    var crypto2 = require_crypto();
    var cpuInfo;
    var { bindingAvailable, CIPHER_INFO, MAC_INFO } = require_crypto2();
    var eddsaSupported = (() => {
      if (typeof crypto2.sign === "function" && typeof crypto2.verify === "function") {
        const key2 = "-----BEGIN PRIVATE KEY-----\r\nMC4CAQAwBQYDK2VwBCIEIHKj+sVa9WcD/q2DJUJaf43Kptc8xYuUQA4bOFj9vC8T\r\n-----END PRIVATE KEY-----";
        const data = Buffer.from("a");
        let sig;
        let verified;
        try {
          sig = crypto2.sign(null, data, key2);
          verified = crypto2.verify(null, data, key2, sig);
        } catch {
        }
        return Buffer.isBuffer(sig) && sig.length === 64 && verified === true;
      }
      return false;
    })();
    var curve25519Supported = typeof crypto2.diffieHellman === "function" && typeof crypto2.generateKeyPairSync === "function" && typeof crypto2.createPublicKey === "function";
    var DEFAULT_KEX = [
      // https://tools.ietf.org/html/rfc5656#section-10.1
      "ecdh-sha2-nistp256",
      "ecdh-sha2-nistp384",
      "ecdh-sha2-nistp521",
      // https://tools.ietf.org/html/rfc4419#section-4
      "diffie-hellman-group-exchange-sha256",
      // https://tools.ietf.org/html/rfc8268
      "diffie-hellman-group14-sha256",
      "diffie-hellman-group15-sha512",
      "diffie-hellman-group16-sha512",
      "diffie-hellman-group17-sha512",
      "diffie-hellman-group18-sha512"
    ];
    if (curve25519Supported) {
      DEFAULT_KEX.unshift("curve25519-sha256");
      DEFAULT_KEX.unshift("curve25519-sha256@libssh.org");
    }
    var SUPPORTED_KEX = DEFAULT_KEX.concat([
      // https://tools.ietf.org/html/rfc4419#section-4
      "diffie-hellman-group-exchange-sha1",
      "diffie-hellman-group14-sha1",
      // REQUIRED
      "diffie-hellman-group1-sha1"
      // REQUIRED
    ]);
    var DEFAULT_SERVER_HOST_KEY = [
      "ecdsa-sha2-nistp256",
      "ecdsa-sha2-nistp384",
      "ecdsa-sha2-nistp521",
      "rsa-sha2-512",
      // RFC 8332
      "rsa-sha2-256",
      // RFC 8332
      "ssh-rsa"
    ];
    if (eddsaSupported)
      DEFAULT_SERVER_HOST_KEY.unshift("ssh-ed25519");
    var SUPPORTED_SERVER_HOST_KEY = DEFAULT_SERVER_HOST_KEY.concat([
      "ssh-dss"
    ]);
    var canUseCipher = (() => {
      const ciphers = crypto2.getCiphers();
      return (name) => ciphers.includes(CIPHER_INFO[name].sslName);
    })();
    var DEFAULT_CIPHER = [
      // http://tools.ietf.org/html/rfc5647
      "aes128-gcm@openssh.com",
      "aes256-gcm@openssh.com",
      // http://tools.ietf.org/html/rfc4344#section-4
      "aes128-ctr",
      "aes192-ctr",
      "aes256-ctr"
    ];
    if (cpuInfo && cpuInfo.flags && !cpuInfo.flags.aes) {
      if (bindingAvailable)
        DEFAULT_CIPHER.unshift("chacha20-poly1305@openssh.com");
      else
        DEFAULT_CIPHER.push("chacha20-poly1305@openssh.com");
    } else if (bindingAvailable && cpuInfo && cpuInfo.arch === "x86") {
      DEFAULT_CIPHER.splice(4, 0, "chacha20-poly1305@openssh.com");
    } else {
      DEFAULT_CIPHER.push("chacha20-poly1305@openssh.com");
    }
    DEFAULT_CIPHER = DEFAULT_CIPHER.filter(canUseCipher);
    var SUPPORTED_CIPHER = DEFAULT_CIPHER.concat([
      "aes256-cbc",
      "aes192-cbc",
      "aes128-cbc",
      "blowfish-cbc",
      "3des-cbc",
      "aes128-gcm",
      "aes256-gcm",
      // http://tools.ietf.org/html/rfc4345#section-4:
      "arcfour256",
      "arcfour128",
      "cast128-cbc",
      "arcfour"
    ].filter(canUseCipher));
    var canUseMAC = (() => {
      const hashes = crypto2.getHashes();
      return (name) => hashes.includes(MAC_INFO[name].sslName);
    })();
    var DEFAULT_MAC = [
      "hmac-sha2-256-etm@openssh.com",
      "hmac-sha2-512-etm@openssh.com",
      "hmac-sha1-etm@openssh.com",
      "hmac-sha2-256",
      "hmac-sha2-512",
      "hmac-sha1"
    ].filter(canUseMAC);
    var SUPPORTED_MAC = DEFAULT_MAC.concat([
      "hmac-md5",
      "hmac-sha2-256-96",
      // first 96 bits of HMAC-SHA256
      "hmac-sha2-512-96",
      // first 96 bits of HMAC-SHA512
      "hmac-ripemd160",
      "hmac-sha1-96",
      // first 96 bits of HMAC-SHA1
      "hmac-md5-96"
      // first 96 bits of HMAC-MD5
    ].filter(canUseMAC));
    var DEFAULT_COMPRESSION = [
      "none",
      "zlib@openssh.com",
      // ZLIB (LZ77) compression, except
      // compression/decompression does not start until after
      // successful user authentication
      "zlib"
      // ZLIB (LZ77) compression
    ];
    var SUPPORTED_COMPRESSION = DEFAULT_COMPRESSION.concat([]);
    var COMPAT = {
      BAD_DHGEX: 1 << 0,
      OLD_EXIT: 1 << 1,
      DYN_RPORT_BUG: 1 << 2,
      BUG_DHGEX_LARGE: 1 << 3,
      IMPLY_RSA_SHA2_SIGALGS: 1 << 4
    };
    module.exports = {
      MESSAGE: {
        // Transport layer protocol -- generic (1-19)
        DISCONNECT: 1,
        IGNORE: 2,
        UNIMPLEMENTED: 3,
        DEBUG: 4,
        SERVICE_REQUEST: 5,
        SERVICE_ACCEPT: 6,
        EXT_INFO: 7,
        // RFC 8308
        // Transport layer protocol -- algorithm negotiation (20-29)
        KEXINIT: 20,
        NEWKEYS: 21,
        // Transport layer protocol -- key exchange method-specific (30-49)
        KEXDH_INIT: 30,
        KEXDH_REPLY: 31,
        KEXDH_GEX_GROUP: 31,
        KEXDH_GEX_INIT: 32,
        KEXDH_GEX_REPLY: 33,
        KEXDH_GEX_REQUEST: 34,
        KEXECDH_INIT: 30,
        KEXECDH_REPLY: 31,
        // User auth protocol -- generic (50-59)
        USERAUTH_REQUEST: 50,
        USERAUTH_FAILURE: 51,
        USERAUTH_SUCCESS: 52,
        USERAUTH_BANNER: 53,
        // User auth protocol -- user auth method-specific (60-79)
        USERAUTH_PASSWD_CHANGEREQ: 60,
        USERAUTH_PK_OK: 60,
        USERAUTH_INFO_REQUEST: 60,
        USERAUTH_INFO_RESPONSE: 61,
        // Connection protocol -- generic (80-89)
        GLOBAL_REQUEST: 80,
        REQUEST_SUCCESS: 81,
        REQUEST_FAILURE: 82,
        // Connection protocol -- channel-related (90-127)
        CHANNEL_OPEN: 90,
        CHANNEL_OPEN_CONFIRMATION: 91,
        CHANNEL_OPEN_FAILURE: 92,
        CHANNEL_WINDOW_ADJUST: 93,
        CHANNEL_DATA: 94,
        CHANNEL_EXTENDED_DATA: 95,
        CHANNEL_EOF: 96,
        CHANNEL_CLOSE: 97,
        CHANNEL_REQUEST: 98,
        CHANNEL_SUCCESS: 99,
        CHANNEL_FAILURE: 100
        // Reserved for client protocols (128-191)
        // Local extensions (192-155)
      },
      DISCONNECT_REASON: {
        HOST_NOT_ALLOWED_TO_CONNECT: 1,
        PROTOCOL_ERROR: 2,
        KEY_EXCHANGE_FAILED: 3,
        RESERVED: 4,
        MAC_ERROR: 5,
        COMPRESSION_ERROR: 6,
        SERVICE_NOT_AVAILABLE: 7,
        PROTOCOL_VERSION_NOT_SUPPORTED: 8,
        HOST_KEY_NOT_VERIFIABLE: 9,
        CONNECTION_LOST: 10,
        BY_APPLICATION: 11,
        TOO_MANY_CONNECTIONS: 12,
        AUTH_CANCELED_BY_USER: 13,
        NO_MORE_AUTH_METHODS_AVAILABLE: 14,
        ILLEGAL_USER_NAME: 15
      },
      DISCONNECT_REASON_STR: void 0,
      CHANNEL_OPEN_FAILURE: {
        ADMINISTRATIVELY_PROHIBITED: 1,
        CONNECT_FAILED: 2,
        UNKNOWN_CHANNEL_TYPE: 3,
        RESOURCE_SHORTAGE: 4
      },
      TERMINAL_MODE: {
        TTY_OP_END: 0,
        // Indicates end of options.
        VINTR: 1,
        // Interrupt character; 255 if none. Similarly for the
        //  other characters.  Not all of these characters are
        //  supported on all systems.
        VQUIT: 2,
        // The quit character (sends SIGQUIT signal on POSIX
        //  systems).
        VERASE: 3,
        // Erase the character to left of the cursor.
        VKILL: 4,
        // Kill the current input line.
        VEOF: 5,
        // End-of-file character (sends EOF from the
        //  terminal).
        VEOL: 6,
        // End-of-line character in addition to carriage
        //  return and/or linefeed.
        VEOL2: 7,
        // Additional end-of-line character.
        VSTART: 8,
        // Continues paused output (normally control-Q).
        VSTOP: 9,
        // Pauses output (normally control-S).
        VSUSP: 10,
        // Suspends the current program.
        VDSUSP: 11,
        // Another suspend character.
        VREPRINT: 12,
        // Reprints the current input line.
        VWERASE: 13,
        // Erases a word left of cursor.
        VLNEXT: 14,
        // Enter the next character typed literally, even if
        //  it is a special character
        VFLUSH: 15,
        // Character to flush output.
        VSWTCH: 16,
        // Switch to a different shell layer.
        VSTATUS: 17,
        // Prints system status line (load, command, pid,
        //  etc).
        VDISCARD: 18,
        // Toggles the flushing of terminal output.
        IGNPAR: 30,
        // The ignore parity flag.  The parameter SHOULD be 0
        //  if this flag is FALSE, and 1 if it is TRUE.
        PARMRK: 31,
        // Mark parity and framing errors.
        INPCK: 32,
        // Enable checking of parity errors.
        ISTRIP: 33,
        // Strip 8th bit off characters.
        INLCR: 34,
        // Map NL into CR on input.
        IGNCR: 35,
        // Ignore CR on input.
        ICRNL: 36,
        // Map CR to NL on input.
        IUCLC: 37,
        // Translate uppercase characters to lowercase.
        IXON: 38,
        // Enable output flow control.
        IXANY: 39,
        // Any char will restart after stop.
        IXOFF: 40,
        // Enable input flow control.
        IMAXBEL: 41,
        // Ring bell on input queue full.
        ISIG: 50,
        // Enable signals INTR, QUIT, [D]SUSP.
        ICANON: 51,
        // Canonicalize input lines.
        XCASE: 52,
        // Enable input and output of uppercase characters by
        //  preceding their lowercase equivalents with "\".
        ECHO: 53,
        // Enable echoing.
        ECHOE: 54,
        // Visually erase chars.
        ECHOK: 55,
        // Kill character discards current line.
        ECHONL: 56,
        // Echo NL even if ECHO is off.
        NOFLSH: 57,
        // Don't flush after interrupt.
        TOSTOP: 58,
        // Stop background jobs from output.
        IEXTEN: 59,
        // Enable extensions.
        ECHOCTL: 60,
        // Echo control characters as ^(Char).
        ECHOKE: 61,
        // Visual erase for line kill.
        PENDIN: 62,
        // Retype pending input.
        OPOST: 70,
        // Enable output processing.
        OLCUC: 71,
        // Convert lowercase to uppercase.
        ONLCR: 72,
        // Map NL to CR-NL.
        OCRNL: 73,
        // Translate carriage return to newline (output).
        ONOCR: 74,
        // Translate newline to carriage return-newline
        //  (output).
        ONLRET: 75,
        // Newline performs a carriage return (output).
        CS7: 90,
        // 7 bit mode.
        CS8: 91,
        // 8 bit mode.
        PARENB: 92,
        // Parity enable.
        PARODD: 93,
        // Odd parity, else even.
        TTY_OP_ISPEED: 128,
        // Specifies the input baud rate in bits per second.
        TTY_OP_OSPEED: 129
        // Specifies the output baud rate in bits per second.
      },
      CHANNEL_EXTENDED_DATATYPE: {
        STDERR: 1
      },
      SIGNALS: [
        "ABRT",
        "ALRM",
        "FPE",
        "HUP",
        "ILL",
        "INT",
        "QUIT",
        "SEGV",
        "TERM",
        "USR1",
        "USR2",
        "KILL",
        "PIPE"
      ].reduce((cur, val) => ({ ...cur, [val]: 1 }), {}),
      COMPAT,
      COMPAT_CHECKS: [
        ["Cisco-1.25", COMPAT.BAD_DHGEX],
        [/^Cisco-1[.]/, COMPAT.BUG_DHGEX_LARGE],
        [/^[0-9.]+$/, COMPAT.OLD_EXIT],
        // old SSH.com implementations
        [/^OpenSSH_5[.][0-9]+/, COMPAT.DYN_RPORT_BUG],
        [/^OpenSSH_7[.]4/, COMPAT.IMPLY_RSA_SHA2_SIGALGS]
      ],
      // KEX proposal-related
      DEFAULT_KEX,
      SUPPORTED_KEX,
      DEFAULT_SERVER_HOST_KEY,
      SUPPORTED_SERVER_HOST_KEY,
      DEFAULT_CIPHER,
      SUPPORTED_CIPHER,
      DEFAULT_MAC,
      SUPPORTED_MAC,
      DEFAULT_COMPRESSION,
      SUPPORTED_COMPRESSION,
      curve25519Supported,
      eddsaSupported
    };
    module.exports.DISCONNECT_REASON_BY_VALUE = Array.from(Object.entries(module.exports.DISCONNECT_REASON)).reduce((obj, [key2, value]) => ({ ...obj, [value]: key2 }), {});
  }
});

// node_modules/ssh2/lib/protocol/utils.js
var require_utils = __commonJS({
  "node_modules/ssh2/lib/protocol/utils.js"(exports, module) {
    "use strict";
    var Ber = require_lib().Ber;
    var DISCONNECT_REASON;
    var FastBuffer = Buffer[Symbol.species];
    var TypedArrayFill = Object.getPrototypeOf(Uint8Array.prototype).fill;
    function readUInt32BE(buf, offset) {
      return buf[offset++] * 16777216 + buf[offset++] * 65536 + buf[offset++] * 256 + buf[offset];
    }
    __name(readUInt32BE, "readUInt32BE");
    function bufferCopy(src, dest, srcStart, srcEnd, destStart) {
      if (!destStart)
        destStart = 0;
      if (srcEnd > src.length)
        srcEnd = src.length;
      let nb = srcEnd - srcStart;
      const destLeft = dest.length - destStart;
      if (nb > destLeft)
        nb = destLeft;
      dest.set(
        new Uint8Array(src.buffer, src.byteOffset + srcStart, nb),
        destStart
      );
      return nb;
    }
    __name(bufferCopy, "bufferCopy");
    function bufferSlice(buf, start, end) {
      if (end === void 0)
        end = buf.length;
      return new FastBuffer(buf.buffer, buf.byteOffset + start, end - start);
    }
    __name(bufferSlice, "bufferSlice");
    function makeBufferParser() {
      let pos = 0;
      let buffer;
      const self2 = {
        init: /* @__PURE__ */ __name((buf, start) => {
          buffer = buf;
          pos = typeof start === "number" ? start : 0;
        }, "init"),
        pos: /* @__PURE__ */ __name(() => pos, "pos"),
        length: /* @__PURE__ */ __name(() => buffer ? buffer.length : 0, "length"),
        avail: /* @__PURE__ */ __name(() => buffer && pos < buffer.length ? buffer.length - pos : 0, "avail"),
        clear: /* @__PURE__ */ __name(() => {
          buffer = void 0;
        }, "clear"),
        readUInt32BE: /* @__PURE__ */ __name(() => {
          if (!buffer || pos + 3 >= buffer.length)
            return;
          return buffer[pos++] * 16777216 + buffer[pos++] * 65536 + buffer[pos++] * 256 + buffer[pos++];
        }, "readUInt32BE"),
        readUInt64BE: /* @__PURE__ */ __name((behavior) => {
          if (!buffer || pos + 7 >= buffer.length)
            return;
          switch (behavior) {
            case "always":
              return BigInt(`0x${buffer.hexSlice(pos, pos += 8)}`);
            case "maybe":
              if (buffer[pos] > 31)
                return BigInt(`0x${buffer.hexSlice(pos, pos += 8)}`);
            // FALLTHROUGH
            default:
              return buffer[pos++] * 72057594037927940 + buffer[pos++] * 281474976710656 + buffer[pos++] * 1099511627776 + buffer[pos++] * 4294967296 + buffer[pos++] * 16777216 + buffer[pos++] * 65536 + buffer[pos++] * 256 + buffer[pos++];
          }
        }, "readUInt64BE"),
        skip: /* @__PURE__ */ __name((n) => {
          if (buffer && n > 0)
            pos += n;
        }, "skip"),
        skipString: /* @__PURE__ */ __name(() => {
          const len = self2.readUInt32BE();
          if (len === void 0)
            return;
          pos += len;
          return pos <= buffer.length ? len : void 0;
        }, "skipString"),
        readByte: /* @__PURE__ */ __name(() => {
          if (buffer && pos < buffer.length)
            return buffer[pos++];
        }, "readByte"),
        readBool: /* @__PURE__ */ __name(() => {
          if (buffer && pos < buffer.length)
            return !!buffer[pos++];
        }, "readBool"),
        readList: /* @__PURE__ */ __name(() => {
          const list = self2.readString(true);
          if (list === void 0)
            return;
          return list ? list.split(",") : [];
        }, "readList"),
        readString: /* @__PURE__ */ __name((dest, maxLen) => {
          if (typeof dest === "number") {
            maxLen = dest;
            dest = void 0;
          }
          const len = self2.readUInt32BE();
          if (len === void 0)
            return;
          if (buffer.length - pos < len || typeof maxLen === "number" && len > maxLen) {
            return;
          }
          if (dest) {
            if (Buffer.isBuffer(dest))
              return bufferCopy(buffer, dest, pos, pos += len);
            return buffer.utf8Slice(pos, pos += len);
          }
          return bufferSlice(buffer, pos, pos += len);
        }, "readString"),
        readRaw: /* @__PURE__ */ __name((len) => {
          if (!buffer)
            return;
          if (typeof len !== "number")
            return bufferSlice(buffer, pos, pos += buffer.length - pos);
          if (buffer.length - pos >= len)
            return bufferSlice(buffer, pos, pos += len);
        }, "readRaw")
      };
      return self2;
    }
    __name(makeBufferParser, "makeBufferParser");
    function makeError(msg, level, fatal) {
      const err = new Error(msg);
      if (typeof level === "boolean") {
        fatal = level;
        err.level = "protocol";
      } else {
        err.level = level || "protocol";
      }
      err.fatal = !!fatal;
      return err;
    }
    __name(makeError, "makeError");
    function writeUInt32BE(buf, value, offset) {
      buf[offset++] = value >>> 24;
      buf[offset++] = value >>> 16;
      buf[offset++] = value >>> 8;
      buf[offset++] = value;
      return offset;
    }
    __name(writeUInt32BE, "writeUInt32BE");
    var utilBufferParser = makeBufferParser();
    module.exports = {
      bufferCopy,
      bufferSlice,
      FastBuffer,
      bufferFill: /* @__PURE__ */ __name((buf, value, start, end) => {
        return TypedArrayFill.call(buf, value, start, end);
      }, "bufferFill"),
      makeError,
      doFatalError: /* @__PURE__ */ __name((protocol, msg, level, reason) => {
        let err;
        if (DISCONNECT_REASON === void 0)
          ({ DISCONNECT_REASON } = require_constants());
        if (msg instanceof Error) {
          err = msg;
          if (typeof level !== "number")
            reason = DISCONNECT_REASON.PROTOCOL_ERROR;
          else
            reason = level;
        } else {
          err = makeError(msg, level, true);
        }
        if (typeof reason !== "number")
          reason = DISCONNECT_REASON.PROTOCOL_ERROR;
        protocol.disconnect(reason);
        protocol._destruct();
        protocol._onError(err);
        return Infinity;
      }, "doFatalError"),
      readUInt32BE,
      writeUInt32BE,
      writeUInt32LE: /* @__PURE__ */ __name((buf, value, offset) => {
        buf[offset++] = value;
        buf[offset++] = value >>> 8;
        buf[offset++] = value >>> 16;
        buf[offset++] = value >>> 24;
        return offset;
      }, "writeUInt32LE"),
      makeBufferParser,
      bufferParser: makeBufferParser(),
      readString: /* @__PURE__ */ __name((buffer, start, dest, maxLen) => {
        if (typeof dest === "number") {
          maxLen = dest;
          dest = void 0;
        }
        if (start === void 0)
          start = 0;
        const left = buffer.length - start;
        if (start < 0 || start >= buffer.length || left < 4)
          return;
        const len = readUInt32BE(buffer, start);
        if (left < 4 + len || typeof maxLen === "number" && len > maxLen)
          return;
        start += 4;
        const end = start + len;
        buffer._pos = end;
        if (dest) {
          if (Buffer.isBuffer(dest))
            return bufferCopy(buffer, dest, start, end);
          return buffer.utf8Slice(start, end);
        }
        return bufferSlice(buffer, start, end);
      }, "readString"),
      sigSSHToASN1: /* @__PURE__ */ __name((sig, type) => {
        switch (type) {
          case "ssh-dss": {
            if (sig.length > 40)
              return sig;
            const asnWriter = new Ber.Writer();
            asnWriter.startSequence();
            let r = sig.slice(0, 20);
            let s = sig.slice(20);
            if (r[0] & 128) {
              const rNew = Buffer.allocUnsafe(21);
              rNew[0] = 0;
              r.copy(rNew, 1);
              r = rNew;
            } else if (r[0] === 0 && !(r[1] & 128)) {
              r = r.slice(1);
            }
            if (s[0] & 128) {
              const sNew = Buffer.allocUnsafe(21);
              sNew[0] = 0;
              s.copy(sNew, 1);
              s = sNew;
            } else if (s[0] === 0 && !(s[1] & 128)) {
              s = s.slice(1);
            }
            asnWriter.writeBuffer(r, Ber.Integer);
            asnWriter.writeBuffer(s, Ber.Integer);
            asnWriter.endSequence();
            return asnWriter.buffer;
          }
          case "ecdsa-sha2-nistp256":
          case "ecdsa-sha2-nistp384":
          case "ecdsa-sha2-nistp521": {
            utilBufferParser.init(sig, 0);
            const r = utilBufferParser.readString();
            const s = utilBufferParser.readString();
            utilBufferParser.clear();
            if (r === void 0 || s === void 0)
              return;
            const asnWriter = new Ber.Writer();
            asnWriter.startSequence();
            asnWriter.writeBuffer(r, Ber.Integer);
            asnWriter.writeBuffer(s, Ber.Integer);
            asnWriter.endSequence();
            return asnWriter.buffer;
          }
          default:
            return sig;
        }
      }, "sigSSHToASN1"),
      convertSignature: /* @__PURE__ */ __name((signature, keyType) => {
        switch (keyType) {
          case "ssh-dss": {
            if (signature.length <= 40)
              return signature;
            const asnReader = new Ber.Reader(signature);
            asnReader.readSequence();
            let r = asnReader.readString(Ber.Integer, true);
            let s = asnReader.readString(Ber.Integer, true);
            let rOffset = 0;
            let sOffset = 0;
            if (r.length < 20) {
              const rNew = Buffer.allocUnsafe(20);
              rNew.set(r, 1);
              r = rNew;
              r[0] = 0;
            }
            if (s.length < 20) {
              const sNew = Buffer.allocUnsafe(20);
              sNew.set(s, 1);
              s = sNew;
              s[0] = 0;
            }
            if (r.length > 20 && r[0] === 0)
              rOffset = 1;
            if (s.length > 20 && s[0] === 0)
              sOffset = 1;
            const newSig = Buffer.allocUnsafe(r.length - rOffset + (s.length - sOffset));
            bufferCopy(r, newSig, rOffset, r.length, 0);
            bufferCopy(s, newSig, sOffset, s.length, r.length - rOffset);
            return newSig;
          }
          case "ecdsa-sha2-nistp256":
          case "ecdsa-sha2-nistp384":
          case "ecdsa-sha2-nistp521": {
            if (signature[0] === 0)
              return signature;
            const asnReader = new Ber.Reader(signature);
            asnReader.readSequence();
            const r = asnReader.readString(Ber.Integer, true);
            const s = asnReader.readString(Ber.Integer, true);
            if (r === null || s === null)
              return;
            const newSig = Buffer.allocUnsafe(4 + r.length + 4 + s.length);
            writeUInt32BE(newSig, r.length, 0);
            newSig.set(r, 4);
            writeUInt32BE(newSig, s.length, 4 + r.length);
            newSig.set(s, 4 + 4 + r.length);
            return newSig;
          }
        }
        return signature;
      }, "convertSignature"),
      sendPacket: /* @__PURE__ */ __name((proto, packet, bypass) => {
        if (!bypass && proto._kexinit !== void 0) {
          if (proto._queue === void 0)
            proto._queue = [];
          proto._queue.push(packet);
          proto._debug && proto._debug("Outbound: ... packet queued");
          return false;
        }
        proto._cipher.encrypt(packet);
        return true;
      }, "sendPacket")
    };
  }
});

// node_modules/ssh2/lib/protocol/crypto.js
var require_crypto2 = __commonJS({
  "node_modules/ssh2/lib/protocol/crypto.js"(exports, module) {
    "use strict";
    var {
      createCipheriv,
      createDecipheriv,
      createHmac,
      randomFillSync,
      timingSafeEqual
    } = require_crypto();
    var { readUInt32BE, writeUInt32BE } = require_utils();
    var FastBuffer = Buffer[Symbol.species];
    var MAX_SEQNO = 2 ** 32 - 1;
    var EMPTY_BUFFER = Buffer.alloc(0);
    var BUF_INT = Buffer.alloc(4);
    var DISCARD_CACHE = /* @__PURE__ */ new Map();
    var MAX_PACKET_SIZE = 35e3;
    var binding;
    var AESGCMCipher;
    var ChaChaPolyCipher;
    var GenericCipher;
    var AESGCMDecipher;
    var ChaChaPolyDecipher;
    var GenericDecipher;
    var CIPHER_STREAM = 1 << 0;
    var CIPHER_INFO = (() => {
      function info(sslName, blockLen, keyLen, ivLen, authLen, discardLen, flags) {
        return {
          sslName,
          blockLen,
          keyLen,
          ivLen: ivLen !== 0 || flags & CIPHER_STREAM ? ivLen : blockLen,
          authLen,
          discardLen,
          stream: !!(flags & CIPHER_STREAM)
        };
      }
      __name(info, "info");
      return {
        "chacha20-poly1305@openssh.com": info("chacha20", 8, 64, 0, 16, 0, CIPHER_STREAM),
        "aes128-gcm": info("aes-128-gcm", 16, 16, 12, 16, 0, CIPHER_STREAM),
        "aes256-gcm": info("aes-256-gcm", 16, 32, 12, 16, 0, CIPHER_STREAM),
        "aes128-gcm@openssh.com": info("aes-128-gcm", 16, 16, 12, 16, 0, CIPHER_STREAM),
        "aes256-gcm@openssh.com": info("aes-256-gcm", 16, 32, 12, 16, 0, CIPHER_STREAM),
        "aes128-cbc": info("aes-128-cbc", 16, 16, 0, 0, 0, 0),
        "aes192-cbc": info("aes-192-cbc", 16, 24, 0, 0, 0, 0),
        "aes256-cbc": info("aes-256-cbc", 16, 32, 0, 0, 0, 0),
        "rijndael-cbc@lysator.liu.se": info("aes-256-cbc", 16, 32, 0, 0, 0, 0),
        "3des-cbc": info("des-ede3-cbc", 8, 24, 0, 0, 0, 0),
        "blowfish-cbc": info("bf-cbc", 8, 16, 0, 0, 0, 0),
        "idea-cbc": info("idea-cbc", 8, 16, 0, 0, 0, 0),
        "cast128-cbc": info("cast-cbc", 8, 16, 0, 0, 0, 0),
        "aes128-ctr": info("aes-128-ctr", 16, 16, 16, 0, 0, CIPHER_STREAM),
        "aes192-ctr": info("aes-192-ctr", 16, 24, 16, 0, 0, CIPHER_STREAM),
        "aes256-ctr": info("aes-256-ctr", 16, 32, 16, 0, 0, CIPHER_STREAM),
        "3des-ctr": info("des-ede3", 8, 24, 8, 0, 0, CIPHER_STREAM),
        "blowfish-ctr": info("bf-ecb", 8, 16, 8, 0, 0, CIPHER_STREAM),
        "cast128-ctr": info("cast5-ecb", 8, 16, 8, 0, 0, CIPHER_STREAM),
        /* The "arcfour128" algorithm is the RC4 cipher, as described in
               [SCHNEIER], using a 128-bit key.  The first 1536 bytes of keystream
               generated by the cipher MUST be discarded, and the first byte of the
               first encrypted packet MUST be encrypted using the 1537th byte of
               keystream.
        
               -- http://tools.ietf.org/html/rfc4345#section-4 */
        "arcfour": info("rc4", 8, 16, 0, 0, 1536, CIPHER_STREAM),
        "arcfour128": info("rc4", 8, 16, 0, 0, 1536, CIPHER_STREAM),
        "arcfour256": info("rc4", 8, 32, 0, 0, 1536, CIPHER_STREAM),
        "arcfour512": info("rc4", 8, 64, 0, 0, 1536, CIPHER_STREAM)
      };
    })();
    var MAC_INFO = (() => {
      function info(sslName, len, actualLen, isETM) {
        return {
          sslName,
          len,
          actualLen,
          isETM
        };
      }
      __name(info, "info");
      return {
        "hmac-md5": info("md5", 16, 16, false),
        "hmac-md5-96": info("md5", 16, 12, false),
        "hmac-ripemd160": info("ripemd160", 20, 20, false),
        "hmac-sha1": info("sha1", 20, 20, false),
        "hmac-sha1-etm@openssh.com": info("sha1", 20, 20, true),
        "hmac-sha1-96": info("sha1", 20, 12, false),
        "hmac-sha2-256": info("sha256", 32, 32, false),
        "hmac-sha2-256-etm@openssh.com": info("sha256", 32, 32, true),
        "hmac-sha2-256-96": info("sha256", 32, 12, false),
        "hmac-sha2-512": info("sha512", 64, 64, false),
        "hmac-sha2-512-etm@openssh.com": info("sha512", 64, 64, true),
        "hmac-sha2-512-96": info("sha512", 64, 12, false)
      };
    })();
    var NullCipher = class {
      static {
        __name(this, "NullCipher");
      }
      constructor(seqno, onWrite) {
        this.outSeqno = seqno;
        this._onWrite = onWrite;
        this._dead = false;
      }
      free() {
        this._dead = true;
      }
      allocPacket(payloadLen) {
        let pktLen = 4 + 1 + payloadLen;
        let padLen = 8 - (pktLen & 8 - 1);
        if (padLen < 4)
          padLen += 8;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(pktLen);
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        this._onWrite(packet);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var POLY1305_ZEROS = Buffer.alloc(32);
    var POLY1305_OUT_COMPUTE = Buffer.alloc(16);
    var POLY1305_WASM_MODULE;
    var POLY1305_RESULT_MALLOC;
    var poly1305_auth;
    var ChaChaPolyCipherNative = class {
      static {
        __name(this, "ChaChaPolyCipherNative");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._encKeyMain = enc3.cipherKey.slice(0, 32);
        this._encKeyPktLen = enc3.cipherKey.slice(32);
        this._dead = false;
      }
      free() {
        this._dead = true;
      }
      allocPacket(payloadLen) {
        let pktLen = 4 + 1 + payloadLen;
        let padLen = 8 - (pktLen - 4 & 8 - 1);
        if (padLen < 4)
          padLen += 8;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(pktLen);
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        POLY1305_OUT_COMPUTE[0] = 0;
        writeUInt32BE(POLY1305_OUT_COMPUTE, this.outSeqno, 12);
        const polyKey = createCipheriv("chacha20", this._encKeyMain, POLY1305_OUT_COMPUTE).update(POLY1305_ZEROS);
        const pktLenEnc = createCipheriv("chacha20", this._encKeyPktLen, POLY1305_OUT_COMPUTE).update(packet.slice(0, 4));
        this._onWrite(pktLenEnc);
        POLY1305_OUT_COMPUTE[0] = 1;
        const payloadEnc = createCipheriv("chacha20", this._encKeyMain, POLY1305_OUT_COMPUTE).update(packet.slice(4));
        this._onWrite(payloadEnc);
        poly1305_auth(
          POLY1305_RESULT_MALLOC,
          pktLenEnc,
          pktLenEnc.length,
          payloadEnc,
          payloadEnc.length,
          polyKey
        );
        const mac = Buffer.allocUnsafe(16);
        mac.set(
          new Uint8Array(
            POLY1305_WASM_MODULE.HEAPU8.buffer,
            POLY1305_RESULT_MALLOC,
            16
          ),
          0
        );
        this._onWrite(mac);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var ChaChaPolyCipherBinding = class {
      static {
        __name(this, "ChaChaPolyCipherBinding");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._instance = new ChaChaPolyCipher(enc3.cipherKey);
        this._dead = false;
      }
      free() {
        this._dead = true;
        this._instance.free();
      }
      allocPacket(payloadLen) {
        let pktLen = 4 + 1 + payloadLen;
        let padLen = 8 - (pktLen - 4 & 8 - 1);
        if (padLen < 4)
          padLen += 8;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(
          pktLen + 16
          /* MAC */
        );
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        this._instance.encrypt(packet, this.outSeqno);
        this._onWrite(packet);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var AESGCMCipherNative = class {
      static {
        __name(this, "AESGCMCipherNative");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._encSSLName = enc3.cipherInfo.sslName;
        this._encKey = enc3.cipherKey;
        this._encIV = enc3.cipherIV;
        this._dead = false;
      }
      free() {
        this._dead = true;
      }
      allocPacket(payloadLen) {
        let pktLen = 4 + 1 + payloadLen;
        let padLen = 16 - (pktLen - 4 & 16 - 1);
        if (padLen < 4)
          padLen += 16;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(pktLen);
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        const cipher = createCipheriv(this._encSSLName, this._encKey, this._encIV);
        cipher.setAutoPadding(false);
        const lenData = packet.slice(0, 4);
        cipher.setAAD(lenData);
        this._onWrite(lenData);
        const encrypted = cipher.update(packet.slice(4));
        this._onWrite(encrypted);
        const final = cipher.final();
        if (final.length)
          this._onWrite(final);
        const tag = cipher.getAuthTag();
        this._onWrite(tag);
        ivIncrement(this._encIV);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var AESGCMCipherBinding = class {
      static {
        __name(this, "AESGCMCipherBinding");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._instance = new AESGCMCipher(
          enc3.cipherInfo.sslName,
          enc3.cipherKey,
          enc3.cipherIV
        );
        this._dead = false;
      }
      free() {
        this._dead = true;
        this._instance.free();
      }
      allocPacket(payloadLen) {
        let pktLen = 4 + 1 + payloadLen;
        let padLen = 16 - (pktLen - 4 & 16 - 1);
        if (padLen < 4)
          padLen += 16;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(
          pktLen + 16
          /* authTag */
        );
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        this._instance.encrypt(packet);
        this._onWrite(packet);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var GenericCipherNative = class {
      static {
        __name(this, "GenericCipherNative");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._encBlockLen = enc3.cipherInfo.blockLen;
        this._cipherInstance = createCipheriv(
          enc3.cipherInfo.sslName,
          enc3.cipherKey,
          enc3.cipherIV
        );
        this._macSSLName = enc3.macInfo.sslName;
        this._macKey = enc3.macKey;
        this._macActualLen = enc3.macInfo.actualLen;
        this._macETM = enc3.macInfo.isETM;
        this._aadLen = this._macETM ? 4 : 0;
        this._dead = false;
        const discardLen = enc3.cipherInfo.discardLen;
        if (discardLen) {
          let discard = DISCARD_CACHE.get(discardLen);
          if (discard === void 0) {
            discard = Buffer.alloc(discardLen);
            DISCARD_CACHE.set(discardLen, discard);
          }
          this._cipherInstance.update(discard);
        }
      }
      free() {
        this._dead = true;
      }
      allocPacket(payloadLen) {
        const blockLen = this._encBlockLen;
        let pktLen = 4 + 1 + payloadLen;
        let padLen = blockLen - (pktLen - this._aadLen & blockLen - 1);
        if (padLen < 4)
          padLen += blockLen;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(pktLen);
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        let mac;
        if (this._macETM) {
          const lenBytes = new Uint8Array(packet.buffer, packet.byteOffset, 4);
          const encrypted = this._cipherInstance.update(
            new Uint8Array(
              packet.buffer,
              packet.byteOffset + 4,
              packet.length - 4
            )
          );
          this._onWrite(lenBytes);
          this._onWrite(encrypted);
          mac = createHmac(this._macSSLName, this._macKey);
          writeUInt32BE(BUF_INT, this.outSeqno, 0);
          mac.update(BUF_INT);
          mac.update(lenBytes);
          mac.update(encrypted);
        } else {
          const encrypted = this._cipherInstance.update(packet);
          this._onWrite(encrypted);
          mac = createHmac(this._macSSLName, this._macKey);
          writeUInt32BE(BUF_INT, this.outSeqno, 0);
          mac.update(BUF_INT);
          mac.update(packet);
        }
        let digest = mac.digest();
        if (digest.length > this._macActualLen)
          digest = digest.slice(0, this._macActualLen);
        this._onWrite(digest);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var GenericCipherBinding = class {
      static {
        __name(this, "GenericCipherBinding");
      }
      constructor(config) {
        const enc3 = config.outbound;
        this.outSeqno = enc3.seqno;
        this._onWrite = enc3.onWrite;
        this._encBlockLen = enc3.cipherInfo.blockLen;
        this._macLen = enc3.macInfo.len;
        this._macActualLen = enc3.macInfo.actualLen;
        this._aadLen = enc3.macInfo.isETM ? 4 : 0;
        this._instance = new GenericCipher(
          enc3.cipherInfo.sslName,
          enc3.cipherKey,
          enc3.cipherIV,
          enc3.macInfo.sslName,
          enc3.macKey,
          enc3.macInfo.isETM
        );
        this._dead = false;
      }
      free() {
        this._dead = true;
        this._instance.free();
      }
      allocPacket(payloadLen) {
        const blockLen = this._encBlockLen;
        let pktLen = 4 + 1 + payloadLen;
        let padLen = blockLen - (pktLen - this._aadLen & blockLen - 1);
        if (padLen < 4)
          padLen += blockLen;
        pktLen += padLen;
        const packet = Buffer.allocUnsafe(pktLen + this._macLen);
        writeUInt32BE(packet, pktLen - 4, 0);
        packet[4] = padLen;
        randomFillSync(packet, 5 + payloadLen, padLen);
        return packet;
      }
      encrypt(packet) {
        if (this._dead)
          return;
        this._instance.encrypt(packet, this.outSeqno);
        if (this._macActualLen < this._macLen) {
          packet = new FastBuffer(
            packet.buffer,
            packet.byteOffset,
            packet.length - (this._macLen - this._macActualLen)
          );
        }
        this._onWrite(packet);
        this.outSeqno = this.outSeqno + 1 >>> 0;
      }
    };
    var NullDecipher = class {
      static {
        __name(this, "NullDecipher");
      }
      constructor(seqno, onPayload) {
        this.inSeqno = seqno;
        this._onPayload = onPayload;
        this._len = 0;
        this._lenBytes = 0;
        this._packet = null;
        this._packetPos = 0;
      }
      free() {
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._lenBytes < 4) {
            let nb = Math.min(4 - this._lenBytes, dataLen - p2);
            this._lenBytes += nb;
            while (nb--)
              this._len = (this._len << 8) + data[p2++];
            if (this._lenBytes < 4)
              return;
            if (this._len > MAX_PACKET_SIZE || this._len < 8 || (4 + this._len & 7) !== 0) {
              throw new Error("Bad packet length");
            }
            if (p2 >= dataLen)
              return;
          }
          if (this._packetPos < this._len) {
            const nb = Math.min(this._len - this._packetPos, dataLen - p2);
            let chunk;
            if (p2 !== 0 || nb !== dataLen)
              chunk = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              chunk = data;
            if (nb === this._len) {
              this._packet = chunk;
            } else {
              if (!this._packet)
                this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(chunk, this._packetPos);
            }
            p2 += nb;
            this._packetPos += nb;
            if (this._packetPos < this._len)
              return;
          }
          const payload = !this._packet ? EMPTY_BUFFER : new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._len = 0;
          this._lenBytes = 0;
          this._packet = null;
          this._packetPos = 0;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var ChaChaPolyDecipherNative = class {
      static {
        __name(this, "ChaChaPolyDecipherNative");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._decKeyMain = dec.decipherKey.slice(0, 32);
        this._decKeyPktLen = dec.decipherKey.slice(32);
        this._len = 0;
        this._lenBuf = Buffer.alloc(4);
        this._lenPos = 0;
        this._packet = null;
        this._pktLen = 0;
        this._mac = Buffer.allocUnsafe(16);
        this._calcMac = Buffer.allocUnsafe(16);
        this._macPos = 0;
      }
      free() {
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._lenPos < 4) {
            let nb = Math.min(4 - this._lenPos, dataLen - p2);
            while (nb--)
              this._lenBuf[this._lenPos++] = data[p2++];
            if (this._lenPos < 4)
              return;
            POLY1305_OUT_COMPUTE[0] = 0;
            writeUInt32BE(POLY1305_OUT_COMPUTE, this.inSeqno, 12);
            const decLenBytes = createDecipheriv("chacha20", this._decKeyPktLen, POLY1305_OUT_COMPUTE).update(this._lenBuf);
            this._len = readUInt32BE(decLenBytes, 0);
            if (this._len > MAX_PACKET_SIZE || this._len < 8 || (this._len & 7) !== 0) {
              throw new Error("Bad packet length");
            }
          }
          if (this._pktLen < this._len) {
            if (p2 >= dataLen)
              return;
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let encrypted;
            if (p2 !== 0 || nb !== dataLen)
              encrypted = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              encrypted = data;
            if (nb === this._len) {
              this._packet = encrypted;
            } else {
              if (!this._packet)
                this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(encrypted, this._pktLen);
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(16 - this._macPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._mac.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._macPos
              );
            } else {
              this._mac.set(data, this._macPos);
            }
            p2 += nb;
            this._macPos += nb;
            if (this._macPos < 16)
              return;
          }
          POLY1305_OUT_COMPUTE[0] = 0;
          writeUInt32BE(POLY1305_OUT_COMPUTE, this.inSeqno, 12);
          const polyKey = createCipheriv("chacha20", this._decKeyMain, POLY1305_OUT_COMPUTE).update(POLY1305_ZEROS);
          poly1305_auth(
            POLY1305_RESULT_MALLOC,
            this._lenBuf,
            4,
            this._packet,
            this._packet.length,
            polyKey
          );
          this._calcMac.set(
            new Uint8Array(
              POLY1305_WASM_MODULE.HEAPU8.buffer,
              POLY1305_RESULT_MALLOC,
              16
            ),
            0
          );
          if (!timingSafeEqual(this._calcMac, this._mac))
            throw new Error("Invalid MAC");
          POLY1305_OUT_COMPUTE[0] = 1;
          const packet = createDecipheriv("chacha20", this._decKeyMain, POLY1305_OUT_COMPUTE).update(this._packet);
          const payload = new FastBuffer(
            packet.buffer,
            packet.byteOffset + 1,
            packet.length - packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._len = 0;
          this._lenPos = 0;
          this._packet = null;
          this._pktLen = 0;
          this._macPos = 0;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var ChaChaPolyDecipherBinding = class {
      static {
        __name(this, "ChaChaPolyDecipherBinding");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._instance = new ChaChaPolyDecipher(dec.decipherKey);
        this._len = 0;
        this._lenBuf = Buffer.alloc(4);
        this._lenPos = 0;
        this._packet = null;
        this._pktLen = 0;
        this._mac = Buffer.allocUnsafe(16);
        this._macPos = 0;
      }
      free() {
        this._instance.free();
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._lenPos < 4) {
            let nb = Math.min(4 - this._lenPos, dataLen - p2);
            while (nb--)
              this._lenBuf[this._lenPos++] = data[p2++];
            if (this._lenPos < 4)
              return;
            this._len = this._instance.decryptLen(this._lenBuf, this.inSeqno);
            if (this._len > MAX_PACKET_SIZE || this._len < 8 || (this._len & 7) !== 0) {
              throw new Error("Bad packet length");
            }
            if (p2 >= dataLen)
              return;
          }
          if (this._pktLen < this._len) {
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let encrypted;
            if (p2 !== 0 || nb !== dataLen)
              encrypted = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              encrypted = data;
            if (nb === this._len) {
              this._packet = encrypted;
            } else {
              if (!this._packet)
                this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(encrypted, this._pktLen);
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(16 - this._macPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._mac.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._macPos
              );
            } else {
              this._mac.set(data, this._macPos);
            }
            p2 += nb;
            this._macPos += nb;
            if (this._macPos < 16)
              return;
          }
          this._instance.decrypt(this._packet, this._mac, this.inSeqno);
          const payload = new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._len = 0;
          this._lenPos = 0;
          this._packet = null;
          this._pktLen = 0;
          this._macPos = 0;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var AESGCMDecipherNative = class {
      static {
        __name(this, "AESGCMDecipherNative");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._decipherInstance = null;
        this._decipherSSLName = dec.decipherInfo.sslName;
        this._decipherKey = dec.decipherKey;
        this._decipherIV = dec.decipherIV;
        this._len = 0;
        this._lenBytes = 0;
        this._packet = null;
        this._packetPos = 0;
        this._pktLen = 0;
        this._tag = Buffer.allocUnsafe(16);
        this._tagPos = 0;
      }
      free() {
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._lenBytes < 4) {
            let nb = Math.min(4 - this._lenBytes, dataLen - p2);
            this._lenBytes += nb;
            while (nb--)
              this._len = (this._len << 8) + data[p2++];
            if (this._lenBytes < 4)
              return;
            if (this._len + 20 > MAX_PACKET_SIZE || this._len < 16 || (this._len & 15) !== 0) {
              throw new Error("Bad packet length");
            }
            this._decipherInstance = createDecipheriv(
              this._decipherSSLName,
              this._decipherKey,
              this._decipherIV
            );
            this._decipherInstance.setAutoPadding(false);
            this._decipherInstance.setAAD(intToBytes(this._len));
          }
          if (this._pktLen < this._len) {
            if (p2 >= dataLen)
              return;
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let decrypted;
            if (p2 !== 0 || nb !== dataLen) {
              decrypted = this._decipherInstance.update(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb)
              );
            } else {
              decrypted = this._decipherInstance.update(data);
            }
            if (decrypted.length) {
              if (nb === this._len) {
                this._packet = decrypted;
              } else {
                if (!this._packet)
                  this._packet = Buffer.allocUnsafe(this._len);
                this._packet.set(decrypted, this._packetPos);
              }
              this._packetPos += decrypted.length;
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(16 - this._tagPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._tag.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._tagPos
              );
            } else {
              this._tag.set(data, this._tagPos);
            }
            p2 += nb;
            this._tagPos += nb;
            if (this._tagPos < 16)
              return;
          }
          {
            this._decipherInstance.setAuthTag(this._tag);
            const decrypted = this._decipherInstance.final();
            if (decrypted.length) {
              if (this._packet)
                this._packet.set(decrypted, this._packetPos);
              else
                this._packet = decrypted;
            }
          }
          const payload = !this._packet ? EMPTY_BUFFER : new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          ivIncrement(this._decipherIV);
          this._len = 0;
          this._lenBytes = 0;
          this._packet = null;
          this._packetPos = 0;
          this._pktLen = 0;
          this._tagPos = 0;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var AESGCMDecipherBinding = class {
      static {
        __name(this, "AESGCMDecipherBinding");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._instance = new AESGCMDecipher(
          dec.decipherInfo.sslName,
          dec.decipherKey,
          dec.decipherIV
        );
        this._len = 0;
        this._lenBytes = 0;
        this._packet = null;
        this._pktLen = 0;
        this._tag = Buffer.allocUnsafe(16);
        this._tagPos = 0;
      }
      free() {
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._lenBytes < 4) {
            let nb = Math.min(4 - this._lenBytes, dataLen - p2);
            this._lenBytes += nb;
            while (nb--)
              this._len = (this._len << 8) + data[p2++];
            if (this._lenBytes < 4)
              return;
            if (this._len + 20 > MAX_PACKET_SIZE || this._len < 16 || (this._len & 15) !== 0) {
              throw new Error(`Bad packet length: ${this._len}`);
            }
          }
          if (this._pktLen < this._len) {
            if (p2 >= dataLen)
              return;
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let encrypted;
            if (p2 !== 0 || nb !== dataLen)
              encrypted = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              encrypted = data;
            if (nb === this._len) {
              this._packet = encrypted;
            } else {
              if (!this._packet)
                this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(encrypted, this._pktLen);
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(16 - this._tagPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._tag.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._tagPos
              );
            } else {
              this._tag.set(data, this._tagPos);
            }
            p2 += nb;
            this._tagPos += nb;
            if (this._tagPos < 16)
              return;
          }
          this._instance.decrypt(this._packet, this._len, this._tag);
          const payload = new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._len = 0;
          this._lenBytes = 0;
          this._packet = null;
          this._pktLen = 0;
          this._tagPos = 0;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var GenericDecipherNative = class {
      static {
        __name(this, "GenericDecipherNative");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._decipherInstance = createDecipheriv(
          dec.decipherInfo.sslName,
          dec.decipherKey,
          dec.decipherIV
        );
        this._decipherInstance.setAutoPadding(false);
        this._block = Buffer.allocUnsafe(
          dec.macInfo.isETM ? 4 : dec.decipherInfo.blockLen
        );
        this._blockSize = dec.decipherInfo.blockLen;
        this._blockPos = 0;
        this._len = 0;
        this._packet = null;
        this._packetPos = 0;
        this._pktLen = 0;
        this._mac = Buffer.allocUnsafe(dec.macInfo.actualLen);
        this._macPos = 0;
        this._macSSLName = dec.macInfo.sslName;
        this._macKey = dec.macKey;
        this._macActualLen = dec.macInfo.actualLen;
        this._macETM = dec.macInfo.isETM;
        this._macInstance = null;
        const discardLen = dec.decipherInfo.discardLen;
        if (discardLen) {
          let discard = DISCARD_CACHE.get(discardLen);
          if (discard === void 0) {
            discard = Buffer.alloc(discardLen);
            DISCARD_CACHE.set(discardLen, discard);
          }
          this._decipherInstance.update(discard);
        }
      }
      free() {
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._blockPos < this._block.length) {
            const nb = Math.min(this._block.length - this._blockPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen || nb < data.length) {
              this._block.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._blockPos
              );
            } else {
              this._block.set(data, this._blockPos);
            }
            p2 += nb;
            this._blockPos += nb;
            if (this._blockPos < this._block.length)
              return;
            let decrypted;
            let need;
            if (this._macETM) {
              this._len = need = readUInt32BE(this._block, 0);
            } else {
              decrypted = this._decipherInstance.update(this._block);
              this._len = readUInt32BE(decrypted, 0);
              need = 4 + this._len - this._blockSize;
            }
            if (this._len > MAX_PACKET_SIZE || this._len < 5 || (need & this._blockSize - 1) !== 0) {
              throw new Error("Bad packet length");
            }
            this._macInstance = createHmac(this._macSSLName, this._macKey);
            writeUInt32BE(BUF_INT, this.inSeqno, 0);
            this._macInstance.update(BUF_INT);
            if (this._macETM) {
              this._macInstance.update(this._block);
            } else {
              this._macInstance.update(new Uint8Array(
                decrypted.buffer,
                decrypted.byteOffset,
                4
              ));
              this._pktLen = decrypted.length - 4;
              this._packetPos = this._pktLen;
              this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(
                new Uint8Array(
                  decrypted.buffer,
                  decrypted.byteOffset + 4,
                  this._packetPos
                ),
                0
              );
            }
            if (p2 >= dataLen)
              return;
          }
          if (this._pktLen < this._len) {
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let encrypted;
            if (p2 !== 0 || nb !== dataLen)
              encrypted = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              encrypted = data;
            if (this._macETM)
              this._macInstance.update(encrypted);
            const decrypted = this._decipherInstance.update(encrypted);
            if (decrypted.length) {
              if (nb === this._len) {
                this._packet = decrypted;
              } else {
                if (!this._packet)
                  this._packet = Buffer.allocUnsafe(this._len);
                this._packet.set(decrypted, this._packetPos);
              }
              this._packetPos += decrypted.length;
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(this._macActualLen - this._macPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._mac.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._macPos
              );
            } else {
              this._mac.set(data, this._macPos);
            }
            p2 += nb;
            this._macPos += nb;
            if (this._macPos < this._macActualLen)
              return;
          }
          if (!this._macETM)
            this._macInstance.update(this._packet);
          let calculated = this._macInstance.digest();
          if (this._macActualLen < calculated.length) {
            calculated = new Uint8Array(
              calculated.buffer,
              calculated.byteOffset,
              this._macActualLen
            );
          }
          if (!timingSafeEquals(calculated, this._mac))
            throw new Error("Invalid MAC");
          const payload = new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._blockPos = 0;
          this._len = 0;
          this._packet = null;
          this._packetPos = 0;
          this._pktLen = 0;
          this._macPos = 0;
          this._macInstance = null;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    var GenericDecipherBinding = class {
      static {
        __name(this, "GenericDecipherBinding");
      }
      constructor(config) {
        const dec = config.inbound;
        this.inSeqno = dec.seqno;
        this._onPayload = dec.onPayload;
        this._instance = new GenericDecipher(
          dec.decipherInfo.sslName,
          dec.decipherKey,
          dec.decipherIV,
          dec.macInfo.sslName,
          dec.macKey,
          dec.macInfo.isETM,
          dec.macInfo.actualLen
        );
        this._block = Buffer.allocUnsafe(
          dec.macInfo.isETM || dec.decipherInfo.stream ? 4 : dec.decipherInfo.blockLen
        );
        this._blockPos = 0;
        this._len = 0;
        this._packet = null;
        this._pktLen = 0;
        this._mac = Buffer.allocUnsafe(dec.macInfo.actualLen);
        this._macPos = 0;
        this._macActualLen = dec.macInfo.actualLen;
        this._macETM = dec.macInfo.isETM;
      }
      free() {
        this._instance.free();
      }
      decrypt(data, p2, dataLen) {
        while (p2 < dataLen) {
          if (this._blockPos < this._block.length) {
            const nb = Math.min(this._block.length - this._blockPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen || nb < data.length) {
              this._block.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._blockPos
              );
            } else {
              this._block.set(data, this._blockPos);
            }
            p2 += nb;
            this._blockPos += nb;
            if (this._blockPos < this._block.length)
              return;
            let need;
            if (this._macETM) {
              this._len = need = readUInt32BE(this._block, 0);
            } else {
              this._instance.decryptBlock(this._block);
              this._len = readUInt32BE(this._block, 0);
              need = 4 + this._len - this._block.length;
            }
            if (this._len > MAX_PACKET_SIZE || this._len < 5 || (need & this._block.length - 1) !== 0) {
              throw new Error("Bad packet length");
            }
            if (!this._macETM) {
              this._pktLen = this._block.length - 4;
              if (this._pktLen) {
                this._packet = Buffer.allocUnsafe(this._len);
                this._packet.set(
                  new Uint8Array(
                    this._block.buffer,
                    this._block.byteOffset + 4,
                    this._pktLen
                  ),
                  0
                );
              }
            }
            if (p2 >= dataLen)
              return;
          }
          if (this._pktLen < this._len) {
            const nb = Math.min(this._len - this._pktLen, dataLen - p2);
            let encrypted;
            if (p2 !== 0 || nb !== dataLen)
              encrypted = new Uint8Array(data.buffer, data.byteOffset + p2, nb);
            else
              encrypted = data;
            if (nb === this._len) {
              this._packet = encrypted;
            } else {
              if (!this._packet)
                this._packet = Buffer.allocUnsafe(this._len);
              this._packet.set(encrypted, this._pktLen);
            }
            p2 += nb;
            this._pktLen += nb;
            if (this._pktLen < this._len || p2 >= dataLen)
              return;
          }
          {
            const nb = Math.min(this._macActualLen - this._macPos, dataLen - p2);
            if (p2 !== 0 || nb !== dataLen) {
              this._mac.set(
                new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                this._macPos
              );
            } else {
              this._mac.set(data, this._macPos);
            }
            p2 += nb;
            this._macPos += nb;
            if (this._macPos < this._macActualLen)
              return;
          }
          this._instance.decrypt(
            this._packet,
            this.inSeqno,
            this._block,
            this._mac
          );
          const payload = new FastBuffer(
            this._packet.buffer,
            this._packet.byteOffset + 1,
            this._packet.length - this._packet[0] - 1
          );
          this.inSeqno = this.inSeqno + 1 >>> 0;
          this._blockPos = 0;
          this._len = 0;
          this._packet = null;
          this._pktLen = 0;
          this._macPos = 0;
          this._macInstance = null;
          {
            const ret = this._onPayload(payload);
            if (ret !== void 0)
              return ret === false ? p2 : ret;
          }
        }
      }
    };
    function ivIncrement(iv) {
      ++iv[11] >>> 8 && ++iv[10] >>> 8 && ++iv[9] >>> 8 && ++iv[8] >>> 8 && ++iv[7] >>> 8 && ++iv[6] >>> 8 && ++iv[5] >>> 8 && ++iv[4] >>> 8;
    }
    __name(ivIncrement, "ivIncrement");
    var intToBytes = (() => {
      const ret = Buffer.alloc(4);
      return (n) => {
        ret[0] = n >>> 24;
        ret[1] = n >>> 16;
        ret[2] = n >>> 8;
        ret[3] = n;
        return ret;
      };
    })();
    function timingSafeEquals(a, b) {
      if (a.length !== b.length) {
        timingSafeEqual(a, a);
        return false;
      }
      return timingSafeEqual(a, b);
    }
    __name(timingSafeEquals, "timingSafeEquals");
    function createCipher(config) {
      if (typeof config !== "object" || config === null)
        throw new Error("Invalid config");
      if (typeof config.outbound !== "object" || config.outbound === null)
        throw new Error("Invalid outbound");
      const outbound = config.outbound;
      if (typeof outbound.onWrite !== "function")
        throw new Error("Invalid outbound.onWrite");
      if (typeof outbound.cipherInfo !== "object" || outbound.cipherInfo === null)
        throw new Error("Invalid outbound.cipherInfo");
      if (!Buffer.isBuffer(outbound.cipherKey) || outbound.cipherKey.length !== outbound.cipherInfo.keyLen) {
        throw new Error("Invalid outbound.cipherKey");
      }
      if (outbound.cipherInfo.ivLen && (!Buffer.isBuffer(outbound.cipherIV) || outbound.cipherIV.length !== outbound.cipherInfo.ivLen)) {
        throw new Error("Invalid outbound.cipherIV");
      }
      if (typeof outbound.seqno !== "number" || outbound.seqno < 0 || outbound.seqno > MAX_SEQNO) {
        throw new Error("Invalid outbound.seqno");
      }
      const forceNative = !!outbound.forceNative;
      switch (outbound.cipherInfo.sslName) {
        case "aes-128-gcm":
        case "aes-256-gcm":
          return AESGCMCipher && !forceNative ? new AESGCMCipherBinding(config) : new AESGCMCipherNative(config);
        case "chacha20":
          return ChaChaPolyCipher && !forceNative ? new ChaChaPolyCipherBinding(config) : new ChaChaPolyCipherNative(config);
        default: {
          if (typeof outbound.macInfo !== "object" || outbound.macInfo === null)
            throw new Error("Invalid outbound.macInfo");
          if (!Buffer.isBuffer(outbound.macKey) || outbound.macKey.length !== outbound.macInfo.len) {
            throw new Error("Invalid outbound.macKey");
          }
          return GenericCipher && !forceNative ? new GenericCipherBinding(config) : new GenericCipherNative(config);
        }
      }
    }
    __name(createCipher, "createCipher");
    function createDecipher(config) {
      if (typeof config !== "object" || config === null)
        throw new Error("Invalid config");
      if (typeof config.inbound !== "object" || config.inbound === null)
        throw new Error("Invalid inbound");
      const inbound = config.inbound;
      if (typeof inbound.onPayload !== "function")
        throw new Error("Invalid inbound.onPayload");
      if (typeof inbound.decipherInfo !== "object" || inbound.decipherInfo === null) {
        throw new Error("Invalid inbound.decipherInfo");
      }
      if (!Buffer.isBuffer(inbound.decipherKey) || inbound.decipherKey.length !== inbound.decipherInfo.keyLen) {
        throw new Error("Invalid inbound.decipherKey");
      }
      if (inbound.decipherInfo.ivLen && (!Buffer.isBuffer(inbound.decipherIV) || inbound.decipherIV.length !== inbound.decipherInfo.ivLen)) {
        throw new Error("Invalid inbound.decipherIV");
      }
      if (typeof inbound.seqno !== "number" || inbound.seqno < 0 || inbound.seqno > MAX_SEQNO) {
        throw new Error("Invalid inbound.seqno");
      }
      const forceNative = !!inbound.forceNative;
      switch (inbound.decipherInfo.sslName) {
        case "aes-128-gcm":
        case "aes-256-gcm":
          return AESGCMDecipher && !forceNative ? new AESGCMDecipherBinding(config) : new AESGCMDecipherNative(config);
        case "chacha20":
          return ChaChaPolyDecipher && !forceNative ? new ChaChaPolyDecipherBinding(config) : new ChaChaPolyDecipherNative(config);
        default: {
          if (typeof inbound.macInfo !== "object" || inbound.macInfo === null)
            throw new Error("Invalid inbound.macInfo");
          if (!Buffer.isBuffer(inbound.macKey) || inbound.macKey.length !== inbound.macInfo.len) {
            throw new Error("Invalid inbound.macKey");
          }
          return GenericDecipher && !forceNative ? new GenericDecipherBinding(config) : new GenericDecipherNative(config);
        }
      }
    }
    __name(createDecipher, "createDecipher");
    module.exports = {
      CIPHER_INFO,
      MAC_INFO,
      bindingAvailable: !!binding,
      init: Promise.resolve(),
      // OUNERK_WASM_INIT_PATCHED: chacha20 is disabled in this Worker
      NullCipher,
      createCipher,
      NullDecipher,
      createDecipher
    };
  }
});

// node_modules/ssh2/lib/protocol/keyParser.js
var require_keyParser = __commonJS({
  "node_modules/ssh2/lib/protocol/keyParser.js"(exports, module) {
    "use strict";
    var {
      createDecipheriv,
      createECDH,
      createHash,
      createHmac,
      createSign,
      createVerify,
      getCiphers,
      sign: sign_,
      verify: verify_
    } = require_crypto();
    var supportedOpenSSLCiphers = getCiphers();
    var { Ber } = require_lib();
    var bcrypt_pbkdf = require_bcrypt_pbkdf().pbkdf;
    var { CIPHER_INFO } = require_crypto2();
    var { eddsaSupported, SUPPORTED_CIPHER } = require_constants();
    var {
      bufferSlice,
      makeBufferParser,
      readString,
      readUInt32BE,
      writeUInt32BE
    } = require_utils();
    var SYM_HASH_ALGO = /* @__PURE__ */ Symbol("Hash Algorithm");
    var SYM_PRIV_PEM = /* @__PURE__ */ Symbol("Private key PEM");
    var SYM_PUB_PEM = /* @__PURE__ */ Symbol("Public key PEM");
    var SYM_PUB_SSH = /* @__PURE__ */ Symbol("Public key SSH");
    var SYM_DECRYPTED = /* @__PURE__ */ Symbol("Decrypted Key");
    var CIPHER_INFO_OPENSSL = /* @__PURE__ */ Object.create(null);
    {
      const keys = Object.keys(CIPHER_INFO);
      for (let i = 0; i < keys.length; ++i) {
        const cipherName = CIPHER_INFO[keys[i]].sslName;
        if (!cipherName || CIPHER_INFO_OPENSSL[cipherName])
          continue;
        CIPHER_INFO_OPENSSL[cipherName] = CIPHER_INFO[keys[i]];
      }
    }
    var binaryKeyParser = makeBufferParser();
    function makePEM(type, data) {
      data = data.base64Slice(0, data.length);
      let formatted = data.replace(/.{64}/g, "$&\n");
      if (data.length & 63)
        formatted += "\n";
      return `-----BEGIN ${type} KEY-----
${formatted}-----END ${type} KEY-----`;
    }
    __name(makePEM, "makePEM");
    function combineBuffers(buf1, buf2) {
      const result = Buffer.allocUnsafe(buf1.length + buf2.length);
      result.set(buf1, 0);
      result.set(buf2, buf1.length);
      return result;
    }
    __name(combineBuffers, "combineBuffers");
    function skipFields(buf, nfields) {
      const bufLen = buf.length;
      let pos = buf._pos || 0;
      for (let i = 0; i < nfields; ++i) {
        const left = bufLen - pos;
        if (pos >= bufLen || left < 4)
          return false;
        const len = readUInt32BE(buf, pos);
        if (left < 4 + len)
          return false;
        pos += 4 + len;
      }
      buf._pos = pos;
      return true;
    }
    __name(skipFields, "skipFields");
    function genOpenSSLRSAPub(n, e) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.startSequence();
      asnWriter.writeOID("1.2.840.113549.1.1.1");
      asnWriter.writeNull();
      asnWriter.endSequence();
      asnWriter.startSequence(Ber.BitString);
      asnWriter.writeByte(0);
      asnWriter.startSequence();
      asnWriter.writeBuffer(n, Ber.Integer);
      asnWriter.writeBuffer(e, Ber.Integer);
      asnWriter.endSequence();
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("PUBLIC", asnWriter.buffer);
    }
    __name(genOpenSSLRSAPub, "genOpenSSLRSAPub");
    function genOpenSSHRSAPub(n, e) {
      const publicKey = Buffer.allocUnsafe(4 + 7 + 4 + e.length + 4 + n.length);
      writeUInt32BE(publicKey, 7, 0);
      publicKey.utf8Write("ssh-rsa", 4, 7);
      let i = 4 + 7;
      writeUInt32BE(publicKey, e.length, i);
      publicKey.set(e, i += 4);
      writeUInt32BE(publicKey, n.length, i += e.length);
      publicKey.set(n, i + 4);
      return publicKey;
    }
    __name(genOpenSSHRSAPub, "genOpenSSHRSAPub");
    var genOpenSSLRSAPriv = /* @__PURE__ */ (() => {
      function genRSAASN1Buf(n, e, d, p2, q, dmp1, dmq1, iqmp) {
        const asnWriter = new Ber.Writer();
        asnWriter.startSequence();
        asnWriter.writeInt(0, Ber.Integer);
        asnWriter.writeBuffer(n, Ber.Integer);
        asnWriter.writeBuffer(e, Ber.Integer);
        asnWriter.writeBuffer(d, Ber.Integer);
        asnWriter.writeBuffer(p2, Ber.Integer);
        asnWriter.writeBuffer(q, Ber.Integer);
        asnWriter.writeBuffer(dmp1, Ber.Integer);
        asnWriter.writeBuffer(dmq1, Ber.Integer);
        asnWriter.writeBuffer(iqmp, Ber.Integer);
        asnWriter.endSequence();
        return asnWriter.buffer;
      }
      __name(genRSAASN1Buf, "genRSAASN1Buf");
      function bigIntFromBuffer(buf) {
        return BigInt(`0x${buf.hexSlice(0, buf.length)}`);
      }
      __name(bigIntFromBuffer, "bigIntFromBuffer");
      function bigIntToBuffer(bn) {
        let hex2 = bn.toString(16);
        if ((hex2.length & 1) !== 0) {
          hex2 = `0${hex2}`;
        } else {
          const sigbit = hex2.charCodeAt(0);
          if (sigbit === 56 || sigbit === 57 || sigbit >= 97 && sigbit <= 102) {
            hex2 = `00${hex2}`;
          }
        }
        return Buffer.from(hex2, "hex");
      }
      __name(bigIntToBuffer, "bigIntToBuffer");
      return /* @__PURE__ */ __name(function genOpenSSLRSAPriv2(n, e, d, iqmp, p2, q) {
        const bn_d = bigIntFromBuffer(d);
        const dmp1 = bigIntToBuffer(bn_d % (bigIntFromBuffer(p2) - 1n));
        const dmq1 = bigIntToBuffer(bn_d % (bigIntFromBuffer(q) - 1n));
        return makePEM(
          "RSA PRIVATE",
          genRSAASN1Buf(n, e, d, p2, q, dmp1, dmq1, iqmp)
        );
      }, "genOpenSSLRSAPriv");
    })();
    function genOpenSSLDSAPub(p2, q, g, y) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.startSequence();
      asnWriter.writeOID("1.2.840.10040.4.1");
      asnWriter.startSequence();
      asnWriter.writeBuffer(p2, Ber.Integer);
      asnWriter.writeBuffer(q, Ber.Integer);
      asnWriter.writeBuffer(g, Ber.Integer);
      asnWriter.endSequence();
      asnWriter.endSequence();
      asnWriter.startSequence(Ber.BitString);
      asnWriter.writeByte(0);
      asnWriter.writeBuffer(y, Ber.Integer);
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("PUBLIC", asnWriter.buffer);
    }
    __name(genOpenSSLDSAPub, "genOpenSSLDSAPub");
    function genOpenSSHDSAPub(p2, q, g, y) {
      const publicKey = Buffer.allocUnsafe(
        4 + 7 + 4 + p2.length + 4 + q.length + 4 + g.length + 4 + y.length
      );
      writeUInt32BE(publicKey, 7, 0);
      publicKey.utf8Write("ssh-dss", 4, 7);
      let i = 4 + 7;
      writeUInt32BE(publicKey, p2.length, i);
      publicKey.set(p2, i += 4);
      writeUInt32BE(publicKey, q.length, i += p2.length);
      publicKey.set(q, i += 4);
      writeUInt32BE(publicKey, g.length, i += q.length);
      publicKey.set(g, i += 4);
      writeUInt32BE(publicKey, y.length, i += g.length);
      publicKey.set(y, i + 4);
      return publicKey;
    }
    __name(genOpenSSHDSAPub, "genOpenSSHDSAPub");
    function genOpenSSLDSAPriv(p2, q, g, y, x) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.writeInt(0, Ber.Integer);
      asnWriter.writeBuffer(p2, Ber.Integer);
      asnWriter.writeBuffer(q, Ber.Integer);
      asnWriter.writeBuffer(g, Ber.Integer);
      asnWriter.writeBuffer(y, Ber.Integer);
      asnWriter.writeBuffer(x, Ber.Integer);
      asnWriter.endSequence();
      return makePEM("DSA PRIVATE", asnWriter.buffer);
    }
    __name(genOpenSSLDSAPriv, "genOpenSSLDSAPriv");
    function genOpenSSLEdPub(pub) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.startSequence();
      asnWriter.writeOID("1.3.101.112");
      asnWriter.endSequence();
      asnWriter.startSequence(Ber.BitString);
      asnWriter.writeByte(0);
      asnWriter._ensure(pub.length);
      asnWriter._buf.set(pub, asnWriter._offset);
      asnWriter._offset += pub.length;
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("PUBLIC", asnWriter.buffer);
    }
    __name(genOpenSSLEdPub, "genOpenSSLEdPub");
    function genOpenSSHEdPub(pub) {
      const publicKey = Buffer.allocUnsafe(4 + 11 + 4 + pub.length);
      writeUInt32BE(publicKey, 11, 0);
      publicKey.utf8Write("ssh-ed25519", 4, 11);
      writeUInt32BE(publicKey, pub.length, 15);
      publicKey.set(pub, 19);
      return publicKey;
    }
    __name(genOpenSSHEdPub, "genOpenSSHEdPub");
    function genOpenSSLEdPriv(priv) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.writeInt(0, Ber.Integer);
      asnWriter.startSequence();
      asnWriter.writeOID("1.3.101.112");
      asnWriter.endSequence();
      asnWriter.startSequence(Ber.OctetString);
      asnWriter.writeBuffer(priv, Ber.OctetString);
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("PRIVATE", asnWriter.buffer);
    }
    __name(genOpenSSLEdPriv, "genOpenSSLEdPriv");
    function genOpenSSLECDSAPub(oid, Q) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.startSequence();
      asnWriter.writeOID("1.2.840.10045.2.1");
      asnWriter.writeOID(oid);
      asnWriter.endSequence();
      asnWriter.startSequence(Ber.BitString);
      asnWriter.writeByte(0);
      asnWriter._ensure(Q.length);
      asnWriter._buf.set(Q, asnWriter._offset);
      asnWriter._offset += Q.length;
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("PUBLIC", asnWriter.buffer);
    }
    __name(genOpenSSLECDSAPub, "genOpenSSLECDSAPub");
    function genOpenSSHECDSAPub(oid, Q) {
      let curveName;
      switch (oid) {
        case "1.2.840.10045.3.1.7":
          curveName = "nistp256";
          break;
        case "1.3.132.0.34":
          curveName = "nistp384";
          break;
        case "1.3.132.0.35":
          curveName = "nistp521";
          break;
        default:
          return;
      }
      const publicKey = Buffer.allocUnsafe(4 + 19 + 4 + 8 + 4 + Q.length);
      writeUInt32BE(publicKey, 19, 0);
      publicKey.utf8Write(`ecdsa-sha2-${curveName}`, 4, 19);
      writeUInt32BE(publicKey, 8, 23);
      publicKey.utf8Write(curveName, 27, 8);
      writeUInt32BE(publicKey, Q.length, 35);
      publicKey.set(Q, 39);
      return publicKey;
    }
    __name(genOpenSSHECDSAPub, "genOpenSSHECDSAPub");
    function genOpenSSLECDSAPriv(oid, pub, priv) {
      const asnWriter = new Ber.Writer();
      asnWriter.startSequence();
      asnWriter.writeInt(1, Ber.Integer);
      asnWriter.writeBuffer(priv, Ber.OctetString);
      asnWriter.startSequence(160);
      asnWriter.writeOID(oid);
      asnWriter.endSequence();
      asnWriter.startSequence(161);
      asnWriter.startSequence(Ber.BitString);
      asnWriter.writeByte(0);
      asnWriter._ensure(pub.length);
      asnWriter._buf.set(pub, asnWriter._offset);
      asnWriter._offset += pub.length;
      asnWriter.endSequence();
      asnWriter.endSequence();
      asnWriter.endSequence();
      return makePEM("EC PRIVATE", asnWriter.buffer);
    }
    __name(genOpenSSLECDSAPriv, "genOpenSSLECDSAPriv");
    function genOpenSSLECDSAPubFromPriv(curveName, priv) {
      const tempECDH = createECDH(curveName);
      tempECDH.setPrivateKey(priv);
      return tempECDH.getPublicKey();
    }
    __name(genOpenSSLECDSAPubFromPriv, "genOpenSSLECDSAPubFromPriv");
    var BaseKey = {
      sign: (() => {
        if (typeof sign_ === "function") {
          return /* @__PURE__ */ __name(function sign(data, algo) {
            const pem2 = this[SYM_PRIV_PEM];
            if (pem2 === null)
              return new Error("No private key available");
            if (!algo || typeof algo !== "string")
              algo = this[SYM_HASH_ALGO];
            try {
              return sign_(algo, data, pem2);
            } catch (ex) {
              return ex;
            }
          }, "sign");
        }
        return /* @__PURE__ */ __name(function sign(data, algo) {
          const pem2 = this[SYM_PRIV_PEM];
          if (pem2 === null)
            return new Error("No private key available");
          if (!algo || typeof algo !== "string")
            algo = this[SYM_HASH_ALGO];
          const signature = createSign(algo);
          signature.update(data);
          try {
            return signature.sign(pem2);
          } catch (ex) {
            return ex;
          }
        }, "sign");
      })(),
      verify: (() => {
        if (typeof verify_ === "function") {
          return /* @__PURE__ */ __name(function verify(data, signature, algo) {
            const pem2 = this[SYM_PUB_PEM];
            if (pem2 === null)
              return new Error("No public key available");
            if (!algo || typeof algo !== "string")
              algo = this[SYM_HASH_ALGO];
            try {
              return verify_(algo, data, pem2, signature);
            } catch (ex) {
              return ex;
            }
          }, "verify");
        }
        return /* @__PURE__ */ __name(function verify(data, signature, algo) {
          const pem2 = this[SYM_PUB_PEM];
          if (pem2 === null)
            return new Error("No public key available");
          if (!algo || typeof algo !== "string")
            algo = this[SYM_HASH_ALGO];
          const verifier = createVerify(algo);
          verifier.update(data);
          try {
            return verifier.verify(pem2, signature);
          } catch (ex) {
            return ex;
          }
        }, "verify");
      })(),
      isPrivateKey: /* @__PURE__ */ __name(function isPrivateKey() {
        return this[SYM_PRIV_PEM] !== null;
      }, "isPrivateKey"),
      getPrivatePEM: /* @__PURE__ */ __name(function getPrivatePEM() {
        return this[SYM_PRIV_PEM];
      }, "getPrivatePEM"),
      getPublicPEM: /* @__PURE__ */ __name(function getPublicPEM() {
        return this[SYM_PUB_PEM];
      }, "getPublicPEM"),
      getPublicSSH: /* @__PURE__ */ __name(function getPublicSSH() {
        return this[SYM_PUB_SSH];
      }, "getPublicSSH"),
      equals: /* @__PURE__ */ __name(function equals(key2) {
        const parsed = parseKey(key2);
        if (parsed instanceof Error)
          return false;
        return this.type === parsed.type && this[SYM_PRIV_PEM] === parsed[SYM_PRIV_PEM] && this[SYM_PUB_PEM] === parsed[SYM_PUB_PEM] && this[SYM_PUB_SSH].equals(parsed[SYM_PUB_SSH]);
      }, "equals")
    };
    function OpenSSH_Private(type, comment, privPEM, pubPEM, pubSSH, algo, decrypted) {
      this.type = type;
      this.comment = comment;
      this[SYM_PRIV_PEM] = privPEM;
      this[SYM_PUB_PEM] = pubPEM;
      this[SYM_PUB_SSH] = pubSSH;
      this[SYM_HASH_ALGO] = algo;
      this[SYM_DECRYPTED] = decrypted;
    }
    __name(OpenSSH_Private, "OpenSSH_Private");
    OpenSSH_Private.prototype = BaseKey;
    {
      let parseOpenSSHPrivKeys = function(data, nkeys, decrypted) {
        const keys = [];
        if (data.length < 8)
          return new Error("Malformed OpenSSH private key");
        const check1 = readUInt32BE(data, 0);
        const check2 = readUInt32BE(data, 4);
        if (check1 !== check2) {
          if (decrypted) {
            return new Error(
              "OpenSSH key integrity check failed -- bad passphrase?"
            );
          }
          return new Error("OpenSSH key integrity check failed");
        }
        data._pos = 8;
        let i;
        let oid;
        for (i = 0; i < nkeys; ++i) {
          let algo;
          let privPEM;
          let pubPEM;
          let pubSSH;
          const type = readString(data, data._pos, true);
          if (type === void 0)
            return new Error("Malformed OpenSSH private key");
          switch (type) {
            case "ssh-rsa": {
              const n = readString(data, data._pos);
              if (n === void 0)
                return new Error("Malformed OpenSSH private key");
              const e = readString(data, data._pos);
              if (e === void 0)
                return new Error("Malformed OpenSSH private key");
              const d = readString(data, data._pos);
              if (d === void 0)
                return new Error("Malformed OpenSSH private key");
              const iqmp = readString(data, data._pos);
              if (iqmp === void 0)
                return new Error("Malformed OpenSSH private key");
              const p2 = readString(data, data._pos);
              if (p2 === void 0)
                return new Error("Malformed OpenSSH private key");
              const q = readString(data, data._pos);
              if (q === void 0)
                return new Error("Malformed OpenSSH private key");
              pubPEM = genOpenSSLRSAPub(n, e);
              pubSSH = genOpenSSHRSAPub(n, e);
              privPEM = genOpenSSLRSAPriv(n, e, d, iqmp, p2, q);
              algo = "sha1";
              break;
            }
            case "ssh-dss": {
              const p2 = readString(data, data._pos);
              if (p2 === void 0)
                return new Error("Malformed OpenSSH private key");
              const q = readString(data, data._pos);
              if (q === void 0)
                return new Error("Malformed OpenSSH private key");
              const g = readString(data, data._pos);
              if (g === void 0)
                return new Error("Malformed OpenSSH private key");
              const y = readString(data, data._pos);
              if (y === void 0)
                return new Error("Malformed OpenSSH private key");
              const x = readString(data, data._pos);
              if (x === void 0)
                return new Error("Malformed OpenSSH private key");
              pubPEM = genOpenSSLDSAPub(p2, q, g, y);
              pubSSH = genOpenSSHDSAPub(p2, q, g, y);
              privPEM = genOpenSSLDSAPriv(p2, q, g, y, x);
              algo = "sha1";
              break;
            }
            case "ssh-ed25519": {
              if (!eddsaSupported)
                return new Error(`Unsupported OpenSSH private key type: ${type}`);
              const edpub = readString(data, data._pos);
              if (edpub === void 0 || edpub.length !== 32)
                return new Error("Malformed OpenSSH private key");
              const edpriv = readString(data, data._pos);
              if (edpriv === void 0 || edpriv.length !== 64)
                return new Error("Malformed OpenSSH private key");
              pubPEM = genOpenSSLEdPub(edpub);
              pubSSH = genOpenSSHEdPub(edpub);
              privPEM = genOpenSSLEdPriv(bufferSlice(edpriv, 0, 32));
              algo = null;
              break;
            }
            case "ecdsa-sha2-nistp256":
              algo = "sha256";
              oid = "1.2.840.10045.3.1.7";
            // FALLTHROUGH
            case "ecdsa-sha2-nistp384":
              if (algo === void 0) {
                algo = "sha384";
                oid = "1.3.132.0.34";
              }
            // FALLTHROUGH
            case "ecdsa-sha2-nistp521": {
              if (algo === void 0) {
                algo = "sha512";
                oid = "1.3.132.0.35";
              }
              if (!skipFields(data, 1))
                return new Error("Malformed OpenSSH private key");
              const ecpub = readString(data, data._pos);
              if (ecpub === void 0)
                return new Error("Malformed OpenSSH private key");
              const ecpriv = readString(data, data._pos);
              if (ecpriv === void 0)
                return new Error("Malformed OpenSSH private key");
              pubPEM = genOpenSSLECDSAPub(oid, ecpub);
              pubSSH = genOpenSSHECDSAPub(oid, ecpub);
              privPEM = genOpenSSLECDSAPriv(oid, ecpub, ecpriv);
              break;
            }
            default:
              return new Error(`Unsupported OpenSSH private key type: ${type}`);
          }
          const privComment = readString(data, data._pos, true);
          if (privComment === void 0)
            return new Error("Malformed OpenSSH private key");
          keys.push(
            new OpenSSH_Private(
              type,
              privComment,
              privPEM,
              pubPEM,
              pubSSH,
              algo,
              decrypted
            )
          );
        }
        let cnt = 0;
        for (i = data._pos; i < data.length; ++i) {
          if (data[i] !== ++cnt % 255)
            return new Error("Malformed OpenSSH private key");
        }
        return keys;
      };
      __name(parseOpenSSHPrivKeys, "parseOpenSSHPrivKeys");
      const regexp = /^-----BEGIN OPENSSH PRIVATE KEY-----(?:\r\n|\n)([\s\S]+)(?:\r\n|\n)-----END OPENSSH PRIVATE KEY-----$/;
      OpenSSH_Private.parse = (str, passphrase) => {
        const m = regexp.exec(str);
        if (m === null)
          return null;
        let ret;
        const data = Buffer.from(m[1], "base64");
        if (data.length < 31)
          return new Error("Malformed OpenSSH private key");
        const magic = data.utf8Slice(0, 15);
        if (magic !== "openssh-key-v1\0")
          return new Error(`Unsupported OpenSSH key magic: ${magic}`);
        const cipherName = readString(data, 15, true);
        if (cipherName === void 0)
          return new Error("Malformed OpenSSH private key");
        if (cipherName !== "none" && SUPPORTED_CIPHER.indexOf(cipherName) === -1)
          return new Error(`Unsupported cipher for OpenSSH key: ${cipherName}`);
        const kdfName = readString(data, data._pos, true);
        if (kdfName === void 0)
          return new Error("Malformed OpenSSH private key");
        if (kdfName !== "none") {
          if (cipherName === "none")
            return new Error("Malformed OpenSSH private key");
          if (kdfName !== "bcrypt")
            return new Error(`Unsupported kdf name for OpenSSH key: ${kdfName}`);
          if (!passphrase) {
            return new Error(
              "Encrypted private OpenSSH key detected, but no passphrase given"
            );
          }
        } else if (cipherName !== "none") {
          return new Error("Malformed OpenSSH private key");
        }
        let encInfo;
        let cipherKey;
        let cipherIV;
        if (cipherName !== "none")
          encInfo = CIPHER_INFO[cipherName];
        const kdfOptions = readString(data, data._pos);
        if (kdfOptions === void 0)
          return new Error("Malformed OpenSSH private key");
        if (kdfOptions.length) {
          switch (kdfName) {
            case "none":
              return new Error("Malformed OpenSSH private key");
            case "bcrypt": {
              const salt = readString(kdfOptions, 0);
              if (salt === void 0 || kdfOptions._pos + 4 > kdfOptions.length)
                return new Error("Malformed OpenSSH private key");
              const rounds = readUInt32BE(kdfOptions, kdfOptions._pos);
              const gen = Buffer.allocUnsafe(encInfo.keyLen + encInfo.ivLen);
              const r = bcrypt_pbkdf(
                passphrase,
                passphrase.length,
                salt,
                salt.length,
                gen,
                gen.length,
                rounds
              );
              if (r !== 0)
                return new Error("Failed to generate information to decrypt key");
              cipherKey = bufferSlice(gen, 0, encInfo.keyLen);
              cipherIV = bufferSlice(gen, encInfo.keyLen, gen.length);
              break;
            }
          }
        } else if (kdfName !== "none") {
          return new Error("Malformed OpenSSH private key");
        }
        if (data._pos + 3 >= data.length)
          return new Error("Malformed OpenSSH private key");
        const keyCount = readUInt32BE(data, data._pos);
        data._pos += 4;
        if (keyCount > 0) {
          for (let i = 0; i < keyCount; ++i) {
            const pubData = readString(data, data._pos);
            if (pubData === void 0)
              return new Error("Malformed OpenSSH private key");
            const type = readString(pubData, 0, true);
            if (type === void 0)
              return new Error("Malformed OpenSSH private key");
          }
          let privBlob = readString(data, data._pos);
          if (privBlob === void 0)
            return new Error("Malformed OpenSSH private key");
          if (cipherKey !== void 0) {
            if (privBlob.length < encInfo.blockLen || privBlob.length % encInfo.blockLen !== 0) {
              return new Error("Malformed OpenSSH private key");
            }
            try {
              const options = { authTagLength: encInfo.authLen };
              const decipher = createDecipheriv(
                encInfo.sslName,
                cipherKey,
                cipherIV,
                options
              );
              decipher.setAutoPadding(false);
              if (encInfo.authLen > 0) {
                if (data.length - data._pos < encInfo.authLen)
                  return new Error("Malformed OpenSSH private key");
                decipher.setAuthTag(
                  bufferSlice(data, data._pos, data._pos += encInfo.authLen)
                );
              }
              privBlob = combineBuffers(
                decipher.update(privBlob),
                decipher.final()
              );
            } catch (ex) {
              return ex;
            }
          }
          if (data._pos !== data.length)
            return new Error("Malformed OpenSSH private key");
          ret = parseOpenSSHPrivKeys(privBlob, keyCount, cipherKey !== void 0);
        } else {
          ret = [];
        }
        if (ret instanceof Error)
          return ret;
        return ret[0];
      };
    }
    function OpenSSH_Old_Private(type, comment, privPEM, pubPEM, pubSSH, algo, decrypted) {
      this.type = type;
      this.comment = comment;
      this[SYM_PRIV_PEM] = privPEM;
      this[SYM_PUB_PEM] = pubPEM;
      this[SYM_PUB_SSH] = pubSSH;
      this[SYM_HASH_ALGO] = algo;
      this[SYM_DECRYPTED] = decrypted;
    }
    __name(OpenSSH_Old_Private, "OpenSSH_Old_Private");
    OpenSSH_Old_Private.prototype = BaseKey;
    {
      const regexp = /^-----BEGIN (RSA|DSA|EC) PRIVATE KEY-----(?:\r\n|\n)((?:[^:]+:\s*[\S].*(?:\r\n|\n))*)([\s\S]+)(?:\r\n|\n)-----END (RSA|DSA|EC) PRIVATE KEY-----$/;
      OpenSSH_Old_Private.parse = (str, passphrase) => {
        const m = regexp.exec(str);
        if (m === null)
          return null;
        let privBlob = Buffer.from(m[3], "base64");
        let headers = m[2];
        let decrypted = false;
        if (headers !== void 0) {
          headers = headers.split(/\r\n|\n/g);
          for (let i = 0; i < headers.length; ++i) {
            const header = headers[i];
            let sepIdx = header.indexOf(":");
            if (header.slice(0, sepIdx) === "DEK-Info") {
              const val = header.slice(sepIdx + 2);
              sepIdx = val.indexOf(",");
              if (sepIdx === -1)
                continue;
              const cipherName = val.slice(0, sepIdx).toLowerCase();
              if (supportedOpenSSLCiphers.indexOf(cipherName) === -1) {
                return new Error(
                  `Cipher (${cipherName}) not supported for encrypted OpenSSH private key`
                );
              }
              const encInfo = CIPHER_INFO_OPENSSL[cipherName];
              if (!encInfo) {
                return new Error(
                  `Cipher (${cipherName}) not supported for encrypted OpenSSH private key`
                );
              }
              const cipherIV = Buffer.from(val.slice(sepIdx + 1), "hex");
              if (cipherIV.length !== encInfo.ivLen)
                return new Error("Malformed encrypted OpenSSH private key");
              if (!passphrase) {
                return new Error(
                  "Encrypted OpenSSH private key detected, but no passphrase given"
                );
              }
              const ivSlice = bufferSlice(cipherIV, 0, 8);
              let cipherKey = createHash("md5").update(passphrase).update(ivSlice).digest();
              while (cipherKey.length < encInfo.keyLen) {
                cipherKey = combineBuffers(
                  cipherKey,
                  createHash("md5").update(cipherKey).update(passphrase).update(ivSlice).digest()
                );
              }
              if (cipherKey.length > encInfo.keyLen)
                cipherKey = bufferSlice(cipherKey, 0, encInfo.keyLen);
              try {
                const decipher = createDecipheriv(cipherName, cipherKey, cipherIV);
                decipher.setAutoPadding(false);
                privBlob = combineBuffers(
                  decipher.update(privBlob),
                  decipher.final()
                );
                decrypted = true;
              } catch (ex) {
                return ex;
              }
            }
          }
        }
        let type;
        let privPEM;
        let pubPEM;
        let pubSSH;
        let algo;
        let reader;
        let errMsg = "Malformed OpenSSH private key";
        if (decrypted)
          errMsg += ". Bad passphrase?";
        switch (m[1]) {
          case "RSA":
            type = "ssh-rsa";
            privPEM = makePEM("RSA PRIVATE", privBlob);
            try {
              reader = new Ber.Reader(privBlob);
              reader.readSequence();
              reader.readInt();
              const n = reader.readString(Ber.Integer, true);
              if (n === null)
                return new Error(errMsg);
              const e = reader.readString(Ber.Integer, true);
              if (e === null)
                return new Error(errMsg);
              pubPEM = genOpenSSLRSAPub(n, e);
              pubSSH = genOpenSSHRSAPub(n, e);
            } catch {
              return new Error(errMsg);
            }
            algo = "sha1";
            break;
          case "DSA":
            type = "ssh-dss";
            privPEM = makePEM("DSA PRIVATE", privBlob);
            try {
              reader = new Ber.Reader(privBlob);
              reader.readSequence();
              reader.readInt();
              const p2 = reader.readString(Ber.Integer, true);
              if (p2 === null)
                return new Error(errMsg);
              const q = reader.readString(Ber.Integer, true);
              if (q === null)
                return new Error(errMsg);
              const g = reader.readString(Ber.Integer, true);
              if (g === null)
                return new Error(errMsg);
              const y = reader.readString(Ber.Integer, true);
              if (y === null)
                return new Error(errMsg);
              pubPEM = genOpenSSLDSAPub(p2, q, g, y);
              pubSSH = genOpenSSHDSAPub(p2, q, g, y);
            } catch {
              return new Error(errMsg);
            }
            algo = "sha1";
            break;
          case "EC": {
            let ecSSLName;
            let ecPriv;
            let ecOID;
            try {
              reader = new Ber.Reader(privBlob);
              reader.readSequence();
              reader.readInt();
              ecPriv = reader.readString(Ber.OctetString, true);
              reader.readByte();
              const offset = reader.readLength();
              if (offset !== null) {
                reader._offset = offset;
                ecOID = reader.readOID();
                if (ecOID === null)
                  return new Error(errMsg);
                switch (ecOID) {
                  case "1.2.840.10045.3.1.7":
                    ecSSLName = "prime256v1";
                    type = "ecdsa-sha2-nistp256";
                    algo = "sha256";
                    break;
                  case "1.3.132.0.34":
                    ecSSLName = "secp384r1";
                    type = "ecdsa-sha2-nistp384";
                    algo = "sha384";
                    break;
                  case "1.3.132.0.35":
                    ecSSLName = "secp521r1";
                    type = "ecdsa-sha2-nistp521";
                    algo = "sha512";
                    break;
                  default:
                    return new Error(`Unsupported private key EC OID: ${ecOID}`);
                }
              } else {
                return new Error(errMsg);
              }
            } catch {
              return new Error(errMsg);
            }
            privPEM = makePEM("EC PRIVATE", privBlob);
            const pubBlob = genOpenSSLECDSAPubFromPriv(ecSSLName, ecPriv);
            pubPEM = genOpenSSLECDSAPub(ecOID, pubBlob);
            pubSSH = genOpenSSHECDSAPub(ecOID, pubBlob);
            break;
          }
        }
        return new OpenSSH_Old_Private(
          type,
          "",
          privPEM,
          pubPEM,
          pubSSH,
          algo,
          decrypted
        );
      };
    }
    function PPK_Private(type, comment, privPEM, pubPEM, pubSSH, algo, decrypted) {
      this.type = type;
      this.comment = comment;
      this[SYM_PRIV_PEM] = privPEM;
      this[SYM_PUB_PEM] = pubPEM;
      this[SYM_PUB_SSH] = pubSSH;
      this[SYM_HASH_ALGO] = algo;
      this[SYM_DECRYPTED] = decrypted;
    }
    __name(PPK_Private, "PPK_Private");
    PPK_Private.prototype = BaseKey;
    {
      const EMPTY_PASSPHRASE = Buffer.alloc(0);
      const PPK_IV = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
      const PPK_PP1 = Buffer.from([0, 0, 0, 0]);
      const PPK_PP2 = Buffer.from([0, 0, 0, 1]);
      const regexp = /^PuTTY-User-Key-File-2: (ssh-(?:rsa|dss))\r?\nEncryption: (aes256-cbc|none)\r?\nComment: ([^\r\n]*)\r?\nPublic-Lines: \d+\r?\n([\s\S]+?)\r?\nPrivate-Lines: \d+\r?\n([\s\S]+?)\r?\nPrivate-MAC: ([^\r\n]+)/;
      PPK_Private.parse = (str, passphrase) => {
        const m = regexp.exec(str);
        if (m === null)
          return null;
        const cipherName = m[2];
        const encrypted = cipherName !== "none";
        if (encrypted && !passphrase) {
          return new Error(
            "Encrypted PPK private key detected, but no passphrase given"
          );
        }
        let privBlob = Buffer.from(m[5], "base64");
        if (encrypted) {
          const encInfo = CIPHER_INFO[cipherName];
          let cipherKey = combineBuffers(
            createHash("sha1").update(PPK_PP1).update(passphrase).digest(),
            createHash("sha1").update(PPK_PP2).update(passphrase).digest()
          );
          if (cipherKey.length > encInfo.keyLen)
            cipherKey = bufferSlice(cipherKey, 0, encInfo.keyLen);
          try {
            const decipher = createDecipheriv(encInfo.sslName, cipherKey, PPK_IV);
            decipher.setAutoPadding(false);
            privBlob = combineBuffers(
              decipher.update(privBlob),
              decipher.final()
            );
          } catch (ex) {
            return ex;
          }
        }
        const type = m[1];
        const comment = m[3];
        const pubBlob = Buffer.from(m[4], "base64");
        const mac = m[6];
        const typeLen = type.length;
        const cipherNameLen = cipherName.length;
        const commentLen = Buffer.byteLength(comment);
        const pubLen = pubBlob.length;
        const privLen = privBlob.length;
        const macData = Buffer.allocUnsafe(4 + typeLen + 4 + cipherNameLen + 4 + commentLen + 4 + pubLen + 4 + privLen);
        let p2 = 0;
        writeUInt32BE(macData, typeLen, p2);
        macData.utf8Write(type, p2 += 4, typeLen);
        writeUInt32BE(macData, cipherNameLen, p2 += typeLen);
        macData.utf8Write(cipherName, p2 += 4, cipherNameLen);
        writeUInt32BE(macData, commentLen, p2 += cipherNameLen);
        macData.utf8Write(comment, p2 += 4, commentLen);
        writeUInt32BE(macData, pubLen, p2 += commentLen);
        macData.set(pubBlob, p2 += 4);
        writeUInt32BE(macData, privLen, p2 += pubLen);
        macData.set(privBlob, p2 + 4);
        if (!passphrase)
          passphrase = EMPTY_PASSPHRASE;
        const calcMAC = createHmac(
          "sha1",
          createHash("sha1").update("putty-private-key-file-mac-key").update(passphrase).digest()
        ).update(macData).digest("hex");
        if (calcMAC !== mac) {
          if (encrypted) {
            return new Error(
              "PPK private key integrity check failed -- bad passphrase?"
            );
          }
          return new Error("PPK private key integrity check failed");
        }
        let pubPEM;
        let pubSSH;
        let privPEM;
        pubBlob._pos = 0;
        skipFields(pubBlob, 1);
        switch (type) {
          case "ssh-rsa": {
            const e = readString(pubBlob, pubBlob._pos);
            if (e === void 0)
              return new Error("Malformed PPK public key");
            const n = readString(pubBlob, pubBlob._pos);
            if (n === void 0)
              return new Error("Malformed PPK public key");
            const d = readString(privBlob, 0);
            if (d === void 0)
              return new Error("Malformed PPK private key");
            const p3 = readString(privBlob, privBlob._pos);
            if (p3 === void 0)
              return new Error("Malformed PPK private key");
            const q = readString(privBlob, privBlob._pos);
            if (q === void 0)
              return new Error("Malformed PPK private key");
            const iqmp = readString(privBlob, privBlob._pos);
            if (iqmp === void 0)
              return new Error("Malformed PPK private key");
            pubPEM = genOpenSSLRSAPub(n, e);
            pubSSH = genOpenSSHRSAPub(n, e);
            privPEM = genOpenSSLRSAPriv(n, e, d, iqmp, p3, q);
            break;
          }
          case "ssh-dss": {
            const p3 = readString(pubBlob, pubBlob._pos);
            if (p3 === void 0)
              return new Error("Malformed PPK public key");
            const q = readString(pubBlob, pubBlob._pos);
            if (q === void 0)
              return new Error("Malformed PPK public key");
            const g = readString(pubBlob, pubBlob._pos);
            if (g === void 0)
              return new Error("Malformed PPK public key");
            const y = readString(pubBlob, pubBlob._pos);
            if (y === void 0)
              return new Error("Malformed PPK public key");
            const x = readString(privBlob, 0);
            if (x === void 0)
              return new Error("Malformed PPK private key");
            pubPEM = genOpenSSLDSAPub(p3, q, g, y);
            pubSSH = genOpenSSHDSAPub(p3, q, g, y);
            privPEM = genOpenSSLDSAPriv(p3, q, g, y, x);
            break;
          }
        }
        return new PPK_Private(
          type,
          comment,
          privPEM,
          pubPEM,
          pubSSH,
          "sha1",
          encrypted
        );
      };
    }
    function OpenSSH_Public(type, comment, pubPEM, pubSSH, algo) {
      this.type = type;
      this.comment = comment;
      this[SYM_PRIV_PEM] = null;
      this[SYM_PUB_PEM] = pubPEM;
      this[SYM_PUB_SSH] = pubSSH;
      this[SYM_HASH_ALGO] = algo;
      this[SYM_DECRYPTED] = false;
    }
    __name(OpenSSH_Public, "OpenSSH_Public");
    OpenSSH_Public.prototype = BaseKey;
    {
      let regexp;
      if (eddsaSupported)
        regexp = /^(((?:ssh-(?:rsa|dss|ed25519))|ecdsa-sha2-nistp(?:256|384|521))(?:-cert-v0[01]@openssh.com)?) ([A-Z0-9a-z/+=]+)(?:$|\s+([\S].*)?)$/;
      else
        regexp = /^(((?:ssh-(?:rsa|dss))|ecdsa-sha2-nistp(?:256|384|521))(?:-cert-v0[01]@openssh.com)?) ([A-Z0-9a-z/+=]+)(?:$|\s+([\S].*)?)$/;
      OpenSSH_Public.parse = (str) => {
        const m = regexp.exec(str);
        if (m === null)
          return null;
        const fullType = m[1];
        const baseType = m[2];
        const data = Buffer.from(m[3], "base64");
        const comment = m[4] || "";
        const type = readString(data, data._pos, true);
        if (type === void 0 || type.indexOf(baseType) !== 0)
          return new Error("Malformed OpenSSH public key");
        return parseDER(data, baseType, comment, fullType);
      };
    }
    function RFC4716_Public(type, comment, pubPEM, pubSSH, algo) {
      this.type = type;
      this.comment = comment;
      this[SYM_PRIV_PEM] = null;
      this[SYM_PUB_PEM] = pubPEM;
      this[SYM_PUB_SSH] = pubSSH;
      this[SYM_HASH_ALGO] = algo;
      this[SYM_DECRYPTED] = false;
    }
    __name(RFC4716_Public, "RFC4716_Public");
    RFC4716_Public.prototype = BaseKey;
    {
      const regexp = /^---- BEGIN SSH2 PUBLIC KEY ----(?:\r?\n)((?:.{0,72}\r?\n)+)---- END SSH2 PUBLIC KEY ----$/;
      const RE_DATA = /^[A-Z0-9a-z/+=\r\n]+$/;
      const RE_HEADER = /^([\x21-\x39\x3B-\x7E]{1,64}): ((?:[^\\]*\\\r?\n)*[^\r\n]+)\r?\n/gm;
      const RE_HEADER_ENDS = /\\\r?\n/g;
      RFC4716_Public.parse = (str) => {
        let m = regexp.exec(str);
        if (m === null)
          return null;
        const body = m[1];
        let dataStart = 0;
        let comment = "";
        while (m = RE_HEADER.exec(body)) {
          const headerName = m[1];
          const headerValue = m[2].replace(RE_HEADER_ENDS, "");
          if (headerValue.length > 1024) {
            RE_HEADER.lastIndex = 0;
            return new Error("Malformed RFC4716 public key");
          }
          dataStart = RE_HEADER.lastIndex;
          if (headerName.toLowerCase() === "comment") {
            comment = headerValue;
            if (comment.length > 1 && comment.charCodeAt(0) === 34 && comment.charCodeAt(comment.length - 1) === 34) {
              comment = comment.slice(1, -1);
            }
          }
        }
        let data = body.slice(dataStart);
        if (!RE_DATA.test(data))
          return new Error("Malformed RFC4716 public key");
        data = Buffer.from(data, "base64");
        const type = readString(data, 0, true);
        if (type === void 0)
          return new Error("Malformed RFC4716 public key");
        let pubPEM = null;
        let pubSSH = null;
        switch (type) {
          case "ssh-rsa": {
            const e = readString(data, data._pos);
            if (e === void 0)
              return new Error("Malformed RFC4716 public key");
            const n = readString(data, data._pos);
            if (n === void 0)
              return new Error("Malformed RFC4716 public key");
            pubPEM = genOpenSSLRSAPub(n, e);
            pubSSH = genOpenSSHRSAPub(n, e);
            break;
          }
          case "ssh-dss": {
            const p2 = readString(data, data._pos);
            if (p2 === void 0)
              return new Error("Malformed RFC4716 public key");
            const q = readString(data, data._pos);
            if (q === void 0)
              return new Error("Malformed RFC4716 public key");
            const g = readString(data, data._pos);
            if (g === void 0)
              return new Error("Malformed RFC4716 public key");
            const y = readString(data, data._pos);
            if (y === void 0)
              return new Error("Malformed RFC4716 public key");
            pubPEM = genOpenSSLDSAPub(p2, q, g, y);
            pubSSH = genOpenSSHDSAPub(p2, q, g, y);
            break;
          }
          default:
            return new Error("Malformed RFC4716 public key");
        }
        return new RFC4716_Public(type, comment, pubPEM, pubSSH, "sha1");
      };
    }
    function parseDER(data, baseType, comment, fullType) {
      if (!isSupportedKeyType(baseType))
        return new Error(`Unsupported OpenSSH public key type: ${baseType}`);
      let algo;
      let oid;
      let pubPEM = null;
      let pubSSH = null;
      switch (baseType) {
        case "ssh-rsa": {
          const e = readString(data, data._pos || 0);
          if (e === void 0)
            return new Error("Malformed OpenSSH public key");
          const n = readString(data, data._pos);
          if (n === void 0)
            return new Error("Malformed OpenSSH public key");
          pubPEM = genOpenSSLRSAPub(n, e);
          pubSSH = genOpenSSHRSAPub(n, e);
          algo = "sha1";
          break;
        }
        case "ssh-dss": {
          const p2 = readString(data, data._pos || 0);
          if (p2 === void 0)
            return new Error("Malformed OpenSSH public key");
          const q = readString(data, data._pos);
          if (q === void 0)
            return new Error("Malformed OpenSSH public key");
          const g = readString(data, data._pos);
          if (g === void 0)
            return new Error("Malformed OpenSSH public key");
          const y = readString(data, data._pos);
          if (y === void 0)
            return new Error("Malformed OpenSSH public key");
          pubPEM = genOpenSSLDSAPub(p2, q, g, y);
          pubSSH = genOpenSSHDSAPub(p2, q, g, y);
          algo = "sha1";
          break;
        }
        case "ssh-ed25519": {
          const edpub = readString(data, data._pos || 0);
          if (edpub === void 0 || edpub.length !== 32)
            return new Error("Malformed OpenSSH public key");
          pubPEM = genOpenSSLEdPub(edpub);
          pubSSH = genOpenSSHEdPub(edpub);
          algo = null;
          break;
        }
        case "ecdsa-sha2-nistp256":
          algo = "sha256";
          oid = "1.2.840.10045.3.1.7";
        // FALLTHROUGH
        case "ecdsa-sha2-nistp384":
          if (algo === void 0) {
            algo = "sha384";
            oid = "1.3.132.0.34";
          }
        // FALLTHROUGH
        case "ecdsa-sha2-nistp521": {
          if (algo === void 0) {
            algo = "sha512";
            oid = "1.3.132.0.35";
          }
          if (!skipFields(data, 1))
            return new Error("Malformed OpenSSH public key");
          const ecpub = readString(data, data._pos || 0);
          if (ecpub === void 0)
            return new Error("Malformed OpenSSH public key");
          pubPEM = genOpenSSLECDSAPub(oid, ecpub);
          pubSSH = genOpenSSHECDSAPub(oid, ecpub);
          break;
        }
        default:
          return new Error(`Unsupported OpenSSH public key type: ${baseType}`);
      }
      return new OpenSSH_Public(fullType, comment, pubPEM, pubSSH, algo);
    }
    __name(parseDER, "parseDER");
    function isSupportedKeyType(type) {
      switch (type) {
        case "ssh-rsa":
        case "ssh-dss":
        case "ecdsa-sha2-nistp256":
        case "ecdsa-sha2-nistp384":
        case "ecdsa-sha2-nistp521":
          return true;
        case "ssh-ed25519":
          if (eddsaSupported)
            return true;
        // FALLTHROUGH
        default:
          return false;
      }
    }
    __name(isSupportedKeyType, "isSupportedKeyType");
    function isParsedKey(val) {
      if (!val)
        return false;
      return typeof val[SYM_DECRYPTED] === "boolean";
    }
    __name(isParsedKey, "isParsedKey");
    function parseKey(data, passphrase) {
      if (isParsedKey(data))
        return data;
      let origBuffer;
      if (Buffer.isBuffer(data)) {
        origBuffer = data;
        data = data.utf8Slice(0, data.length).trim();
      } else if (typeof data === "string") {
        data = data.trim();
      } else {
        return new Error("Key data must be a Buffer or string");
      }
      if (passphrase != void 0) {
        if (typeof passphrase === "string")
          passphrase = Buffer.from(passphrase);
        else if (!Buffer.isBuffer(passphrase))
          return new Error("Passphrase must be a string or Buffer when supplied");
      }
      let ret;
      if ((ret = OpenSSH_Private.parse(data, passphrase)) !== null)
        return ret;
      if ((ret = OpenSSH_Old_Private.parse(data, passphrase)) !== null)
        return ret;
      if ((ret = PPK_Private.parse(data, passphrase)) !== null)
        return ret;
      if ((ret = OpenSSH_Public.parse(data)) !== null)
        return ret;
      if ((ret = RFC4716_Public.parse(data)) !== null)
        return ret;
      if (origBuffer) {
        binaryKeyParser.init(origBuffer, 0);
        const type = binaryKeyParser.readString(true);
        if (type !== void 0) {
          data = binaryKeyParser.readRaw();
          if (data !== void 0) {
            ret = parseDER(data, type, "", type);
            if (ret instanceof Error)
              ret = null;
          }
        }
        binaryKeyParser.clear();
      }
      if (ret)
        return ret;
      return new Error("Unsupported key format");
    }
    __name(parseKey, "parseKey");
    module.exports = {
      isParsedKey,
      isSupportedKeyType,
      parseDERKey: /* @__PURE__ */ __name((data, type) => parseDER(data, type, "", type), "parseDERKey"),
      parseKey
    };
  }
});

// node_modules/ssh2/lib/agent.js
var require_agent = __commonJS({
  "node_modules/ssh2/lib/agent.js"(exports, module) {
    "use strict";
    var { Socket } = require_net();
    var { Duplex: Duplex2 } = require_stream();
    var { resolve } = require_path();
    var { readFile } = require_fs();
    var { execFile, spawn } = require_child_process();
    var { isParsedKey, parseKey } = require_keyParser();
    var {
      makeBufferParser,
      readUInt32BE,
      writeUInt32BE,
      writeUInt32LE
    } = require_utils();
    function once(cb) {
      let called = false;
      return (...args) => {
        if (called)
          return;
        called = true;
        cb(...args);
      };
    }
    __name(once, "once");
    function concat2(buf1, buf2) {
      const combined = Buffer.allocUnsafe(buf1.length + buf2.length);
      buf1.copy(combined, 0);
      buf2.copy(combined, buf1.length);
      return combined;
    }
    __name(concat2, "concat");
    function noop() {
    }
    __name(noop, "noop");
    var EMPTY_BUF = Buffer.alloc(0);
    var binaryParser = makeBufferParser();
    var BaseAgent = class {
      static {
        __name(this, "BaseAgent");
      }
      getIdentities(cb) {
        cb(new Error("Missing getIdentities() implementation"));
      }
      sign(pubKey, data, options, cb) {
        if (typeof options === "function")
          cb = options;
        cb(new Error("Missing sign() implementation"));
      }
    };
    var OpenSSHAgent = class extends BaseAgent {
      static {
        __name(this, "OpenSSHAgent");
      }
      constructor(socketPath) {
        super();
        this.socketPath = socketPath;
      }
      getStream(cb) {
        cb = once(cb);
        const sock = new Socket();
        sock.on("connect", () => {
          cb(null, sock);
        });
        sock.on("close", onFail).on("end", onFail).on("error", onFail);
        sock.connect(this.socketPath);
        function onFail() {
          try {
            sock.destroy();
          } catch {
          }
          cb(new Error("Failed to connect to agent"));
        }
        __name(onFail, "onFail");
      }
      getIdentities(cb) {
        cb = once(cb);
        this.getStream((err, stream) => {
          function onFail(err2) {
            if (stream) {
              try {
                stream.destroy();
              } catch {
              }
            }
            if (!err2)
              err2 = new Error("Failed to retrieve identities from agent");
            cb(err2);
          }
          __name(onFail, "onFail");
          if (err)
            return onFail(err);
          const protocol = new AgentProtocol(true);
          protocol.on("error", onFail);
          protocol.pipe(stream).pipe(protocol);
          stream.on("close", onFail).on("end", onFail).on("error", onFail);
          protocol.getIdentities((err2, keys) => {
            if (err2)
              return onFail(err2);
            try {
              stream.destroy();
            } catch {
            }
            cb(null, keys);
          });
        });
      }
      sign(pubKey, data, options, cb) {
        if (typeof options === "function") {
          cb = options;
          options = void 0;
        } else if (typeof options !== "object" || options === null) {
          options = void 0;
        }
        cb = once(cb);
        this.getStream((err, stream) => {
          function onFail(err2) {
            if (stream) {
              try {
                stream.destroy();
              } catch {
              }
            }
            if (!err2)
              err2 = new Error("Failed to sign data with agent");
            cb(err2);
          }
          __name(onFail, "onFail");
          if (err)
            return onFail(err);
          const protocol = new AgentProtocol(true);
          protocol.on("error", onFail);
          protocol.pipe(stream).pipe(protocol);
          stream.on("close", onFail).on("end", onFail).on("error", onFail);
          protocol.sign(pubKey, data, options, (err2, sig) => {
            if (err2)
              return onFail(err2);
            try {
              stream.destroy();
            } catch {
            }
            cb(null, sig);
          });
        });
      }
    };
    var PageantAgent = (() => {
      const RET_ERR_BADARGS = 10;
      const RET_ERR_UNAVAILABLE = 11;
      const RET_ERR_NOMAP = 12;
      const RET_ERR_BINSTDIN = 13;
      const RET_ERR_BINSTDOUT = 14;
      const RET_ERR_BADLEN = 15;
      const EXEPATH = resolve("/", "..", "util/pagent.exe");
      const ERROR = {
        [RET_ERR_BADARGS]: new Error("Invalid pagent.exe arguments"),
        [RET_ERR_UNAVAILABLE]: new Error("Pageant is not running"),
        [RET_ERR_NOMAP]: new Error("pagent.exe could not create an mmap"),
        [RET_ERR_BINSTDIN]: new Error("pagent.exe could not set mode for stdin"),
        [RET_ERR_BINSTDOUT]: new Error("pagent.exe could not set mode for stdout"),
        [RET_ERR_BADLEN]: new Error("pagent.exe did not get expected input payload")
      };
      function destroy(stream) {
        stream.buffer = null;
        if (stream.proc) {
          stream.proc.kill();
          stream.proc = void 0;
        }
      }
      __name(destroy, "destroy");
      class PageantSocket extends Duplex2 {
        static {
          __name(this, "PageantSocket");
        }
        constructor() {
          super();
          this.proc = void 0;
          this.buffer = null;
        }
        _read(n) {
        }
        _write(data, encoding, cb) {
          if (this.buffer === null) {
            this.buffer = data;
          } else {
            const newBuffer = Buffer.allocUnsafe(this.buffer.length + data.length);
            this.buffer.copy(newBuffer, 0);
            data.copy(newBuffer, this.buffer.length);
            this.buffer = newBuffer;
          }
          if (this.buffer.length < 4)
            return cb();
          const len = readUInt32BE(this.buffer, 0);
          if (this.buffer.length - 4 < len)
            return cb();
          data = this.buffer.slice(0, 4 + len);
          if (this.buffer.length > 4 + len)
            return cb(new Error("Unexpected multiple agent requests"));
          this.buffer = null;
          let error;
          const proc = this.proc = spawn(EXEPATH, [data.length]);
          proc.stdout.on("data", (data2) => {
            this.push(data2);
          });
          proc.on("error", (err) => {
            error = err;
            cb(error);
          });
          proc.on("close", (code) => {
            this.proc = void 0;
            if (!error) {
              if (error = ERROR[code])
                return cb(error);
              cb();
            }
          });
          proc.stdin.end(data);
        }
        _final(cb) {
          destroy(this);
          cb();
        }
        _destroy(err, cb) {
          destroy(this);
          cb();
        }
      }
      return class PageantAgent extends OpenSSHAgent {
        static {
          __name(this, "PageantAgent");
        }
        getStream(cb) {
          cb(null, new PageantSocket());
        }
      };
    })();
    var CygwinAgent = /* @__PURE__ */ (() => {
      const RE_CYGWIN_SOCK = /^!<socket >(\d+) s ([A-Z0-9]{8}-[A-Z0-9]{8}-[A-Z0-9]{8}-[A-Z0-9]{8})/;
      return class CygwinAgent extends OpenSSHAgent {
        static {
          __name(this, "CygwinAgent");
        }
        getStream(cb) {
          cb = once(cb);
          let socketPath = this.socketPath;
          let triedCygpath = false;
          readFile(socketPath, /* @__PURE__ */ __name(function readCygsocket(err, data) {
            if (err) {
              if (triedCygpath)
                return cb(new Error("Invalid cygwin unix socket path"));
              execFile("cygpath", ["-w", socketPath], (err2, stdout, stderr) => {
                if (err2 || stdout.length === 0)
                  return cb(new Error("Invalid cygwin unix socket path"));
                triedCygpath = true;
                socketPath = stdout.toString().replace(/[\r\n]/g, "");
                readFile(socketPath, readCygsocket);
              });
              return;
            }
            const m = RE_CYGWIN_SOCK.exec(data.toString("ascii"));
            if (!m)
              return cb(new Error("Malformed cygwin unix socket file"));
            let state;
            let bc = 0;
            let isRetrying = false;
            const inBuf = [];
            let sock;
            let credsBuf = Buffer.alloc(12);
            const port = parseInt(m[1], 10);
            const secret = m[2].replace(/-/g, "");
            const secretBuf = Buffer.allocUnsafe(16);
            for (let i = 0, j = 0; j < 32; ++i, j += 2)
              secretBuf[i] = parseInt(secret.substring(j, j + 2), 16);
            for (let i = 0; i < 16; i += 4)
              writeUInt32LE(secretBuf, readUInt32BE(secretBuf, i), i);
            tryConnect();
            function _onconnect() {
              bc = 0;
              state = "secret";
              sock.write(secretBuf);
            }
            __name(_onconnect, "_onconnect");
            function _ondata(data2) {
              bc += data2.length;
              if (state === "secret") {
                if (bc === 16) {
                  bc = 0;
                  state = "creds";
                  sock.write(credsBuf);
                }
                return;
              }
              if (state === "creds") {
                if (!isRetrying)
                  inBuf.push(data2);
                if (bc === 12) {
                  sock.removeListener("connect", _onconnect);
                  sock.removeListener("data", _ondata);
                  sock.removeListener("error", onFail);
                  sock.removeListener("end", onFail);
                  sock.removeListener("close", onFail);
                  if (isRetrying)
                    return cb(null, sock);
                  isRetrying = true;
                  credsBuf = Buffer.concat(inBuf);
                  writeUInt32LE(credsBuf, process.pid, 0);
                  sock.on("error", () => {
                  });
                  sock.destroy();
                  tryConnect();
                }
              }
            }
            __name(_ondata, "_ondata");
            function onFail() {
              cb(new Error("Problem negotiating cygwin unix socket security"));
            }
            __name(onFail, "onFail");
            function tryConnect() {
              sock = new Socket();
              sock.on("connect", _onconnect);
              sock.on("data", _ondata);
              sock.on("error", onFail);
              sock.on("end", onFail);
              sock.on("close", onFail);
              sock.connect(port);
            }
            __name(tryConnect, "tryConnect");
          }, "readCygsocket"));
        }
      };
    })();
    var WINDOWS_PIPE_REGEX = /^[/\\][/\\]\.[/\\]pipe[/\\].+/;
    function createAgent(path) {
      if (process.platform === "win32" && !WINDOWS_PIPE_REGEX.test(path)) {
        return path === "pageant" ? new PageantAgent() : new CygwinAgent(path);
      }
      return new OpenSSHAgent(path);
    }
    __name(createAgent, "createAgent");
    var AgentProtocol = (() => {
      const SSH_AGENTC_REQUEST_IDENTITIES = 11;
      const SSH_AGENTC_SIGN_REQUEST = 13;
      const SSH_AGENT_FAILURE = 5;
      const SSH_AGENT_IDENTITIES_ANSWER = 12;
      const SSH_AGENT_SIGN_RESPONSE = 14;
      const SSH_AGENT_RSA_SHA2_256 = 1 << 1;
      const SSH_AGENT_RSA_SHA2_512 = 1 << 2;
      const ROLE_CLIENT = 0;
      const ROLE_SERVER = 1;
      function processResponses(protocol) {
        let ret;
        while (protocol[SYM_REQS].length) {
          const nextResponse = protocol[SYM_REQS][0][SYM_RESP];
          if (nextResponse === void 0)
            break;
          protocol[SYM_REQS].shift();
          ret = protocol.push(nextResponse);
        }
        return ret;
      }
      __name(processResponses, "processResponses");
      const SYM_TYPE = /* @__PURE__ */ Symbol("Inbound Request Type");
      const SYM_RESP = /* @__PURE__ */ Symbol("Inbound Request Response");
      const SYM_CTX = /* @__PURE__ */ Symbol("Inbound Request Context");
      class AgentInboundRequest {
        static {
          __name(this, "AgentInboundRequest");
        }
        constructor(type, ctx) {
          this[SYM_TYPE] = type;
          this[SYM_RESP] = void 0;
          this[SYM_CTX] = ctx;
        }
        hasResponded() {
          return this[SYM_RESP] !== void 0;
        }
        getType() {
          return this[SYM_TYPE];
        }
        getContext() {
          return this[SYM_CTX];
        }
      }
      function respond(protocol, req, data) {
        req[SYM_RESP] = data;
        return processResponses(protocol);
      }
      __name(respond, "respond");
      function cleanup(protocol) {
        protocol[SYM_BUFFER] = null;
        if (protocol[SYM_MODE] === ROLE_CLIENT) {
          const reqs = protocol[SYM_REQS];
          if (reqs && reqs.length) {
            protocol[SYM_REQS] = [];
            for (const req of reqs)
              req.cb(new Error("No reply from server"));
          }
        }
        try {
          protocol.end();
        } catch {
        }
        setImmediate(() => {
          if (!protocol[SYM_ENDED])
            protocol.emit("end");
          if (!protocol[SYM_CLOSED])
            protocol.emit("close");
        });
      }
      __name(cleanup, "cleanup");
      function onClose() {
        this[SYM_CLOSED] = true;
      }
      __name(onClose, "onClose");
      function onEnd() {
        this[SYM_ENDED] = true;
      }
      __name(onEnd, "onEnd");
      const SYM_REQS = /* @__PURE__ */ Symbol("Requests");
      const SYM_MODE = /* @__PURE__ */ Symbol("Agent Protocol Role");
      const SYM_BUFFER = /* @__PURE__ */ Symbol("Agent Protocol Buffer");
      const SYM_MSGLEN = /* @__PURE__ */ Symbol("Agent Protocol Current Message Length");
      const SYM_CLOSED = /* @__PURE__ */ Symbol("Agent Protocol Closed");
      const SYM_ENDED = /* @__PURE__ */ Symbol("Agent Protocol Ended");
      return class AgentProtocol extends Duplex2 {
        static {
          __name(this, "AgentProtocol");
        }
        /*
            Notes:
              - `constraint` type consists of:
                   byte                    constraint_type
                   byte[]                  constraint_data
                where `constraint_type` is one of:
                  * SSH_AGENT_CONSTRAIN_LIFETIME
                    - `constraint_data` consists of:
                         uint32                  seconds
                  * SSH_AGENT_CONSTRAIN_CONFIRM
                    - `constraint_data` N/A
                  * SSH_AGENT_CONSTRAIN_EXTENSION
                    - `constraint_data` consists of:
                         string                  extension name
                         byte[]                  extension-specific details
        */
        constructor(isClient) {
          super({ autoDestroy: true, emitClose: false });
          this[SYM_MODE] = isClient ? ROLE_CLIENT : ROLE_SERVER;
          this[SYM_REQS] = [];
          this[SYM_BUFFER] = null;
          this[SYM_MSGLEN] = -1;
          this.once("end", onEnd);
          this.once("close", onClose);
        }
        _read(n) {
        }
        _write(data, encoding, cb) {
          if (this[SYM_BUFFER] === null)
            this[SYM_BUFFER] = data;
          else
            this[SYM_BUFFER] = concat2(this[SYM_BUFFER], data);
          let buffer = this[SYM_BUFFER];
          let bufferLen = buffer.length;
          let p2 = 0;
          while (p2 < bufferLen) {
            if (bufferLen < 5)
              break;
            if (this[SYM_MSGLEN] === -1)
              this[SYM_MSGLEN] = readUInt32BE(buffer, p2);
            if (bufferLen < 4 + this[SYM_MSGLEN])
              break;
            const msgType = buffer[p2 += 4];
            ++p2;
            if (this[SYM_MODE] === ROLE_CLIENT) {
              if (this[SYM_REQS].length === 0)
                return cb(new Error("Received unexpected message from server"));
              const req = this[SYM_REQS].shift();
              switch (msgType) {
                case SSH_AGENT_FAILURE:
                  req.cb(new Error("Agent responded with failure"));
                  break;
                case SSH_AGENT_IDENTITIES_ANSWER: {
                  if (req.type !== SSH_AGENTC_REQUEST_IDENTITIES)
                    return cb(new Error("Agent responded with wrong message type"));
                  binaryParser.init(buffer, p2);
                  const numKeys = binaryParser.readUInt32BE();
                  if (numKeys === void 0) {
                    binaryParser.clear();
                    return cb(new Error("Malformed agent response"));
                  }
                  const keys = [];
                  for (let i = 0; i < numKeys; ++i) {
                    let pubKey = binaryParser.readString();
                    if (pubKey === void 0) {
                      binaryParser.clear();
                      return cb(new Error("Malformed agent response"));
                    }
                    const comment = binaryParser.readString(true);
                    if (comment === void 0) {
                      binaryParser.clear();
                      return cb(new Error("Malformed agent response"));
                    }
                    pubKey = parseKey(pubKey);
                    if (pubKey instanceof Error)
                      continue;
                    pubKey.comment = pubKey.comment || comment;
                    keys.push(pubKey);
                  }
                  p2 = binaryParser.pos();
                  binaryParser.clear();
                  req.cb(null, keys);
                  break;
                }
                case SSH_AGENT_SIGN_RESPONSE: {
                  if (req.type !== SSH_AGENTC_SIGN_REQUEST)
                    return cb(new Error("Agent responded with wrong message type"));
                  binaryParser.init(buffer, p2);
                  let signature = binaryParser.readString();
                  p2 = binaryParser.pos();
                  binaryParser.clear();
                  if (signature === void 0)
                    return cb(new Error("Malformed agent response"));
                  binaryParser.init(signature, 0);
                  binaryParser.readString(true);
                  signature = binaryParser.readString();
                  binaryParser.clear();
                  if (signature === void 0)
                    return cb(new Error("Malformed OpenSSH signature format"));
                  req.cb(null, signature);
                  break;
                }
                default:
                  return cb(
                    new Error("Agent responded with unsupported message type")
                  );
              }
            } else {
              switch (msgType) {
                case SSH_AGENTC_REQUEST_IDENTITIES: {
                  const req = new AgentInboundRequest(msgType);
                  this[SYM_REQS].push(req);
                  this.emit("identities", req);
                  break;
                }
                case SSH_AGENTC_SIGN_REQUEST: {
                  binaryParser.init(buffer, p2);
                  let pubKey = binaryParser.readString();
                  const data2 = binaryParser.readString();
                  const flagsVal = binaryParser.readUInt32BE();
                  p2 = binaryParser.pos();
                  binaryParser.clear();
                  if (flagsVal === void 0) {
                    const req2 = new AgentInboundRequest(msgType);
                    this[SYM_REQS].push(req2);
                    return this.failureReply(req2);
                  }
                  pubKey = parseKey(pubKey);
                  if (pubKey instanceof Error) {
                    const req2 = new AgentInboundRequest(msgType);
                    this[SYM_REQS].push(req2);
                    return this.failureReply(req2);
                  }
                  const flags = {
                    hash: void 0
                  };
                  let ctx;
                  if (pubKey.type === "ssh-rsa") {
                    if (flagsVal & SSH_AGENT_RSA_SHA2_256) {
                      ctx = "rsa-sha2-256";
                      flags.hash = "sha256";
                    } else if (flagsVal & SSH_AGENT_RSA_SHA2_512) {
                      ctx = "rsa-sha2-512";
                      flags.hash = "sha512";
                    }
                  }
                  if (ctx === void 0)
                    ctx = pubKey.type;
                  const req = new AgentInboundRequest(msgType, ctx);
                  this[SYM_REQS].push(req);
                  this.emit("sign", req, pubKey, data2, flags);
                  break;
                }
                default: {
                  const req = new AgentInboundRequest(msgType);
                  this[SYM_REQS].push(req);
                  this.failureReply(req);
                }
              }
            }
            this[SYM_MSGLEN] = -1;
            if (p2 === bufferLen) {
              this[SYM_BUFFER] = null;
              break;
            } else {
              this[SYM_BUFFER] = buffer = buffer.slice(p2);
              bufferLen = buffer.length;
              p2 = 0;
            }
          }
          cb();
        }
        _destroy(err, cb) {
          cleanup(this);
          cb();
        }
        _final(cb) {
          cleanup(this);
          cb();
        }
        // Client->Server messages =================================================
        sign(pubKey, data, options, cb) {
          if (this[SYM_MODE] !== ROLE_CLIENT)
            throw new Error("Client-only method called with server role");
          if (typeof options === "function") {
            cb = options;
            options = void 0;
          } else if (typeof options !== "object" || options === null) {
            options = void 0;
          }
          let flags = 0;
          pubKey = parseKey(pubKey);
          if (pubKey instanceof Error)
            throw new Error("Invalid public key argument");
          if (pubKey.type === "ssh-rsa" && options) {
            switch (options.hash) {
              case "sha256":
                flags = SSH_AGENT_RSA_SHA2_256;
                break;
              case "sha512":
                flags = SSH_AGENT_RSA_SHA2_512;
                break;
            }
          }
          pubKey = pubKey.getPublicSSH();
          const type = SSH_AGENTC_SIGN_REQUEST;
          const keyLen = pubKey.length;
          const dataLen = data.length;
          let p2 = 0;
          const buf = Buffer.allocUnsafe(4 + 1 + 4 + keyLen + 4 + dataLen + 4);
          writeUInt32BE(buf, buf.length - 4, p2);
          buf[p2 += 4] = type;
          writeUInt32BE(buf, keyLen, ++p2);
          pubKey.copy(buf, p2 += 4);
          writeUInt32BE(buf, dataLen, p2 += keyLen);
          data.copy(buf, p2 += 4);
          writeUInt32BE(buf, flags, p2 += dataLen);
          if (typeof cb !== "function")
            cb = noop;
          this[SYM_REQS].push({ type, cb });
          return this.push(buf);
        }
        getIdentities(cb) {
          if (this[SYM_MODE] !== ROLE_CLIENT)
            throw new Error("Client-only method called with server role");
          const type = SSH_AGENTC_REQUEST_IDENTITIES;
          let p2 = 0;
          const buf = Buffer.allocUnsafe(4 + 1);
          writeUInt32BE(buf, buf.length - 4, p2);
          buf[p2 += 4] = type;
          if (typeof cb !== "function")
            cb = noop;
          this[SYM_REQS].push({ type, cb });
          return this.push(buf);
        }
        // Server->Client messages =================================================
        failureReply(req) {
          if (this[SYM_MODE] !== ROLE_SERVER)
            throw new Error("Server-only method called with client role");
          if (!(req instanceof AgentInboundRequest))
            throw new Error("Wrong request argument");
          if (req.hasResponded())
            return true;
          let p2 = 0;
          const buf = Buffer.allocUnsafe(4 + 1);
          writeUInt32BE(buf, buf.length - 4, p2);
          buf[p2 += 4] = SSH_AGENT_FAILURE;
          return respond(this, req, buf);
        }
        getIdentitiesReply(req, keys) {
          if (this[SYM_MODE] !== ROLE_SERVER)
            throw new Error("Server-only method called with client role");
          if (!(req instanceof AgentInboundRequest))
            throw new Error("Wrong request argument");
          if (req.hasResponded())
            return true;
          if (req.getType() !== SSH_AGENTC_REQUEST_IDENTITIES)
            throw new Error("Invalid response to request");
          if (!Array.isArray(keys))
            throw new Error("Keys argument must be an array");
          let totalKeysLen = 4;
          const newKeys = [];
          for (let i = 0; i < keys.length; ++i) {
            const entry = keys[i];
            if (typeof entry !== "object" || entry === null)
              throw new Error(`Invalid key entry: ${entry}`);
            let pubKey;
            let comment;
            if (isParsedKey(entry)) {
              pubKey = entry;
            } else if (isParsedKey(entry.pubKey)) {
              pubKey = entry.pubKey;
            } else {
              if (typeof entry.pubKey !== "object" || entry.pubKey === null)
                continue;
              ({ pubKey, comment } = entry.pubKey);
              pubKey = parseKey(pubKey);
              if (pubKey instanceof Error)
                continue;
            }
            comment = pubKey.comment || comment;
            pubKey = pubKey.getPublicSSH();
            totalKeysLen += 4 + pubKey.length;
            if (comment && typeof comment === "string")
              comment = Buffer.from(comment);
            else if (!Buffer.isBuffer(comment))
              comment = EMPTY_BUF;
            totalKeysLen += 4 + comment.length;
            newKeys.push({ pubKey, comment });
          }
          let p2 = 0;
          const buf = Buffer.allocUnsafe(4 + 1 + totalKeysLen);
          writeUInt32BE(buf, buf.length - 4, p2);
          buf[p2 += 4] = SSH_AGENT_IDENTITIES_ANSWER;
          writeUInt32BE(buf, newKeys.length, ++p2);
          p2 += 4;
          for (let i = 0; i < newKeys.length; ++i) {
            const { pubKey, comment } = newKeys[i];
            writeUInt32BE(buf, pubKey.length, p2);
            pubKey.copy(buf, p2 += 4);
            writeUInt32BE(buf, comment.length, p2 += pubKey.length);
            p2 += 4;
            if (comment.length) {
              comment.copy(buf, p2);
              p2 += comment.length;
            }
          }
          return respond(this, req, buf);
        }
        signReply(req, signature) {
          if (this[SYM_MODE] !== ROLE_SERVER)
            throw new Error("Server-only method called with client role");
          if (!(req instanceof AgentInboundRequest))
            throw new Error("Wrong request argument");
          if (req.hasResponded())
            return true;
          if (req.getType() !== SSH_AGENTC_SIGN_REQUEST)
            throw new Error("Invalid response to request");
          if (!Buffer.isBuffer(signature))
            throw new Error("Signature argument must be a Buffer");
          if (signature.length === 0)
            throw new Error("Signature argument must be non-empty");
          let p2 = 0;
          const sigFormat = req.getContext();
          const sigFormatLen = Buffer.byteLength(sigFormat);
          const buf = Buffer.allocUnsafe(
            4 + 1 + 4 + 4 + sigFormatLen + 4 + signature.length
          );
          writeUInt32BE(buf, buf.length - 4, p2);
          buf[p2 += 4] = SSH_AGENT_SIGN_RESPONSE;
          writeUInt32BE(buf, 4 + sigFormatLen + 4 + signature.length, ++p2);
          writeUInt32BE(buf, sigFormatLen, p2 += 4);
          buf.utf8Write(sigFormat, p2 += 4, sigFormatLen);
          writeUInt32BE(buf, signature.length, p2 += sigFormatLen);
          signature.copy(buf, p2 += 4);
          return respond(this, req, buf);
        }
      };
    })();
    var SYM_AGENT = /* @__PURE__ */ Symbol("Agent");
    var SYM_AGENT_KEYS = /* @__PURE__ */ Symbol("Agent Keys");
    var SYM_AGENT_KEYS_IDX = /* @__PURE__ */ Symbol("Agent Keys Index");
    var SYM_AGENT_CBS = /* @__PURE__ */ Symbol("Agent Init Callbacks");
    var AgentContext = class {
      static {
        __name(this, "AgentContext");
      }
      constructor(agent) {
        if (typeof agent === "string")
          agent = createAgent(agent);
        else if (!isAgent(agent))
          throw new Error("Invalid agent argument");
        this[SYM_AGENT] = agent;
        this[SYM_AGENT_KEYS] = null;
        this[SYM_AGENT_KEYS_IDX] = -1;
        this[SYM_AGENT_CBS] = null;
      }
      init(cb) {
        if (typeof cb !== "function")
          cb = noop;
        if (this[SYM_AGENT_KEYS] === null) {
          if (this[SYM_AGENT_CBS] === null) {
            this[SYM_AGENT_CBS] = [cb];
            const doCbs = /* @__PURE__ */ __name((...args) => {
              process.nextTick(() => {
                const cbs = this[SYM_AGENT_CBS];
                this[SYM_AGENT_CBS] = null;
                for (const cb2 of cbs)
                  cb2(...args);
              });
            }, "doCbs");
            this[SYM_AGENT].getIdentities(once((err, keys) => {
              if (err)
                return doCbs(err);
              if (!Array.isArray(keys)) {
                return doCbs(new Error(
                  "Agent implementation failed to provide keys"
                ));
              }
              const newKeys = [];
              for (let key2 of keys) {
                key2 = parseKey(key2);
                if (key2 instanceof Error) {
                  continue;
                }
                newKeys.push(key2);
              }
              this[SYM_AGENT_KEYS] = newKeys;
              this[SYM_AGENT_KEYS_IDX] = -1;
              doCbs();
            }));
          } else {
            this[SYM_AGENT_CBS].push(cb);
          }
        } else {
          process.nextTick(cb);
        }
      }
      nextKey() {
        if (this[SYM_AGENT_KEYS] === null || ++this[SYM_AGENT_KEYS_IDX] >= this[SYM_AGENT_KEYS].length) {
          return false;
        }
        return this[SYM_AGENT_KEYS][this[SYM_AGENT_KEYS_IDX]];
      }
      currentKey() {
        if (this[SYM_AGENT_KEYS] === null || this[SYM_AGENT_KEYS_IDX] >= this[SYM_AGENT_KEYS].length) {
          return null;
        }
        return this[SYM_AGENT_KEYS][this[SYM_AGENT_KEYS_IDX]];
      }
      pos() {
        if (this[SYM_AGENT_KEYS] === null || this[SYM_AGENT_KEYS_IDX] >= this[SYM_AGENT_KEYS].length) {
          return -1;
        }
        return this[SYM_AGENT_KEYS_IDX];
      }
      reset() {
        this[SYM_AGENT_KEYS_IDX] = -1;
      }
      sign(...args) {
        this[SYM_AGENT].sign(...args);
      }
    };
    function isAgent(val) {
      return val instanceof BaseAgent;
    }
    __name(isAgent, "isAgent");
    module.exports = {
      AgentContext,
      AgentProtocol,
      BaseAgent,
      createAgent,
      CygwinAgent,
      isAgent,
      OpenSSHAgent,
      PageantAgent
    };
  }
});

// node-built-in-modules:http
import libDefault9 from "http";
var require_http = __commonJS({
  "node-built-in-modules:http"(exports, module) {
    module.exports = libDefault9;
  }
});

// node-built-in-modules:https
import libDefault10 from "https";
var require_https = __commonJS({
  "node-built-in-modules:https"(exports, module) {
    module.exports = libDefault10;
  }
});

// node-built-in-modules:tls
import libDefault11 from "tls";
var require_tls = __commonJS({
  "node-built-in-modules:tls"(exports, module) {
    module.exports = libDefault11;
  }
});

// node-built-in-modules:dns
import libDefault12 from "dns";
var require_dns = __commonJS({
  "node-built-in-modules:dns"(exports, module) {
    module.exports = libDefault12;
  }
});

// node-built-in-modules:events
import libDefault13 from "events";
var require_events = __commonJS({
  "node-built-in-modules:events"(exports, module) {
    module.exports = libDefault13;
  }
});

// node-built-in-modules:util
import libDefault14 from "util";
var require_util = __commonJS({
  "node-built-in-modules:util"(exports, module) {
    module.exports = libDefault14;
  }
});

// node-built-in-modules:zlib
import libDefault15 from "zlib";
var require_zlib = __commonJS({
  "node-built-in-modules:zlib"(exports, module) {
    module.exports = libDefault15;
  }
});

// node_modules/ssh2/lib/protocol/zlib.js
var require_zlib2 = __commonJS({
  "node_modules/ssh2/lib/protocol/zlib.js"(exports, module) {
    "use strict";
    var { kMaxLength } = require_buffer();
    var {
      createInflate,
      constants: {
        DEFLATE,
        INFLATE,
        Z_DEFAULT_CHUNK,
        Z_DEFAULT_COMPRESSION,
        Z_DEFAULT_MEMLEVEL,
        Z_DEFAULT_STRATEGY,
        Z_DEFAULT_WINDOWBITS,
        Z_PARTIAL_FLUSH
      }
    } = require_zlib();
    var ZlibHandle = createInflate()._handle.constructor;
    function processCallback() {
      throw new Error("Should not get here");
    }
    __name(processCallback, "processCallback");
    function zlibOnError(message, errno, code) {
      const self2 = this._owner;
      const error = new Error(message);
      error.errno = errno;
      error.code = code;
      self2._err = error;
    }
    __name(zlibOnError, "zlibOnError");
    function _close(engine) {
      if (!engine._handle)
        return;
      engine._handle.close();
      engine._handle = null;
    }
    __name(_close, "_close");
    var Zlib = class {
      static {
        __name(this, "Zlib");
      }
      constructor(mode) {
        const windowBits = Z_DEFAULT_WINDOWBITS;
        const level = Z_DEFAULT_COMPRESSION;
        const memLevel = Z_DEFAULT_MEMLEVEL;
        const strategy = Z_DEFAULT_STRATEGY;
        const dictionary = void 0;
        this._err = void 0;
        this._writeState = new Uint32Array(2);
        this._chunkSize = Z_DEFAULT_CHUNK;
        this._maxOutputLength = kMaxLength;
        this._outBuffer = Buffer.allocUnsafe(this._chunkSize);
        this._outOffset = 0;
        this._handle = new ZlibHandle(mode);
        this._handle._owner = this;
        this._handle.onerror = zlibOnError;
        this._handle.init(
          windowBits,
          level,
          memLevel,
          strategy,
          this._writeState,
          processCallback,
          dictionary
        );
      }
      writeSync(chunk, retChunks) {
        const handle = this._handle;
        if (!handle)
          throw new Error("Invalid Zlib instance");
        let availInBefore = chunk.length;
        let availOutBefore = this._chunkSize - this._outOffset;
        let inOff = 0;
        let availOutAfter;
        let availInAfter;
        let buffers;
        let nread = 0;
        const state = this._writeState;
        let buffer = this._outBuffer;
        let offset = this._outOffset;
        const chunkSize = this._chunkSize;
        while (true) {
          handle.writeSync(
            Z_PARTIAL_FLUSH,
            chunk,
            // in
            inOff,
            // in_off
            availInBefore,
            // in_len
            buffer,
            // out
            offset,
            // out_off
            availOutBefore
          );
          if (this._err)
            throw this._err;
          availOutAfter = state[0];
          availInAfter = state[1];
          const inDelta = availInBefore - availInAfter;
          const have = availOutBefore - availOutAfter;
          if (have > 0) {
            const out = offset === 0 && have === buffer.length ? buffer : buffer.slice(offset, offset + have);
            offset += have;
            if (!buffers)
              buffers = out;
            else if (buffers.push === void 0)
              buffers = [buffers, out];
            else
              buffers.push(out);
            nread += out.byteLength;
            if (nread > this._maxOutputLength) {
              _close(this);
              throw new Error(
                `Output length exceeded maximum of ${this._maxOutputLength}`
              );
            }
          } else if (have !== 0) {
            throw new Error("have should not go down");
          }
          if (availOutAfter === 0 || offset >= chunkSize) {
            availOutBefore = chunkSize;
            offset = 0;
            buffer = Buffer.allocUnsafe(chunkSize);
          }
          if (availOutAfter === 0) {
            inOff += inDelta;
            availInBefore = availInAfter;
          } else {
            break;
          }
        }
        this._outBuffer = buffer;
        this._outOffset = offset;
        if (nread === 0)
          buffers = Buffer.alloc(0);
        if (retChunks) {
          buffers.totalLen = nread;
          return buffers;
        }
        if (buffers.push === void 0)
          return buffers;
        const output = Buffer.allocUnsafe(nread);
        for (let i = 0, p2 = 0; i < buffers.length; ++i) {
          const buf = buffers[i];
          output.set(buf, p2);
          p2 += buf.length;
        }
        return output;
      }
    };
    var ZlibPacketWriter = class {
      static {
        __name(this, "ZlibPacketWriter");
      }
      constructor(protocol) {
        this.allocStart = 0;
        this.allocStartKEX = 0;
        this._protocol = protocol;
        this._zlib = new Zlib(DEFLATE);
      }
      cleanup() {
        if (this._zlib)
          _close(this._zlib);
      }
      alloc(payloadSize, force) {
        return Buffer.allocUnsafe(payloadSize);
      }
      finalize(payload, force) {
        if (this._protocol._kexinit === void 0 || force) {
          const output = this._zlib.writeSync(payload, true);
          const packet = this._protocol._cipher.allocPacket(output.totalLen);
          if (output.push === void 0) {
            packet.set(output, 5);
          } else {
            for (let i = 0, p2 = 5; i < output.length; ++i) {
              const chunk = output[i];
              packet.set(chunk, p2);
              p2 += chunk.length;
            }
          }
          return packet;
        }
        return payload;
      }
    };
    var PacketWriter = class {
      static {
        __name(this, "PacketWriter");
      }
      constructor(protocol) {
        this.allocStart = 5;
        this.allocStartKEX = 5;
        this._protocol = protocol;
      }
      cleanup() {
      }
      alloc(payloadSize, force) {
        if (this._protocol._kexinit === void 0 || force)
          return this._protocol._cipher.allocPacket(payloadSize);
        return Buffer.allocUnsafe(payloadSize);
      }
      finalize(packet, force) {
        return packet;
      }
    };
    var ZlibPacketReader = class {
      static {
        __name(this, "ZlibPacketReader");
      }
      constructor() {
        this._zlib = new Zlib(INFLATE);
      }
      cleanup() {
        if (this._zlib)
          _close(this._zlib);
      }
      read(data) {
        return this._zlib.writeSync(data, false);
      }
    };
    var PacketReader = class {
      static {
        __name(this, "PacketReader");
      }
      cleanup() {
      }
      read(data) {
        return data;
      }
    };
    module.exports = {
      PacketReader,
      PacketWriter,
      ZlibPacketReader,
      ZlibPacketWriter
    };
  }
});

// node_modules/ssh2/lib/protocol/handlers.misc.js
var require_handlers_misc = __commonJS({
  "node_modules/ssh2/lib/protocol/handlers.misc.js"(exports, module) {
    "use strict";
    var {
      bufferSlice,
      bufferParser,
      doFatalError,
      sigSSHToASN1,
      writeUInt32BE
    } = require_utils();
    var {
      CHANNEL_OPEN_FAILURE,
      COMPAT,
      MESSAGE,
      TERMINAL_MODE
    } = require_constants();
    var {
      parseKey
    } = require_keyParser();
    var TERMINAL_MODE_BY_VALUE = Array.from(Object.entries(TERMINAL_MODE)).reduce((obj, [key2, value]) => ({ ...obj, [key2]: value }), {});
    module.exports = {
      // Transport layer protocol ==================================================
      [MESSAGE.DISCONNECT]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const reason = bufferParser.readUInt32BE();
        const desc = bufferParser.readString(true);
        const lang = bufferParser.readString();
        bufferParser.clear();
        if (lang === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed DISCONNECT packet"
          );
        }
        self2._debug && self2._debug(
          `Inbound: Received DISCONNECT (${reason}, "${desc}")`
        );
        const handler2 = self2._handlers.DISCONNECT;
        handler2 && handler2(self2, reason, desc);
      },
      [MESSAGE.IGNORE]: (self2, payload) => {
        self2._debug && self2._debug("Inbound: Received IGNORE");
      },
      [MESSAGE.UNIMPLEMENTED]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const seqno = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (seqno === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed UNIMPLEMENTED packet"
          );
        }
        self2._debug && self2._debug(`Inbound: Received UNIMPLEMENTED (seqno ${seqno})`);
      },
      [MESSAGE.DEBUG]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const display = bufferParser.readBool();
        const msg = bufferParser.readString(true);
        const lang = bufferParser.readString();
        bufferParser.clear();
        if (lang === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed DEBUG packet"
          );
        }
        self2._debug && self2._debug("Inbound: Received DEBUG");
        const handler2 = self2._handlers.DEBUG;
        handler2 && handler2(self2, display, msg);
      },
      [MESSAGE.SERVICE_REQUEST]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const name = bufferParser.readString(true);
        bufferParser.clear();
        if (name === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed SERVICE_REQUEST packet"
          );
        }
        self2._debug && self2._debug(`Inbound: Received SERVICE_REQUEST (${name})`);
        const handler2 = self2._handlers.SERVICE_REQUEST;
        handler2 && handler2(self2, name);
      },
      [MESSAGE.SERVICE_ACCEPT]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const name = bufferParser.readString(true);
        bufferParser.clear();
        if (name === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed SERVICE_ACCEPT packet"
          );
        }
        self2._debug && self2._debug(`Inbound: Received SERVICE_ACCEPT (${name})`);
        const handler2 = self2._handlers.SERVICE_ACCEPT;
        handler2 && handler2(self2, name);
      },
      [MESSAGE.EXT_INFO]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const numExts = bufferParser.readUInt32BE();
        let exts;
        if (numExts !== void 0) {
          exts = [];
          for (let i = 0; i < numExts; ++i) {
            const name = bufferParser.readString(true);
            const data = bufferParser.readString();
            if (data !== void 0) {
              switch (name) {
                case "server-sig-algs": {
                  const algs = data.latin1Slice(0, data.length).split(",");
                  exts.push({ name, algs });
                  continue;
                }
                default:
                  continue;
              }
            }
            exts = void 0;
            break;
          }
        }
        bufferParser.clear();
        if (exts === void 0)
          return doFatalError(self2, "Inbound: Malformed EXT_INFO packet");
        self2._debug && self2._debug("Inbound: Received EXT_INFO");
        const handler2 = self2._handlers.EXT_INFO;
        handler2 && handler2(self2, exts);
      },
      // User auth protocol -- generic =============================================
      [MESSAGE.USERAUTH_REQUEST]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const user = bufferParser.readString(true);
        const service = bufferParser.readString(true);
        const method = bufferParser.readString(true);
        let methodData;
        let methodDesc;
        switch (method) {
          case "none":
            methodData = null;
            break;
          case "password": {
            const isChange = bufferParser.readBool();
            if (isChange !== void 0) {
              methodData = bufferParser.readString(true);
              if (methodData !== void 0 && isChange) {
                const newPassword = bufferParser.readString(true);
                if (newPassword !== void 0)
                  methodData = { oldPassword: methodData, newPassword };
                else
                  methodData = void 0;
              }
            }
            break;
          }
          case "publickey": {
            const hasSig = bufferParser.readBool();
            if (hasSig !== void 0) {
              const keyAlgo = bufferParser.readString(true);
              let realKeyAlgo = keyAlgo;
              const key2 = bufferParser.readString();
              let hashAlgo;
              switch (keyAlgo) {
                case "rsa-sha2-256":
                  realKeyAlgo = "ssh-rsa";
                  hashAlgo = "sha256";
                  break;
                case "rsa-sha2-512":
                  realKeyAlgo = "ssh-rsa";
                  hashAlgo = "sha512";
                  break;
              }
              if (hasSig) {
                const blobEnd = bufferParser.pos();
                let signature = bufferParser.readString();
                if (signature !== void 0) {
                  if (signature.length > 4 + keyAlgo.length + 4 && signature.utf8Slice(4, 4 + keyAlgo.length) === keyAlgo) {
                    signature = bufferSlice(signature, 4 + keyAlgo.length + 4);
                  }
                  signature = sigSSHToASN1(signature, realKeyAlgo);
                  if (signature) {
                    const sessionID = self2._kex.sessionID;
                    const blob = Buffer.allocUnsafe(4 + sessionID.length + blobEnd);
                    writeUInt32BE(blob, sessionID.length, 0);
                    blob.set(sessionID, 4);
                    blob.set(
                      new Uint8Array(payload.buffer, payload.byteOffset, blobEnd),
                      4 + sessionID.length
                    );
                    methodData = {
                      keyAlgo: realKeyAlgo,
                      key: key2,
                      signature,
                      blob,
                      hashAlgo
                    };
                  }
                }
              } else {
                methodData = { keyAlgo: realKeyAlgo, key: key2, hashAlgo };
                methodDesc = "publickey -- check";
              }
            }
            break;
          }
          case "hostbased": {
            const keyAlgo = bufferParser.readString(true);
            let realKeyAlgo = keyAlgo;
            const key2 = bufferParser.readString();
            const localHostname = bufferParser.readString(true);
            const localUsername = bufferParser.readString(true);
            let hashAlgo;
            switch (keyAlgo) {
              case "rsa-sha2-256":
                realKeyAlgo = "ssh-rsa";
                hashAlgo = "sha256";
                break;
              case "rsa-sha2-512":
                realKeyAlgo = "ssh-rsa";
                hashAlgo = "sha512";
                break;
            }
            const blobEnd = bufferParser.pos();
            let signature = bufferParser.readString();
            if (signature !== void 0) {
              if (signature.length > 4 + keyAlgo.length + 4 && signature.utf8Slice(4, 4 + keyAlgo.length) === keyAlgo) {
                signature = bufferSlice(signature, 4 + keyAlgo.length + 4);
              }
              signature = sigSSHToASN1(signature, realKeyAlgo);
              if (signature !== void 0) {
                const sessionID = self2._kex.sessionID;
                const blob = Buffer.allocUnsafe(4 + sessionID.length + blobEnd);
                writeUInt32BE(blob, sessionID.length, 0);
                blob.set(sessionID, 4);
                blob.set(
                  new Uint8Array(payload.buffer, payload.byteOffset, blobEnd),
                  4 + sessionID.length
                );
                methodData = {
                  keyAlgo: realKeyAlgo,
                  key: key2,
                  signature,
                  blob,
                  localHostname,
                  localUsername,
                  hashAlgo
                };
              }
            }
            break;
          }
          case "keyboard-interactive":
            bufferParser.skipString();
            methodData = bufferParser.readList();
            break;
          default:
            if (method !== void 0)
              methodData = bufferParser.readRaw();
        }
        bufferParser.clear();
        if (methodData === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed USERAUTH_REQUEST packet"
          );
        }
        if (methodDesc === void 0)
          methodDesc = method;
        self2._authsQueue.push(method);
        self2._debug && self2._debug(`Inbound: Received USERAUTH_REQUEST (${methodDesc})`);
        const handler2 = self2._handlers.USERAUTH_REQUEST;
        handler2 && handler2(self2, user, service, method, methodData);
      },
      [MESSAGE.USERAUTH_FAILURE]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const authMethods = bufferParser.readList();
        const partialSuccess = bufferParser.readBool();
        bufferParser.clear();
        if (partialSuccess === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed USERAUTH_FAILURE packet"
          );
        }
        self2._debug && self2._debug(`Inbound: Received USERAUTH_FAILURE (${authMethods})`);
        self2._authsQueue.shift();
        const handler2 = self2._handlers.USERAUTH_FAILURE;
        handler2 && handler2(self2, authMethods, partialSuccess);
      },
      [MESSAGE.USERAUTH_SUCCESS]: (self2, payload) => {
        self2._debug && self2._debug("Inbound: Received USERAUTH_SUCCESS");
        self2._authsQueue.shift();
        const handler2 = self2._handlers.USERAUTH_SUCCESS;
        handler2 && handler2(self2);
      },
      [MESSAGE.USERAUTH_BANNER]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const msg = bufferParser.readString(true);
        const lang = bufferParser.readString();
        bufferParser.clear();
        if (lang === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed USERAUTH_BANNER packet"
          );
        }
        self2._debug && self2._debug("Inbound: Received USERAUTH_BANNER");
        const handler2 = self2._handlers.USERAUTH_BANNER;
        handler2 && handler2(self2, msg);
      },
      // User auth protocol -- method-specific =====================================
      60: (self2, payload) => {
        if (!self2._authsQueue.length) {
          self2._debug && self2._debug("Inbound: Received payload type 60 without auth");
          return;
        }
        switch (self2._authsQueue[0]) {
          case "password": {
            bufferParser.init(payload, 1);
            const prompt = bufferParser.readString(true);
            const lang = bufferParser.readString();
            bufferParser.clear();
            if (lang === void 0) {
              return doFatalError(
                self2,
                "Inbound: Malformed USERAUTH_PASSWD_CHANGEREQ packet"
              );
            }
            self2._debug && self2._debug("Inbound: Received USERAUTH_PASSWD_CHANGEREQ");
            const handler2 = self2._handlers.USERAUTH_PASSWD_CHANGEREQ;
            handler2 && handler2(self2, prompt);
            break;
          }
          case "publickey": {
            bufferParser.init(payload, 1);
            const keyAlgo = bufferParser.readString(true);
            const key2 = bufferParser.readString();
            bufferParser.clear();
            if (key2 === void 0) {
              return doFatalError(
                self2,
                "Inbound: Malformed USERAUTH_PK_OK packet"
              );
            }
            self2._debug && self2._debug("Inbound: Received USERAUTH_PK_OK");
            self2._authsQueue.shift();
            const handler2 = self2._handlers.USERAUTH_PK_OK;
            handler2 && handler2(self2, keyAlgo, key2);
            break;
          }
          case "keyboard-interactive": {
            bufferParser.init(payload, 1);
            const name = bufferParser.readString(true);
            const instructions = bufferParser.readString(true);
            bufferParser.readString();
            const numPrompts = bufferParser.readUInt32BE();
            let prompts;
            if (numPrompts !== void 0) {
              prompts = new Array(numPrompts);
              let i;
              for (i = 0; i < numPrompts; ++i) {
                const prompt = bufferParser.readString(true);
                const echo = bufferParser.readBool();
                if (echo === void 0)
                  break;
                prompts[i] = { prompt, echo };
              }
              if (i !== numPrompts)
                prompts = void 0;
            }
            bufferParser.clear();
            if (prompts === void 0) {
              return doFatalError(
                self2,
                "Inbound: Malformed USERAUTH_INFO_REQUEST packet"
              );
            }
            self2._debug && self2._debug("Inbound: Received USERAUTH_INFO_REQUEST");
            const handler2 = self2._handlers.USERAUTH_INFO_REQUEST;
            handler2 && handler2(self2, name, instructions, prompts);
            break;
          }
          default:
            self2._debug && self2._debug("Inbound: Received unexpected payload type 60");
        }
      },
      61: (self2, payload) => {
        if (!self2._authsQueue.length) {
          self2._debug && self2._debug("Inbound: Received payload type 61 without auth");
          return;
        }
        if (self2._authsQueue[0] !== "keyboard-interactive") {
          return doFatalError(
            self2,
            "Inbound: Received unexpected payload type 61"
          );
        }
        bufferParser.init(payload, 1);
        const numResponses = bufferParser.readUInt32BE();
        let responses;
        if (numResponses !== void 0) {
          responses = new Array(numResponses);
          let i;
          for (i = 0; i < numResponses; ++i) {
            const response = bufferParser.readString(true);
            if (response === void 0)
              break;
            responses[i] = response;
          }
          if (i !== numResponses)
            responses = void 0;
        }
        bufferParser.clear();
        if (responses === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed USERAUTH_INFO_RESPONSE packet"
          );
        }
        self2._debug && self2._debug("Inbound: Received USERAUTH_INFO_RESPONSE");
        const handler2 = self2._handlers.USERAUTH_INFO_RESPONSE;
        handler2 && handler2(self2, responses);
      },
      // Connection protocol -- generic ============================================
      [MESSAGE.GLOBAL_REQUEST]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const name = bufferParser.readString(true);
        const wantReply = bufferParser.readBool();
        let data;
        if (wantReply !== void 0) {
          switch (name) {
            case "tcpip-forward":
            case "cancel-tcpip-forward": {
              const bindAddr = bufferParser.readString(true);
              const bindPort = bufferParser.readUInt32BE();
              if (bindPort !== void 0)
                data = { bindAddr, bindPort };
              break;
            }
            case "streamlocal-forward@openssh.com":
            case "cancel-streamlocal-forward@openssh.com": {
              const socketPath = bufferParser.readString(true);
              if (socketPath !== void 0)
                data = { socketPath };
              break;
            }
            case "no-more-sessions@openssh.com":
              data = null;
              break;
            case "hostkeys-00@openssh.com": {
              data = [];
              while (bufferParser.avail() > 0) {
                const keyRaw = bufferParser.readString();
                if (keyRaw === void 0) {
                  data = void 0;
                  break;
                }
                const key2 = parseKey(keyRaw);
                if (!(key2 instanceof Error))
                  data.push(key2);
              }
              break;
            }
            default:
              data = bufferParser.readRaw();
          }
        }
        bufferParser.clear();
        if (data === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed GLOBAL_REQUEST packet"
          );
        }
        self2._debug && self2._debug(`Inbound: GLOBAL_REQUEST (${name})`);
        const handler2 = self2._handlers.GLOBAL_REQUEST;
        if (handler2)
          handler2(self2, name, wantReply, data);
        else
          self2.requestFailure();
      },
      [MESSAGE.REQUEST_SUCCESS]: (self2, payload) => {
        const data = payload.length > 1 ? bufferSlice(payload, 1) : null;
        self2._debug && self2._debug("Inbound: REQUEST_SUCCESS");
        const handler2 = self2._handlers.REQUEST_SUCCESS;
        handler2 && handler2(self2, data);
      },
      [MESSAGE.REQUEST_FAILURE]: (self2, payload) => {
        self2._debug && self2._debug("Inbound: Received REQUEST_FAILURE");
        const handler2 = self2._handlers.REQUEST_FAILURE;
        handler2 && handler2(self2);
      },
      // Connection protocol -- channel-related ====================================
      [MESSAGE.CHANNEL_OPEN]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const type = bufferParser.readString(true);
        const sender = bufferParser.readUInt32BE();
        const window = bufferParser.readUInt32BE();
        const packetSize = bufferParser.readUInt32BE();
        let channelInfo;
        switch (type) {
          case "forwarded-tcpip":
          // S->C
          case "direct-tcpip": {
            const destIP = bufferParser.readString(true);
            const destPort = bufferParser.readUInt32BE();
            const srcIP = bufferParser.readString(true);
            const srcPort = bufferParser.readUInt32BE();
            if (srcPort !== void 0) {
              channelInfo = {
                type,
                sender,
                window,
                packetSize,
                data: { destIP, destPort, srcIP, srcPort }
              };
            }
            break;
          }
          case "forwarded-streamlocal@openssh.com":
          // S->C
          case "direct-streamlocal@openssh.com": {
            const socketPath = bufferParser.readString(true);
            if (socketPath !== void 0) {
              channelInfo = {
                type,
                sender,
                window,
                packetSize,
                data: { socketPath }
              };
            }
            break;
          }
          case "x11": {
            const srcIP = bufferParser.readString(true);
            const srcPort = bufferParser.readUInt32BE();
            if (srcPort !== void 0) {
              channelInfo = {
                type,
                sender,
                window,
                packetSize,
                data: { srcIP, srcPort }
              };
            }
            break;
          }
          default:
            channelInfo = {
              type,
              sender,
              window,
              packetSize,
              data: {}
            };
        }
        bufferParser.clear();
        if (channelInfo === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_OPEN packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_OPEN (s:${sender}, ${type})`);
        const handler2 = self2._handlers.CHANNEL_OPEN;
        if (handler2) {
          handler2(self2, channelInfo);
        } else {
          self2.channelOpenFail(
            channelInfo.sender,
            CHANNEL_OPEN_FAILURE.ADMINISTRATIVELY_PROHIBITED,
            "",
            ""
          );
        }
      },
      [MESSAGE.CHANNEL_OPEN_CONFIRMATION]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const sender = bufferParser.readUInt32BE();
        const window = bufferParser.readUInt32BE();
        const packetSize = bufferParser.readUInt32BE();
        const data = bufferParser.avail() ? bufferParser.readRaw() : void 0;
        bufferParser.clear();
        if (packetSize === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_OPEN_CONFIRMATION packet"
          );
        }
        self2._debug && self2._debug(
          `Inbound: CHANNEL_OPEN_CONFIRMATION (r:${recipient}, s:${sender})`
        );
        const handler2 = self2._handlers.CHANNEL_OPEN_CONFIRMATION;
        if (handler2)
          handler2(self2, { recipient, sender, window, packetSize, data });
      },
      [MESSAGE.CHANNEL_OPEN_FAILURE]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const reason = bufferParser.readUInt32BE();
        const description = bufferParser.readString(true);
        const lang = bufferParser.readString();
        bufferParser.clear();
        if (lang === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_OPEN_FAILURE packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_OPEN_FAILURE (r:${recipient})`);
        const handler2 = self2._handlers.CHANNEL_OPEN_FAILURE;
        handler2 && handler2(self2, recipient, reason, description);
      },
      [MESSAGE.CHANNEL_WINDOW_ADJUST]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const bytesToAdd = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (bytesToAdd === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_WINDOW_ADJUST packet"
          );
        }
        self2._debug && self2._debug(
          `Inbound: CHANNEL_WINDOW_ADJUST (r:${recipient}, ${bytesToAdd})`
        );
        const handler2 = self2._handlers.CHANNEL_WINDOW_ADJUST;
        handler2 && handler2(self2, recipient, bytesToAdd);
      },
      [MESSAGE.CHANNEL_DATA]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const data = bufferParser.readString();
        bufferParser.clear();
        if (data === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_DATA packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_DATA (r:${recipient}, ${data.length})`);
        const handler2 = self2._handlers.CHANNEL_DATA;
        handler2 && handler2(self2, recipient, data);
      },
      [MESSAGE.CHANNEL_EXTENDED_DATA]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const type = bufferParser.readUInt32BE();
        const data = bufferParser.readString();
        bufferParser.clear();
        if (data === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_EXTENDED_DATA packet"
          );
        }
        self2._debug && self2._debug(
          `Inbound: CHANNEL_EXTENDED_DATA (r:${recipient}, ${data.length})`
        );
        const handler2 = self2._handlers.CHANNEL_EXTENDED_DATA;
        handler2 && handler2(self2, recipient, data, type);
      },
      [MESSAGE.CHANNEL_EOF]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (recipient === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_EOF packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_EOF (r:${recipient})`);
        const handler2 = self2._handlers.CHANNEL_EOF;
        handler2 && handler2(self2, recipient);
      },
      [MESSAGE.CHANNEL_CLOSE]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (recipient === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_CLOSE packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_CLOSE (r:${recipient})`);
        const handler2 = self2._handlers.CHANNEL_CLOSE;
        handler2 && handler2(self2, recipient);
      },
      [MESSAGE.CHANNEL_REQUEST]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        const type = bufferParser.readString(true);
        const wantReply = bufferParser.readBool();
        let data;
        if (wantReply !== void 0) {
          switch (type) {
            case "exit-status":
              data = bufferParser.readUInt32BE();
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${data})`
              );
              break;
            case "exit-signal": {
              let signal;
              let coreDumped;
              if (self2._compatFlags & COMPAT.OLD_EXIT) {
                const num = bufferParser.readUInt32BE();
                switch (num) {
                  case 1:
                    signal = "HUP";
                    break;
                  case 2:
                    signal = "INT";
                    break;
                  case 3:
                    signal = "QUIT";
                    break;
                  case 6:
                    signal = "ABRT";
                    break;
                  case 9:
                    signal = "KILL";
                    break;
                  case 14:
                    signal = "ALRM";
                    break;
                  case 15:
                    signal = "TERM";
                    break;
                  default:
                    if (num !== void 0) {
                      signal = `UNKNOWN (${num})`;
                    }
                }
                coreDumped = false;
              } else {
                signal = bufferParser.readString(true);
                coreDumped = bufferParser.readBool();
                if (coreDumped === void 0)
                  signal = void 0;
              }
              const errorMessage = bufferParser.readString(true);
              if (bufferParser.skipString() !== void 0)
                data = { signal, coreDumped, errorMessage };
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${signal})`
              );
              break;
            }
            case "pty-req": {
              const term = bufferParser.readString(true);
              const cols = bufferParser.readUInt32BE();
              const rows = bufferParser.readUInt32BE();
              const width = bufferParser.readUInt32BE();
              const height = bufferParser.readUInt32BE();
              const modesBinary = bufferParser.readString();
              if (modesBinary !== void 0) {
                bufferParser.init(modesBinary, 1);
                let modes = {};
                while (bufferParser.avail()) {
                  const opcode = bufferParser.readByte();
                  if (opcode === TERMINAL_MODE.TTY_OP_END)
                    break;
                  const name = TERMINAL_MODE_BY_VALUE[opcode];
                  const value = bufferParser.readUInt32BE();
                  if (opcode === void 0 || name === void 0 || value === void 0) {
                    modes = void 0;
                    break;
                  }
                  modes[name] = value;
                }
                if (modes !== void 0)
                  data = { term, cols, rows, width, height, modes };
              }
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
              break;
            }
            case "window-change": {
              const cols = bufferParser.readUInt32BE();
              const rows = bufferParser.readUInt32BE();
              const width = bufferParser.readUInt32BE();
              const height = bufferParser.readUInt32BE();
              if (height !== void 0)
                data = { cols, rows, width, height };
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
              break;
            }
            case "x11-req": {
              const single = bufferParser.readBool();
              const protocol = bufferParser.readString(true);
              const cookie = bufferParser.readString();
              const screen = bufferParser.readUInt32BE();
              if (screen !== void 0)
                data = { single, protocol, cookie, screen };
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
              break;
            }
            case "env": {
              const name = bufferParser.readString(true);
              const value = bufferParser.readString(true);
              if (value !== void 0)
                data = { name, value };
              if (self2._debug) {
                self2._debug(
                  `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${name}=${value})`
                );
              }
              break;
            }
            case "shell":
              data = null;
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
              break;
            case "exec":
              data = bufferParser.readString(true);
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${data})`
              );
              break;
            case "subsystem":
              data = bufferParser.readString(true);
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${data})`
              );
              break;
            case "signal":
              data = bufferParser.readString(true);
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${data})`
              );
              break;
            case "xon-xoff":
              data = bufferParser.readBool();
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type}: ${data})`
              );
              break;
            case "auth-agent-req@openssh.com":
              data = null;
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
              break;
            default:
              data = bufferParser.avail() ? bufferParser.readRaw() : null;
              self2._debug && self2._debug(
                `Inbound: CHANNEL_REQUEST (r:${recipient}, ${type})`
              );
          }
        }
        bufferParser.clear();
        if (data === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_REQUEST packet"
          );
        }
        const handler2 = self2._handlers.CHANNEL_REQUEST;
        handler2 && handler2(self2, recipient, type, wantReply, data);
      },
      [MESSAGE.CHANNEL_SUCCESS]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (recipient === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_SUCCESS packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_SUCCESS (r:${recipient})`);
        const handler2 = self2._handlers.CHANNEL_SUCCESS;
        handler2 && handler2(self2, recipient);
      },
      [MESSAGE.CHANNEL_FAILURE]: (self2, payload) => {
        bufferParser.init(payload, 1);
        const recipient = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (recipient === void 0) {
          return doFatalError(
            self2,
            "Inbound: Malformed CHANNEL_FAILURE packet"
          );
        }
        self2._debug && self2._debug(`Inbound: CHANNEL_FAILURE (r:${recipient})`);
        const handler2 = self2._handlers.CHANNEL_FAILURE;
        handler2 && handler2(self2, recipient);
      }
    };
  }
});

// node_modules/ssh2/lib/protocol/handlers.js
var require_handlers = __commonJS({
  "node_modules/ssh2/lib/protocol/handlers.js"(exports, module) {
    "use strict";
    var MESSAGE_HANDLERS = new Array(256);
    [
      require_kex().HANDLERS,
      require_handlers_misc()
    ].forEach((handlers) => {
      for (let [type, handler2] of Object.entries(handlers)) {
        type = +type;
        if (isFinite(type) && type >= 0 && type < MESSAGE_HANDLERS.length)
          MESSAGE_HANDLERS[type] = handler2;
      }
    });
    module.exports = MESSAGE_HANDLERS;
  }
});

// node_modules/ssh2/lib/protocol/kex.js
var require_kex = __commonJS({
  "node_modules/ssh2/lib/protocol/kex.js"(exports, module) {
    "use strict";
    var {
      createDiffieHellman,
      createDiffieHellmanGroup,
      createECDH,
      createHash,
      createPublicKey,
      diffieHellman,
      generateKeyPairSync,
      randomFillSync
    } = require_crypto();
    var { Ber } = require_lib();
    var {
      COMPAT,
      curve25519Supported,
      DEFAULT_KEX,
      DEFAULT_SERVER_HOST_KEY,
      DEFAULT_CIPHER,
      DEFAULT_MAC,
      DEFAULT_COMPRESSION,
      DISCONNECT_REASON,
      MESSAGE
    } = require_constants();
    var {
      CIPHER_INFO,
      createCipher,
      createDecipher,
      MAC_INFO
    } = require_crypto2();
    var { parseDERKey } = require_keyParser();
    var {
      bufferFill,
      bufferParser,
      convertSignature,
      doFatalError,
      FastBuffer,
      sigSSHToASN1,
      writeUInt32BE
    } = require_utils();
    var {
      PacketReader,
      PacketWriter,
      ZlibPacketReader,
      ZlibPacketWriter
    } = require_zlib2();
    var MESSAGE_HANDLERS;
    var GEX_MIN_BITS = 2048;
    var GEX_MAX_BITS = 8192;
    var EMPTY_BUFFER = Buffer.alloc(0);
    function kexinit(self2) {
      let payload;
      if (self2._compatFlags & COMPAT.BAD_DHGEX) {
        const entry = self2._offer.lists.kex;
        let kex = entry.array;
        let found = false;
        for (let i = 0; i < kex.length; ++i) {
          if (kex[i].includes("group-exchange")) {
            if (!found) {
              found = true;
              kex = kex.slice();
            }
            kex.splice(i--, 1);
          }
        }
        if (found) {
          let len = 1 + 16 + self2._offer.totalSize + 1 + 4;
          const newKexBuf = Buffer.from(kex.join(","));
          len -= entry.buffer.length - newKexBuf.length;
          const all = self2._offer.lists.all;
          const rest = new Uint8Array(
            all.buffer,
            all.byteOffset + 4 + entry.buffer.length,
            all.length - (4 + entry.buffer.length)
          );
          payload = Buffer.allocUnsafe(len);
          writeUInt32BE(payload, newKexBuf.length, 17);
          payload.set(newKexBuf, 17 + 4);
          payload.set(rest, 17 + 4 + newKexBuf.length);
        }
      }
      if (payload === void 0) {
        payload = Buffer.allocUnsafe(1 + 16 + self2._offer.totalSize + 1 + 4);
        self2._offer.copyAllTo(payload, 17);
      }
      self2._debug && self2._debug("Outbound: Sending KEXINIT");
      payload[0] = MESSAGE.KEXINIT;
      randomFillSync(payload, 1, 16);
      bufferFill(payload, 0, payload.length - 5);
      self2._kexinit = payload;
      self2._packetRW.write.allocStart = 0;
      {
        const p2 = self2._packetRW.write.allocStartKEX;
        const packet = self2._packetRW.write.alloc(payload.length, true);
        packet.set(payload, p2);
        self2._cipher.encrypt(self2._packetRW.write.finalize(packet, true));
      }
    }
    __name(kexinit, "kexinit");
    function handleKexInit(self2, payload) {
      const init = {
        kex: void 0,
        serverHostKey: void 0,
        cs: {
          cipher: void 0,
          mac: void 0,
          compress: void 0,
          lang: void 0
        },
        sc: {
          cipher: void 0,
          mac: void 0,
          compress: void 0,
          lang: void 0
        }
      };
      bufferParser.init(payload, 17);
      if ((init.kex = bufferParser.readList()) === void 0 || (init.serverHostKey = bufferParser.readList()) === void 0 || (init.cs.cipher = bufferParser.readList()) === void 0 || (init.sc.cipher = bufferParser.readList()) === void 0 || (init.cs.mac = bufferParser.readList()) === void 0 || (init.sc.mac = bufferParser.readList()) === void 0 || (init.cs.compress = bufferParser.readList()) === void 0 || (init.sc.compress = bufferParser.readList()) === void 0 || (init.cs.lang = bufferParser.readList()) === void 0 || (init.sc.lang = bufferParser.readList()) === void 0) {
        bufferParser.clear();
        return doFatalError(
          self2,
          "Received malformed KEXINIT",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      const pos = bufferParser.pos();
      const firstFollows = pos < payload.length && payload[pos] === 1;
      bufferParser.clear();
      const local = self2._offer;
      const remote = init;
      let localKex = local.lists.kex.array;
      if (self2._compatFlags & COMPAT.BAD_DHGEX) {
        let found = false;
        for (let i2 = 0; i2 < localKex.length; ++i2) {
          if (localKex[i2].indexOf("group-exchange") !== -1) {
            if (!found) {
              found = true;
              localKex = localKex.slice();
            }
            localKex.splice(i2--, 1);
          }
        }
      }
      let clientList;
      let serverList;
      let i;
      const debug = self2._debug;
      debug && debug("Inbound: Handshake in progress");
      debug && debug(`Handshake: (local) KEX method: ${localKex}`);
      debug && debug(`Handshake: (remote) KEX method: ${remote.kex}`);
      let remoteExtInfoEnabled;
      if (self2._server) {
        serverList = localKex;
        clientList = remote.kex;
        remoteExtInfoEnabled = clientList.indexOf("ext-info-c") !== -1;
      } else {
        serverList = remote.kex;
        clientList = localKex;
        remoteExtInfoEnabled = serverList.indexOf("ext-info-s") !== -1;
      }
      if (self2._strictMode === void 0) {
        if (self2._server) {
          self2._strictMode = clientList.indexOf("kex-strict-c-v00@openssh.com") !== -1;
        } else {
          self2._strictMode = serverList.indexOf("kex-strict-s-v00@openssh.com") !== -1;
        }
        if (self2._strictMode) {
          debug && debug("Handshake: strict KEX mode enabled");
          if (self2._decipher.inSeqno !== 1) {
            if (debug)
              debug("Handshake: KEXINIT not first packet in strict KEX mode");
            return doFatalError(
              self2,
              "Handshake failed: KEXINIT not first packet in strict KEX mode",
              "handshake",
              DISCONNECT_REASON.KEY_EXCHANGE_FAILED
            );
          }
        }
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: no matching key exchange algorithm");
        return doFatalError(
          self2,
          "Handshake failed: no matching key exchange algorithm",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.kex = clientList[i];
      debug && debug(`Handshake: KEX algorithm: ${clientList[i]}`);
      if (firstFollows && (!remote.kex.length || clientList[i] !== remote.kex[0])) {
        self2._skipNextInboundPacket = true;
      }
      const localSrvHostKey = local.lists.serverHostKey.array;
      debug && debug(`Handshake: (local) Host key format: ${localSrvHostKey}`);
      debug && debug(
        `Handshake: (remote) Host key format: ${remote.serverHostKey}`
      );
      if (self2._server) {
        serverList = localSrvHostKey;
        clientList = remote.serverHostKey;
      } else {
        serverList = remote.serverHostKey;
        clientList = localSrvHostKey;
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: No matching host key format");
        return doFatalError(
          self2,
          "Handshake failed: no matching host key format",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.serverHostKey = clientList[i];
      debug && debug(`Handshake: Host key format: ${clientList[i]}`);
      const localCSCipher = local.lists.cs.cipher.array;
      debug && debug(`Handshake: (local) C->S cipher: ${localCSCipher}`);
      debug && debug(`Handshake: (remote) C->S cipher: ${remote.cs.cipher}`);
      if (self2._server) {
        serverList = localCSCipher;
        clientList = remote.cs.cipher;
      } else {
        serverList = remote.cs.cipher;
        clientList = localCSCipher;
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: No matching C->S cipher");
        return doFatalError(
          self2,
          "Handshake failed: no matching C->S cipher",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.cs.cipher = clientList[i];
      debug && debug(`Handshake: C->S Cipher: ${clientList[i]}`);
      const localSCCipher = local.lists.sc.cipher.array;
      debug && debug(`Handshake: (local) S->C cipher: ${localSCCipher}`);
      debug && debug(`Handshake: (remote) S->C cipher: ${remote.sc.cipher}`);
      if (self2._server) {
        serverList = localSCCipher;
        clientList = remote.sc.cipher;
      } else {
        serverList = remote.sc.cipher;
        clientList = localSCCipher;
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: No matching S->C cipher");
        return doFatalError(
          self2,
          "Handshake failed: no matching S->C cipher",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.sc.cipher = clientList[i];
      debug && debug(`Handshake: S->C cipher: ${clientList[i]}`);
      const localCSMAC = local.lists.cs.mac.array;
      debug && debug(`Handshake: (local) C->S MAC: ${localCSMAC}`);
      debug && debug(`Handshake: (remote) C->S MAC: ${remote.cs.mac}`);
      if (CIPHER_INFO[init.cs.cipher].authLen > 0) {
        init.cs.mac = "";
        debug && debug("Handshake: C->S MAC: <implicit>");
      } else {
        if (self2._server) {
          serverList = localCSMAC;
          clientList = remote.cs.mac;
        } else {
          serverList = remote.cs.mac;
          clientList = localCSMAC;
        }
        for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
        if (i === clientList.length) {
          debug && debug("Handshake: No matching C->S MAC");
          return doFatalError(
            self2,
            "Handshake failed: no matching C->S MAC",
            "handshake",
            DISCONNECT_REASON.KEY_EXCHANGE_FAILED
          );
        }
        init.cs.mac = clientList[i];
        debug && debug(`Handshake: C->S MAC: ${clientList[i]}`);
      }
      const localSCMAC = local.lists.sc.mac.array;
      debug && debug(`Handshake: (local) S->C MAC: ${localSCMAC}`);
      debug && debug(`Handshake: (remote) S->C MAC: ${remote.sc.mac}`);
      if (CIPHER_INFO[init.sc.cipher].authLen > 0) {
        init.sc.mac = "";
        debug && debug("Handshake: S->C MAC: <implicit>");
      } else {
        if (self2._server) {
          serverList = localSCMAC;
          clientList = remote.sc.mac;
        } else {
          serverList = remote.sc.mac;
          clientList = localSCMAC;
        }
        for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
        if (i === clientList.length) {
          debug && debug("Handshake: No matching S->C MAC");
          return doFatalError(
            self2,
            "Handshake failed: no matching S->C MAC",
            "handshake",
            DISCONNECT_REASON.KEY_EXCHANGE_FAILED
          );
        }
        init.sc.mac = clientList[i];
        debug && debug(`Handshake: S->C MAC: ${clientList[i]}`);
      }
      const localCSCompress = local.lists.cs.compress.array;
      debug && debug(`Handshake: (local) C->S compression: ${localCSCompress}`);
      debug && debug(`Handshake: (remote) C->S compression: ${remote.cs.compress}`);
      if (self2._server) {
        serverList = localCSCompress;
        clientList = remote.cs.compress;
      } else {
        serverList = remote.cs.compress;
        clientList = localCSCompress;
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: No matching C->S compression");
        return doFatalError(
          self2,
          "Handshake failed: no matching C->S compression",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.cs.compress = clientList[i];
      debug && debug(`Handshake: C->S compression: ${clientList[i]}`);
      const localSCCompress = local.lists.sc.compress.array;
      debug && debug(`Handshake: (local) S->C compression: ${localSCCompress}`);
      debug && debug(`Handshake: (remote) S->C compression: ${remote.sc.compress}`);
      if (self2._server) {
        serverList = localSCCompress;
        clientList = remote.sc.compress;
      } else {
        serverList = remote.sc.compress;
        clientList = localSCCompress;
      }
      for (i = 0; i < clientList.length && serverList.indexOf(clientList[i]) === -1; ++i) ;
      if (i === clientList.length) {
        debug && debug("Handshake: No matching S->C compression");
        return doFatalError(
          self2,
          "Handshake failed: no matching S->C compression",
          "handshake",
          DISCONNECT_REASON.KEY_EXCHANGE_FAILED
        );
      }
      init.sc.compress = clientList[i];
      debug && debug(`Handshake: S->C compression: ${clientList[i]}`);
      init.cs.lang = "";
      init.sc.lang = "";
      if (self2._kex) {
        if (!self2._kexinit) {
          kexinit(self2);
        }
        self2._decipher._onPayload = onKEXPayload.bind(self2, { firstPacket: false });
      }
      self2._kex = createKeyExchange(init, self2, payload);
      self2._kex.remoteExtInfoEnabled = remoteExtInfoEnabled;
      self2._kex.start();
    }
    __name(handleKexInit, "handleKexInit");
    var createKeyExchange = /* @__PURE__ */ (() => {
      function convertToMpint(buf) {
        let idx = 0;
        let length = buf.length;
        while (buf[idx] === 0) {
          ++idx;
          --length;
        }
        let newBuf;
        if (buf[idx] & 128) {
          newBuf = Buffer.allocUnsafe(1 + length);
          newBuf[0] = 0;
          buf.copy(newBuf, 1, idx);
          buf = newBuf;
        } else if (length !== buf.length) {
          newBuf = Buffer.allocUnsafe(length);
          buf.copy(newBuf, 0, idx);
          buf = newBuf;
        }
        return buf;
      }
      __name(convertToMpint, "convertToMpint");
      class KeyExchange {
        static {
          __name(this, "KeyExchange");
        }
        constructor(negotiated, protocol, remoteKexinit) {
          this._protocol = protocol;
          this.sessionID = protocol._kex ? protocol._kex.sessionID : void 0;
          this.negotiated = negotiated;
          this.remoteExtInfoEnabled = false;
          this._step = 1;
          this._public = null;
          this._dh = null;
          this._sentNEWKEYS = false;
          this._receivedNEWKEYS = false;
          this._finished = false;
          this._hostVerified = false;
          this._kexinit = protocol._kexinit;
          this._remoteKexinit = remoteKexinit;
          this._identRaw = protocol._identRaw;
          this._remoteIdentRaw = protocol._remoteIdentRaw;
          this._hostKey = void 0;
          this._dhData = void 0;
          this._sig = void 0;
        }
        finish(scOnly) {
          if (this._finished)
            return false;
          this._finished = true;
          const isServer = this._protocol._server;
          const negotiated = this.negotiated;
          const pubKey = this.convertPublicKey(this._dhData);
          let secret = this.computeSecret(this._dhData);
          if (secret instanceof Error) {
            secret.message = `Error while computing DH secret (${this.type}): ${secret.message}`;
            secret.level = "handshake";
            return doFatalError(
              this._protocol,
              secret,
              DISCONNECT_REASON.KEY_EXCHANGE_FAILED
            );
          }
          const hash2 = createHash(this.hashName);
          hashString(hash2, isServer ? this._remoteIdentRaw : this._identRaw);
          hashString(hash2, isServer ? this._identRaw : this._remoteIdentRaw);
          hashString(hash2, isServer ? this._remoteKexinit : this._kexinit);
          hashString(hash2, isServer ? this._kexinit : this._remoteKexinit);
          const serverPublicHostKey = isServer ? this._hostKey.getPublicSSH() : this._hostKey;
          hashString(hash2, serverPublicHostKey);
          if (this.type === "groupex") {
            const params = this.getDHParams();
            const num = Buffer.allocUnsafe(4);
            writeUInt32BE(num, this._minBits, 0);
            hash2.update(num);
            writeUInt32BE(num, this._prefBits, 0);
            hash2.update(num);
            writeUInt32BE(num, this._maxBits, 0);
            hash2.update(num);
            hashString(hash2, params.prime);
            hashString(hash2, params.generator);
          }
          hashString(hash2, isServer ? pubKey : this.getPublicKey());
          const serverPublicKey = isServer ? this.getPublicKey() : pubKey;
          hashString(hash2, serverPublicKey);
          hashString(hash2, secret);
          const exchangeHash = hash2.digest();
          if (!isServer) {
            bufferParser.init(this._sig, 0);
            const sigType = bufferParser.readString(true);
            if (!sigType) {
              return doFatalError(
                this._protocol,
                "Malformed packet while reading signature",
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            if (sigType !== negotiated.serverHostKey) {
              return doFatalError(
                this._protocol,
                `Wrong signature type: ${sigType}, expected: ${negotiated.serverHostKey}`,
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            let sigValue = bufferParser.readString();
            bufferParser.clear();
            if (sigValue === void 0) {
              return doFatalError(
                this._protocol,
                "Malformed packet while reading signature",
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            if (!(sigValue = sigSSHToASN1(sigValue, sigType))) {
              return doFatalError(
                this._protocol,
                "Malformed signature",
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            let parsedHostKey;
            {
              bufferParser.init(this._hostKey, 0);
              const name = bufferParser.readString(true);
              const hostKey = this._hostKey.slice(bufferParser.pos());
              bufferParser.clear();
              parsedHostKey = parseDERKey(hostKey, name);
              if (parsedHostKey instanceof Error) {
                parsedHostKey.level = "handshake";
                return doFatalError(
                  this._protocol,
                  parsedHostKey,
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
            }
            let hashAlgo;
            switch (this.negotiated.serverHostKey) {
              case "rsa-sha2-256":
                hashAlgo = "sha256";
                break;
              case "rsa-sha2-512":
                hashAlgo = "sha512";
                break;
            }
            this._protocol._debug && this._protocol._debug("Verifying signature ...");
            const verified = parsedHostKey.verify(exchangeHash, sigValue, hashAlgo);
            if (verified !== true) {
              if (verified instanceof Error) {
                this._protocol._debug && this._protocol._debug(
                  `Signature verification failed: ${verified.stack}`
                );
              } else {
                this._protocol._debug && this._protocol._debug(
                  "Signature verification failed"
                );
              }
              return doFatalError(
                this._protocol,
                "Handshake failed: signature verification failed",
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            this._protocol._debug && this._protocol._debug("Verified signature");
          } else {
            let hashAlgo;
            switch (this.negotiated.serverHostKey) {
              case "rsa-sha2-256":
                hashAlgo = "sha256";
                break;
              case "rsa-sha2-512":
                hashAlgo = "sha512";
                break;
            }
            this._protocol._debug && this._protocol._debug(
              "Generating signature ..."
            );
            let signature = this._hostKey.sign(exchangeHash, hashAlgo);
            if (signature instanceof Error) {
              return doFatalError(
                this._protocol,
                `Handshake failed: signature generation failed for ${this._hostKey.type} host key: ${signature.message}`,
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            signature = convertSignature(signature, this._hostKey.type);
            if (signature === false) {
              return doFatalError(
                this._protocol,
                `Handshake failed: signature conversion failed for ${this._hostKey.type} host key`,
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
            }
            const sigType = this.negotiated.serverHostKey;
            const sigTypeLen = Buffer.byteLength(sigType);
            const sigLen = 4 + sigTypeLen + 4 + signature.length;
            let p2 = this._protocol._packetRW.write.allocStartKEX;
            const packet = this._protocol._packetRW.write.alloc(
              1 + 4 + serverPublicHostKey.length + 4 + serverPublicKey.length + 4 + sigLen,
              true
            );
            packet[p2] = MESSAGE.KEXDH_REPLY;
            writeUInt32BE(packet, serverPublicHostKey.length, ++p2);
            packet.set(serverPublicHostKey, p2 += 4);
            writeUInt32BE(
              packet,
              serverPublicKey.length,
              p2 += serverPublicHostKey.length
            );
            packet.set(serverPublicKey, p2 += 4);
            writeUInt32BE(packet, sigLen, p2 += serverPublicKey.length);
            writeUInt32BE(packet, sigTypeLen, p2 += 4);
            packet.utf8Write(sigType, p2 += 4, sigTypeLen);
            writeUInt32BE(packet, signature.length, p2 += sigTypeLen);
            packet.set(signature, p2 += 4);
            if (this._protocol._debug) {
              let type;
              switch (this.type) {
                case "group":
                  type = "KEXDH_REPLY";
                  break;
                case "groupex":
                  type = "KEXDH_GEX_REPLY";
                  break;
                default:
                  type = "KEXECDH_REPLY";
              }
              this._protocol._debug(`Outbound: Sending ${type}`);
            }
            this._protocol._cipher.encrypt(
              this._protocol._packetRW.write.finalize(packet, true)
            );
          }
          if (isServer || !scOnly)
            trySendNEWKEYS(this);
          let hsCipherConfig;
          let hsWrite;
          const completeHandshake = /* @__PURE__ */ __name((partial) => {
            if (hsCipherConfig) {
              trySendNEWKEYS(this);
              hsCipherConfig.outbound.seqno = this._protocol._cipher.outSeqno;
              this._protocol._cipher.free();
              this._protocol._cipher = createCipher(hsCipherConfig);
              this._protocol._packetRW.write = hsWrite;
              hsCipherConfig = void 0;
              hsWrite = void 0;
              this._protocol._onHandshakeComplete(negotiated);
              return false;
            }
            if (!this.sessionID)
              this.sessionID = exchangeHash;
            {
              const newSecret = Buffer.allocUnsafe(4 + secret.length);
              writeUInt32BE(newSecret, secret.length, 0);
              newSecret.set(secret, 4);
              secret = newSecret;
            }
            const csCipherInfo = CIPHER_INFO[negotiated.cs.cipher];
            const scCipherInfo = CIPHER_INFO[negotiated.sc.cipher];
            const csIV = generateKEXVal(
              csCipherInfo.ivLen,
              this.hashName,
              secret,
              exchangeHash,
              this.sessionID,
              "A"
            );
            const scIV = generateKEXVal(
              scCipherInfo.ivLen,
              this.hashName,
              secret,
              exchangeHash,
              this.sessionID,
              "B"
            );
            const csKey = generateKEXVal(
              csCipherInfo.keyLen,
              this.hashName,
              secret,
              exchangeHash,
              this.sessionID,
              "C"
            );
            const scKey = generateKEXVal(
              scCipherInfo.keyLen,
              this.hashName,
              secret,
              exchangeHash,
              this.sessionID,
              "D"
            );
            let csMacInfo;
            let csMacKey;
            if (!csCipherInfo.authLen) {
              csMacInfo = MAC_INFO[negotiated.cs.mac];
              csMacKey = generateKEXVal(
                csMacInfo.len,
                this.hashName,
                secret,
                exchangeHash,
                this.sessionID,
                "E"
              );
            }
            let scMacInfo;
            let scMacKey;
            if (!scCipherInfo.authLen) {
              scMacInfo = MAC_INFO[negotiated.sc.mac];
              scMacKey = generateKEXVal(
                scMacInfo.len,
                this.hashName,
                secret,
                exchangeHash,
                this.sessionID,
                "F"
              );
            }
            const config = {
              inbound: {
                onPayload: this._protocol._onPayload,
                seqno: this._protocol._decipher.inSeqno,
                decipherInfo: !isServer ? scCipherInfo : csCipherInfo,
                decipherIV: !isServer ? scIV : csIV,
                decipherKey: !isServer ? scKey : csKey,
                macInfo: !isServer ? scMacInfo : csMacInfo,
                macKey: !isServer ? scMacKey : csMacKey
              },
              outbound: {
                onWrite: this._protocol._onWrite,
                seqno: this._protocol._cipher.outSeqno,
                cipherInfo: isServer ? scCipherInfo : csCipherInfo,
                cipherIV: isServer ? scIV : csIV,
                cipherKey: isServer ? scKey : csKey,
                macInfo: isServer ? scMacInfo : csMacInfo,
                macKey: isServer ? scMacKey : csMacKey
              }
            };
            this._protocol._decipher.free();
            hsCipherConfig = config;
            this._protocol._decipher = createDecipher(config);
            const rw = {
              read: void 0,
              write: void 0
            };
            switch (negotiated.cs.compress) {
              case "zlib":
                if (isServer)
                  rw.read = new ZlibPacketReader();
                else
                  rw.write = new ZlibPacketWriter(this._protocol);
                break;
              case "zlib@openssh.com":
                if (this._protocol._authenticated) {
                  if (isServer)
                    rw.read = new ZlibPacketReader();
                  else
                    rw.write = new ZlibPacketWriter(this._protocol);
                  break;
                }
              // FALLTHROUGH
              default:
                if (isServer)
                  rw.read = new PacketReader();
                else
                  rw.write = new PacketWriter(this._protocol);
            }
            switch (negotiated.sc.compress) {
              case "zlib":
                if (isServer)
                  rw.write = new ZlibPacketWriter(this._protocol);
                else
                  rw.read = new ZlibPacketReader();
                break;
              case "zlib@openssh.com":
                if (this._protocol._authenticated) {
                  if (isServer)
                    rw.write = new ZlibPacketWriter(this._protocol);
                  else
                    rw.read = new ZlibPacketReader();
                  break;
                }
              // FALLTHROUGH
              default:
                if (isServer)
                  rw.write = new PacketWriter(this._protocol);
                else
                  rw.read = new PacketReader();
            }
            this._protocol._packetRW.read.cleanup();
            this._protocol._packetRW.write.cleanup();
            this._protocol._packetRW.read = rw.read;
            hsWrite = rw.write;
            this._public = null;
            this._dh = null;
            this._kexinit = this._protocol._kexinit = void 0;
            this._remoteKexinit = void 0;
            this._identRaw = void 0;
            this._remoteIdentRaw = void 0;
            this._hostKey = void 0;
            this._dhData = void 0;
            this._sig = void 0;
            if (!partial)
              return completeHandshake();
            return false;
          }, "completeHandshake");
          if (isServer || scOnly)
            this.finish = completeHandshake;
          if (!isServer)
            return completeHandshake(scOnly);
        }
        start() {
          if (!this._protocol._server) {
            if (this._protocol._debug) {
              let type;
              switch (this.type) {
                case "group":
                  type = "KEXDH_INIT";
                  break;
                default:
                  type = "KEXECDH_INIT";
              }
              this._protocol._debug(`Outbound: Sending ${type}`);
            }
            const pubKey = this.getPublicKey();
            let p2 = this._protocol._packetRW.write.allocStartKEX;
            const packet = this._protocol._packetRW.write.alloc(
              1 + 4 + pubKey.length,
              true
            );
            packet[p2] = MESSAGE.KEXDH_INIT;
            writeUInt32BE(packet, pubKey.length, ++p2);
            packet.set(pubKey, p2 += 4);
            this._protocol._cipher.encrypt(
              this._protocol._packetRW.write.finalize(packet, true)
            );
          }
        }
        getPublicKey() {
          this.generateKeys();
          const key2 = this._public;
          if (key2)
            return this.convertPublicKey(key2);
        }
        convertPublicKey(key2) {
          let newKey;
          let idx = 0;
          let len = key2.length;
          while (key2[idx] === 0) {
            ++idx;
            --len;
          }
          if (key2[idx] & 128) {
            newKey = Buffer.allocUnsafe(1 + len);
            newKey[0] = 0;
            key2.copy(newKey, 1, idx);
            return newKey;
          }
          if (len !== key2.length) {
            newKey = Buffer.allocUnsafe(len);
            key2.copy(newKey, 0, idx);
            key2 = newKey;
          }
          return key2;
        }
        computeSecret(otherPublicKey) {
          this.generateKeys();
          try {
            return convertToMpint(this._dh.computeSecret(otherPublicKey));
          } catch (ex) {
            return ex;
          }
        }
        parse(payload) {
          const type = payload[0];
          switch (this._step) {
            case 1:
              if (this._protocol._server) {
                if (type !== MESSAGE.KEXDH_INIT) {
                  return doFatalError(
                    this._protocol,
                    `Received packet ${type} instead of ${MESSAGE.KEXDH_INIT}`,
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                this._protocol._debug && this._protocol._debug(
                  "Received DH Init"
                );
                bufferParser.init(payload, 1);
                const dhData = bufferParser.readString();
                bufferParser.clear();
                if (dhData === void 0) {
                  return doFatalError(
                    this._protocol,
                    "Received malformed KEX*_INIT",
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                this._dhData = dhData;
                let hostKey = this._protocol._hostKeys[this.negotiated.serverHostKey];
                if (Array.isArray(hostKey))
                  hostKey = hostKey[0];
                this._hostKey = hostKey;
                this.finish();
              } else {
                if (type !== MESSAGE.KEXDH_REPLY) {
                  return doFatalError(
                    this._protocol,
                    `Received packet ${type} instead of ${MESSAGE.KEXDH_REPLY}`,
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                this._protocol._debug && this._protocol._debug(
                  "Received DH Reply"
                );
                bufferParser.init(payload, 1);
                let hostPubKey;
                let dhData;
                let sig;
                if ((hostPubKey = bufferParser.readString()) === void 0 || (dhData = bufferParser.readString()) === void 0 || (sig = bufferParser.readString()) === void 0) {
                  bufferParser.clear();
                  return doFatalError(
                    this._protocol,
                    "Received malformed KEX*_REPLY",
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                bufferParser.clear();
                bufferParser.init(hostPubKey, 0);
                const hostPubKeyType = bufferParser.readString(true);
                bufferParser.clear();
                if (hostPubKeyType === void 0) {
                  return doFatalError(
                    this._protocol,
                    "Received malformed host public key",
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                if (hostPubKeyType !== this.negotiated.serverHostKey) {
                  switch (this.negotiated.serverHostKey) {
                    case "rsa-sha2-256":
                    case "rsa-sha2-512":
                      if (hostPubKeyType === "ssh-rsa")
                        break;
                    // FALLTHROUGH
                    default:
                      return doFatalError(
                        this._protocol,
                        "Host key does not match negotiated type",
                        "handshake",
                        DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                      );
                  }
                }
                this._hostKey = hostPubKey;
                this._dhData = dhData;
                this._sig = sig;
                let checked = false;
                let ret;
                if (this._protocol._hostVerifier === void 0) {
                  ret = true;
                  this._protocol._debug && this._protocol._debug(
                    "Host accepted by default (no verification)"
                  );
                } else {
                  ret = this._protocol._hostVerifier(hostPubKey, (permitted) => {
                    if (checked)
                      return;
                    checked = true;
                    if (permitted === false) {
                      this._protocol._debug && this._protocol._debug(
                        "Host denied (verification failed)"
                      );
                      return doFatalError(
                        this._protocol,
                        "Host denied (verification failed)",
                        "handshake",
                        DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                      );
                    }
                    this._protocol._debug && this._protocol._debug(
                      "Host accepted (verified)"
                    );
                    this._hostVerified = true;
                    if (this._receivedNEWKEYS)
                      this.finish();
                    else
                      trySendNEWKEYS(this);
                  });
                }
                if (ret === void 0) {
                  ++this._step;
                  return;
                }
                checked = true;
                if (ret === false) {
                  this._protocol._debug && this._protocol._debug(
                    "Host denied (verification failed)"
                  );
                  return doFatalError(
                    this._protocol,
                    "Host denied (verification failed)",
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                this._protocol._debug && this._protocol._debug(
                  "Host accepted (verified)"
                );
                this._hostVerified = true;
                trySendNEWKEYS(this);
              }
              ++this._step;
              break;
            case 2:
              if (type !== MESSAGE.NEWKEYS) {
                return doFatalError(
                  this._protocol,
                  `Received packet ${type} instead of ${MESSAGE.NEWKEYS}`,
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
              this._protocol._debug && this._protocol._debug(
                "Inbound: NEWKEYS"
              );
              this._receivedNEWKEYS = true;
              if (this._protocol._strictMode)
                this._protocol._decipher.inSeqno = 0;
              ++this._step;
              return this.finish(!this._protocol._server && !this._hostVerified);
            default:
              return doFatalError(
                this._protocol,
                `Received unexpected packet ${type} after NEWKEYS`,
                "handshake",
                DISCONNECT_REASON.KEY_EXCHANGE_FAILED
              );
          }
        }
      }
      class Curve25519Exchange extends KeyExchange {
        static {
          __name(this, "Curve25519Exchange");
        }
        constructor(hashName, ...args) {
          super(...args);
          this.type = "25519";
          this.hashName = hashName;
          this._keys = null;
        }
        generateKeys() {
          if (!this._keys)
            this._keys = generateKeyPairSync("x25519");
        }
        getPublicKey() {
          this.generateKeys();
          const key2 = this._keys.publicKey.export({ type: "spki", format: "der" });
          return key2.slice(-32);
        }
        convertPublicKey(key2) {
          let newKey;
          let idx = 0;
          let len = key2.length;
          while (key2[idx] === 0) {
            ++idx;
            --len;
          }
          if (key2.length === 32)
            return key2;
          if (len !== key2.length) {
            newKey = Buffer.allocUnsafe(len);
            key2.copy(newKey, 0, idx);
            key2 = newKey;
          }
          return key2;
        }
        computeSecret(otherPublicKey) {
          this.generateKeys();
          try {
            const asnWriter = new Ber.Writer();
            asnWriter.startSequence();
            asnWriter.startSequence();
            asnWriter.writeOID("1.3.101.110");
            asnWriter.endSequence();
            asnWriter.startSequence(Ber.BitString);
            asnWriter.writeByte(0);
            asnWriter._ensure(otherPublicKey.length);
            otherPublicKey.copy(
              asnWriter._buf,
              asnWriter._offset,
              0,
              otherPublicKey.length
            );
            asnWriter._offset += otherPublicKey.length;
            asnWriter.endSequence();
            asnWriter.endSequence();
            return convertToMpint(diffieHellman({
              privateKey: this._keys.privateKey,
              publicKey: createPublicKey({
                key: asnWriter.buffer,
                type: "spki",
                format: "der"
              })
            }));
          } catch (ex) {
            return ex;
          }
        }
      }
      class ECDHExchange extends KeyExchange {
        static {
          __name(this, "ECDHExchange");
        }
        constructor(curveName, hashName, ...args) {
          super(...args);
          this.type = "ecdh";
          this.curveName = curveName;
          this.hashName = hashName;
        }
        generateKeys() {
          if (!this._dh) {
            this._dh = createECDH(this.curveName);
            this._public = this._dh.generateKeys();
          }
        }
      }
      class DHGroupExchange extends KeyExchange {
        static {
          __name(this, "DHGroupExchange");
        }
        constructor(hashName, ...args) {
          super(...args);
          this.type = "groupex";
          this.hashName = hashName;
          this._prime = null;
          this._generator = null;
          this._minBits = GEX_MIN_BITS;
          this._prefBits = dhEstimate(this.negotiated);
          if (this._protocol._compatFlags & COMPAT.BUG_DHGEX_LARGE)
            this._prefBits = Math.min(this._prefBits, 4096);
          this._maxBits = GEX_MAX_BITS;
        }
        start() {
          if (this._protocol._server)
            return;
          this._protocol._debug && this._protocol._debug(
            "Outbound: Sending KEXDH_GEX_REQUEST"
          );
          let p2 = this._protocol._packetRW.write.allocStartKEX;
          const packet = this._protocol._packetRW.write.alloc(
            1 + 4 + 4 + 4,
            true
          );
          packet[p2] = MESSAGE.KEXDH_GEX_REQUEST;
          writeUInt32BE(packet, this._minBits, ++p2);
          writeUInt32BE(packet, this._prefBits, p2 += 4);
          writeUInt32BE(packet, this._maxBits, p2 += 4);
          this._protocol._cipher.encrypt(
            this._protocol._packetRW.write.finalize(packet, true)
          );
        }
        generateKeys() {
          if (!this._dh && this._prime && this._generator) {
            this._dh = createDiffieHellman(this._prime, this._generator);
            this._public = this._dh.generateKeys();
          }
        }
        setDHParams(prime, generator) {
          if (!Buffer.isBuffer(prime))
            throw new Error("Invalid prime value");
          if (!Buffer.isBuffer(generator))
            throw new Error("Invalid generator value");
          this._prime = prime;
          this._generator = generator;
        }
        getDHParams() {
          if (this._dh) {
            return {
              prime: convertToMpint(this._dh.getPrime()),
              generator: convertToMpint(this._dh.getGenerator())
            };
          }
        }
        parse(payload) {
          const type = payload[0];
          switch (this._step) {
            case 1: {
              if (this._protocol._server) {
                if (type !== MESSAGE.KEXDH_GEX_REQUEST) {
                  return doFatalError(
                    this._protocol,
                    `Received packet ${type} instead of ` + MESSAGE.KEXDH_GEX_REQUEST,
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                return doFatalError(
                  this._protocol,
                  "Group exchange not implemented for server",
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
              if (type !== MESSAGE.KEXDH_GEX_GROUP) {
                return doFatalError(
                  this._protocol,
                  `Received packet ${type} instead of ${MESSAGE.KEXDH_GEX_GROUP}`,
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
              this._protocol._debug && this._protocol._debug(
                "Received DH GEX Group"
              );
              bufferParser.init(payload, 1);
              let prime;
              let gen;
              if ((prime = bufferParser.readString()) === void 0 || (gen = bufferParser.readString()) === void 0) {
                bufferParser.clear();
                return doFatalError(
                  this._protocol,
                  "Received malformed KEXDH_GEX_GROUP",
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
              bufferParser.clear();
              this.setDHParams(prime, gen);
              this.generateKeys();
              const pubkey = this.getPublicKey();
              this._protocol._debug && this._protocol._debug(
                "Outbound: Sending KEXDH_GEX_INIT"
              );
              let p2 = this._protocol._packetRW.write.allocStartKEX;
              const packet = this._protocol._packetRW.write.alloc(1 + 4 + pubkey.length, true);
              packet[p2] = MESSAGE.KEXDH_GEX_INIT;
              writeUInt32BE(packet, pubkey.length, ++p2);
              packet.set(pubkey, p2 += 4);
              this._protocol._cipher.encrypt(
                this._protocol._packetRW.write.finalize(packet, true)
              );
              ++this._step;
              break;
            }
            case 2:
              if (this._protocol._server) {
                if (type !== MESSAGE.KEXDH_GEX_INIT) {
                  return doFatalError(
                    this._protocol,
                    `Received packet ${type} instead of ${MESSAGE.KEXDH_GEX_INIT}`,
                    "handshake",
                    DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                  );
                }
                this._protocol._debug && this._protocol._debug(
                  "Received DH GEX Init"
                );
                return doFatalError(
                  this._protocol,
                  "Group exchange not implemented for server",
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              } else if (type !== MESSAGE.KEXDH_GEX_REPLY) {
                return doFatalError(
                  this._protocol,
                  `Received packet ${type} instead of ${MESSAGE.KEXDH_GEX_REPLY}`,
                  "handshake",
                  DISCONNECT_REASON.KEY_EXCHANGE_FAILED
                );
              }
              this._protocol._debug && this._protocol._debug(
                "Received DH GEX Reply"
              );
              this._step = 1;
              payload[0] = MESSAGE.KEXDH_REPLY;
              this.parse = KeyExchange.prototype.parse;
              this.parse(payload);
          }
        }
      }
      class DHExchange extends KeyExchange {
        static {
          __name(this, "DHExchange");
        }
        constructor(groupName, hashName, ...args) {
          super(...args);
          this.type = "group";
          this.groupName = groupName;
          this.hashName = hashName;
        }
        start() {
          if (!this._protocol._server) {
            this._protocol._debug && this._protocol._debug(
              "Outbound: Sending KEXDH_INIT"
            );
            const pubKey = this.getPublicKey();
            let p2 = this._protocol._packetRW.write.allocStartKEX;
            const packet = this._protocol._packetRW.write.alloc(1 + 4 + pubKey.length, true);
            packet[p2] = MESSAGE.KEXDH_INIT;
            writeUInt32BE(packet, pubKey.length, ++p2);
            packet.set(pubKey, p2 += 4);
            this._protocol._cipher.encrypt(
              this._protocol._packetRW.write.finalize(packet, true)
            );
          }
        }
        generateKeys() {
          if (!this._dh) {
            this._dh = createDiffieHellmanGroup(this.groupName);
            this._public = this._dh.generateKeys();
          }
        }
        getDHParams() {
          if (this._dh) {
            return {
              prime: convertToMpint(this._dh.getPrime()),
              generator: convertToMpint(this._dh.getGenerator())
            };
          }
        }
      }
      return (negotiated, ...args) => {
        if (typeof negotiated !== "object" || negotiated === null)
          throw new Error("Invalid negotiated argument");
        const kexType = negotiated.kex;
        if (typeof kexType === "string") {
          args = [negotiated, ...args];
          switch (kexType) {
            case "curve25519-sha256":
            case "curve25519-sha256@libssh.org":
              if (!curve25519Supported)
                break;
              return new Curve25519Exchange("sha256", ...args);
            case "ecdh-sha2-nistp256":
              return new ECDHExchange("prime256v1", "sha256", ...args);
            case "ecdh-sha2-nistp384":
              return new ECDHExchange("secp384r1", "sha384", ...args);
            case "ecdh-sha2-nistp521":
              return new ECDHExchange("secp521r1", "sha512", ...args);
            case "diffie-hellman-group1-sha1":
              return new DHExchange("modp2", "sha1", ...args);
            case "diffie-hellman-group14-sha1":
              return new DHExchange("modp14", "sha1", ...args);
            case "diffie-hellman-group14-sha256":
              return new DHExchange("modp14", "sha256", ...args);
            case "diffie-hellman-group15-sha512":
              return new DHExchange("modp15", "sha512", ...args);
            case "diffie-hellman-group16-sha512":
              return new DHExchange("modp16", "sha512", ...args);
            case "diffie-hellman-group17-sha512":
              return new DHExchange("modp17", "sha512", ...args);
            case "diffie-hellman-group18-sha512":
              return new DHExchange("modp18", "sha512", ...args);
            case "diffie-hellman-group-exchange-sha1":
              return new DHGroupExchange("sha1", ...args);
            case "diffie-hellman-group-exchange-sha256":
              return new DHGroupExchange("sha256", ...args);
          }
          throw new Error(`Unsupported key exchange algorithm: ${kexType}`);
        }
        throw new Error(`Invalid key exchange type: ${kexType}`);
      };
    })();
    var KexInit = /* @__PURE__ */ (() => {
      const KEX_PROPERTY_NAMES = [
        "kex",
        "serverHostKey",
        ["cs", "cipher"],
        ["sc", "cipher"],
        ["cs", "mac"],
        ["sc", "mac"],
        ["cs", "compress"],
        ["sc", "compress"],
        ["cs", "lang"],
        ["sc", "lang"]
      ];
      return class KexInit {
        static {
          __name(this, "KexInit");
        }
        constructor(obj) {
          if (typeof obj !== "object" || obj === null)
            throw new TypeError("Argument must be an object");
          const lists = {
            kex: void 0,
            serverHostKey: void 0,
            cs: {
              cipher: void 0,
              mac: void 0,
              compress: void 0,
              lang: void 0
            },
            sc: {
              cipher: void 0,
              mac: void 0,
              compress: void 0,
              lang: void 0
            },
            all: void 0
          };
          let totalSize = 0;
          for (const prop of KEX_PROPERTY_NAMES) {
            let base;
            let val;
            let desc;
            let key2;
            if (typeof prop === "string") {
              base = lists;
              val = obj[prop];
              desc = key2 = prop;
            } else {
              const parent = prop[0];
              base = lists[parent];
              key2 = prop[1];
              val = obj[parent][key2];
              desc = `${parent}.${key2}`;
            }
            const entry = { array: void 0, buffer: void 0 };
            if (Buffer.isBuffer(val)) {
              entry.array = ("" + val).split(",");
              entry.buffer = val;
              totalSize += 4 + val.length;
            } else {
              if (typeof val === "string")
                val = val.split(",");
              if (Array.isArray(val)) {
                entry.array = val;
                entry.buffer = Buffer.from(val.join(","));
              } else {
                throw new TypeError(`Invalid \`${desc}\` type: ${typeof val}`);
              }
              totalSize += 4 + entry.buffer.length;
            }
            base[key2] = entry;
          }
          const all = Buffer.allocUnsafe(totalSize);
          lists.all = all;
          let allPos = 0;
          for (const prop of KEX_PROPERTY_NAMES) {
            let data;
            if (typeof prop === "string")
              data = lists[prop].buffer;
            else
              data = lists[prop[0]][prop[1]].buffer;
            allPos = writeUInt32BE(all, data.length, allPos);
            all.set(data, allPos);
            allPos += data.length;
          }
          this.totalSize = totalSize;
          this.lists = lists;
        }
        copyAllTo(buf, offset) {
          const src = this.lists.all;
          if (typeof offset !== "number")
            throw new TypeError(`Invalid offset value: ${typeof offset}`);
          if (buf.length - offset < src.length)
            throw new Error("Insufficient space to copy list");
          buf.set(src, offset);
          return src.length;
        }
      };
    })();
    var hashString = (() => {
      const LEN = Buffer.allocUnsafe(4);
      return (hash2, buf) => {
        writeUInt32BE(LEN, buf.length, 0);
        hash2.update(LEN);
        hash2.update(buf);
      };
    })();
    function generateKEXVal(len, hashName, secret, exchangeHash, sessionID, char) {
      let ret;
      if (len) {
        let digest = createHash(hashName).update(secret).update(exchangeHash).update(char).update(sessionID).digest();
        while (digest.length < len) {
          const chunk = createHash(hashName).update(secret).update(exchangeHash).update(digest).digest();
          const extended = Buffer.allocUnsafe(digest.length + chunk.length);
          extended.set(digest, 0);
          extended.set(chunk, digest.length);
          digest = extended;
        }
        if (digest.length === len)
          ret = digest;
        else
          ret = new FastBuffer(digest.buffer, digest.byteOffset, len);
      } else {
        ret = EMPTY_BUFFER;
      }
      return ret;
    }
    __name(generateKEXVal, "generateKEXVal");
    function onKEXPayload(state, payload) {
      if (payload.length === 0) {
        this._debug && this._debug("Inbound: Skipping empty packet payload");
        return;
      }
      if (this._skipNextInboundPacket) {
        this._skipNextInboundPacket = false;
        return;
      }
      payload = this._packetRW.read.read(payload);
      const type = payload[0];
      if (!this._strictMode) {
        switch (type) {
          case MESSAGE.IGNORE:
          case MESSAGE.UNIMPLEMENTED:
          case MESSAGE.DEBUG:
            if (!MESSAGE_HANDLERS)
              MESSAGE_HANDLERS = require_handlers();
            return MESSAGE_HANDLERS[type](this, payload);
        }
      }
      switch (type) {
        case MESSAGE.DISCONNECT:
          if (!MESSAGE_HANDLERS)
            MESSAGE_HANDLERS = require_handlers();
          return MESSAGE_HANDLERS[type](this, payload);
        case MESSAGE.KEXINIT:
          if (!state.firstPacket) {
            return doFatalError(
              this,
              "Received extra KEXINIT during handshake",
              "handshake",
              DISCONNECT_REASON.KEY_EXCHANGE_FAILED
            );
          }
          state.firstPacket = false;
          return handleKexInit(this, payload);
        default:
          if (type < 20 || type > 49) {
            return doFatalError(
              this,
              `Received unexpected packet type ${type}`,
              "handshake",
              DISCONNECT_REASON.KEY_EXCHANGE_FAILED
            );
          }
      }
      return this._kex.parse(payload);
    }
    __name(onKEXPayload, "onKEXPayload");
    function dhEstimate(neg) {
      const csCipher = CIPHER_INFO[neg.cs.cipher];
      const scCipher = CIPHER_INFO[neg.sc.cipher];
      const bits = Math.max(
        0,
        csCipher.sslName === "des-ede3-cbc" ? 14 : csCipher.keyLen,
        csCipher.blockLen,
        csCipher.ivLen,
        scCipher.sslName === "des-ede3-cbc" ? 14 : scCipher.keyLen,
        scCipher.blockLen,
        scCipher.ivLen
      ) * 8;
      if (bits <= 112)
        return 2048;
      if (bits <= 128)
        return 3072;
      if (bits <= 192)
        return 7680;
      return 8192;
    }
    __name(dhEstimate, "dhEstimate");
    function trySendNEWKEYS(kex) {
      if (!kex._sentNEWKEYS) {
        kex._protocol._debug && kex._protocol._debug(
          "Outbound: Sending NEWKEYS"
        );
        const p2 = kex._protocol._packetRW.write.allocStartKEX;
        const packet = kex._protocol._packetRW.write.alloc(1, true);
        packet[p2] = MESSAGE.NEWKEYS;
        kex._protocol._cipher.encrypt(
          kex._protocol._packetRW.write.finalize(packet, true)
        );
        kex._sentNEWKEYS = true;
        if (kex._protocol._strictMode)
          kex._protocol._cipher.outSeqno = 0;
      }
    }
    __name(trySendNEWKEYS, "trySendNEWKEYS");
    module.exports = {
      KexInit,
      kexinit,
      onKEXPayload,
      DEFAULT_KEXINIT_CLIENT: new KexInit({
        kex: DEFAULT_KEX.concat(["ext-info-c", "kex-strict-c-v00@openssh.com"]),
        serverHostKey: DEFAULT_SERVER_HOST_KEY,
        cs: {
          cipher: DEFAULT_CIPHER,
          mac: DEFAULT_MAC,
          compress: DEFAULT_COMPRESSION,
          lang: []
        },
        sc: {
          cipher: DEFAULT_CIPHER,
          mac: DEFAULT_MAC,
          compress: DEFAULT_COMPRESSION,
          lang: []
        }
      }),
      DEFAULT_KEXINIT_SERVER: new KexInit({
        kex: DEFAULT_KEX.concat(["kex-strict-s-v00@openssh.com"]),
        serverHostKey: DEFAULT_SERVER_HOST_KEY,
        cs: {
          cipher: DEFAULT_CIPHER,
          mac: DEFAULT_MAC,
          compress: DEFAULT_COMPRESSION,
          lang: []
        },
        sc: {
          cipher: DEFAULT_CIPHER,
          mac: DEFAULT_MAC,
          compress: DEFAULT_COMPRESSION,
          lang: []
        }
      }),
      HANDLERS: {
        [MESSAGE.KEXINIT]: handleKexInit
      }
    };
  }
});

// node_modules/ssh2/package.json
var require_package = __commonJS({
  "node_modules/ssh2/package.json"(exports, module) {
    module.exports = {
      name: "ssh2",
      version: "1.17.0",
      author: "Brian White <mscdex@mscdex.net>",
      description: "SSH2 client and server modules written in pure JavaScript for node.js",
      main: "./lib/index.js",
      engines: {
        node: ">=10.16.0"
      },
      dependencies: {
        asn1: "^0.2.6",
        "bcrypt-pbkdf": "^1.0.2"
      },
      devDependencies: {
        "@mscdex/eslint-config": "^1.1.0",
        eslint: "^7.32.0"
      },
      optionalDependencies: {
        "cpu-features": "~0.0.10",
        nan: "^2.23.0"
      },
      scripts: {
        install: "node install.js",
        rebuild: "node install.js",
        test: "node test/test.js",
        lint: "eslint --cache --report-unused-disable-directives --ext=.js .eslintrc.js examples lib test",
        "lint:fix": "npm run lint -- --fix"
      },
      keywords: [
        "ssh",
        "ssh2",
        "sftp",
        "secure",
        "shell",
        "exec",
        "remote",
        "client"
      ],
      licenses: [
        {
          type: "MIT",
          url: "http://github.com/mscdex/ssh2/raw/master/LICENSE"
        }
      ],
      repository: {
        type: "git",
        url: "http://github.com/mscdex/ssh2.git"
      }
    };
  }
});

// node_modules/ssh2/lib/protocol/Protocol.js
var require_Protocol = __commonJS({
  "node_modules/ssh2/lib/protocol/Protocol.js"(exports, module) {
    "use strict";
    var { inspect } = require_util();
    var { bindingAvailable, NullCipher, NullDecipher } = require_crypto2();
    var {
      COMPAT_CHECKS,
      DISCONNECT_REASON,
      eddsaSupported,
      MESSAGE,
      SIGNALS,
      TERMINAL_MODE
    } = require_constants();
    var {
      DEFAULT_KEXINIT_CLIENT,
      DEFAULT_KEXINIT_SERVER,
      KexInit,
      kexinit,
      onKEXPayload
    } = require_kex();
    var {
      parseKey
    } = require_keyParser();
    var MESSAGE_HANDLERS = require_handlers();
    var {
      bufferCopy,
      bufferFill,
      bufferSlice,
      convertSignature,
      sendPacket,
      writeUInt32BE
    } = require_utils();
    var {
      PacketReader,
      PacketWriter,
      ZlibPacketReader,
      ZlibPacketWriter
    } = require_zlib2();
    var MODULE_VER = require_package().version;
    var VALID_DISCONNECT_REASONS = new Map(
      Object.values(DISCONNECT_REASON).map((n) => [n, 1])
    );
    var IDENT_RAW = Buffer.from(`SSH-2.0-ssh2js${MODULE_VER}`);
    var IDENT = Buffer.from(`${IDENT_RAW}\r
`);
    var MAX_LINE_LEN = 8192;
    var MAX_LINES = 1024;
    var PING_PAYLOAD = Buffer.from([
      MESSAGE.GLOBAL_REQUEST,
      // "keepalive@openssh.com"
      0,
      0,
      0,
      21,
      107,
      101,
      101,
      112,
      97,
      108,
      105,
      118,
      101,
      64,
      111,
      112,
      101,
      110,
      115,
      115,
      104,
      46,
      99,
      111,
      109,
      // Request a reply
      1
    ]);
    var NO_TERMINAL_MODES_BUFFER = Buffer.from([TERMINAL_MODE.TTY_OP_END]);
    function noop() {
    }
    __name(noop, "noop");
    var Protocol = class {
      static {
        __name(this, "Protocol");
      }
      constructor(config) {
        const onWrite = config.onWrite;
        if (typeof onWrite !== "function")
          throw new Error("Missing onWrite function");
        this._onWrite = (data) => {
          onWrite(data);
        };
        const onError = config.onError;
        if (typeof onError !== "function")
          throw new Error("Missing onError function");
        this._onError = (err) => {
          onError(err);
        };
        const debug = config.debug;
        this._debug = typeof debug === "function" ? (msg) => {
          debug(msg);
        } : void 0;
        const onHeader = config.onHeader;
        this._onHeader = typeof onHeader === "function" ? (...args) => {
          onHeader(...args);
        } : noop;
        const onPacket = config.onPacket;
        this._onPacket = typeof onPacket === "function" ? () => {
          onPacket();
        } : noop;
        let onHandshakeComplete = config.onHandshakeComplete;
        if (typeof onHandshakeComplete !== "function")
          onHandshakeComplete = noop;
        let firstHandshake;
        this._onHandshakeComplete = (...args) => {
          this._debug && this._debug("Handshake completed");
          if (firstHandshake === void 0)
            firstHandshake = true;
          else
            firstHandshake = false;
          const oldQueue = this._queue;
          if (oldQueue) {
            this._queue = void 0;
            this._debug && this._debug(
              `Draining outbound queue (${oldQueue.length}) ...`
            );
            for (let i = 0; i < oldQueue.length; ++i) {
              const data = oldQueue[i];
              let finalized = this._packetRW.write.finalize(data);
              if (finalized === data) {
                const packet = this._cipher.allocPacket(data.length);
                packet.set(data, 5);
                finalized = packet;
              }
              sendPacket(this, finalized);
            }
            this._debug && this._debug("... finished draining outbound queue");
          }
          if (firstHandshake && this._server && this._kex.remoteExtInfoEnabled)
            sendExtInfo(this);
          onHandshakeComplete(...args);
        };
        this._queue = void 0;
        const messageHandlers = config.messageHandlers;
        if (typeof messageHandlers === "object" && messageHandlers !== null)
          this._handlers = messageHandlers;
        else
          this._handlers = {};
        this._onPayload = onPayload.bind(this);
        this._server = !!config.server;
        this._banner = void 0;
        let greeting;
        if (this._server) {
          if (typeof config.hostKeys !== "object" || config.hostKeys === null)
            throw new Error("Missing server host key(s)");
          this._hostKeys = config.hostKeys;
          if (typeof config.greeting === "string" && config.greeting.length) {
            greeting = config.greeting.slice(-2) === "\r\n" ? config.greeting : `${config.greeting}\r
`;
          }
          if (typeof config.banner === "string" && config.banner.length) {
            this._banner = config.banner.slice(-2) === "\r\n" ? config.banner : `${config.banner}\r
`;
          }
        } else {
          this._hostKeys = void 0;
        }
        let offer = config.offer;
        if (typeof offer !== "object" || offer === null) {
          offer = this._server ? DEFAULT_KEXINIT_SERVER : DEFAULT_KEXINIT_CLIENT;
        } else if (offer.constructor !== KexInit) {
          if (this._server) {
            offer.kex = offer.kex.concat(["kex-strict-s-v00@openssh.com"]);
          } else {
            offer.kex = offer.kex.concat([
              "ext-info-c",
              "kex-strict-c-v00@openssh.com"
            ]);
          }
          offer = new KexInit(offer);
        }
        this._kex = void 0;
        this._strictMode = void 0;
        this._kexinit = void 0;
        this._offer = offer;
        this._cipher = new NullCipher(0, this._onWrite);
        this._decipher = void 0;
        this._skipNextInboundPacket = false;
        this._packetRW = {
          read: new PacketReader(),
          write: new PacketWriter(this)
        };
        this._hostVerifier = !this._server && typeof config.hostVerifier === "function" ? config.hostVerifier : void 0;
        this._parse = parseHeader;
        this._buffer = void 0;
        this._authsQueue = [];
        this._authenticated = false;
        this._remoteIdentRaw = void 0;
        let sentIdent;
        if (typeof config.ident === "string") {
          this._identRaw = Buffer.from(`SSH-2.0-${config.ident}`);
          sentIdent = Buffer.allocUnsafe(this._identRaw.length + 2);
          sentIdent.set(this._identRaw, 0);
          sentIdent[sentIdent.length - 2] = 13;
          sentIdent[sentIdent.length - 1] = 10;
        } else if (Buffer.isBuffer(config.ident)) {
          const fullIdent = Buffer.allocUnsafe(8 + config.ident.length);
          fullIdent.latin1Write("SSH-2.0-", 0, 8);
          fullIdent.set(config.ident, 8);
          this._identRaw = fullIdent;
          sentIdent = Buffer.allocUnsafe(fullIdent.length + 2);
          sentIdent.set(fullIdent, 0);
          sentIdent[sentIdent.length - 2] = 13;
          sentIdent[sentIdent.length - 1] = 10;
        } else {
          this._identRaw = IDENT_RAW;
          sentIdent = IDENT;
        }
        this._compatFlags = 0;
        if (this._debug) {
          if (bindingAvailable)
            this._debug("Custom crypto binding available");
          else
            this._debug("Custom crypto binding not available");
        }
        this._debug && this._debug(
          `Local ident: ${inspect(this._identRaw.toString())}`
        );
        this.start = () => {
          this.start = void 0;
          if (greeting)
            this._onWrite(greeting);
          this._onWrite(sentIdent);
        };
      }
      _destruct(reason) {
        this._packetRW.read.cleanup();
        this._packetRW.write.cleanup();
        this._cipher && this._cipher.free();
        this._decipher && this._decipher.free();
        if (typeof reason !== "string" || reason.length === 0)
          reason = "fatal error";
        this.parse = () => {
          throw new Error(`Instance unusable after ${reason}`);
        };
        this._onWrite = () => {
          throw new Error(`Instance unusable after ${reason}`);
        };
        this._destruct = void 0;
      }
      cleanup() {
        this._destruct && this._destruct();
      }
      parse(chunk, i, len) {
        while (i < len)
          i = this._parse(chunk, i, len);
      }
      // Protocol message API
      // ===========================================================================
      // Common/Shared =============================================================
      // ===========================================================================
      // Global
      // ------
      disconnect(reason) {
        const pktLen = 1 + 4 + 4 + 4;
        let p2 = this._packetRW.write.allocStartKEX;
        const packet = this._packetRW.write.alloc(pktLen, true);
        const end = p2 + pktLen;
        if (!VALID_DISCONNECT_REASONS.has(reason))
          reason = DISCONNECT_REASON.PROTOCOL_ERROR;
        packet[p2] = MESSAGE.DISCONNECT;
        writeUInt32BE(packet, reason, ++p2);
        packet.fill(0, p2 += 4, end);
        this._debug && this._debug(`Outbound: Sending DISCONNECT (${reason})`);
        sendPacket(this, this._packetRW.write.finalize(packet, true), true);
      }
      ping() {
        const p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(PING_PAYLOAD.length);
        packet.set(PING_PAYLOAD, p2);
        this._debug && this._debug(
          "Outbound: Sending ping (GLOBAL_REQUEST: keepalive@openssh.com)"
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      rekey() {
        if (this._kexinit === void 0) {
          this._debug && this._debug("Outbound: Initiated explicit rekey");
          this._queue = [];
          kexinit(this);
        } else {
          this._debug && this._debug("Outbound: Ignoring rekey during handshake");
        }
      }
      // 'ssh-connection' service-specific
      // ---------------------------------
      requestSuccess(data) {
        let p2 = this._packetRW.write.allocStart;
        let packet;
        if (Buffer.isBuffer(data)) {
          packet = this._packetRW.write.alloc(1 + data.length);
          packet[p2] = MESSAGE.REQUEST_SUCCESS;
          packet.set(data, ++p2);
        } else {
          packet = this._packetRW.write.alloc(1);
          packet[p2] = MESSAGE.REQUEST_SUCCESS;
        }
        this._debug && this._debug("Outbound: Sending REQUEST_SUCCESS");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      requestFailure() {
        const p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1);
        packet[p2] = MESSAGE.REQUEST_FAILURE;
        this._debug && this._debug("Outbound: Sending REQUEST_FAILURE");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelSuccess(chan) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4);
        packet[p2] = MESSAGE.CHANNEL_SUCCESS;
        writeUInt32BE(packet, chan, ++p2);
        this._debug && this._debug(`Outbound: Sending CHANNEL_SUCCESS (r:${chan})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelFailure(chan) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4);
        packet[p2] = MESSAGE.CHANNEL_FAILURE;
        writeUInt32BE(packet, chan, ++p2);
        this._debug && this._debug(`Outbound: Sending CHANNEL_FAILURE (r:${chan})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelEOF(chan) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4);
        packet[p2] = MESSAGE.CHANNEL_EOF;
        writeUInt32BE(packet, chan, ++p2);
        this._debug && this._debug(`Outbound: Sending CHANNEL_EOF (r:${chan})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelClose(chan) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4);
        packet[p2] = MESSAGE.CHANNEL_CLOSE;
        writeUInt32BE(packet, chan, ++p2);
        this._debug && this._debug(`Outbound: Sending CHANNEL_CLOSE (r:${chan})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelWindowAdjust(chan, amount) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4);
        packet[p2] = MESSAGE.CHANNEL_WINDOW_ADJUST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, amount, p2 += 4);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_WINDOW_ADJUST (r:${chan}, ${amount})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelData(chan, data) {
        const isBuffer = Buffer.isBuffer(data);
        const dataLen = isBuffer ? data.length : Buffer.byteLength(data);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + dataLen);
        packet[p2] = MESSAGE.CHANNEL_DATA;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, dataLen, p2 += 4);
        if (isBuffer)
          packet.set(data, p2 += 4);
        else
          packet.utf8Write(data, p2 += 4, dataLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_DATA (r:${chan}, ${dataLen})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelExtData(chan, data, type) {
        const isBuffer = Buffer.isBuffer(data);
        const dataLen = isBuffer ? data.length : Buffer.byteLength(data);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 4 + dataLen);
        packet[p2] = MESSAGE.CHANNEL_EXTENDED_DATA;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, type, p2 += 4);
        writeUInt32BE(packet, dataLen, p2 += 4);
        if (isBuffer)
          packet.set(data, p2 += 4);
        else
          packet.utf8Write(data, p2 += 4, dataLen);
        this._debug && this._debug(`Outbound: Sending CHANNEL_EXTENDED_DATA (r:${chan})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelOpenConfirm(remote, local, initWindow, maxPacket) {
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 4 + 4);
        packet[p2] = MESSAGE.CHANNEL_OPEN_CONFIRMATION;
        writeUInt32BE(packet, remote, ++p2);
        writeUInt32BE(packet, local, p2 += 4);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_OPEN_CONFIRMATION (r:${remote}, l:${local})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      channelOpenFail(remote, reason, desc) {
        if (typeof desc !== "string")
          desc = "";
        const descLen = Buffer.byteLength(desc);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 4 + descLen + 4);
        packet[p2] = MESSAGE.CHANNEL_OPEN_FAILURE;
        writeUInt32BE(packet, remote, ++p2);
        writeUInt32BE(packet, reason, p2 += 4);
        writeUInt32BE(packet, descLen, p2 += 4);
        p2 += 4;
        if (descLen) {
          packet.utf8Write(desc, p2, descLen);
          p2 += descLen;
        }
        writeUInt32BE(packet, 0, p2);
        this._debug && this._debug(`Outbound: Sending CHANNEL_OPEN_FAILURE (r:${remote})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      // ===========================================================================
      // Client-specific ===========================================================
      // ===========================================================================
      // Global
      // ------
      service(name) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const nameLen = Buffer.byteLength(name);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + nameLen);
        packet[p2] = MESSAGE.SERVICE_REQUEST;
        writeUInt32BE(packet, nameLen, ++p2);
        packet.utf8Write(name, p2 += 4, nameLen);
        this._debug && this._debug(`Outbound: Sending SERVICE_REQUEST (${name})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      // 'ssh-userauth' service-specific
      // -------------------------------
      authPassword(username, password, newPassword) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const userLen = Buffer.byteLength(username);
        const passLen = Buffer.byteLength(password);
        const newPassLen = newPassword ? Buffer.byteLength(newPassword) : 0;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + userLen + 4 + 14 + 4 + 8 + 1 + 4 + passLen + (newPassword ? 4 + newPassLen : 0)
        );
        packet[p2] = MESSAGE.USERAUTH_REQUEST;
        writeUInt32BE(packet, userLen, ++p2);
        packet.utf8Write(username, p2 += 4, userLen);
        writeUInt32BE(packet, 14, p2 += userLen);
        packet.utf8Write("ssh-connection", p2 += 4, 14);
        writeUInt32BE(packet, 8, p2 += 14);
        packet.utf8Write("password", p2 += 4, 8);
        packet[p2 += 8] = newPassword ? 1 : 0;
        writeUInt32BE(packet, passLen, ++p2);
        if (Buffer.isBuffer(password))
          bufferCopy(password, packet, 0, passLen, p2 += 4);
        else
          packet.utf8Write(password, p2 += 4, passLen);
        if (newPassword) {
          writeUInt32BE(packet, newPassLen, p2 += passLen);
          if (Buffer.isBuffer(newPassword))
            bufferCopy(newPassword, packet, 0, newPassLen, p2 += 4);
          else
            packet.utf8Write(newPassword, p2 += 4, newPassLen);
          this._debug && this._debug(
            "Outbound: Sending USERAUTH_REQUEST (changed password)"
          );
        } else {
          this._debug && this._debug(
            "Outbound: Sending USERAUTH_REQUEST (password)"
          );
        }
        this._authsQueue.push("password");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authPK(username, pubKey, keyAlgo, cbSign) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        pubKey = parseKey(pubKey);
        if (pubKey instanceof Error)
          throw new Error("Invalid key");
        const keyType = pubKey.type;
        pubKey = pubKey.getPublicSSH();
        if (typeof keyAlgo === "function") {
          cbSign = keyAlgo;
          keyAlgo = void 0;
        }
        if (!keyAlgo)
          keyAlgo = keyType;
        const userLen = Buffer.byteLength(username);
        const algoLen = Buffer.byteLength(keyAlgo);
        const pubKeyLen = pubKey.length;
        const sessionID = this._kex.sessionID;
        const sesLen = sessionID.length;
        const payloadLen = (cbSign ? 4 + sesLen : 0) + 1 + 4 + userLen + 4 + 14 + 4 + 9 + 1 + 4 + algoLen + 4 + pubKeyLen;
        let packet;
        let p2;
        if (cbSign) {
          packet = Buffer.allocUnsafe(payloadLen);
          p2 = 0;
          writeUInt32BE(packet, sesLen, p2);
          packet.set(sessionID, p2 += 4);
          p2 += sesLen;
        } else {
          packet = this._packetRW.write.alloc(payloadLen);
          p2 = this._packetRW.write.allocStart;
        }
        packet[p2] = MESSAGE.USERAUTH_REQUEST;
        writeUInt32BE(packet, userLen, ++p2);
        packet.utf8Write(username, p2 += 4, userLen);
        writeUInt32BE(packet, 14, p2 += userLen);
        packet.utf8Write("ssh-connection", p2 += 4, 14);
        writeUInt32BE(packet, 9, p2 += 14);
        packet.utf8Write("publickey", p2 += 4, 9);
        packet[p2 += 9] = cbSign ? 1 : 0;
        writeUInt32BE(packet, algoLen, ++p2);
        packet.utf8Write(keyAlgo, p2 += 4, algoLen);
        writeUInt32BE(packet, pubKeyLen, p2 += algoLen);
        packet.set(pubKey, p2 += 4);
        if (!cbSign) {
          this._authsQueue.push("publickey");
          this._debug && this._debug(
            "Outbound: Sending USERAUTH_REQUEST (publickey -- check)"
          );
          sendPacket(this, this._packetRW.write.finalize(packet));
          return;
        }
        cbSign(packet, (signature) => {
          signature = convertSignature(signature, keyType);
          if (signature === false)
            throw new Error("Error while converting handshake signature");
          const sigLen = signature.length;
          p2 = this._packetRW.write.allocStart;
          packet = this._packetRW.write.alloc(
            1 + 4 + userLen + 4 + 14 + 4 + 9 + 1 + 4 + algoLen + 4 + pubKeyLen + 4 + 4 + algoLen + 4 + sigLen
          );
          packet[p2] = MESSAGE.USERAUTH_REQUEST;
          writeUInt32BE(packet, userLen, ++p2);
          packet.utf8Write(username, p2 += 4, userLen);
          writeUInt32BE(packet, 14, p2 += userLen);
          packet.utf8Write("ssh-connection", p2 += 4, 14);
          writeUInt32BE(packet, 9, p2 += 14);
          packet.utf8Write("publickey", p2 += 4, 9);
          packet[p2 += 9] = 1;
          writeUInt32BE(packet, algoLen, ++p2);
          packet.utf8Write(keyAlgo, p2 += 4, algoLen);
          writeUInt32BE(packet, pubKeyLen, p2 += algoLen);
          packet.set(pubKey, p2 += 4);
          writeUInt32BE(packet, 4 + algoLen + 4 + sigLen, p2 += pubKeyLen);
          writeUInt32BE(packet, algoLen, p2 += 4);
          packet.utf8Write(keyAlgo, p2 += 4, algoLen);
          writeUInt32BE(packet, sigLen, p2 += algoLen);
          packet.set(signature, p2 += 4);
          this._authsQueue.push("publickey");
          this._debug && this._debug(
            "Outbound: Sending USERAUTH_REQUEST (publickey)"
          );
          sendPacket(this, this._packetRW.write.finalize(packet));
        });
      }
      authHostbased(username, pubKey, hostname, userlocal, keyAlgo, cbSign) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        pubKey = parseKey(pubKey);
        if (pubKey instanceof Error)
          throw new Error("Invalid key");
        const keyType = pubKey.type;
        pubKey = pubKey.getPublicSSH();
        if (typeof keyAlgo === "function") {
          cbSign = keyAlgo;
          keyAlgo = void 0;
        }
        if (!keyAlgo)
          keyAlgo = keyType;
        const userLen = Buffer.byteLength(username);
        const algoLen = Buffer.byteLength(keyAlgo);
        const pubKeyLen = pubKey.length;
        const sessionID = this._kex.sessionID;
        const sesLen = sessionID.length;
        const hostnameLen = Buffer.byteLength(hostname);
        const userlocalLen = Buffer.byteLength(userlocal);
        const data = Buffer.allocUnsafe(
          4 + sesLen + 1 + 4 + userLen + 4 + 14 + 4 + 9 + 4 + algoLen + 4 + pubKeyLen + 4 + hostnameLen + 4 + userlocalLen
        );
        let p2 = 0;
        writeUInt32BE(data, sesLen, p2);
        data.set(sessionID, p2 += 4);
        data[p2 += sesLen] = MESSAGE.USERAUTH_REQUEST;
        writeUInt32BE(data, userLen, ++p2);
        data.utf8Write(username, p2 += 4, userLen);
        writeUInt32BE(data, 14, p2 += userLen);
        data.utf8Write("ssh-connection", p2 += 4, 14);
        writeUInt32BE(data, 9, p2 += 14);
        data.utf8Write("hostbased", p2 += 4, 9);
        writeUInt32BE(data, algoLen, p2 += 9);
        data.utf8Write(keyAlgo, p2 += 4, algoLen);
        writeUInt32BE(data, pubKeyLen, p2 += algoLen);
        data.set(pubKey, p2 += 4);
        writeUInt32BE(data, hostnameLen, p2 += pubKeyLen);
        data.utf8Write(hostname, p2 += 4, hostnameLen);
        writeUInt32BE(data, userlocalLen, p2 += hostnameLen);
        data.utf8Write(userlocal, p2 += 4, userlocalLen);
        cbSign(data, (signature) => {
          signature = convertSignature(signature, keyType);
          if (!signature)
            throw new Error("Error while converting handshake signature");
          const sigLen = signature.length;
          const reqDataLen = data.length - sesLen - 4;
          p2 = this._packetRW.write.allocStart;
          const packet = this._packetRW.write.alloc(
            reqDataLen + 4 + 4 + algoLen + 4 + sigLen
          );
          bufferCopy(data, packet, 4 + sesLen, data.length, p2);
          writeUInt32BE(packet, 4 + algoLen + 4 + sigLen, p2 += reqDataLen);
          writeUInt32BE(packet, algoLen, p2 += 4);
          packet.utf8Write(keyAlgo, p2 += 4, algoLen);
          writeUInt32BE(packet, sigLen, p2 += algoLen);
          packet.set(signature, p2 += 4);
          this._authsQueue.push("hostbased");
          this._debug && this._debug(
            "Outbound: Sending USERAUTH_REQUEST (hostbased)"
          );
          sendPacket(this, this._packetRW.write.finalize(packet));
        });
      }
      authKeyboard(username) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const userLen = Buffer.byteLength(username);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + userLen + 4 + 14 + 4 + 20 + 4 + 4
        );
        packet[p2] = MESSAGE.USERAUTH_REQUEST;
        writeUInt32BE(packet, userLen, ++p2);
        packet.utf8Write(username, p2 += 4, userLen);
        writeUInt32BE(packet, 14, p2 += userLen);
        packet.utf8Write("ssh-connection", p2 += 4, 14);
        writeUInt32BE(packet, 20, p2 += 14);
        packet.utf8Write("keyboard-interactive", p2 += 4, 20);
        writeUInt32BE(packet, 0, p2 += 20);
        writeUInt32BE(packet, 0, p2 += 4);
        this._authsQueue.push("keyboard-interactive");
        this._debug && this._debug(
          "Outbound: Sending USERAUTH_REQUEST (keyboard-interactive)"
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authNone(username) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const userLen = Buffer.byteLength(username);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + userLen + 4 + 14 + 4 + 4);
        packet[p2] = MESSAGE.USERAUTH_REQUEST;
        writeUInt32BE(packet, userLen, ++p2);
        packet.utf8Write(username, p2 += 4, userLen);
        writeUInt32BE(packet, 14, p2 += userLen);
        packet.utf8Write("ssh-connection", p2 += 4, 14);
        writeUInt32BE(packet, 4, p2 += 14);
        packet.utf8Write("none", p2 += 4, 4);
        this._authsQueue.push("none");
        this._debug && this._debug("Outbound: Sending USERAUTH_REQUEST (none)");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authInfoRes(responses) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let responsesTotalLen = 0;
        let responseLens;
        if (responses) {
          responseLens = new Array(responses.length);
          for (let i = 0; i < responses.length; ++i) {
            const len = Buffer.byteLength(responses[i]);
            responseLens[i] = len;
            responsesTotalLen += 4 + len;
          }
        }
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + responsesTotalLen);
        packet[p2] = MESSAGE.USERAUTH_INFO_RESPONSE;
        if (responses) {
          writeUInt32BE(packet, responses.length, ++p2);
          p2 += 4;
          for (let i = 0; i < responses.length; ++i) {
            const len = responseLens[i];
            writeUInt32BE(packet, len, p2);
            p2 += 4;
            if (len) {
              packet.utf8Write(responses[i], p2, len);
              p2 += len;
            }
          }
        } else {
          writeUInt32BE(packet, 0, ++p2);
        }
        this._debug && this._debug("Outbound: Sending USERAUTH_INFO_RESPONSE");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      // 'ssh-connection' service-specific
      // ---------------------------------
      tcpipForward(bindAddr, bindPort, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const addrLen = Buffer.byteLength(bindAddr);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 13 + 1 + 4 + addrLen + 4);
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 13, ++p2);
        packet.utf8Write("tcpip-forward", p2 += 4, 13);
        packet[p2 += 13] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, addrLen, ++p2);
        packet.utf8Write(bindAddr, p2 += 4, addrLen);
        writeUInt32BE(packet, bindPort, p2 += addrLen);
        this._debug && this._debug("Outbound: Sending GLOBAL_REQUEST (tcpip-forward)");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      cancelTcpipForward(bindAddr, bindPort, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const addrLen = Buffer.byteLength(bindAddr);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 20 + 1 + 4 + addrLen + 4);
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 20, ++p2);
        packet.utf8Write("cancel-tcpip-forward", p2 += 4, 20);
        packet[p2 += 20] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, addrLen, ++p2);
        packet.utf8Write(bindAddr, p2 += 4, addrLen);
        writeUInt32BE(packet, bindPort, p2 += addrLen);
        this._debug && this._debug("Outbound: Sending GLOBAL_REQUEST (cancel-tcpip-forward)");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_streamLocalForward(socketPath, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const socketPathLen = Buffer.byteLength(socketPath);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 31 + 1 + 4 + socketPathLen
        );
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 31, ++p2);
        packet.utf8Write("streamlocal-forward@openssh.com", p2 += 4, 31);
        packet[p2 += 31] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, socketPathLen, ++p2);
        packet.utf8Write(socketPath, p2 += 4, socketPathLen);
        this._debug && this._debug(
          "Outbound: Sending GLOBAL_REQUEST (streamlocal-forward@openssh.com)"
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_cancelStreamLocalForward(socketPath, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const socketPathLen = Buffer.byteLength(socketPath);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 38 + 1 + 4 + socketPathLen
        );
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 38, ++p2);
        packet.utf8Write("cancel-streamlocal-forward@openssh.com", p2 += 4, 38);
        packet[p2 += 38] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, socketPathLen, ++p2);
        packet.utf8Write(socketPath, p2 += 4, socketPathLen);
        if (this._debug) {
          this._debug(
            "Outbound: Sending GLOBAL_REQUEST (cancel-streamlocal-forward@openssh.com)"
          );
        }
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      directTcpip(chan, initWindow, maxPacket, cfg) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const srcLen = Buffer.byteLength(cfg.srcIP);
        const dstLen = Buffer.byteLength(cfg.dstIP);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 12 + 4 + 4 + 4 + 4 + srcLen + 4 + 4 + dstLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 12, ++p2);
        packet.utf8Write("direct-tcpip", p2 += 4, 12);
        writeUInt32BE(packet, chan, p2 += 12);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        writeUInt32BE(packet, dstLen, p2 += 4);
        packet.utf8Write(cfg.dstIP, p2 += 4, dstLen);
        writeUInt32BE(packet, cfg.dstPort, p2 += dstLen);
        writeUInt32BE(packet, srcLen, p2 += 4);
        packet.utf8Write(cfg.srcIP, p2 += 4, srcLen);
        writeUInt32BE(packet, cfg.srcPort, p2 += srcLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_OPEN (r:${chan}, direct-tcpip)`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_directStreamLocal(chan, initWindow, maxPacket, cfg) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(cfg.socketPath);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 30 + 4 + 4 + 4 + 4 + pathLen + 4 + 4
        );
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 30, ++p2);
        packet.utf8Write("direct-streamlocal@openssh.com", p2 += 4, 30);
        writeUInt32BE(packet, chan, p2 += 30);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        writeUInt32BE(packet, pathLen, p2 += 4);
        packet.utf8Write(cfg.socketPath, p2 += 4, pathLen);
        bufferFill(packet, 0, p2 += pathLen, p2 + 8);
        if (this._debug) {
          this._debug(
            `Outbound: Sending CHANNEL_OPEN (r:${chan}, direct-streamlocal@openssh.com)`
          );
        }
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_noMoreSessions(wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 28 + 1);
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 28, ++p2);
        packet.utf8Write("no-more-sessions@openssh.com", p2 += 4, 28);
        packet[p2 += 28] = wantReply === void 0 || wantReply === true ? 1 : 0;
        this._debug && this._debug(
          "Outbound: Sending GLOBAL_REQUEST (no-more-sessions@openssh.com)"
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      session(chan, initWindow, maxPacket) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 7 + 4 + 4 + 4);
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 7, ++p2);
        packet.utf8Write("session", p2 += 4, 7);
        writeUInt32BE(packet, chan, p2 += 7);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        this._debug && this._debug(`Outbound: Sending CHANNEL_OPEN (r:${chan}, session)`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      windowChange(chan, rows, cols, height, width) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 13 + 1 + 4 + 4 + 4 + 4
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 13, p2 += 4);
        packet.utf8Write("window-change", p2 += 4, 13);
        packet[p2 += 13] = 0;
        writeUInt32BE(packet, cols, ++p2);
        writeUInt32BE(packet, rows, p2 += 4);
        writeUInt32BE(packet, width, p2 += 4);
        writeUInt32BE(packet, height, p2 += 4);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, window-change)`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      pty(chan, rows, cols, height, width, term, modes, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        if (!term || !term.length)
          term = "vt100";
        if (modes && !Buffer.isBuffer(modes) && !Array.isArray(modes) && typeof modes === "object" && modes !== null) {
          modes = modesToBytes(modes);
        }
        if (!modes || !modes.length)
          modes = NO_TERMINAL_MODES_BUFFER;
        const termLen = term.length;
        const modesLen = modes.length;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 7 + 1 + 4 + termLen + 4 + 4 + 4 + 4 + 4 + modesLen
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 7, p2 += 4);
        packet.utf8Write("pty-req", p2 += 4, 7);
        packet[p2 += 7] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, termLen, ++p2);
        packet.utf8Write(term, p2 += 4, termLen);
        writeUInt32BE(packet, cols, p2 += termLen);
        writeUInt32BE(packet, rows, p2 += 4);
        writeUInt32BE(packet, width, p2 += 4);
        writeUInt32BE(packet, height, p2 += 4);
        writeUInt32BE(packet, modesLen, p2 += 4);
        p2 += 4;
        if (Array.isArray(modes)) {
          for (let i = 0; i < modesLen; ++i)
            packet[p2++] = modes[i];
        } else if (Buffer.isBuffer(modes)) {
          packet.set(modes, p2);
        }
        this._debug && this._debug(`Outbound: Sending CHANNEL_REQUEST (r:${chan}, pty-req)`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      shell(chan, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 5 + 1);
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 5, p2 += 4);
        packet.utf8Write("shell", p2 += 4, 5);
        packet[p2 += 5] = wantReply === void 0 || wantReply === true ? 1 : 0;
        this._debug && this._debug(`Outbound: Sending CHANNEL_REQUEST (r:${chan}, shell)`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      exec(chan, cmd, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const isBuf = Buffer.isBuffer(cmd);
        const cmdLen = isBuf ? cmd.length : Buffer.byteLength(cmd);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 4 + 1 + 4 + cmdLen);
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 4, p2 += 4);
        packet.utf8Write("exec", p2 += 4, 4);
        packet[p2 += 4] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, cmdLen, ++p2);
        if (isBuf)
          packet.set(cmd, p2 += 4);
        else
          packet.utf8Write(cmd, p2 += 4, cmdLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, exec: ${cmd})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      signal(chan, signal) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const origSignal = signal;
        signal = signal.toUpperCase();
        if (signal.slice(0, 3) === "SIG")
          signal = signal.slice(3);
        if (SIGNALS[signal] !== 1)
          throw new Error(`Invalid signal: ${origSignal}`);
        const signalLen = signal.length;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 6 + 1 + 4 + signalLen
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 6, p2 += 4);
        packet.utf8Write("signal", p2 += 4, 6);
        packet[p2 += 6] = 0;
        writeUInt32BE(packet, signalLen, ++p2);
        packet.utf8Write(signal, p2 += 4, signalLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, signal: ${signal})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      env(chan, key2, val, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const keyLen = Buffer.byteLength(key2);
        const isBuf = Buffer.isBuffer(val);
        const valLen = isBuf ? val.length : Buffer.byteLength(val);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 3 + 1 + 4 + keyLen + 4 + valLen
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 3, p2 += 4);
        packet.utf8Write("env", p2 += 4, 3);
        packet[p2 += 3] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, keyLen, ++p2);
        packet.utf8Write(key2, p2 += 4, keyLen);
        writeUInt32BE(packet, valLen, p2 += keyLen);
        if (isBuf)
          packet.set(val, p2 += 4);
        else
          packet.utf8Write(val, p2 += 4, valLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, env: ${key2}=${val})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      x11Forward(chan, cfg, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const protocol = cfg.protocol;
        const cookie = cfg.cookie;
        const isBufProto = Buffer.isBuffer(protocol);
        const protoLen = isBufProto ? protocol.length : Buffer.byteLength(protocol);
        const isBufCookie = Buffer.isBuffer(cookie);
        const cookieLen = isBufCookie ? cookie.length : Buffer.byteLength(cookie);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 7 + 1 + 1 + 4 + protoLen + 4 + cookieLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 7, p2 += 4);
        packet.utf8Write("x11-req", p2 += 4, 7);
        packet[p2 += 7] = wantReply === void 0 || wantReply === true ? 1 : 0;
        packet[++p2] = cfg.single ? 1 : 0;
        writeUInt32BE(packet, protoLen, ++p2);
        if (isBufProto)
          packet.set(protocol, p2 += 4);
        else
          packet.utf8Write(protocol, p2 += 4, protoLen);
        writeUInt32BE(packet, cookieLen, p2 += protoLen);
        if (isBufCookie)
          packet.set(cookie, p2 += 4);
        else
          packet.latin1Write(cookie, p2 += 4, cookieLen);
        writeUInt32BE(packet, cfg.screen || 0, p2 += cookieLen);
        this._debug && this._debug(`Outbound: Sending CHANNEL_REQUEST (r:${chan}, x11-req)`);
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      subsystem(chan, name, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        const nameLen = Buffer.byteLength(name);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 9 + 1 + 4 + nameLen);
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 9, p2 += 4);
        packet.utf8Write("subsystem", p2 += 4, 9);
        packet[p2 += 9] = wantReply === void 0 || wantReply === true ? 1 : 0;
        writeUInt32BE(packet, nameLen, ++p2);
        packet.utf8Write(name, p2 += 4, nameLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, subsystem: ${name})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_agentForward(chan, wantReply) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 26 + 1);
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 26, p2 += 4);
        packet.utf8Write("auth-agent-req@openssh.com", p2 += 4, 26);
        packet[p2 += 26] = wantReply === void 0 || wantReply === true ? 1 : 0;
        if (this._debug) {
          this._debug(
            `Outbound: Sending CHANNEL_REQUEST (r:${chan}, auth-agent-req@openssh.com)`
          );
        }
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_hostKeysProve(keys) {
        if (this._server)
          throw new Error("Client-only method called in server mode");
        let keysTotal = 0;
        const publicKeys = [];
        for (const key2 of keys) {
          const publicKey = key2.getPublicSSH();
          keysTotal += 4 + publicKey.length;
          publicKeys.push(publicKey);
        }
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 29 + 1 + keysTotal);
        packet[p2] = MESSAGE.GLOBAL_REQUEST;
        writeUInt32BE(packet, 29, ++p2);
        packet.utf8Write("hostkeys-prove-00@openssh.com", p2 += 4, 29);
        packet[p2 += 29] = 1;
        ++p2;
        for (const buf of publicKeys) {
          writeUInt32BE(packet, buf.length, p2);
          bufferCopy(buf, packet, 0, buf.length, p2 += 4);
          p2 += buf.length;
        }
        if (this._debug) {
          this._debug(
            "Outbound: Sending GLOBAL_REQUEST (hostkeys-prove-00@openssh.com)"
          );
        }
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      // ===========================================================================
      // Server-specific ===========================================================
      // ===========================================================================
      // Global
      // ------
      serviceAccept(svcName) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const svcNameLen = Buffer.byteLength(svcName);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + svcNameLen);
        packet[p2] = MESSAGE.SERVICE_ACCEPT;
        writeUInt32BE(packet, svcNameLen, ++p2);
        packet.utf8Write(svcName, p2 += 4, svcNameLen);
        this._debug && this._debug(`Outbound: Sending SERVICE_ACCEPT (${svcName})`);
        sendPacket(this, this._packetRW.write.finalize(packet));
        if (this._server && this._banner && svcName === "ssh-userauth") {
          const banner = this._banner;
          this._banner = void 0;
          const bannerLen = Buffer.byteLength(banner);
          p2 = this._packetRW.write.allocStart;
          const packet2 = this._packetRW.write.alloc(1 + 4 + bannerLen + 4);
          packet2[p2] = MESSAGE.USERAUTH_BANNER;
          writeUInt32BE(packet2, bannerLen, ++p2);
          packet2.utf8Write(banner, p2 += 4, bannerLen);
          writeUInt32BE(packet2, 0, p2 += bannerLen);
          this._debug && this._debug("Outbound: Sending USERAUTH_BANNER");
          sendPacket(this, this._packetRW.write.finalize(packet2));
        }
      }
      // 'ssh-connection' service-specific
      forwardedTcpip(chan, initWindow, maxPacket, cfg) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const boundAddrLen = Buffer.byteLength(cfg.boundAddr);
        const remoteAddrLen = Buffer.byteLength(cfg.remoteAddr);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 15 + 4 + 4 + 4 + 4 + boundAddrLen + 4 + 4 + remoteAddrLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 15, ++p2);
        packet.utf8Write("forwarded-tcpip", p2 += 4, 15);
        writeUInt32BE(packet, chan, p2 += 15);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        writeUInt32BE(packet, boundAddrLen, p2 += 4);
        packet.utf8Write(cfg.boundAddr, p2 += 4, boundAddrLen);
        writeUInt32BE(packet, cfg.boundPort, p2 += boundAddrLen);
        writeUInt32BE(packet, remoteAddrLen, p2 += 4);
        packet.utf8Write(cfg.remoteAddr, p2 += 4, remoteAddrLen);
        writeUInt32BE(packet, cfg.remotePort, p2 += remoteAddrLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_OPEN (r:${chan}, forwarded-tcpip)`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      x11(chan, initWindow, maxPacket, cfg) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const addrLen = Buffer.byteLength(cfg.originAddr);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 3 + 4 + 4 + 4 + 4 + addrLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 3, ++p2);
        packet.utf8Write("x11", p2 += 4, 3);
        writeUInt32BE(packet, chan, p2 += 3);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        writeUInt32BE(packet, addrLen, p2 += 4);
        packet.utf8Write(cfg.originAddr, p2 += 4, addrLen);
        writeUInt32BE(packet, cfg.originPort, p2 += addrLen);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_OPEN (r:${chan}, x11)`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_authAgent(chan, initWindow, maxPacket) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 22 + 4 + 4 + 4);
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 22, ++p2);
        packet.utf8Write("auth-agent@openssh.com", p2 += 4, 22);
        writeUInt32BE(packet, chan, p2 += 22);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_OPEN (r:${chan}, auth-agent@openssh.com)`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      openssh_forwardedStreamLocal(chan, initWindow, maxPacket, cfg) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const pathLen = Buffer.byteLength(cfg.socketPath);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 33 + 4 + 4 + 4 + 4 + pathLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_OPEN;
        writeUInt32BE(packet, 33, ++p2);
        packet.utf8Write("forwarded-streamlocal@openssh.com", p2 += 4, 33);
        writeUInt32BE(packet, chan, p2 += 33);
        writeUInt32BE(packet, initWindow, p2 += 4);
        writeUInt32BE(packet, maxPacket, p2 += 4);
        writeUInt32BE(packet, pathLen, p2 += 4);
        packet.utf8Write(cfg.socketPath, p2 += 4, pathLen);
        writeUInt32BE(packet, 0, p2 += pathLen);
        if (this._debug) {
          this._debug(
            `Outbound: Sending CHANNEL_OPEN (r:${chan}, forwarded-streamlocal@openssh.com)`
          );
        }
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      exitStatus(chan, status) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + 4 + 11 + 1 + 4);
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 11, p2 += 4);
        packet.utf8Write("exit-status", p2 += 4, 11);
        packet[p2 += 11] = 0;
        writeUInt32BE(packet, status, ++p2);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, exit-status: ${status})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      exitSignal(chan, name, coreDumped, msg) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const origSignal = name;
        if (typeof origSignal !== "string" || !origSignal)
          throw new Error(`Invalid signal: ${origSignal}`);
        let signal = name.toUpperCase();
        if (signal.slice(0, 3) === "SIG")
          signal = signal.slice(3);
        if (SIGNALS[signal] !== 1)
          throw new Error(`Invalid signal: ${origSignal}`);
        const nameLen = Buffer.byteLength(signal);
        const msgLen = msg ? Buffer.byteLength(msg) : 0;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + 4 + 11 + 1 + 4 + nameLen + 1 + 4 + msgLen + 4
        );
        packet[p2] = MESSAGE.CHANNEL_REQUEST;
        writeUInt32BE(packet, chan, ++p2);
        writeUInt32BE(packet, 11, p2 += 4);
        packet.utf8Write("exit-signal", p2 += 4, 11);
        packet[p2 += 11] = 0;
        writeUInt32BE(packet, nameLen, ++p2);
        packet.utf8Write(signal, p2 += 4, nameLen);
        packet[p2 += nameLen] = coreDumped ? 1 : 0;
        writeUInt32BE(packet, msgLen, ++p2);
        p2 += 4;
        if (msgLen) {
          packet.utf8Write(msg, p2, msgLen);
          p2 += msgLen;
        }
        writeUInt32BE(packet, 0, p2);
        this._debug && this._debug(
          `Outbound: Sending CHANNEL_REQUEST (r:${chan}, exit-signal: ${name})`
        );
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      // 'ssh-userauth' service-specific
      authFailure(authMethods, isPartial) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        if (this._authsQueue.length === 0)
          throw new Error("No auth in progress");
        let methods;
        if (typeof authMethods === "boolean") {
          isPartial = authMethods;
          authMethods = void 0;
        }
        if (authMethods) {
          methods = [];
          for (let i = 0; i < authMethods.length; ++i) {
            if (authMethods[i].toLowerCase() === "none")
              continue;
            methods.push(authMethods[i]);
          }
          methods = methods.join(",");
        } else {
          methods = "";
        }
        const methodsLen = methods.length;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + methodsLen + 1);
        packet[p2] = MESSAGE.USERAUTH_FAILURE;
        writeUInt32BE(packet, methodsLen, ++p2);
        packet.utf8Write(methods, p2 += 4, methodsLen);
        packet[p2 += methodsLen] = isPartial === true ? 1 : 0;
        this._authsQueue.shift();
        this._debug && this._debug("Outbound: Sending USERAUTH_FAILURE");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authSuccess() {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        if (this._authsQueue.length === 0)
          throw new Error("No auth in progress");
        const p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1);
        packet[p2] = MESSAGE.USERAUTH_SUCCESS;
        this._authsQueue.shift();
        this._authenticated = true;
        this._debug && this._debug("Outbound: Sending USERAUTH_SUCCESS");
        sendPacket(this, this._packetRW.write.finalize(packet));
        if (this._kex.negotiated.cs.compress === "zlib@openssh.com")
          this._packetRW.read = new ZlibPacketReader();
        if (this._kex.negotiated.sc.compress === "zlib@openssh.com")
          this._packetRW.write = new ZlibPacketWriter(this);
      }
      authPKOK(keyAlgo, key2) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        if (this._authsQueue.length === 0 || this._authsQueue[0] !== "publickey")
          throw new Error('"publickey" auth not in progress');
        const keyAlgoLen = Buffer.byteLength(keyAlgo);
        const keyLen = key2.length;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + keyAlgoLen + 4 + keyLen);
        packet[p2] = MESSAGE.USERAUTH_PK_OK;
        writeUInt32BE(packet, keyAlgoLen, ++p2);
        packet.utf8Write(keyAlgo, p2 += 4, keyAlgoLen);
        writeUInt32BE(packet, keyLen, p2 += keyAlgoLen);
        packet.set(key2, p2 += 4);
        this._authsQueue.shift();
        this._debug && this._debug("Outbound: Sending USERAUTH_PK_OK");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authPasswdChg(prompt) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        const promptLen = Buffer.byteLength(prompt);
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(1 + 4 + promptLen + 4);
        packet[p2] = MESSAGE.USERAUTH_PASSWD_CHANGEREQ;
        writeUInt32BE(packet, promptLen, ++p2);
        packet.utf8Write(prompt, p2 += 4, promptLen);
        writeUInt32BE(packet, 0, p2 += promptLen);
        this._debug && this._debug("Outbound: Sending USERAUTH_PASSWD_CHANGEREQ");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
      authInfoReq(name, instructions, prompts) {
        if (!this._server)
          throw new Error("Server-only method called in client mode");
        let promptsLen = 0;
        const nameLen = name ? Buffer.byteLength(name) : 0;
        const instrLen = instructions ? Buffer.byteLength(instructions) : 0;
        for (let i = 0; i < prompts.length; ++i)
          promptsLen += 4 + Buffer.byteLength(prompts[i].prompt) + 1;
        let p2 = this._packetRW.write.allocStart;
        const packet = this._packetRW.write.alloc(
          1 + 4 + nameLen + 4 + instrLen + 4 + 4 + promptsLen
        );
        packet[p2] = MESSAGE.USERAUTH_INFO_REQUEST;
        writeUInt32BE(packet, nameLen, ++p2);
        p2 += 4;
        if (name) {
          packet.utf8Write(name, p2, nameLen);
          p2 += nameLen;
        }
        writeUInt32BE(packet, instrLen, p2);
        p2 += 4;
        if (instructions) {
          packet.utf8Write(instructions, p2, instrLen);
          p2 += instrLen;
        }
        writeUInt32BE(packet, 0, p2);
        writeUInt32BE(packet, prompts.length, p2 += 4);
        p2 += 4;
        for (let i = 0; i < prompts.length; ++i) {
          const prompt = prompts[i];
          const promptLen = Buffer.byteLength(prompt.prompt);
          writeUInt32BE(packet, promptLen, p2);
          p2 += 4;
          if (promptLen) {
            packet.utf8Write(prompt.prompt, p2, promptLen);
            p2 += promptLen;
          }
          packet[p2++] = prompt.echo ? 1 : 0;
        }
        this._debug && this._debug("Outbound: Sending USERAUTH_INFO_REQUEST");
        sendPacket(this, this._packetRW.write.finalize(packet));
      }
    };
    var RE_IDENT = /^SSH-(2\.0|1\.99)-([^ ]+)(?: (.*))?$/;
    function parseHeader(chunk, p2, len) {
      let data;
      let chunkOffset;
      if (this._buffer) {
        data = Buffer.allocUnsafe(this._buffer.length + (len - p2));
        data.set(this._buffer, 0);
        if (p2 === 0) {
          data.set(chunk, this._buffer.length);
        } else {
          data.set(
            new Uint8Array(
              chunk.buffer,
              chunk.byteOffset + p2,
              len - p2
            ),
            this._buffer.length
          );
        }
        chunkOffset = this._buffer.length;
        p2 = 0;
      } else {
        data = chunk;
        chunkOffset = 0;
      }
      const op = p2;
      let start = p2;
      let end = p2;
      let needNL = false;
      let lineLen = 0;
      let lines = 0;
      for (; p2 < data.length; ++p2) {
        const ch = data[p2];
        if (ch === 13) {
          needNL = true;
          continue;
        }
        if (ch === 10) {
          if (end > start && end - start > 4 && data[start] === 83 && data[start + 1] === 83 && data[start + 2] === 72 && data[start + 3] === 45) {
            const full = data.latin1Slice(op, end + 1);
            const identRaw = start === op ? full : full.slice(start - op);
            const m = RE_IDENT.exec(identRaw);
            if (!m)
              throw new Error("Invalid identification string");
            const header = {
              greeting: start === op ? "" : full.slice(0, start - op),
              identRaw,
              versions: {
                protocol: m[1],
                software: m[2]
              },
              comments: m[3]
            };
            this._remoteIdentRaw = Buffer.from(identRaw);
            this._debug && this._debug(`Remote ident: ${inspect(identRaw)}`);
            this._compatFlags = getCompatFlags(header);
            this._buffer = void 0;
            this._decipher = new NullDecipher(0, onKEXPayload.bind(this, { firstPacket: true }));
            this._parse = parsePacket;
            this._onHeader(header);
            if (!this._destruct) {
              return len;
            }
            kexinit(this);
            return p2 + 1 - chunkOffset;
          }
          if (this._server)
            throw new Error("Greetings from clients not permitted");
          if (++lines > MAX_LINES)
            throw new Error("Max greeting lines exceeded");
          needNL = false;
          start = p2 + 1;
          lineLen = 0;
        } else if (needNL) {
          throw new Error("Invalid header: expected newline");
        } else if (++lineLen >= MAX_LINE_LEN) {
          throw new Error("Header line too long");
        }
        end = p2;
      }
      if (!this._buffer)
        this._buffer = bufferSlice(data, op);
      return p2 - chunkOffset;
    }
    __name(parseHeader, "parseHeader");
    function parsePacket(chunk, p2, len) {
      return this._decipher.decrypt(chunk, p2, len);
    }
    __name(parsePacket, "parsePacket");
    function onPayload(payload) {
      this._onPacket();
      if (payload.length === 0) {
        this._debug && this._debug("Inbound: Skipping empty packet payload");
        return;
      }
      payload = this._packetRW.read.read(payload);
      const type = payload[0];
      if (type === MESSAGE.USERAUTH_SUCCESS && !this._server && !this._authenticated) {
        this._authenticated = true;
        if (this._kex.negotiated.cs.compress === "zlib@openssh.com")
          this._packetRW.write = new ZlibPacketWriter(this);
        if (this._kex.negotiated.sc.compress === "zlib@openssh.com")
          this._packetRW.read = new ZlibPacketReader();
      }
      const handler2 = MESSAGE_HANDLERS[type];
      if (handler2 === void 0) {
        this._debug && this._debug(`Inbound: Unsupported message type: ${type}`);
        return;
      }
      return handler2(this, payload);
    }
    __name(onPayload, "onPayload");
    function getCompatFlags(header) {
      const software = header.versions.software;
      let flags = 0;
      for (const rule of COMPAT_CHECKS) {
        if (typeof rule[0] === "string") {
          if (software === rule[0])
            flags |= rule[1];
        } else if (rule[0].test(software)) {
          flags |= rule[1];
        }
      }
      return flags;
    }
    __name(getCompatFlags, "getCompatFlags");
    function modesToBytes(modes) {
      const keys = Object.keys(modes);
      const bytes = Buffer.allocUnsafe(5 * keys.length + 1);
      let b = 0;
      for (let i = 0; i < keys.length; ++i) {
        const key2 = keys[i];
        if (key2 === "TTY_OP_END")
          continue;
        const opcode = TERMINAL_MODE[key2];
        if (opcode === void 0)
          continue;
        const val = modes[key2];
        if (typeof val === "number" && isFinite(val)) {
          bytes[b++] = opcode;
          bytes[b++] = val >>> 24;
          bytes[b++] = val >>> 16;
          bytes[b++] = val >>> 8;
          bytes[b++] = val;
        }
      }
      bytes[b++] = TERMINAL_MODE.TTY_OP_END;
      if (b < bytes.length)
        return bufferSlice(bytes, 0, b);
      return bytes;
    }
    __name(modesToBytes, "modesToBytes");
    function sendExtInfo(proto) {
      let serverSigAlgs = "ecdsa-sha2-nistp256,ecdsa-sha2-nistp384,ecdsa-sha2-nistp521rsa-sha2-512,rsa-sha2-256,ssh-rsa,ssh-dss";
      if (eddsaSupported)
        serverSigAlgs = `ssh-ed25519,${serverSigAlgs}`;
      const algsLen = Buffer.byteLength(serverSigAlgs);
      let p2 = proto._packetRW.write.allocStart;
      const packet = proto._packetRW.write.alloc(1 + 4 + 4 + 15 + 4 + algsLen);
      packet[p2] = MESSAGE.EXT_INFO;
      writeUInt32BE(packet, 1, ++p2);
      writeUInt32BE(packet, 15, p2 += 4);
      packet.utf8Write("server-sig-algs", p2 += 4, 15);
      writeUInt32BE(packet, algsLen, p2 += 15);
      packet.utf8Write(serverSigAlgs, p2 += 4, algsLen);
      proto._debug && proto._debug("Outbound: Sending EXT_INFO");
      sendPacket(proto, proto._packetRW.write.finalize(packet));
    }
    __name(sendExtInfo, "sendExtInfo");
    module.exports = Protocol;
  }
});

// node_modules/ssh2/lib/protocol/node-fs-compat.js
var require_node_fs_compat = __commonJS({
  "node_modules/ssh2/lib/protocol/node-fs-compat.js"(exports) {
    "use strict";
    var assert = require_assert();
    var { inspect } = require_util();
    function addNumericalSeparator(val) {
      let res = "";
      let i = val.length;
      const start = val[0] === "-" ? 1 : 0;
      for (; i >= start + 4; i -= 3)
        res = `_${val.slice(i - 3, i)}${res}`;
      return `${val.slice(0, i)}${res}`;
    }
    __name(addNumericalSeparator, "addNumericalSeparator");
    function oneOf(expected, thing) {
      assert(typeof thing === "string", "`thing` has to be of type string");
      if (Array.isArray(expected)) {
        const len = expected.length;
        assert(len > 0, "At least one expected value needs to be specified");
        expected = expected.map((i) => String(i));
        if (len > 2) {
          return `one of ${thing} ${expected.slice(0, len - 1).join(", ")}, or ` + expected[len - 1];
        } else if (len === 2) {
          return `one of ${thing} ${expected[0]} or ${expected[1]}`;
        }
        return `of ${thing} ${expected[0]}`;
      }
      return `of ${thing} ${String(expected)}`;
    }
    __name(oneOf, "oneOf");
    exports.ERR_INTERNAL_ASSERTION = class ERR_INTERNAL_ASSERTION extends Error {
      static {
        __name(this, "ERR_INTERNAL_ASSERTION");
      }
      constructor(message) {
        super();
        Error.captureStackTrace(this, ERR_INTERNAL_ASSERTION);
        const suffix = "This is caused by either a bug in ssh2 or incorrect usage of ssh2 internals.\nPlease open an issue with this stack trace at https://github.com/mscdex/ssh2/issues\n";
        this.message = message === void 0 ? suffix : `${message}
${suffix}`;
      }
    };
    var MAX_32BIT_INT = 2 ** 32;
    var MAX_32BIT_BIGINT = (() => {
      try {
        return new Function("return 2n ** 32n")();
      } catch {
      }
    })();
    exports.ERR_OUT_OF_RANGE = class ERR_OUT_OF_RANGE extends RangeError {
      static {
        __name(this, "ERR_OUT_OF_RANGE");
      }
      constructor(str, range, input, replaceDefaultBoolean) {
        super();
        Error.captureStackTrace(this, ERR_OUT_OF_RANGE);
        assert(range, 'Missing "range" argument');
        let msg = replaceDefaultBoolean ? str : `The value of "${str}" is out of range.`;
        let received;
        if (Number.isInteger(input) && Math.abs(input) > MAX_32BIT_INT) {
          received = addNumericalSeparator(String(input));
        } else if (typeof input === "bigint") {
          received = String(input);
          if (input > MAX_32BIT_BIGINT || input < -MAX_32BIT_BIGINT)
            received = addNumericalSeparator(received);
          received += "n";
        } else {
          received = inspect(input);
        }
        msg += ` It must be ${range}. Received ${received}`;
        this.message = msg;
      }
    };
    var ERR_INVALID_ARG_TYPE = class _ERR_INVALID_ARG_TYPE extends TypeError {
      static {
        __name(this, "ERR_INVALID_ARG_TYPE");
      }
      constructor(name, expected, actual) {
        super();
        Error.captureStackTrace(this, _ERR_INVALID_ARG_TYPE);
        assert(typeof name === "string", `'name' must be a string`);
        let determiner;
        if (typeof expected === "string" && expected.startsWith("not ")) {
          determiner = "must not be";
          expected = expected.replace(/^not /, "");
        } else {
          determiner = "must be";
        }
        let msg;
        if (name.endsWith(" argument")) {
          msg = `The ${name} ${determiner} ${oneOf(expected, "type")}`;
        } else {
          const type = name.includes(".") ? "property" : "argument";
          msg = `The "${name}" ${type} ${determiner} ${oneOf(expected, "type")}`;
        }
        msg += `. Received type ${typeof actual}`;
        this.message = msg;
      }
    };
    exports.ERR_INVALID_ARG_TYPE = ERR_INVALID_ARG_TYPE;
    exports.validateNumber = /* @__PURE__ */ __name(function validateNumber(value, name) {
      if (typeof value !== "number")
        throw new ERR_INVALID_ARG_TYPE(name, "number", value);
    }, "validateNumber");
  }
});

// node_modules/ssh2/lib/protocol/SFTP.js
var require_SFTP = __commonJS({
  "node_modules/ssh2/lib/protocol/SFTP.js"(exports, module) {
    "use strict";
    var EventEmitter = require_events();
    var fs = require_fs();
    var { constants } = fs;
    var {
      Readable: ReadableStream,
      Writable: WritableStream
    } = require_stream();
    var { inherits, types: { isDate } } = require_util();
    var FastBuffer = Buffer[Symbol.species];
    var {
      bufferCopy,
      bufferSlice,
      makeBufferParser,
      writeUInt32BE
    } = require_utils();
    var ATTR = {
      SIZE: 1,
      UIDGID: 2,
      PERMISSIONS: 4,
      ACMODTIME: 8,
      EXTENDED: 2147483648
    };
    var ATTRS_BUF = Buffer.alloc(28);
    var STATUS_CODE = {
      OK: 0,
      EOF: 1,
      NO_SUCH_FILE: 2,
      PERMISSION_DENIED: 3,
      FAILURE: 4,
      BAD_MESSAGE: 5,
      NO_CONNECTION: 6,
      CONNECTION_LOST: 7,
      OP_UNSUPPORTED: 8
    };
    var VALID_STATUS_CODES = new Map(
      Object.values(STATUS_CODE).map((n) => [n, 1])
    );
    var STATUS_CODE_STR = {
      [STATUS_CODE.OK]: "No error",
      [STATUS_CODE.EOF]: "End of file",
      [STATUS_CODE.NO_SUCH_FILE]: "No such file or directory",
      [STATUS_CODE.PERMISSION_DENIED]: "Permission denied",
      [STATUS_CODE.FAILURE]: "Failure",
      [STATUS_CODE.BAD_MESSAGE]: "Bad message",
      [STATUS_CODE.NO_CONNECTION]: "No connection",
      [STATUS_CODE.CONNECTION_LOST]: "Connection lost",
      [STATUS_CODE.OP_UNSUPPORTED]: "Operation unsupported"
    };
    var REQUEST = {
      INIT: 1,
      OPEN: 3,
      CLOSE: 4,
      READ: 5,
      WRITE: 6,
      LSTAT: 7,
      FSTAT: 8,
      SETSTAT: 9,
      FSETSTAT: 10,
      OPENDIR: 11,
      READDIR: 12,
      REMOVE: 13,
      MKDIR: 14,
      RMDIR: 15,
      REALPATH: 16,
      STAT: 17,
      RENAME: 18,
      READLINK: 19,
      SYMLINK: 20,
      EXTENDED: 200
    };
    var RESPONSE = {
      VERSION: 2,
      STATUS: 101,
      HANDLE: 102,
      DATA: 103,
      NAME: 104,
      ATTRS: 105,
      EXTENDED: 201
    };
    var OPEN_MODE = {
      READ: 1,
      WRITE: 2,
      APPEND: 4,
      CREAT: 8,
      TRUNC: 16,
      EXCL: 32
    };
    var PKT_RW_OVERHEAD = 2 * 1024;
    var MAX_REQID = 2 ** 32 - 1;
    var CLIENT_VERSION_BUFFER = Buffer.from([
      0,
      0,
      0,
      5,
      REQUEST.INIT,
      0,
      0,
      0,
      3
      /* version */
    ]);
    var SERVER_VERSION_BUFFER = Buffer.from([
      0,
      0,
      0,
      5,
      RESPONSE.VERSION,
      0,
      0,
      0,
      3
      /* version */
    ]);
    var RE_OPENSSH = /^SSH-2.0-(?:OpenSSH|dropbear)/;
    var OPENSSH_MAX_PKT_LEN = 256 * 1024;
    var bufferParser = makeBufferParser();
    var fakeStderr = {
      readable: false,
      writable: false,
      push: /* @__PURE__ */ __name((data) => {
      }, "push"),
      once: /* @__PURE__ */ __name(() => {
      }, "once"),
      on: /* @__PURE__ */ __name(() => {
      }, "on"),
      emit: /* @__PURE__ */ __name(() => {
      }, "emit"),
      end: /* @__PURE__ */ __name(() => {
      }, "end")
    };
    function noop() {
    }
    __name(noop, "noop");
    var SFTP = class extends EventEmitter {
      static {
        __name(this, "SFTP");
      }
      constructor(client, chanInfo, cfg) {
        super();
        if (typeof cfg !== "object" || !cfg)
          cfg = {};
        const remoteIdentRaw = client._protocol._remoteIdentRaw;
        this.server = !!cfg.server;
        this._debug = typeof cfg.debug === "function" ? cfg.debug : void 0;
        this._isOpenSSH = remoteIdentRaw && RE_OPENSSH.test(remoteIdentRaw);
        this._version = -1;
        this._extensions = {};
        this._biOpt = cfg.biOpt;
        this._pktLenBytes = 0;
        this._pktLen = 0;
        this._pktPos = 0;
        this._pktType = 0;
        this._pktData = void 0;
        this._writeReqid = -1;
        this._requests = {};
        this._maxInPktLen = OPENSSH_MAX_PKT_LEN;
        this._maxOutPktLen = 34e3;
        this._maxReadLen = (this._isOpenSSH ? OPENSSH_MAX_PKT_LEN : 34e3) - PKT_RW_OVERHEAD;
        this._maxWriteLen = (this._isOpenSSH ? OPENSSH_MAX_PKT_LEN : 34e3) - PKT_RW_OVERHEAD;
        this.maxOpenHandles = void 0;
        this._client = client;
        this._protocol = client._protocol;
        this._callbacks = [];
        this._hasX11 = false;
        this._exit = {
          code: void 0,
          signal: void 0,
          dump: void 0,
          desc: void 0
        };
        this._waitWindow = false;
        this._chunkcb = void 0;
        this._buffer = [];
        this.type = chanInfo.type;
        this.subtype = void 0;
        this.incoming = chanInfo.incoming;
        this.outgoing = chanInfo.outgoing;
        this.stderr = fakeStderr;
        this.readable = true;
      }
      // This handles incoming data to parse
      push(data) {
        if (data === null) {
          cleanupRequests(this);
          if (!this.readable)
            return;
          this.readable = false;
          this.emit("end");
          return;
        }
        let p2 = 0;
        while (p2 < data.length) {
          if (this._pktLenBytes < 4) {
            let nb = Math.min(4 - this._pktLenBytes, data.length - p2);
            this._pktLenBytes += nb;
            while (nb--)
              this._pktLen = (this._pktLen << 8) + data[p2++];
            if (this._pktLenBytes < 4)
              return;
            if (this._pktLen === 0)
              return doFatalSFTPError(this, "Invalid packet length");
            if (this._pktLen > this._maxInPktLen) {
              const max = this._maxInPktLen;
              return doFatalSFTPError(
                this,
                `Packet length ${this._pktLen} exceeds max length of ${max}`
              );
            }
            if (p2 >= data.length)
              return;
          }
          if (this._pktPos < this._pktLen) {
            const nb = Math.min(this._pktLen - this._pktPos, data.length - p2);
            if (p2 !== 0 || nb !== data.length) {
              if (nb === this._pktLen) {
                this._pkt = new FastBuffer(data.buffer, data.byteOffset + p2, nb);
              } else {
                if (!this._pkt)
                  this._pkt = Buffer.allocUnsafe(this._pktLen);
                this._pkt.set(
                  new Uint8Array(data.buffer, data.byteOffset + p2, nb),
                  this._pktPos
                );
              }
            } else if (nb === this._pktLen) {
              this._pkt = data;
            } else {
              if (!this._pkt)
                this._pkt = Buffer.allocUnsafe(this._pktLen);
              this._pkt.set(data, this._pktPos);
            }
            p2 += nb;
            this._pktPos += nb;
            if (this._pktPos < this._pktLen)
              return;
          }
          const type = this._pkt[0];
          const payload = this._pkt;
          this._pktLen = 0;
          this._pktLenBytes = 0;
          this._pkt = void 0;
          this._pktPos = 0;
          const handler2 = this.server ? SERVER_HANDLERS[type] : CLIENT_HANDLERS[type];
          if (!handler2)
            return doFatalSFTPError(this, `Unknown packet type ${type}`);
          if (this._version === -1) {
            if (this.server) {
              if (type !== REQUEST.INIT)
                return doFatalSFTPError(this, `Expected INIT packet, got ${type}`);
            } else if (type !== RESPONSE.VERSION) {
              return doFatalSFTPError(this, `Expected VERSION packet, got ${type}`);
            }
          }
          if (handler2(this, payload) === false)
            return;
        }
      }
      end() {
        this.destroy();
      }
      destroy() {
        if (this.outgoing.state === "open" || this.outgoing.state === "eof") {
          this.outgoing.state = "closing";
          this._protocol.channelClose(this.outgoing.id);
        }
      }
      _init() {
        this._init = noop;
        if (!this.server)
          sendOrBuffer(this, CLIENT_VERSION_BUFFER);
      }
      // ===========================================================================
      // Client-specific ===========================================================
      // ===========================================================================
      createReadStream(path, options) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        return new ReadStream(this, path, options);
      }
      createWriteStream(path, options) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        return new WriteStream(this, path, options);
      }
      open(path, flags_, attrs, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (typeof attrs === "function") {
          cb = attrs;
          attrs = void 0;
        }
        const flags = typeof flags_ === "number" ? flags_ : stringToFlags(flags_);
        if (flags === null)
          throw new Error(`Unknown flags string: ${flags_}`);
        let attrsFlags = 0;
        let attrsLen = 0;
        if (typeof attrs === "string" || typeof attrs === "number")
          attrs = { mode: attrs };
        if (typeof attrs === "object" && attrs !== null) {
          attrs = attrsToBytes(attrs);
          attrsFlags = attrs.flags;
          attrsLen = attrs.nb;
        }
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen + 4 + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.OPEN;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        writeUInt32BE(buf, flags, p2 += pathLen);
        writeUInt32BE(buf, attrsFlags, p2 += 4);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} OPEN`
        );
      }
      close(handle, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        const handleLen = handle.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.CLOSE;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, handleLen, p2);
        buf.set(handle, p2 += 4);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} CLOSE`
        );
      }
      read(handle, buf, off, len, position, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        if (!Buffer.isBuffer(buf))
          throw new Error("buffer is not a Buffer");
        if (off >= buf.length)
          throw new Error("offset is out of bounds");
        if (off + len > buf.length)
          throw new Error("length extends beyond buffer");
        if (position === null)
          throw new Error("null position currently unsupported");
        read_(this, handle, buf, off, len, position, cb);
      }
      readData(handle, buf, off, len, position, cb) {
        this.read(handle, buf, off, len, position, cb);
      }
      write(handle, buf, off, len, position, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        if (!Buffer.isBuffer(buf))
          throw new Error("buffer is not a Buffer");
        if (off > buf.length)
          throw new Error("offset is out of bounds");
        if (off + len > buf.length)
          throw new Error("length extends beyond buffer");
        if (position === null)
          throw new Error("null position currently unsupported");
        if (!len) {
          cb && process.nextTick(cb, void 0, 0);
          return;
        }
        const maxDataLen = this._maxWriteLen;
        const overflow = Math.max(len - maxDataLen, 0);
        const origPosition = position;
        if (overflow)
          len = maxDataLen;
        const handleLen = handle.length;
        let p2 = 9;
        const out = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen + 8 + 4 + len);
        writeUInt32BE(out, out.length - 4, 0);
        out[4] = REQUEST.WRITE;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(out, reqid, 5);
        writeUInt32BE(out, handleLen, p2);
        out.set(handle, p2 += 4);
        p2 += handleLen;
        for (let i = 7; i >= 0; --i) {
          out[p2 + i] = position & 255;
          position /= 256;
        }
        writeUInt32BE(out, len, p2 += 8);
        bufferCopy(buf, out, off, off + len, p2 += 4);
        this._requests[reqid] = {
          cb: /* @__PURE__ */ __name((err) => {
            if (err) {
              if (typeof cb === "function")
                cb(err);
            } else if (overflow) {
              this.write(
                handle,
                buf,
                off + len,
                overflow,
                origPosition + len,
                cb
              );
            } else if (typeof cb === "function") {
              cb(void 0, off + len);
            }
          }, "cb")
        };
        const isSent = sendOrBuffer(this, out);
        if (this._debug) {
          const how = isSent ? "Sent" : "Buffered";
          this._debug(`SFTP: Outbound: ${how} WRITE (id:${reqid})`);
        }
      }
      writeData(handle, buf, off, len, position, cb) {
        this.write(handle, buf, off, len, position, cb);
      }
      fastGet(remotePath, localPath, opts, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        fastXfer(this, fs, remotePath, localPath, opts, cb);
      }
      fastPut(localPath, remotePath, opts, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        fastXfer(fs, this, localPath, remotePath, opts, cb);
      }
      readFile(path, options, callback_) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        let callback;
        if (typeof callback_ === "function") {
          callback = callback_;
        } else if (typeof options === "function") {
          callback = options;
          options = void 0;
        }
        if (typeof options === "string")
          options = { encoding: options, flag: "r" };
        else if (!options)
          options = { encoding: null, flag: "r" };
        else if (typeof options !== "object")
          throw new TypeError("Bad arguments");
        const encoding = options.encoding;
        if (encoding && !Buffer.isEncoding(encoding))
          throw new Error(`Unknown encoding: ${encoding}`);
        let size;
        let buffer;
        let buffers;
        let pos = 0;
        let handle;
        let bytesRead = 0;
        const flag = options.flag || "r";
        const read = /* @__PURE__ */ __name(() => {
          if (size === 0) {
            buffer = Buffer.allocUnsafe(8192);
            this.read(handle, buffer, 0, 8192, bytesRead, afterRead);
          } else {
            this.read(handle, buffer, pos, size - pos, bytesRead, afterRead);
          }
        }, "read");
        const afterRead = /* @__PURE__ */ __name((er, nbytes) => {
          let eof;
          if (er) {
            eof = er.code === STATUS_CODE.EOF;
            if (!eof) {
              return this.close(handle, () => {
                return callback && callback(er);
              });
            }
          } else {
            eof = false;
          }
          if (eof || size === 0 && nbytes === 0)
            return close();
          bytesRead += nbytes;
          pos += nbytes;
          if (size !== 0) {
            if (pos === size)
              close();
            else
              read();
          } else {
            buffers.push(bufferSlice(buffer, 0, nbytes));
            read();
          }
        }, "afterRead");
        afterRead._wantEOFError = true;
        const close = /* @__PURE__ */ __name(() => {
          this.close(handle, (er) => {
            if (size === 0) {
              buffer = Buffer.concat(buffers, pos);
            } else if (pos < size) {
              buffer = bufferSlice(buffer, 0, pos);
            }
            if (encoding)
              buffer = buffer.toString(encoding);
            return callback && callback(er, buffer);
          });
        }, "close");
        this.open(path, flag, 438, (er, handle_) => {
          if (er)
            return callback && callback(er);
          handle = handle_;
          const tryStat = /* @__PURE__ */ __name((er2, st) => {
            if (er2) {
              this.stat(path, (er_, st_) => {
                if (er_) {
                  return this.close(handle, () => {
                    callback && callback(er2);
                  });
                }
                tryStat(null, st_);
              });
              return;
            }
            size = st.size || 0;
            if (size === 0) {
              buffers = [];
              return read();
            }
            buffer = Buffer.allocUnsafe(size);
            read();
          }, "tryStat");
          this.fstat(handle, tryStat);
        });
      }
      writeFile(path, data, options, callback_) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        let callback;
        if (typeof callback_ === "function") {
          callback = callback_;
        } else if (typeof options === "function") {
          callback = options;
          options = void 0;
        }
        if (typeof options === "string")
          options = { encoding: options, mode: 438, flag: "w" };
        else if (!options)
          options = { encoding: "utf8", mode: 438, flag: "w" };
        else if (typeof options !== "object")
          throw new TypeError("Bad arguments");
        if (options.encoding && !Buffer.isEncoding(options.encoding))
          throw new Error(`Unknown encoding: ${options.encoding}`);
        const flag = options.flag || "w";
        this.open(path, flag, options.mode, (openErr, handle) => {
          if (openErr) {
            callback && callback(openErr);
          } else {
            const buffer = Buffer.isBuffer(data) ? data : Buffer.from("" + data, options.encoding || "utf8");
            const position = /a/.test(flag) ? null : 0;
            if (position === null) {
              const tryStat = /* @__PURE__ */ __name((er, st) => {
                if (er) {
                  this.stat(path, (er_, st_) => {
                    if (er_) {
                      return this.close(handle, () => {
                        callback && callback(er);
                      });
                    }
                    tryStat(null, st_);
                  });
                  return;
                }
                writeAll(this, handle, buffer, 0, buffer.length, st.size, callback);
              }, "tryStat");
              this.fstat(handle, tryStat);
              return;
            }
            writeAll(this, handle, buffer, 0, buffer.length, position, callback);
          }
        });
      }
      appendFile(path, data, options, callback_) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        let callback;
        if (typeof callback_ === "function") {
          callback = callback_;
        } else if (typeof options === "function") {
          callback = options;
          options = void 0;
        }
        if (typeof options === "string")
          options = { encoding: options, mode: 438, flag: "a" };
        else if (!options)
          options = { encoding: "utf8", mode: 438, flag: "a" };
        else if (typeof options !== "object")
          throw new TypeError("Bad arguments");
        if (!options.flag)
          options = Object.assign({ flag: "a" }, options);
        this.writeFile(path, data, options, callback);
      }
      exists(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        this.stat(path, (err) => {
          cb && cb(err ? false : true);
        });
      }
      unlink(filename, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const fnameLen = Buffer.byteLength(filename);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + fnameLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.REMOVE;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, fnameLen, p2);
        buf.utf8Write(filename, p2 += 4, fnameLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} REMOVE`
        );
      }
      rename(oldPath, newPath, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const oldLen = Buffer.byteLength(oldPath);
        const newLen = Buffer.byteLength(newPath);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + oldLen + 4 + newLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.RENAME;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, oldLen, p2);
        buf.utf8Write(oldPath, p2 += 4, oldLen);
        writeUInt32BE(buf, newLen, p2 += oldLen);
        buf.utf8Write(newPath, p2 += 4, newLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} RENAME`
        );
      }
      mkdir(path, attrs, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        let flags = 0;
        let attrsLen = 0;
        if (typeof attrs === "function") {
          cb = attrs;
          attrs = void 0;
        }
        if (typeof attrs === "object" && attrs !== null) {
          attrs = attrsToBytes(attrs);
          flags = attrs.flags;
          attrsLen = attrs.nb;
        }
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.MKDIR;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        writeUInt32BE(buf, flags, p2 += pathLen);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} MKDIR`
        );
      }
      rmdir(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.RMDIR;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} RMDIR`
        );
      }
      readdir(where, opts, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (typeof opts === "function") {
          cb = opts;
          opts = {};
        }
        if (typeof opts !== "object" || opts === null)
          opts = {};
        const doFilter = opts && opts.full ? false : true;
        if (!Buffer.isBuffer(where) && typeof where !== "string")
          throw new Error("missing directory handle or path");
        if (typeof where === "string") {
          const entries = [];
          let e = 0;
          const reread = /* @__PURE__ */ __name((err, handle) => {
            if (err)
              return cb(err);
            this.readdir(handle, opts, (err2, list) => {
              const eof = err2 && err2.code === STATUS_CODE.EOF;
              if (err2 && !eof)
                return this.close(handle, () => cb(err2));
              if (eof) {
                return this.close(handle, (err3) => {
                  if (err3)
                    return cb(err3);
                  cb(void 0, entries);
                });
              }
              for (let i = 0; i < list.length; ++i, ++e)
                entries[e] = list[i];
              reread(void 0, handle);
            });
          }, "reread");
          return this.opendir(where, reread);
        }
        const handleLen = where.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.READDIR;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, handleLen, p2);
        buf.set(where, p2 += 4);
        this._requests[reqid] = {
          cb: doFilter ? (err, list) => {
            if (typeof cb !== "function")
              return;
            if (err)
              return cb(err);
            for (let i = list.length - 1; i >= 0; --i) {
              if (list[i].filename === "." || list[i].filename === "..")
                list.splice(i, 1);
            }
            cb(void 0, list);
          } : cb
        };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} READDIR`
        );
      }
      fstat(handle, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        const handleLen = handle.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.FSTAT;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, handleLen, p2);
        buf.set(handle, p2 += 4);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} FSTAT`
        );
      }
      stat(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.STAT;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} STAT`
        );
      }
      lstat(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.LSTAT;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} LSTAT`
        );
      }
      opendir(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.OPENDIR;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} OPENDIR`
        );
      }
      setstat(path, attrs, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        let flags = 0;
        let attrsLen = 0;
        if (typeof attrs === "object" && attrs !== null) {
          attrs = attrsToBytes(attrs);
          flags = attrs.flags;
          attrsLen = attrs.nb;
        } else if (typeof attrs === "function") {
          cb = attrs;
        }
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.SETSTAT;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        writeUInt32BE(buf, flags, p2 += pathLen);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} SETSTAT`
        );
      }
      fsetstat(handle, attrs, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        let flags = 0;
        let attrsLen = 0;
        if (typeof attrs === "object" && attrs !== null) {
          attrs = attrsToBytes(attrs);
          flags = attrs.flags;
          attrsLen = attrs.nb;
        } else if (typeof attrs === "function") {
          cb = attrs;
        }
        const handleLen = handle.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.FSETSTAT;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, handleLen, p2);
        buf.set(handle, p2 += 4);
        writeUInt32BE(buf, flags, p2 += handleLen);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} FSETSTAT`
        );
      }
      futimes(handle, atime, mtime, cb) {
        return this.fsetstat(handle, {
          atime: toUnixTimestamp(atime),
          mtime: toUnixTimestamp(mtime)
        }, cb);
      }
      utimes(path, atime, mtime, cb) {
        return this.setstat(path, {
          atime: toUnixTimestamp(atime),
          mtime: toUnixTimestamp(mtime)
        }, cb);
      }
      fchown(handle, uid, gid, cb) {
        return this.fsetstat(handle, {
          uid,
          gid
        }, cb);
      }
      chown(path, uid, gid, cb) {
        return this.setstat(path, {
          uid,
          gid
        }, cb);
      }
      fchmod(handle, mode, cb) {
        return this.fsetstat(handle, {
          mode
        }, cb);
      }
      chmod(path, mode, cb) {
        return this.setstat(path, {
          mode
        }, cb);
      }
      readlink(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.READLINK;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = {
          cb: /* @__PURE__ */ __name((err, names) => {
            if (typeof cb !== "function")
              return;
            if (err)
              return cb(err);
            if (!names || !names.length)
              return cb(new Error("Response missing link info"));
            cb(void 0, names[0].filename);
          }, "cb")
        };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} READLINK`
        );
      }
      symlink(targetPath, linkPath, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const linkLen = Buffer.byteLength(linkPath);
        const targetLen = Buffer.byteLength(targetPath);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + linkLen + 4 + targetLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.SYMLINK;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        if (this._isOpenSSH) {
          writeUInt32BE(buf, targetLen, p2);
          buf.utf8Write(targetPath, p2 += 4, targetLen);
          writeUInt32BE(buf, linkLen, p2 += targetLen);
          buf.utf8Write(linkPath, p2 += 4, linkLen);
        } else {
          writeUInt32BE(buf, linkLen, p2);
          buf.utf8Write(linkPath, p2 += 4, linkLen);
          writeUInt32BE(buf, targetLen, p2 += linkLen);
          buf.utf8Write(targetPath, p2 += 4, targetLen);
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} SYMLINK`
        );
      }
      realpath(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.REALPATH;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, pathLen, p2);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = {
          cb: /* @__PURE__ */ __name((err, names) => {
            if (typeof cb !== "function")
              return;
            if (err)
              return cb(err);
            if (!names || !names.length)
              return cb(new Error("Response missing path info"));
            cb(void 0, names[0].filename);
          }, "cb")
        };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} REALPATH`
        );
      }
      // extended requests
      ext_openssh_rename(oldPath, newPath, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["posix-rename@openssh.com"];
        if (!ext || ext !== "1")
          throw new Error("Server does not support this extended request");
        const oldLen = Buffer.byteLength(oldPath);
        const newLen = Buffer.byteLength(newPath);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 24 + 4 + oldLen + 4 + newLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 24, p2);
        buf.utf8Write("posix-rename@openssh.com", p2 += 4, 24);
        writeUInt32BE(buf, oldLen, p2 += 24);
        buf.utf8Write(oldPath, p2 += 4, oldLen);
        writeUInt32BE(buf, newLen, p2 += oldLen);
        buf.utf8Write(newPath, p2 += 4, newLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const which = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${which} posix-rename@openssh.com`);
        }
      }
      ext_openssh_statvfs(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["statvfs@openssh.com"];
        if (!ext || ext !== "2")
          throw new Error("Server does not support this extended request");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 19 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 19, p2);
        buf.utf8Write("statvfs@openssh.com", p2 += 4, 19);
        writeUInt32BE(buf, pathLen, p2 += 19);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = { extended: "statvfs@openssh.com", cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const which = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${which} statvfs@openssh.com`);
        }
      }
      ext_openssh_fstatvfs(handle, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["fstatvfs@openssh.com"];
        if (!ext || ext !== "2")
          throw new Error("Server does not support this extended request");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        const handleLen = handle.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 20 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 20, p2);
        buf.utf8Write("fstatvfs@openssh.com", p2 += 4, 20);
        writeUInt32BE(buf, handleLen, p2 += 20);
        buf.set(handle, p2 += 4);
        this._requests[reqid] = { extended: "fstatvfs@openssh.com", cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const which = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${which} fstatvfs@openssh.com`);
        }
      }
      ext_openssh_hardlink(oldPath, newPath, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["hardlink@openssh.com"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        const oldLen = Buffer.byteLength(oldPath);
        const newLen = Buffer.byteLength(newPath);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 20 + 4 + oldLen + 4 + newLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 20, p2);
        buf.utf8Write("hardlink@openssh.com", p2 += 4, 20);
        writeUInt32BE(buf, oldLen, p2 += 20);
        buf.utf8Write(oldPath, p2 += 4, oldLen);
        writeUInt32BE(buf, newLen, p2 += oldLen);
        buf.utf8Write(newPath, p2 += 4, newLen);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const which = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${which} hardlink@openssh.com`);
        }
      }
      ext_openssh_fsync(handle, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["fsync@openssh.com"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        const handleLen = handle.length;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 17 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 17, p2);
        buf.utf8Write("fsync@openssh.com", p2 += 4, 17);
        writeUInt32BE(buf, handleLen, p2 += 17);
        buf.set(handle, p2 += 4);
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} fsync@openssh.com`
        );
      }
      ext_openssh_lsetstat(path, attrs, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["lsetstat@openssh.com"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        let flags = 0;
        let attrsLen = 0;
        if (typeof attrs === "object" && attrs !== null) {
          attrs = attrsToBytes(attrs);
          flags = attrs.flags;
          attrsLen = attrs.nb;
        } else if (typeof attrs === "function") {
          cb = attrs;
        }
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 20 + 4 + pathLen + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 20, p2);
        buf.utf8Write("lsetstat@openssh.com", p2 += 4, 20);
        writeUInt32BE(buf, pathLen, p2 += 20);
        buf.utf8Write(path, p2 += 4, pathLen);
        writeUInt32BE(buf, flags, p2 += pathLen);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const status = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${status} lsetstat@openssh.com`);
        }
      }
      ext_openssh_expandPath(path, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["expand-path@openssh.com"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        const pathLen = Buffer.byteLength(path);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 23 + 4 + pathLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = REQUEST.EXTENDED;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, 23, p2);
        buf.utf8Write("expand-path@openssh.com", p2 += 4, 23);
        writeUInt32BE(buf, pathLen, p2 += 20);
        buf.utf8Write(path, p2 += 4, pathLen);
        this._requests[reqid] = {
          cb: /* @__PURE__ */ __name((err, names) => {
            if (typeof cb !== "function")
              return;
            if (err)
              return cb(err);
            if (!names || !names.length)
              return cb(new Error("Response missing expanded path"));
            cb(void 0, names[0].filename);
          }, "cb")
        };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const status = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${status} expand-path@openssh.com`);
        }
      }
      ext_copy_data(srcHandle, srcOffset, len, dstHandle, dstOffset, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["copy-data"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        if (!Buffer.isBuffer(srcHandle))
          throw new Error("Source handle is not a Buffer");
        if (!Buffer.isBuffer(dstHandle))
          throw new Error("Destination handle is not a Buffer");
        let p2 = 0;
        const buf = Buffer.allocUnsafe(
          4 + 1 + 4 + 4 + 9 + 4 + srcHandle.length + 8 + 8 + 4 + dstHandle.length + 8
        );
        writeUInt32BE(buf, buf.length - 4, p2);
        p2 += 4;
        buf[p2] = REQUEST.EXTENDED;
        ++p2;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, p2);
        p2 += 4;
        writeUInt32BE(buf, 9, p2);
        p2 += 4;
        buf.utf8Write("copy-data", p2, 9);
        p2 += 9;
        writeUInt32BE(buf, srcHandle.length, p2);
        p2 += 4;
        buf.set(srcHandle, p2);
        p2 += srcHandle.length;
        for (let i = 7; i >= 0; --i) {
          buf[p2 + i] = srcOffset & 255;
          srcOffset /= 256;
        }
        p2 += 8;
        for (let i = 7; i >= 0; --i) {
          buf[p2 + i] = len & 255;
          len /= 256;
        }
        p2 += 8;
        writeUInt32BE(buf, dstHandle.length, p2);
        p2 += 4;
        buf.set(dstHandle, p2);
        p2 += dstHandle.length;
        for (let i = 7; i >= 0; --i) {
          buf[p2 + i] = dstOffset & 255;
          dstOffset /= 256;
        }
        this._requests[reqid] = { cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const status = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${status} copy-data`);
        }
      }
      ext_home_dir(username, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["home-directory"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        if (typeof username !== "string")
          throw new TypeError("username is not a string");
        let p2 = 0;
        const usernameLen = Buffer.byteLength(username);
        const buf = Buffer.allocUnsafe(
          4 + 1 + 4 + 4 + 14 + 4 + usernameLen
        );
        writeUInt32BE(buf, buf.length - 4, p2);
        p2 += 4;
        buf[p2] = REQUEST.EXTENDED;
        ++p2;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, p2);
        p2 += 4;
        writeUInt32BE(buf, 14, p2);
        p2 += 4;
        buf.utf8Write("home-directory", p2, 14);
        p2 += 14;
        writeUInt32BE(buf, usernameLen, p2);
        p2 += 4;
        buf.utf8Write(username, p2, usernameLen);
        p2 += usernameLen;
        this._requests[reqid] = {
          cb: /* @__PURE__ */ __name((err, names) => {
            if (typeof cb !== "function")
              return;
            if (err)
              return cb(err);
            if (!names || !names.length)
              return cb(new Error("Response missing home directory"));
            cb(void 0, names[0].filename);
          }, "cb")
        };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const status = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${status} home-directory`);
        }
      }
      ext_users_groups(uids, gids, cb) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        const ext = this._extensions["users-groups-by-id@openssh.com"];
        if (ext !== "1")
          throw new Error("Server does not support this extended request");
        if (!Array.isArray(uids))
          throw new TypeError("uids is not an array");
        for (const val of uids) {
          if (!Number.isInteger(val) || val < 0 || val > 2 ** 32 - 1)
            throw new Error("uid values must all be 32-bit unsigned integers");
        }
        if (!Array.isArray(gids))
          throw new TypeError("gids is not an array");
        for (const val of gids) {
          if (!Number.isInteger(val) || val < 0 || val > 2 ** 32 - 1)
            throw new Error("gid values must all be 32-bit unsigned integers");
        }
        let p2 = 0;
        const buf = Buffer.allocUnsafe(
          4 + 1 + 4 + 4 + 30 + 4 + 4 * uids.length + 4 + 4 * gids.length
        );
        writeUInt32BE(buf, buf.length - 4, p2);
        p2 += 4;
        buf[p2] = REQUEST.EXTENDED;
        ++p2;
        const reqid = this._writeReqid = this._writeReqid + 1 & MAX_REQID;
        writeUInt32BE(buf, reqid, p2);
        p2 += 4;
        writeUInt32BE(buf, 30, p2);
        p2 += 4;
        buf.utf8Write("users-groups-by-id@openssh.com", p2, 30);
        p2 += 30;
        writeUInt32BE(buf, 4 * uids.length, p2);
        p2 += 4;
        for (const val of uids) {
          writeUInt32BE(buf, val, p2);
          p2 += 4;
        }
        writeUInt32BE(buf, 4 * gids.length, p2);
        p2 += 4;
        for (const val of gids) {
          writeUInt32BE(buf, val, p2);
          p2 += 4;
        }
        this._requests[reqid] = { extended: "users-groups-by-id@openssh.com", cb };
        const isBuffered = sendOrBuffer(this, buf);
        if (this._debug) {
          const status = isBuffered ? "Buffered" : "Sending";
          this._debug(`SFTP: Outbound: ${status} users-groups-by-id@openssh.com`);
        }
      }
      // ===========================================================================
      // Server-specific ===========================================================
      // ===========================================================================
      handle(reqid, handle) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        if (!Buffer.isBuffer(handle))
          throw new Error("handle is not a Buffer");
        const handleLen = handle.length;
        if (handleLen > 256)
          throw new Error("handle too large (> 256 bytes)");
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = RESPONSE.HANDLE;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, handleLen, p2);
        if (handleLen)
          buf.set(handle, p2 += 4);
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} HANDLE`
        );
      }
      status(reqid, code, message) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        if (!VALID_STATUS_CODES.has(code))
          throw new Error(`Bad status code: ${code}`);
        message || (message = "");
        const msgLen = Buffer.byteLength(message);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 4 + msgLen + 4);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = RESPONSE.STATUS;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, code, p2);
        writeUInt32BE(buf, msgLen, p2 += 4);
        p2 += 4;
        if (msgLen) {
          buf.utf8Write(message, p2, msgLen);
          p2 += msgLen;
        }
        writeUInt32BE(buf, 0, p2);
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} STATUS`
        );
      }
      data(reqid, data, encoding) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        const isBuffer = Buffer.isBuffer(data);
        if (!isBuffer && typeof data !== "string")
          throw new Error("data is not a Buffer or string");
        let isUTF8;
        if (!isBuffer && !encoding) {
          encoding = void 0;
          isUTF8 = true;
        }
        const dataLen = isBuffer ? data.length : Buffer.byteLength(data, encoding);
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + dataLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = RESPONSE.DATA;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, dataLen, p2);
        if (dataLen) {
          if (isBuffer)
            buf.set(data, p2 += 4);
          else if (isUTF8)
            buf.utf8Write(data, p2 += 4, dataLen);
          else
            buf.write(data, p2 += 4, dataLen, encoding);
        }
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} DATA`
        );
      }
      name(reqid, names) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        if (!Array.isArray(names)) {
          if (typeof names !== "object" || names === null)
            throw new Error("names is not an object or array");
          names = [names];
        }
        const count = names.length;
        let namesLen = 0;
        let nameAttrs;
        const attrs = [];
        for (let i = 0; i < count; ++i) {
          const name = names[i];
          const filename = !name || !name.filename || typeof name.filename !== "string" ? "" : name.filename;
          namesLen += 4 + Buffer.byteLength(filename);
          const longname = !name || !name.longname || typeof name.longname !== "string" ? "" : name.longname;
          namesLen += 4 + Buffer.byteLength(longname);
          if (typeof name.attrs === "object" && name.attrs !== null) {
            nameAttrs = attrsToBytes(name.attrs);
            namesLen += 4 + nameAttrs.nb;
            if (nameAttrs.nb) {
              let bytes;
              if (nameAttrs.nb === ATTRS_BUF.length) {
                bytes = new Uint8Array(ATTRS_BUF);
              } else {
                bytes = new Uint8Array(nameAttrs.nb);
                bufferCopy(ATTRS_BUF, bytes, 0, nameAttrs.nb, 0);
              }
              nameAttrs.bytes = bytes;
            }
            attrs.push(nameAttrs);
          } else {
            namesLen += 4;
            attrs.push(null);
          }
        }
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + namesLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = RESPONSE.NAME;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, count, p2);
        p2 += 4;
        for (let i = 0; i < count; ++i) {
          const name = names[i];
          {
            const filename = !name || !name.filename || typeof name.filename !== "string" ? "" : name.filename;
            const len = Buffer.byteLength(filename);
            writeUInt32BE(buf, len, p2);
            p2 += 4;
            if (len) {
              buf.utf8Write(filename, p2, len);
              p2 += len;
            }
          }
          {
            const longname = !name || !name.longname || typeof name.longname !== "string" ? "" : name.longname;
            const len = Buffer.byteLength(longname);
            writeUInt32BE(buf, len, p2);
            p2 += 4;
            if (len) {
              buf.utf8Write(longname, p2, len);
              p2 += len;
            }
          }
          const attr = attrs[i];
          if (attr) {
            writeUInt32BE(buf, attr.flags, p2);
            p2 += 4;
            if (attr.flags && attr.bytes) {
              buf.set(attr.bytes, p2);
              p2 += attr.nb;
            }
          } else {
            writeUInt32BE(buf, 0, p2);
            p2 += 4;
          }
        }
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} NAME`
        );
      }
      attrs(reqid, attrs) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        if (typeof attrs !== "object" || attrs === null)
          throw new Error("attrs is not an object");
        attrs = attrsToBytes(attrs);
        const flags = attrs.flags;
        const attrsLen = attrs.nb;
        let p2 = 9;
        const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + attrsLen);
        writeUInt32BE(buf, buf.length - 4, 0);
        buf[4] = RESPONSE.ATTRS;
        writeUInt32BE(buf, reqid, 5);
        writeUInt32BE(buf, flags, p2);
        if (attrsLen) {
          p2 += 4;
          if (attrsLen === ATTRS_BUF.length)
            buf.set(ATTRS_BUF, p2);
          else
            bufferCopy(ATTRS_BUF, buf, 0, attrsLen, p2);
          p2 += attrsLen;
        }
        const isBuffered = sendOrBuffer(this, buf);
        this._debug && this._debug(
          `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} ATTRS`
        );
      }
    };
    function tryCreateBuffer(size) {
      try {
        return Buffer.allocUnsafe(size);
      } catch (ex) {
        return ex;
      }
    }
    __name(tryCreateBuffer, "tryCreateBuffer");
    function read_(self2, handle, buf, off, len, position, cb, req_) {
      const maxDataLen = self2._maxReadLen;
      const overflow = Math.max(len - maxDataLen, 0);
      if (overflow)
        len = maxDataLen;
      const handleLen = handle.length;
      let p2 = 9;
      let pos = position;
      const out = Buffer.allocUnsafe(4 + 1 + 4 + 4 + handleLen + 8 + 4);
      writeUInt32BE(out, out.length - 4, 0);
      out[4] = REQUEST.READ;
      const reqid = self2._writeReqid = self2._writeReqid + 1 & MAX_REQID;
      writeUInt32BE(out, reqid, 5);
      writeUInt32BE(out, handleLen, p2);
      out.set(handle, p2 += 4);
      p2 += handleLen;
      for (let i = 7; i >= 0; --i) {
        out[p2 + i] = pos & 255;
        pos /= 256;
      }
      writeUInt32BE(out, len, p2 += 8);
      if (typeof cb !== "function")
        cb = noop;
      const req = req_ || {
        nb: 0,
        position,
        off,
        origOff: off,
        len: void 0,
        overflow: void 0,
        cb: /* @__PURE__ */ __name((err, data, nb) => {
          const len2 = req.len;
          const overflow2 = req.overflow;
          if (err) {
            if (cb._wantEOFError || err.code !== STATUS_CODE.EOF)
              return cb(err);
          } else if (nb > len2) {
            return cb(new Error("Received more data than requested"));
          } else if (nb === len2 && overflow2) {
            req.nb += nb;
            req.position += nb;
            req.off += nb;
            read_(self2, handle, buf, req.off, overflow2, req.position, cb, req);
            return;
          }
          nb = nb || 0;
          if (req.origOff === 0 && buf.length === req.nb)
            data = buf;
          else
            data = bufferSlice(buf, req.origOff, req.origOff + req.nb + nb);
          cb(void 0, req.nb + nb, data, req.position);
        }, "cb"),
        buffer: void 0
      };
      req.len = len;
      req.overflow = overflow;
      req.buffer = bufferSlice(buf, off, off + len);
      self2._requests[reqid] = req;
      const isBuffered = sendOrBuffer(self2, out);
      self2._debug && self2._debug(
        `SFTP: Outbound: ${isBuffered ? "Buffered" : "Sending"} READ`
      );
    }
    __name(read_, "read_");
    function fastXfer(src, dst, srcPath, dstPath, opts, cb) {
      let concurrency = 64;
      let chunkSize = 32768;
      let onstep;
      let mode;
      let fileSize;
      if (typeof opts === "function") {
        cb = opts;
      } else if (typeof opts === "object" && opts !== null) {
        if (typeof opts.concurrency === "number" && opts.concurrency > 0 && !isNaN(opts.concurrency)) {
          concurrency = opts.concurrency;
        }
        if (typeof opts.chunkSize === "number" && opts.chunkSize > 0 && !isNaN(opts.chunkSize)) {
          chunkSize = opts.chunkSize;
        }
        if (typeof opts.fileSize === "number" && opts.fileSize > 0 && !isNaN(opts.fileSize)) {
          fileSize = opts.fileSize;
        }
        if (typeof opts.step === "function")
          onstep = opts.step;
        if (typeof opts.mode === "string" || typeof opts.mode === "number")
          mode = modeNum(opts.mode);
      }
      let fsize;
      let pdst = 0;
      let total = 0;
      let hadError = false;
      let srcHandle;
      let dstHandle;
      let readbuf;
      let bufsize = chunkSize * concurrency;
      function onerror(err) {
        if (hadError)
          return;
        hadError = true;
        let left = 0;
        let cbfinal;
        if (srcHandle || dstHandle) {
          cbfinal = /* @__PURE__ */ __name(() => {
            if (--left === 0)
              cb(err);
          }, "cbfinal");
          if (srcHandle && (src === fs || src.outgoing.state === "open"))
            ++left;
          if (dstHandle && (dst === fs || dst.outgoing.state === "open"))
            ++left;
          if (srcHandle && (src === fs || src.outgoing.state === "open"))
            src.close(srcHandle, cbfinal);
          if (dstHandle && (dst === fs || dst.outgoing.state === "open"))
            dst.close(dstHandle, cbfinal);
        } else {
          cb(err);
        }
      }
      __name(onerror, "onerror");
      src.open(srcPath, "r", (err, sourceHandle) => {
        if (err)
          return onerror(err);
        srcHandle = sourceHandle;
        if (fileSize === void 0)
          src.fstat(srcHandle, tryStat);
        else
          tryStat(null, { size: fileSize });
        function tryStat(err2, attrs) {
          if (err2) {
            if (src !== fs) {
              src.stat(srcPath, (err_, attrs_) => {
                if (err_)
                  return onerror(err2);
                tryStat(null, attrs_);
              });
              return;
            }
            return onerror(err2);
          }
          fsize = attrs.size;
          dst.open(dstPath, "w", (err3, destHandle) => {
            if (err3)
              return onerror(err3);
            dstHandle = destHandle;
            if (fsize <= 0)
              return onerror();
            while (bufsize > fsize) {
              if (concurrency === 1) {
                bufsize = fsize;
                break;
              }
              bufsize -= chunkSize;
              --concurrency;
            }
            readbuf = tryCreateBuffer(bufsize);
            if (readbuf instanceof Error)
              return onerror(readbuf);
            if (mode !== void 0) {
              dst.fchmod(dstHandle, mode, /* @__PURE__ */ __name(function tryAgain(err4) {
                if (err4) {
                  dst.chmod(dstPath, mode, (err_) => tryAgain());
                  return;
                }
                startReads();
              }, "tryAgain"));
            } else {
              startReads();
            }
            function onread(err4, nb, data, dstpos, datapos, origChunkLen) {
              if (err4)
                return onerror(err4);
              datapos = datapos || 0;
              dst.write(dstHandle, readbuf, datapos, nb, dstpos, writeCb);
              function writeCb(err5) {
                if (err5)
                  return onerror(err5);
                total += nb;
                onstep && onstep(total, nb, fsize);
                if (nb < origChunkLen)
                  return singleRead(datapos, dstpos + nb, origChunkLen - nb);
                if (total === fsize) {
                  dst.close(dstHandle, (err6) => {
                    dstHandle = void 0;
                    if (err6)
                      return onerror(err6);
                    src.close(srcHandle, (err7) => {
                      srcHandle = void 0;
                      if (err7)
                        return onerror(err7);
                      cb();
                    });
                  });
                  return;
                }
                if (pdst >= fsize)
                  return;
                const chunk = pdst + chunkSize > fsize ? fsize - pdst : chunkSize;
                singleRead(datapos, pdst, chunk);
                pdst += chunk;
              }
              __name(writeCb, "writeCb");
            }
            __name(onread, "onread");
            function makeCb(psrc, pdst2, chunk) {
              return (err4, nb, data) => {
                onread(err4, nb, data, pdst2, psrc, chunk);
              };
            }
            __name(makeCb, "makeCb");
            function singleRead(psrc, pdst2, chunk) {
              src.read(
                srcHandle,
                readbuf,
                psrc,
                chunk,
                pdst2,
                makeCb(psrc, pdst2, chunk)
              );
            }
            __name(singleRead, "singleRead");
            function startReads() {
              let reads = 0;
              let psrc = 0;
              while (pdst < fsize && reads < concurrency) {
                const chunk = pdst + chunkSize > fsize ? fsize - pdst : chunkSize;
                singleRead(psrc, pdst, chunk);
                psrc += chunk;
                pdst += chunk;
                ++reads;
              }
            }
            __name(startReads, "startReads");
          });
        }
        __name(tryStat, "tryStat");
      });
    }
    __name(fastXfer, "fastXfer");
    function writeAll(sftp, handle, buffer, offset, length, position, callback_) {
      const callback = typeof callback_ === "function" ? callback_ : void 0;
      sftp.write(
        handle,
        buffer,
        offset,
        length,
        position,
        (writeErr, written) => {
          if (writeErr) {
            return sftp.close(handle, () => {
              callback && callback(writeErr);
            });
          }
          if (written === length) {
            sftp.close(handle, callback);
          } else {
            offset += written;
            length -= written;
            position += written;
            writeAll(sftp, handle, buffer, offset, length, position, callback);
          }
        }
      );
    }
    __name(writeAll, "writeAll");
    var Stats = class {
      static {
        __name(this, "Stats");
      }
      constructor(initial) {
        this.mode = initial && initial.mode;
        this.uid = initial && initial.uid;
        this.gid = initial && initial.gid;
        this.size = initial && initial.size;
        this.atime = initial && initial.atime;
        this.mtime = initial && initial.mtime;
        this.extended = initial && initial.extended;
      }
      isDirectory() {
        return (this.mode & constants.S_IFMT) === constants.S_IFDIR;
      }
      isFile() {
        return (this.mode & constants.S_IFMT) === constants.S_IFREG;
      }
      isBlockDevice() {
        return (this.mode & constants.S_IFMT) === constants.S_IFBLK;
      }
      isCharacterDevice() {
        return (this.mode & constants.S_IFMT) === constants.S_IFCHR;
      }
      isSymbolicLink() {
        return (this.mode & constants.S_IFMT) === constants.S_IFLNK;
      }
      isFIFO() {
        return (this.mode & constants.S_IFMT) === constants.S_IFIFO;
      }
      isSocket() {
        return (this.mode & constants.S_IFMT) === constants.S_IFSOCK;
      }
    };
    function attrsToBytes(attrs) {
      let flags = 0;
      let nb = 0;
      if (typeof attrs === "object" && attrs !== null) {
        if (typeof attrs.size === "number") {
          flags |= ATTR.SIZE;
          const val = attrs.size;
          ATTRS_BUF[nb++] = val / 72057594037927940;
          ATTRS_BUF[nb++] = val / 281474976710656;
          ATTRS_BUF[nb++] = val / 1099511627776;
          ATTRS_BUF[nb++] = val / 4294967296;
          ATTRS_BUF[nb++] = val / 16777216;
          ATTRS_BUF[nb++] = val / 65536;
          ATTRS_BUF[nb++] = val / 256;
          ATTRS_BUF[nb++] = val;
        }
        if (typeof attrs.uid === "number" && typeof attrs.gid === "number") {
          flags |= ATTR.UIDGID;
          const uid = attrs.uid;
          const gid = attrs.gid;
          ATTRS_BUF[nb++] = uid >>> 24;
          ATTRS_BUF[nb++] = uid >>> 16;
          ATTRS_BUF[nb++] = uid >>> 8;
          ATTRS_BUF[nb++] = uid;
          ATTRS_BUF[nb++] = gid >>> 24;
          ATTRS_BUF[nb++] = gid >>> 16;
          ATTRS_BUF[nb++] = gid >>> 8;
          ATTRS_BUF[nb++] = gid;
        }
        if (typeof attrs.mode === "number" || typeof attrs.mode === "string") {
          const mode = modeNum(attrs.mode);
          flags |= ATTR.PERMISSIONS;
          ATTRS_BUF[nb++] = mode >>> 24;
          ATTRS_BUF[nb++] = mode >>> 16;
          ATTRS_BUF[nb++] = mode >>> 8;
          ATTRS_BUF[nb++] = mode;
        }
        if ((typeof attrs.atime === "number" || isDate(attrs.atime)) && (typeof attrs.mtime === "number" || isDate(attrs.mtime))) {
          const atime = toUnixTimestamp(attrs.atime);
          const mtime = toUnixTimestamp(attrs.mtime);
          flags |= ATTR.ACMODTIME;
          ATTRS_BUF[nb++] = atime >>> 24;
          ATTRS_BUF[nb++] = atime >>> 16;
          ATTRS_BUF[nb++] = atime >>> 8;
          ATTRS_BUF[nb++] = atime;
          ATTRS_BUF[nb++] = mtime >>> 24;
          ATTRS_BUF[nb++] = mtime >>> 16;
          ATTRS_BUF[nb++] = mtime >>> 8;
          ATTRS_BUF[nb++] = mtime;
        }
      }
      return { flags, nb };
    }
    __name(attrsToBytes, "attrsToBytes");
    function toUnixTimestamp(time) {
      if (typeof time === "number" && time === time)
        return time;
      if (isDate(time))
        return parseInt(time.getTime() / 1e3, 10);
      throw new Error(`Cannot parse time: ${time}`);
    }
    __name(toUnixTimestamp, "toUnixTimestamp");
    function modeNum(mode) {
      if (typeof mode === "number" && mode === mode)
        return mode;
      if (typeof mode === "string")
        return modeNum(parseInt(mode, 8));
      throw new Error(`Cannot parse mode: ${mode}`);
    }
    __name(modeNum, "modeNum");
    var stringFlagMap = {
      "r": OPEN_MODE.READ,
      "r+": OPEN_MODE.READ | OPEN_MODE.WRITE,
      "w": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.WRITE,
      "wx": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "xw": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "w+": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE,
      "wx+": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "xw+": OPEN_MODE.TRUNC | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "a": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.WRITE,
      "ax": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "xa": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "a+": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE,
      "ax+": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE | OPEN_MODE.EXCL,
      "xa+": OPEN_MODE.APPEND | OPEN_MODE.CREAT | OPEN_MODE.READ | OPEN_MODE.WRITE | OPEN_MODE.EXCL
    };
    function stringToFlags(str) {
      const flags = stringFlagMap[str];
      return flags !== void 0 ? flags : null;
    }
    __name(stringToFlags, "stringToFlags");
    var flagsToString = (() => {
      const stringFlagMapKeys = Object.keys(stringFlagMap);
      return (flags) => {
        for (let i = 0; i < stringFlagMapKeys.length; ++i) {
          const key2 = stringFlagMapKeys[i];
          if (stringFlagMap[key2] === flags)
            return key2;
        }
        return null;
      };
    })();
    function readAttrs(biOpt) {
      const flags = bufferParser.readUInt32BE();
      if (flags === void 0)
        return;
      const attrs = new Stats();
      if (flags & ATTR.SIZE) {
        const size = bufferParser.readUInt64BE(biOpt);
        if (size === void 0)
          return;
        attrs.size = size;
      }
      if (flags & ATTR.UIDGID) {
        const uid = bufferParser.readUInt32BE();
        const gid = bufferParser.readUInt32BE();
        if (gid === void 0)
          return;
        attrs.uid = uid;
        attrs.gid = gid;
      }
      if (flags & ATTR.PERMISSIONS) {
        const mode = bufferParser.readUInt32BE();
        if (mode === void 0)
          return;
        attrs.mode = mode;
      }
      if (flags & ATTR.ACMODTIME) {
        const atime = bufferParser.readUInt32BE();
        const mtime = bufferParser.readUInt32BE();
        if (mtime === void 0)
          return;
        attrs.atime = atime;
        attrs.mtime = mtime;
      }
      if (flags & ATTR.EXTENDED) {
        const count = bufferParser.readUInt32BE();
        if (count === void 0)
          return;
        const extended = {};
        for (let i = 0; i < count; ++i) {
          const type = bufferParser.readString(true);
          const data = bufferParser.readString();
          if (data === void 0)
            return;
          extended[type] = data;
        }
        attrs.extended = extended;
      }
      return attrs;
    }
    __name(readAttrs, "readAttrs");
    function sendOrBuffer(sftp, payload) {
      const ret = tryWritePayload(sftp, payload);
      if (ret !== void 0) {
        sftp._buffer.push(ret);
        return false;
      }
      return true;
    }
    __name(sendOrBuffer, "sendOrBuffer");
    function tryWritePayload(sftp, payload) {
      const outgoing = sftp.outgoing;
      if (outgoing.state !== "open")
        return;
      if (outgoing.window === 0) {
        sftp._waitWindow = true;
        sftp._chunkcb = drainBuffer;
        return payload;
      }
      let ret;
      const len = payload.length;
      let p2 = 0;
      while (len - p2 > 0 && outgoing.window > 0) {
        const actualLen = Math.min(len - p2, outgoing.window, outgoing.packetSize);
        outgoing.window -= actualLen;
        if (outgoing.window === 0) {
          sftp._waitWindow = true;
          sftp._chunkcb = drainBuffer;
        }
        if (p2 === 0 && actualLen === len) {
          sftp._protocol.channelData(sftp.outgoing.id, payload);
        } else {
          sftp._protocol.channelData(
            sftp.outgoing.id,
            bufferSlice(payload, p2, p2 + actualLen)
          );
        }
        p2 += actualLen;
      }
      if (len - p2 > 0) {
        if (p2 > 0)
          ret = bufferSlice(payload, p2, len);
        else
          ret = payload;
      }
      return ret;
    }
    __name(tryWritePayload, "tryWritePayload");
    function drainBuffer() {
      this._chunkcb = void 0;
      const buffer = this._buffer;
      let i = 0;
      while (i < buffer.length) {
        const payload = buffer[i];
        const ret = tryWritePayload(this, payload);
        if (ret !== void 0) {
          if (ret !== payload)
            buffer[i] = ret;
          if (i > 0)
            this._buffer = buffer.slice(i);
          return;
        }
        ++i;
      }
      if (i > 0)
        this._buffer = [];
    }
    __name(drainBuffer, "drainBuffer");
    function doFatalSFTPError(sftp, msg, noDebug) {
      const err = new Error(msg);
      err.level = "sftp-protocol";
      if (!noDebug && sftp._debug)
        sftp._debug(`SFTP: Inbound: ${msg}`);
      sftp.emit("error", err);
      sftp.destroy();
      cleanupRequests(sftp);
      return false;
    }
    __name(doFatalSFTPError, "doFatalSFTPError");
    function cleanupRequests(sftp) {
      const keys = Object.keys(sftp._requests);
      if (keys.length === 0)
        return;
      const reqs = sftp._requests;
      sftp._requests = {};
      const err = new Error("No response from server");
      for (let i = 0; i < keys.length; ++i) {
        const req = reqs[keys[i]];
        if (typeof req.cb === "function")
          req.cb(err);
      }
    }
    __name(cleanupRequests, "cleanupRequests");
    function requestLimits(sftp, cb) {
      let p2 = 9;
      const buf = Buffer.allocUnsafe(4 + 1 + 4 + 4 + 18);
      writeUInt32BE(buf, buf.length - 4, 0);
      buf[4] = REQUEST.EXTENDED;
      const reqid = sftp._writeReqid = sftp._writeReqid + 1 & MAX_REQID;
      writeUInt32BE(buf, reqid, 5);
      writeUInt32BE(buf, 18, p2);
      buf.utf8Write("limits@openssh.com", p2 += 4, 18);
      sftp._requests[reqid] = { extended: "limits@openssh.com", cb };
      const isBuffered = sendOrBuffer(sftp, buf);
      if (sftp._debug) {
        const which = isBuffered ? "Buffered" : "Sending";
        sftp._debug(`SFTP: Outbound: ${which} limits@openssh.com`);
      }
    }
    __name(requestLimits, "requestLimits");
    var CLIENT_HANDLERS = {
      [RESPONSE.VERSION]: (sftp, payload) => {
        if (sftp._version !== -1)
          return doFatalSFTPError(sftp, "Duplicate VERSION packet");
        const extensions = {};
        bufferParser.init(payload, 1);
        let version = bufferParser.readUInt32BE();
        while (bufferParser.avail()) {
          const extName = bufferParser.readString(true);
          const extData = bufferParser.readString(true);
          if (extData === void 0) {
            version = void 0;
            break;
          }
          extensions[extName] = extData;
        }
        bufferParser.clear();
        if (version === void 0)
          return doFatalSFTPError(sftp, "Malformed VERSION packet");
        if (sftp._debug) {
          const names = Object.keys(extensions);
          if (names.length) {
            sftp._debug(
              `SFTP: Inbound: Received VERSION (v${version}, exts:${names})`
            );
          } else {
            sftp._debug(`SFTP: Inbound: Received VERSION (v${version})`);
          }
        }
        sftp._version = version;
        sftp._extensions = extensions;
        if (extensions["limits@openssh.com"] === "1") {
          return requestLimits(sftp, (err, limits) => {
            if (!err) {
              if (limits.maxPktLen > 0)
                sftp._maxOutPktLen = limits.maxPktLen;
              if (limits.maxReadLen > 0)
                sftp._maxReadLen = limits.maxReadLen;
              if (limits.maxWriteLen > 0)
                sftp._maxWriteLen = limits.maxWriteLen;
              sftp.maxOpenHandles = limits.maxOpenHandles > 0 ? limits.maxOpenHandles : Infinity;
            }
            sftp.emit("ready");
          });
        }
        sftp.emit("ready");
      },
      [RESPONSE.STATUS]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const errorCode = bufferParser.readUInt32BE();
        const errorMsg = bufferParser.readString(true);
        bufferParser.clear();
        if (sftp._debug) {
          const jsonMsg = JSON.stringify(errorMsg);
          sftp._debug(
            `SFTP: Inbound: Received STATUS (id:${reqID}, ${errorCode}, ${jsonMsg})`
          );
        }
        const req = sftp._requests[reqID];
        delete sftp._requests[reqID];
        if (req && typeof req.cb === "function") {
          if (errorCode === STATUS_CODE.OK) {
            req.cb();
            return;
          }
          const err = new Error(errorMsg || STATUS_CODE_STR[errorCode] || "Unknown status");
          err.code = errorCode;
          req.cb(err);
        }
      },
      [RESPONSE.HANDLE]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        bufferParser.clear();
        if (handle === void 0) {
          if (reqID !== void 0)
            delete sftp._requests[reqID];
          return doFatalSFTPError(sftp, "Malformed HANDLE packet");
        }
        sftp._debug && sftp._debug(`SFTP: Inbound: Received HANDLE (id:${reqID})`);
        const req = sftp._requests[reqID];
        delete sftp._requests[reqID];
        if (req && typeof req.cb === "function")
          req.cb(void 0, handle);
      },
      [RESPONSE.DATA]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        let req;
        if (reqID !== void 0) {
          req = sftp._requests[reqID];
          delete sftp._requests[reqID];
        }
        if (req && typeof req.cb === "function") {
          if (req.buffer) {
            const nb = bufferParser.readString(req.buffer);
            bufferParser.clear();
            if (nb !== void 0) {
              sftp._debug && sftp._debug(
                `SFTP: Inbound: Received DATA (id:${reqID}, ${nb})`
              );
              req.cb(void 0, req.buffer, nb);
              return;
            }
          } else {
            const data = bufferParser.readString();
            bufferParser.clear();
            if (data !== void 0) {
              sftp._debug && sftp._debug(
                `SFTP: Inbound: Received DATA (id:${reqID}, ${data.length})`
              );
              req.cb(void 0, data);
              return;
            }
          }
        } else {
          const nb = bufferParser.skipString();
          bufferParser.clear();
          if (nb !== void 0) {
            sftp._debug && sftp._debug(
              `SFTP: Inbound: Received DATA (id:${reqID}, ${nb})`
            );
            return;
          }
        }
        return doFatalSFTPError(sftp, "Malformed DATA packet");
      },
      [RESPONSE.NAME]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        let req;
        if (reqID !== void 0) {
          req = sftp._requests[reqID];
          delete sftp._requests[reqID];
        }
        const count = bufferParser.readUInt32BE();
        if (count !== void 0) {
          let names = [];
          for (let i = 0; i < count; ++i) {
            const filename = bufferParser.readString(true);
            const longname = bufferParser.readString(true);
            const attrs = readAttrs(sftp._biOpt);
            if (attrs === void 0) {
              names = void 0;
              break;
            }
            names.push({ filename, longname, attrs });
          }
          if (names !== void 0) {
            sftp._debug && sftp._debug(
              `SFTP: Inbound: Received NAME (id:${reqID}, ${names.length})`
            );
            bufferParser.clear();
            if (req && typeof req.cb === "function")
              req.cb(void 0, names);
            return;
          }
        }
        bufferParser.clear();
        return doFatalSFTPError(sftp, "Malformed NAME packet");
      },
      [RESPONSE.ATTRS]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        let req;
        if (reqID !== void 0) {
          req = sftp._requests[reqID];
          delete sftp._requests[reqID];
        }
        const attrs = readAttrs(sftp._biOpt);
        bufferParser.clear();
        if (attrs !== void 0) {
          sftp._debug && sftp._debug(`SFTP: Inbound: Received ATTRS (id:${reqID})`);
          if (req && typeof req.cb === "function")
            req.cb(void 0, attrs);
          return;
        }
        return doFatalSFTPError(sftp, "Malformed ATTRS packet");
      },
      [RESPONSE.EXTENDED]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        if (reqID !== void 0) {
          const req = sftp._requests[reqID];
          if (req) {
            delete sftp._requests[reqID];
            switch (req.extended) {
              case "statvfs@openssh.com":
              case "fstatvfs@openssh.com": {
                const biOpt = sftp._biOpt;
                const stats = {
                  f_bsize: bufferParser.readUInt64BE(biOpt),
                  f_frsize: bufferParser.readUInt64BE(biOpt),
                  f_blocks: bufferParser.readUInt64BE(biOpt),
                  f_bfree: bufferParser.readUInt64BE(biOpt),
                  f_bavail: bufferParser.readUInt64BE(biOpt),
                  f_files: bufferParser.readUInt64BE(biOpt),
                  f_ffree: bufferParser.readUInt64BE(biOpt),
                  f_favail: bufferParser.readUInt64BE(biOpt),
                  f_sid: bufferParser.readUInt64BE(biOpt),
                  f_flag: bufferParser.readUInt64BE(biOpt),
                  f_namemax: bufferParser.readUInt64BE(biOpt)
                };
                if (stats.f_namemax === void 0)
                  break;
                if (sftp._debug) {
                  sftp._debug(
                    `SFTP: Inbound: Received EXTENDED_REPLY (id:${reqID}, ${req.extended})`
                  );
                }
                bufferParser.clear();
                if (typeof req.cb === "function")
                  req.cb(void 0, stats);
                return;
              }
              case "limits@openssh.com": {
                const limits = {
                  maxPktLen: bufferParser.readUInt64BE(),
                  maxReadLen: bufferParser.readUInt64BE(),
                  maxWriteLen: bufferParser.readUInt64BE(),
                  maxOpenHandles: bufferParser.readUInt64BE()
                };
                if (limits.maxOpenHandles === void 0)
                  break;
                if (sftp._debug) {
                  sftp._debug(
                    `SFTP: Inbound: Received EXTENDED_REPLY (id:${reqID}, ${req.extended})`
                  );
                }
                bufferParser.clear();
                if (typeof req.cb === "function")
                  req.cb(void 0, limits);
                return;
              }
              case "users-groups-by-id@openssh.com": {
                const usernameCount = bufferParser.readUInt32BE();
                if (usernameCount === void 0)
                  break;
                const usernames = new Array(usernameCount);
                for (let i = 0; i < usernames.length; ++i)
                  usernames[i] = bufferParser.readString(true);
                const groupnameCount = bufferParser.readUInt32BE();
                if (groupnameCount === void 0)
                  break;
                const groupnames = new Array(groupnameCount);
                for (let i = 0; i < groupnames.length; ++i)
                  groupnames[i] = bufferParser.readString(true);
                if (groupnames.length > 0 && groupnames[groupnames.length - 1] === void 0) {
                  break;
                }
                if (sftp._debug) {
                  sftp._debug(
                    `SFTP: Inbound: Received EXTENDED_REPLY (id:${reqID}, ${req.extended})`
                  );
                }
                bufferParser.clear();
                if (typeof req.cb === "function")
                  req.cb(void 0, usernames, groupnames);
                return;
              }
              default:
                sftp._debug && sftp._debug(
                  `SFTP: Inbound: Received EXTENDED_REPLY (id:${reqID}, ???)`
                );
                bufferParser.clear();
                if (typeof req.cb === "function")
                  req.cb();
                return;
            }
          } else {
            sftp._debug && sftp._debug(
              `SFTP: Inbound: Received EXTENDED_REPLY (id:${reqID}, ???)`
            );
            bufferParser.clear();
            return;
          }
        }
        bufferParser.clear();
        return doFatalSFTPError(sftp, "Malformed EXTENDED_REPLY packet");
      }
    };
    var SERVER_HANDLERS = {
      [REQUEST.INIT]: (sftp, payload) => {
        if (sftp._version !== -1)
          return doFatalSFTPError(sftp, "Duplicate INIT packet");
        const extensions = {};
        bufferParser.init(payload, 1);
        let version = bufferParser.readUInt32BE();
        while (bufferParser.avail()) {
          const extName = bufferParser.readString(true);
          const extData = bufferParser.readString(true);
          if (extData === void 0) {
            version = void 0;
            break;
          }
          extensions[extName] = extData;
        }
        bufferParser.clear();
        if (version === void 0)
          return doFatalSFTPError(sftp, "Malformed INIT packet");
        if (sftp._debug) {
          const names = Object.keys(extensions);
          if (names.length) {
            sftp._debug(
              `SFTP: Inbound: Received INIT (v${version}, exts:${names})`
            );
          } else {
            sftp._debug(`SFTP: Inbound: Received INIT (v${version})`);
          }
        }
        sendOrBuffer(sftp, SERVER_VERSION_BUFFER);
        sftp._version = version;
        sftp._extensions = extensions;
        sftp.emit("ready");
      },
      [REQUEST.OPEN]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const filename = bufferParser.readString(true);
        const pflags = bufferParser.readUInt32BE();
        const attrs = readAttrs(sftp._biOpt);
        bufferParser.clear();
        if (attrs === void 0)
          return doFatalSFTPError(sftp, "Malformed OPEN packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received OPEN (id:${reqID})`);
        if (!sftp.emit("OPEN", reqID, filename, pflags, attrs)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.CLOSE]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        bufferParser.clear();
        if (handle === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed CLOSE packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received CLOSE (id:${reqID})`);
        if (!sftp.emit("CLOSE", reqID, handle)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.READ]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        const offset = bufferParser.readUInt64BE(sftp._biOpt);
        const len = bufferParser.readUInt32BE();
        bufferParser.clear();
        if (len === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed READ packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received READ (id:${reqID})`);
        if (!sftp.emit("READ", reqID, handle, offset, len)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.WRITE]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        const offset = bufferParser.readUInt64BE(sftp._biOpt);
        const data = bufferParser.readString();
        bufferParser.clear();
        if (data === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed WRITE packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received WRITE (id:${reqID})`);
        if (!sftp.emit("WRITE", reqID, handle, offset, data)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.LSTAT]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed LSTAT packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received LSTAT (id:${reqID})`);
        if (!sftp.emit("LSTAT", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.FSTAT]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        bufferParser.clear();
        if (handle === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed FSTAT packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received FSTAT (id:${reqID})`);
        if (!sftp.emit("FSTAT", reqID, handle)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.SETSTAT]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        const attrs = readAttrs(sftp._biOpt);
        bufferParser.clear();
        if (attrs === void 0)
          return doFatalSFTPError(sftp, "Malformed SETSTAT packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received SETSTAT (id:${reqID})`);
        if (!sftp.emit("SETSTAT", reqID, path, attrs)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.FSETSTAT]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        const attrs = readAttrs(sftp._biOpt);
        bufferParser.clear();
        if (attrs === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed FSETSTAT packet");
        sftp._debug && sftp._debug(
          `SFTP: Inbound: Received FSETSTAT (id:${reqID})`
        );
        if (!sftp.emit("FSETSTAT", reqID, handle, attrs)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.OPENDIR]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed OPENDIR packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received OPENDIR (id:${reqID})`);
        if (!sftp.emit("OPENDIR", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.READDIR]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const handle = bufferParser.readString();
        bufferParser.clear();
        if (handle === void 0 || handle.length > 256)
          return doFatalSFTPError(sftp, "Malformed READDIR packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received READDIR (id:${reqID})`);
        if (!sftp.emit("READDIR", reqID, handle)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.REMOVE]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed REMOVE packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received REMOVE (id:${reqID})`);
        if (!sftp.emit("REMOVE", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.MKDIR]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        const attrs = readAttrs(sftp._biOpt);
        bufferParser.clear();
        if (attrs === void 0)
          return doFatalSFTPError(sftp, "Malformed MKDIR packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received MKDIR (id:${reqID})`);
        if (!sftp.emit("MKDIR", reqID, path, attrs)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.RMDIR]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed RMDIR packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received RMDIR (id:${reqID})`);
        if (!sftp.emit("RMDIR", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.REALPATH]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed REALPATH packet");
        sftp._debug && sftp._debug(
          `SFTP: Inbound: Received REALPATH (id:${reqID})`
        );
        if (!sftp.emit("REALPATH", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.STAT]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed STAT packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received STAT (id:${reqID})`);
        if (!sftp.emit("STAT", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.RENAME]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const oldPath = bufferParser.readString(true);
        const newPath = bufferParser.readString(true);
        bufferParser.clear();
        if (newPath === void 0)
          return doFatalSFTPError(sftp, "Malformed RENAME packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received RENAME (id:${reqID})`);
        if (!sftp.emit("RENAME", reqID, oldPath, newPath)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.READLINK]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const path = bufferParser.readString(true);
        bufferParser.clear();
        if (path === void 0)
          return doFatalSFTPError(sftp, "Malformed READLINK packet");
        sftp._debug && sftp._debug(
          `SFTP: Inbound: Received READLINK (id:${reqID})`
        );
        if (!sftp.emit("READLINK", reqID, path)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.SYMLINK]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const linkPath = bufferParser.readString(true);
        const targetPath = bufferParser.readString(true);
        bufferParser.clear();
        if (targetPath === void 0)
          return doFatalSFTPError(sftp, "Malformed SYMLINK packet");
        sftp._debug && sftp._debug(`SFTP: Inbound: Received SYMLINK (id:${reqID})`);
        let handled;
        if (sftp._isOpenSSH) {
          handled = sftp.emit("SYMLINK", reqID, targetPath, linkPath);
        } else {
          handled = sftp.emit("SYMLINK", reqID, linkPath, targetPath);
        }
        if (!handled) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      },
      [REQUEST.EXTENDED]: (sftp, payload) => {
        bufferParser.init(payload, 1);
        const reqID = bufferParser.readUInt32BE();
        const extName = bufferParser.readString(true);
        if (extName === void 0) {
          bufferParser.clear();
          return doFatalSFTPError(sftp, "Malformed EXTENDED packet");
        }
        let extData;
        if (bufferParser.avail())
          extData = bufferParser.readRaw();
        bufferParser.clear();
        sftp._debug && sftp._debug(
          `SFTP: Inbound: Received EXTENDED (id:${reqID})`
        );
        if (!sftp.emit("EXTENDED", reqID, extName, extData)) {
          sftp.status(reqID, STATUS_CODE.OP_UNSUPPORTED);
        }
      }
    };
    var {
      ERR_INVALID_ARG_TYPE,
      ERR_OUT_OF_RANGE,
      validateNumber
    } = require_node_fs_compat();
    var kMinPoolSpace = 128;
    var pool;
    var poolFragments = [];
    function allocNewPool(poolSize) {
      if (poolFragments.length > 0)
        pool = poolFragments.pop();
      else
        pool = Buffer.allocUnsafe(poolSize);
      pool.used = 0;
    }
    __name(allocNewPool, "allocNewPool");
    function checkPosition(pos, name) {
      if (!Number.isSafeInteger(pos)) {
        validateNumber(pos, name);
        if (!Number.isInteger(pos))
          throw new ERR_OUT_OF_RANGE(name, "an integer", pos);
        throw new ERR_OUT_OF_RANGE(name, ">= 0 and <= 2 ** 53 - 1", pos);
      }
      if (pos < 0)
        throw new ERR_OUT_OF_RANGE(name, ">= 0 and <= 2 ** 53 - 1", pos);
    }
    __name(checkPosition, "checkPosition");
    function roundUpToMultipleOf8(n) {
      return n + 7 & ~7;
    }
    __name(roundUpToMultipleOf8, "roundUpToMultipleOf8");
    function ReadStream(sftp, path, options) {
      if (options === void 0)
        options = {};
      else if (typeof options === "string")
        options = { encoding: options };
      else if (options === null || typeof options !== "object")
        throw new TypeError('"options" argument must be a string or an object');
      else
        options = Object.create(options);
      if (options.highWaterMark === void 0)
        options.highWaterMark = 64 * 1024;
      options.emitClose = false;
      options.autoDestroy = false;
      ReadableStream.call(this, options);
      this.path = path;
      this.flags = options.flags === void 0 ? "r" : options.flags;
      this.mode = options.mode === void 0 ? 438 : options.mode;
      this.start = options.start;
      this.end = options.end;
      this.autoClose = options.autoClose === void 0 ? true : options.autoClose;
      this.pos = 0;
      this.bytesRead = 0;
      this.isClosed = false;
      this.handle = options.handle === void 0 ? null : options.handle;
      this.sftp = sftp;
      this._opening = false;
      if (this.start !== void 0) {
        checkPosition(this.start, "start");
        this.pos = this.start;
      }
      if (this.end === void 0) {
        this.end = Infinity;
      } else if (this.end !== Infinity) {
        checkPosition(this.end, "end");
        if (this.start !== void 0 && this.start > this.end) {
          throw new ERR_OUT_OF_RANGE(
            "start",
            `<= "end" (here: ${this.end})`,
            this.start
          );
        }
      }
      this.on("end", function() {
        if (this.autoClose)
          this.destroy();
      });
      if (!Buffer.isBuffer(this.handle))
        this.open();
    }
    __name(ReadStream, "ReadStream");
    inherits(ReadStream, ReadableStream);
    ReadStream.prototype.open = function() {
      if (this._opening)
        return;
      this._opening = true;
      this.sftp.open(this.path, this.flags, this.mode, (er, handle) => {
        this._opening = false;
        if (er) {
          this.emit("error", er);
          if (this.autoClose)
            this.destroy();
          return;
        }
        this.handle = handle;
        this.emit("open", handle);
        this.emit("ready");
        this.read();
      });
    };
    ReadStream.prototype._read = function(n) {
      if (!Buffer.isBuffer(this.handle))
        return this.once("open", () => this._read(n));
      if (this.destroyed)
        return;
      if (!pool || pool.length - pool.used < kMinPoolSpace) {
        allocNewPool(this.readableHighWaterMark || this._readableState.highWaterMark);
      }
      const thisPool = pool;
      let toRead = Math.min(pool.length - pool.used, n);
      const start = pool.used;
      if (this.end !== void 0)
        toRead = Math.min(this.end - this.pos + 1, toRead);
      if (toRead <= 0)
        return this.push(null);
      this.sftp.read(
        this.handle,
        pool,
        pool.used,
        toRead,
        this.pos,
        (er, bytesRead) => {
          if (er) {
            this.emit("error", er);
            if (this.autoClose)
              this.destroy();
            return;
          }
          let b = null;
          if (start + toRead === thisPool.used && thisPool === pool) {
            thisPool.used = roundUpToMultipleOf8(thisPool.used + bytesRead - toRead);
          } else {
            const alignedEnd = start + toRead & ~7;
            const alignedStart = roundUpToMultipleOf8(start + bytesRead);
            if (alignedEnd - alignedStart >= kMinPoolSpace)
              poolFragments.push(thisPool.slice(alignedStart, alignedEnd));
          }
          if (bytesRead > 0) {
            this.bytesRead += bytesRead;
            b = thisPool.slice(start, start + bytesRead);
          }
          this.pos += bytesRead;
          this.push(b);
        }
      );
      pool.used = roundUpToMultipleOf8(pool.used + toRead);
    };
    ReadStream.prototype._destroy = function(err, cb) {
      if (this._opening && !Buffer.isBuffer(this.handle)) {
        this.once("open", closeStream.bind(null, this, cb, err));
        return;
      }
      closeStream(this, cb, err);
      this.handle = null;
      this._opening = false;
    };
    function closeStream(stream, cb, err) {
      if (!stream.handle)
        return onclose();
      stream.sftp.close(stream.handle, onclose);
      function onclose(er) {
        er = er || err;
        cb(er);
        stream.isClosed = true;
        if (!er)
          stream.emit("close");
      }
      __name(onclose, "onclose");
    }
    __name(closeStream, "closeStream");
    ReadStream.prototype.close = function(cb) {
      this.destroy(null, cb);
    };
    Object.defineProperty(ReadStream.prototype, "pending", {
      get() {
        return this.handle === null;
      },
      configurable: true
    });
    function WriteStream(sftp, path, options) {
      if (options === void 0)
        options = {};
      else if (typeof options === "string")
        options = { encoding: options };
      else if (options === null || typeof options !== "object")
        throw new TypeError('"options" argument must be a string or an object');
      else
        options = Object.create(options);
      options.emitClose = false;
      options.autoDestroy = false;
      WritableStream.call(this, options);
      this.path = path;
      this.flags = options.flags === void 0 ? "w" : options.flags;
      this.mode = options.mode === void 0 ? 438 : options.mode;
      this.start = options.start;
      this.autoClose = options.autoClose === void 0 ? true : options.autoClose;
      this.pos = 0;
      this.bytesWritten = 0;
      this.isClosed = false;
      this.handle = options.handle === void 0 ? null : options.handle;
      this.sftp = sftp;
      this._opening = false;
      if (this.start !== void 0) {
        checkPosition(this.start, "start");
        this.pos = this.start;
      }
      if (options.encoding)
        this.setDefaultEncoding(options.encoding);
      this.on("finish", function() {
        if (this._writableState.finalCalled)
          return;
        if (this.autoClose)
          this.destroy();
      });
      if (!Buffer.isBuffer(this.handle))
        this.open();
    }
    __name(WriteStream, "WriteStream");
    inherits(WriteStream, WritableStream);
    WriteStream.prototype._final = function(cb) {
      if (this.autoClose)
        this.destroy();
      cb();
    };
    WriteStream.prototype.open = function() {
      if (this._opening)
        return;
      this._opening = true;
      this.sftp.open(this.path, this.flags, this.mode, (er, handle) => {
        this._opening = false;
        if (er) {
          this.emit("error", er);
          if (this.autoClose)
            this.destroy();
          return;
        }
        this.handle = handle;
        const tryAgain = /* @__PURE__ */ __name((err) => {
          if (err) {
            this.sftp.chmod(this.path, this.mode, (err_) => tryAgain());
            return;
          }
          if (this.flags[0] === "a") {
            const tryStat = /* @__PURE__ */ __name((err2, st) => {
              if (err2) {
                this.sftp.stat(this.path, (err_, st_) => {
                  if (err_) {
                    this.destroy();
                    this.emit("error", err2);
                    return;
                  }
                  tryStat(null, st_);
                });
                return;
              }
              this.pos = st.size;
              this.emit("open", handle);
              this.emit("ready");
            }, "tryStat");
            this.sftp.fstat(handle, tryStat);
            return;
          }
          this.emit("open", handle);
          this.emit("ready");
        }, "tryAgain");
        this.sftp.fchmod(handle, this.mode, tryAgain);
      });
    };
    WriteStream.prototype._write = function(data, encoding, cb) {
      if (!Buffer.isBuffer(data)) {
        const err = new ERR_INVALID_ARG_TYPE("data", "Buffer", data);
        return this.emit("error", err);
      }
      if (!Buffer.isBuffer(this.handle)) {
        return this.once("open", function() {
          this._write(data, encoding, cb);
        });
      }
      this.sftp.write(
        this.handle,
        data,
        0,
        data.length,
        this.pos,
        (er, bytes) => {
          if (er) {
            if (this.autoClose)
              this.destroy();
            return cb(er);
          }
          this.bytesWritten += bytes;
          cb();
        }
      );
      this.pos += data.length;
    };
    WriteStream.prototype._writev = function(data, cb) {
      if (!Buffer.isBuffer(this.handle)) {
        return this.once("open", function() {
          this._writev(data, cb);
        });
      }
      const sftp = this.sftp;
      const handle = this.handle;
      let writesLeft = data.length;
      const onwrite = /* @__PURE__ */ __name((er, bytes) => {
        if (er) {
          this.destroy();
          return cb(er);
        }
        this.bytesWritten += bytes;
        if (--writesLeft === 0)
          cb();
      }, "onwrite");
      for (let i = 0; i < data.length; ++i) {
        const chunk = data[i].chunk;
        sftp.write(handle, chunk, 0, chunk.length, this.pos, onwrite);
        this.pos += chunk.length;
      }
    };
    if (typeof WritableStream.prototype.destroy !== "function")
      WriteStream.prototype.destroy = ReadStream.prototype.destroy;
    WriteStream.prototype._destroy = ReadStream.prototype._destroy;
    WriteStream.prototype.close = function(cb) {
      if (cb) {
        if (this.isClosed) {
          process.nextTick(cb);
          return;
        }
        this.on("close", cb);
      }
      if (!this.autoClose)
        this.on("finish", this.destroy.bind(this));
      this.end();
    };
    WriteStream.prototype.destroySoon = WriteStream.prototype.end;
    Object.defineProperty(WriteStream.prototype, "pending", {
      get() {
        return this.handle === null;
      },
      configurable: true
    });
    module.exports = {
      flagsToString,
      OPEN_MODE,
      SFTP,
      Stats,
      STATUS_CODE,
      stringToFlags
    };
  }
});

// node_modules/ssh2/lib/Channel.js
var require_Channel = __commonJS({
  "node_modules/ssh2/lib/Channel.js"(exports, module) {
    "use strict";
    var {
      Duplex: DuplexStream,
      Readable: ReadableStream,
      Writable: WritableStream
    } = require_stream();
    var {
      CHANNEL_EXTENDED_DATATYPE: { STDERR }
    } = require_constants();
    var { bufferSlice } = require_utils();
    var PACKET_SIZE = 32 * 1024;
    var MAX_WINDOW = 2 * 1024 * 1024;
    var WINDOW_THRESHOLD = MAX_WINDOW / 2;
    var ClientStderr = class extends ReadableStream {
      static {
        __name(this, "ClientStderr");
      }
      constructor(channel, streamOpts) {
        super(streamOpts);
        this._channel = channel;
      }
      _read(n) {
        if (this._channel._waitChanDrain) {
          this._channel._waitChanDrain = false;
          if (this._channel.incoming.window <= WINDOW_THRESHOLD)
            windowAdjust(this._channel);
        }
      }
    };
    var ServerStderr = class extends WritableStream {
      static {
        __name(this, "ServerStderr");
      }
      constructor(channel) {
        super({ highWaterMark: MAX_WINDOW });
        this._channel = channel;
      }
      _write(data, encoding, cb) {
        const channel = this._channel;
        const protocol = channel._client._protocol;
        const outgoing = channel.outgoing;
        const packetSize = outgoing.packetSize;
        const id = outgoing.id;
        let window = outgoing.window;
        const len = data.length;
        let p2 = 0;
        if (outgoing.state !== "open")
          return;
        while (len - p2 > 0 && window > 0) {
          let sliceLen = len - p2;
          if (sliceLen > window)
            sliceLen = window;
          if (sliceLen > packetSize)
            sliceLen = packetSize;
          if (p2 === 0 && sliceLen === len)
            protocol.channelExtData(id, data, STDERR);
          else
            protocol.channelExtData(id, bufferSlice(data, p2, p2 + sliceLen), STDERR);
          p2 += sliceLen;
          window -= sliceLen;
        }
        outgoing.window = window;
        if (len - p2 > 0) {
          if (window === 0)
            channel._waitWindow = true;
          if (p2 > 0)
            channel._chunkErr = bufferSlice(data, p2, len);
          else
            channel._chunkErr = data;
          channel._chunkcbErr = cb;
          return;
        }
        cb();
      }
    };
    var Channel = class extends DuplexStream {
      static {
        __name(this, "Channel");
      }
      constructor(client, info, opts) {
        const streamOpts = {
          highWaterMark: MAX_WINDOW,
          allowHalfOpen: !opts || opts && opts.allowHalfOpen !== false,
          emitClose: false
        };
        super(streamOpts);
        this.allowHalfOpen = streamOpts.allowHalfOpen;
        const server = !!(opts && opts.server);
        this.server = server;
        this.type = info.type;
        this.subtype = void 0;
        this.incoming = info.incoming;
        this.outgoing = info.outgoing;
        this._callbacks = [];
        this._client = client;
        this._hasX11 = false;
        this._exit = {
          code: void 0,
          signal: void 0,
          dump: void 0,
          desc: void 0
        };
        this.stdin = this.stdout = this;
        if (server)
          this.stderr = new ServerStderr(this);
        else
          this.stderr = new ClientStderr(this, streamOpts);
        this._waitWindow = false;
        this._waitChanDrain = false;
        this._chunk = void 0;
        this._chunkcb = void 0;
        this._chunkErr = void 0;
        this._chunkcbErr = void 0;
        this.on("finish", onFinish).on("prefinish", onFinish);
        this.on("end", onEnd).on("close", onEnd);
      }
      _read(n) {
        if (this._waitChanDrain) {
          this._waitChanDrain = false;
          if (this.incoming.window <= WINDOW_THRESHOLD)
            windowAdjust(this);
        }
      }
      _write(data, encoding, cb) {
        const protocol = this._client._protocol;
        const outgoing = this.outgoing;
        const packetSize = outgoing.packetSize;
        const id = outgoing.id;
        let window = outgoing.window;
        const len = data.length;
        let p2 = 0;
        if (outgoing.state !== "open")
          return;
        while (len - p2 > 0 && window > 0) {
          let sliceLen = len - p2;
          if (sliceLen > window)
            sliceLen = window;
          if (sliceLen > packetSize)
            sliceLen = packetSize;
          if (p2 === 0 && sliceLen === len)
            protocol.channelData(id, data);
          else
            protocol.channelData(id, bufferSlice(data, p2, p2 + sliceLen));
          p2 += sliceLen;
          window -= sliceLen;
        }
        outgoing.window = window;
        if (len - p2 > 0) {
          if (window === 0)
            this._waitWindow = true;
          if (p2 > 0)
            this._chunk = bufferSlice(data, p2, len);
          else
            this._chunk = data;
          this._chunkcb = cb;
          return;
        }
        cb();
      }
      eof() {
        if (this.outgoing.state === "open") {
          this.outgoing.state = "eof";
          this._client._protocol.channelEOF(this.outgoing.id);
        }
      }
      close() {
        if (this.outgoing.state === "open" || this.outgoing.state === "eof") {
          this.outgoing.state = "closing";
          this._client._protocol.channelClose(this.outgoing.id);
        }
      }
      destroy() {
        this.end();
        this.close();
        return this;
      }
      // Session type-specific methods =============================================
      setWindow(rows, cols, height, width) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (this.type === "session" && (this.subtype === "shell" || this.subtype === "exec") && this.writable && this.outgoing.state === "open") {
          this._client._protocol.windowChange(
            this.outgoing.id,
            rows,
            cols,
            height,
            width
          );
        }
      }
      signal(signalName) {
        if (this.server)
          throw new Error("Client-only method called in server mode");
        if (this.type === "session" && this.writable && this.outgoing.state === "open") {
          this._client._protocol.signal(this.outgoing.id, signalName);
        }
      }
      exit(statusOrSignal, coreDumped, msg) {
        if (!this.server)
          throw new Error("Server-only method called in client mode");
        if (this.type === "session" && this.writable && this.outgoing.state === "open") {
          if (typeof statusOrSignal === "number") {
            this._client._protocol.exitStatus(this.outgoing.id, statusOrSignal);
          } else {
            this._client._protocol.exitSignal(
              this.outgoing.id,
              statusOrSignal,
              coreDumped,
              msg
            );
          }
        }
      }
    };
    function onFinish() {
      this.eof();
      if (this.server || !this.allowHalfOpen)
        this.close();
      this.writable = false;
    }
    __name(onFinish, "onFinish");
    function onEnd() {
      this.readable = false;
    }
    __name(onEnd, "onEnd");
    function windowAdjust(self2) {
      if (self2.outgoing.state === "closed")
        return;
      const amt = MAX_WINDOW - self2.incoming.window;
      if (amt <= 0)
        return;
      self2.incoming.window += amt;
      self2._client._protocol.channelWindowAdjust(self2.outgoing.id, amt);
    }
    __name(windowAdjust, "windowAdjust");
    module.exports = {
      Channel,
      MAX_WINDOW,
      PACKET_SIZE,
      windowAdjust,
      WINDOW_THRESHOLD
    };
  }
});

// node_modules/ssh2/lib/utils.js
var require_utils2 = __commonJS({
  "node_modules/ssh2/lib/utils.js"(exports, module) {
    "use strict";
    var { SFTP } = require_SFTP();
    var MAX_CHANNEL = 2 ** 32 - 1;
    function onChannelOpenFailure(self2, recipient, info, cb) {
      self2._chanMgr.remove(recipient);
      if (typeof cb !== "function")
        return;
      let err;
      if (info instanceof Error) {
        err = info;
      } else if (typeof info === "object" && info !== null) {
        err = new Error(`(SSH) Channel open failure: ${info.description}`);
        err.reason = info.reason;
      } else {
        err = new Error(
          "(SSH) Channel open failure: server closed channel unexpectedly"
        );
        err.reason = "";
      }
      cb(err);
    }
    __name(onChannelOpenFailure, "onChannelOpenFailure");
    function onCHANNEL_CLOSE(self2, recipient, channel, err, dead) {
      if (typeof channel === "function") {
        onChannelOpenFailure(self2, recipient, err, channel);
        return;
      }
      if (typeof channel !== "object" || channel === null)
        return;
      if (channel.incoming && channel.incoming.state === "closed")
        return;
      self2._chanMgr.remove(recipient);
      if (channel.server && channel.constructor.name === "Session")
        return;
      channel.incoming.state = "closed";
      if (channel.readable)
        channel.push(null);
      if (channel.server) {
        if (channel.stderr.writable)
          channel.stderr.end();
      } else if (channel.stderr.readable) {
        channel.stderr.push(null);
      }
      if (channel.constructor !== SFTP && (channel.outgoing.state === "open" || channel.outgoing.state === "eof") && !dead) {
        channel.close();
      }
      if (channel.outgoing.state === "closing")
        channel.outgoing.state = "closed";
      const readState = channel._readableState;
      const writeState = channel._writableState;
      if (writeState && !writeState.ending && !writeState.finished && !dead)
        channel.end();
      const chanCallbacks = channel._callbacks;
      channel._callbacks = [];
      for (let i = 0; i < chanCallbacks.length; ++i)
        chanCallbacks[i](true);
      if (channel.server) {
        if (!channel.readable || channel.destroyed || readState && readState.endEmitted) {
          channel.emit("close");
        } else {
          channel.once("end", () => channel.emit("close"));
        }
      } else {
        let doClose;
        switch (channel.type) {
          case "direct-streamlocal@openssh.com":
          case "direct-tcpip":
            doClose = /* @__PURE__ */ __name(() => channel.emit("close"), "doClose");
            break;
          default: {
            const exit = channel._exit;
            doClose = /* @__PURE__ */ __name(() => {
              if (exit.code === null)
                channel.emit("close", exit.code, exit.signal, exit.dump, exit.desc);
              else
                channel.emit("close", exit.code);
            }, "doClose");
          }
        }
        if (!channel.readable || channel.destroyed || readState && readState.endEmitted) {
          doClose();
        } else {
          channel.once("end", doClose);
        }
        const errReadState = channel.stderr._readableState;
        if (!channel.stderr.readable || channel.stderr.destroyed || errReadState && errReadState.endEmitted) {
          channel.stderr.emit("close");
        } else {
          channel.stderr.once("end", () => channel.stderr.emit("close"));
        }
      }
    }
    __name(onCHANNEL_CLOSE, "onCHANNEL_CLOSE");
    var ChannelManager = class {
      static {
        __name(this, "ChannelManager");
      }
      constructor(client) {
        this._client = client;
        this._channels = {};
        this._cur = -1;
        this._count = 0;
      }
      add(val) {
        let id;
        if (this._cur < MAX_CHANNEL) {
          id = ++this._cur;
        } else if (this._count === 0) {
          this._cur = 0;
          id = 0;
        } else {
          const channels = this._channels;
          for (let i = 0; i < MAX_CHANNEL; ++i) {
            if (channels[i] === void 0) {
              id = i;
              break;
            }
          }
        }
        if (id === void 0)
          return -1;
        this._channels[id] = val || true;
        ++this._count;
        return id;
      }
      update(id, val) {
        if (typeof id !== "number" || id < 0 || id >= MAX_CHANNEL || !isFinite(id))
          throw new Error(`Invalid channel id: ${id}`);
        if (val && this._channels[id])
          this._channels[id] = val;
      }
      get(id) {
        if (typeof id !== "number" || id < 0 || id >= MAX_CHANNEL || !isFinite(id))
          throw new Error(`Invalid channel id: ${id}`);
        return this._channels[id];
      }
      remove(id) {
        if (typeof id !== "number" || id < 0 || id >= MAX_CHANNEL || !isFinite(id))
          throw new Error(`Invalid channel id: ${id}`);
        if (this._channels[id]) {
          delete this._channels[id];
          if (this._count)
            --this._count;
        }
      }
      cleanup(err) {
        const channels = this._channels;
        this._channels = {};
        this._cur = -1;
        this._count = 0;
        const chanIDs = Object.keys(channels);
        const client = this._client;
        for (let i = 0; i < chanIDs.length; ++i) {
          const id = +chanIDs[i];
          const channel = channels[id];
          onCHANNEL_CLOSE(client, id, channel._channel || channel, err, true);
        }
      }
    };
    var isRegExp = /* @__PURE__ */ (() => {
      const toString = Object.prototype.toString;
      return (val) => toString.call(val) === "[object RegExp]";
    })();
    function generateAlgorithmList(algoList, defaultList, supportedList) {
      if (Array.isArray(algoList) && algoList.length > 0) {
        for (let i = 0; i < algoList.length; ++i) {
          if (supportedList.indexOf(algoList[i]) === -1)
            throw new Error(`Unsupported algorithm: ${algoList[i]}`);
        }
        return algoList;
      }
      if (typeof algoList === "object" && algoList !== null) {
        const keys = Object.keys(algoList);
        let list = defaultList;
        for (let i = 0; i < keys.length; ++i) {
          const key2 = keys[i];
          let val = algoList[key2];
          switch (key2) {
            case "append":
              if (!Array.isArray(val))
                val = [val];
              if (Array.isArray(val)) {
                for (let j = 0; j < val.length; ++j) {
                  const append = val[j];
                  if (typeof append === "string") {
                    if (!append || list.indexOf(append) !== -1)
                      continue;
                    if (supportedList.indexOf(append) === -1)
                      throw new Error(`Unsupported algorithm: ${append}`);
                    if (list === defaultList)
                      list = list.slice();
                    list.push(append);
                  } else if (isRegExp(append)) {
                    for (let k = 0; k < supportedList.length; ++k) {
                      const algo = supportedList[k];
                      if (append.test(algo)) {
                        if (list.indexOf(algo) !== -1)
                          continue;
                        if (list === defaultList)
                          list = list.slice();
                        list.push(algo);
                      }
                    }
                  }
                }
              }
              break;
            case "prepend":
              if (!Array.isArray(val))
                val = [val];
              if (Array.isArray(val)) {
                for (let j = val.length; j >= 0; --j) {
                  const prepend = val[j];
                  if (typeof prepend === "string") {
                    if (!prepend || list.indexOf(prepend) !== -1)
                      continue;
                    if (supportedList.indexOf(prepend) === -1)
                      throw new Error(`Unsupported algorithm: ${prepend}`);
                    if (list === defaultList)
                      list = list.slice();
                    list.unshift(prepend);
                  } else if (isRegExp(prepend)) {
                    for (let k = supportedList.length; k >= 0; --k) {
                      const algo = supportedList[k];
                      if (prepend.test(algo)) {
                        if (list.indexOf(algo) !== -1)
                          continue;
                        if (list === defaultList)
                          list = list.slice();
                        list.unshift(algo);
                      }
                    }
                  }
                }
              }
              break;
            case "remove":
              if (!Array.isArray(val))
                val = [val];
              if (Array.isArray(val)) {
                for (let j = 0; j < val.length; ++j) {
                  const search = val[j];
                  if (typeof search === "string") {
                    if (!search)
                      continue;
                    const idx = list.indexOf(search);
                    if (idx === -1)
                      continue;
                    if (list === defaultList)
                      list = list.slice();
                    list.splice(idx, 1);
                  } else if (isRegExp(search)) {
                    for (let k = 0; k < list.length; ++k) {
                      if (search.test(list[k])) {
                        if (list === defaultList)
                          list = list.slice();
                        list.splice(k, 1);
                        --k;
                      }
                    }
                  }
                }
              }
              break;
          }
        }
        return list;
      }
      return defaultList;
    }
    __name(generateAlgorithmList, "generateAlgorithmList");
    module.exports = {
      ChannelManager,
      generateAlgorithmList,
      onChannelOpenFailure,
      onCHANNEL_CLOSE,
      isWritable: /* @__PURE__ */ __name((stream) => {
        return stream && stream.writable && stream._readableState && stream._readableState.ended === false;
      }, "isWritable")
    };
  }
});

// node_modules/ssh2/lib/client.js
var require_client = __commonJS({
  "node_modules/ssh2/lib/client.js"(exports, module) {
    "use strict";
    var {
      createHash,
      getHashes,
      randomFillSync
    } = require_crypto();
    var { Socket } = require_net();
    var { lookup: dnsLookup } = require_dns();
    var EventEmitter = require_events();
    var HASHES = getHashes();
    var {
      COMPAT,
      CHANNEL_EXTENDED_DATATYPE: { STDERR },
      CHANNEL_OPEN_FAILURE,
      DEFAULT_CIPHER,
      DEFAULT_COMPRESSION,
      DEFAULT_KEX,
      DEFAULT_MAC,
      DEFAULT_SERVER_HOST_KEY,
      DISCONNECT_REASON,
      DISCONNECT_REASON_BY_VALUE,
      SUPPORTED_CIPHER,
      SUPPORTED_COMPRESSION,
      SUPPORTED_KEX,
      SUPPORTED_MAC,
      SUPPORTED_SERVER_HOST_KEY
    } = require_constants();
    var { init: cryptoInit } = require_crypto2();
    var Protocol = require_Protocol();
    var { parseKey } = require_keyParser();
    var { SFTP } = require_SFTP();
    var {
      bufferCopy,
      makeBufferParser,
      makeError,
      readUInt32BE,
      sigSSHToASN1,
      writeUInt32BE
    } = require_utils();
    var { AgentContext, createAgent, isAgent } = require_agent();
    var {
      Channel,
      MAX_WINDOW,
      PACKET_SIZE,
      windowAdjust,
      WINDOW_THRESHOLD
    } = require_Channel();
    var {
      ChannelManager,
      generateAlgorithmList,
      isWritable,
      onChannelOpenFailure,
      onCHANNEL_CLOSE
    } = require_utils2();
    var bufferParser = makeBufferParser();
    var sigParser = makeBufferParser();
    var RE_OPENSSH = /^OpenSSH_(?:(?![0-4])\d)|(?:\d{2,})/;
    var noop = /* @__PURE__ */ __name((err) => {
    }, "noop");
    var Client2 = class extends EventEmitter {
      static {
        __name(this, "Client");
      }
      constructor() {
        super();
        this.config = {
          host: void 0,
          port: void 0,
          localAddress: void 0,
          localPort: void 0,
          forceIPv4: void 0,
          forceIPv6: void 0,
          keepaliveCountMax: void 0,
          keepaliveInterval: void 0,
          readyTimeout: void 0,
          ident: void 0,
          username: void 0,
          password: void 0,
          privateKey: void 0,
          tryKeyboard: void 0,
          agent: void 0,
          allowAgentFwd: void 0,
          authHandler: void 0,
          hostHashAlgo: void 0,
          hostHashCb: void 0,
          strictVendor: void 0,
          debug: void 0
        };
        this._agent = void 0;
        this._readyTimeout = void 0;
        this._chanMgr = void 0;
        this._callbacks = void 0;
        this._forwarding = void 0;
        this._forwardingUnix = void 0;
        this._acceptX11 = void 0;
        this._agentFwdEnabled = void 0;
        this._remoteVer = void 0;
        this._protocol = void 0;
        this._sock = void 0;
        this._resetKA = void 0;
      }
      connect(cfg) {
        if (this._sock && isWritable(this._sock)) {
          this.once("close", () => {
            this.connect(cfg);
          });
          this.end();
          return this;
        }
        this.config.host = cfg.hostname || cfg.host || "localhost";
        this.config.port = cfg.port || 22;
        this.config.localAddress = typeof cfg.localAddress === "string" ? cfg.localAddress : void 0;
        this.config.localPort = typeof cfg.localPort === "string" || typeof cfg.localPort === "number" ? cfg.localPort : void 0;
        this.config.forceIPv4 = cfg.forceIPv4 || false;
        this.config.forceIPv6 = cfg.forceIPv6 || false;
        this.config.keepaliveCountMax = typeof cfg.keepaliveCountMax === "number" && cfg.keepaliveCountMax >= 0 ? cfg.keepaliveCountMax : 3;
        this.config.keepaliveInterval = typeof cfg.keepaliveInterval === "number" && cfg.keepaliveInterval > 0 ? cfg.keepaliveInterval : 0;
        this.config.readyTimeout = typeof cfg.readyTimeout === "number" && cfg.readyTimeout >= 0 ? cfg.readyTimeout : 2e4;
        this.config.ident = typeof cfg.ident === "string" || Buffer.isBuffer(cfg.ident) ? cfg.ident : void 0;
        const algorithms = {
          kex: void 0,
          serverHostKey: void 0,
          cs: {
            cipher: void 0,
            mac: void 0,
            compress: void 0,
            lang: []
          },
          sc: void 0
        };
        let allOfferDefaults = true;
        if (typeof cfg.algorithms === "object" && cfg.algorithms !== null) {
          algorithms.kex = generateAlgorithmList(
            cfg.algorithms.kex,
            DEFAULT_KEX,
            SUPPORTED_KEX
          );
          if (algorithms.kex !== DEFAULT_KEX)
            allOfferDefaults = false;
          algorithms.serverHostKey = generateAlgorithmList(
            cfg.algorithms.serverHostKey,
            DEFAULT_SERVER_HOST_KEY,
            SUPPORTED_SERVER_HOST_KEY
          );
          if (algorithms.serverHostKey !== DEFAULT_SERVER_HOST_KEY)
            allOfferDefaults = false;
          algorithms.cs.cipher = generateAlgorithmList(
            cfg.algorithms.cipher,
            DEFAULT_CIPHER,
            SUPPORTED_CIPHER
          );
          if (algorithms.cs.cipher !== DEFAULT_CIPHER)
            allOfferDefaults = false;
          algorithms.cs.mac = generateAlgorithmList(
            cfg.algorithms.hmac,
            DEFAULT_MAC,
            SUPPORTED_MAC
          );
          if (algorithms.cs.mac !== DEFAULT_MAC)
            allOfferDefaults = false;
          algorithms.cs.compress = generateAlgorithmList(
            cfg.algorithms.compress,
            DEFAULT_COMPRESSION,
            SUPPORTED_COMPRESSION
          );
          if (algorithms.cs.compress !== DEFAULT_COMPRESSION)
            allOfferDefaults = false;
          if (!allOfferDefaults)
            algorithms.sc = algorithms.cs;
        }
        if (typeof cfg.username === "string")
          this.config.username = cfg.username;
        else if (typeof cfg.user === "string")
          this.config.username = cfg.user;
        else
          throw new Error("Invalid username");
        this.config.password = typeof cfg.password === "string" ? cfg.password : void 0;
        this.config.privateKey = typeof cfg.privateKey === "string" || Buffer.isBuffer(cfg.privateKey) ? cfg.privateKey : void 0;
        this.config.localHostname = typeof cfg.localHostname === "string" ? cfg.localHostname : void 0;
        this.config.localUsername = typeof cfg.localUsername === "string" ? cfg.localUsername : void 0;
        this.config.tryKeyboard = cfg.tryKeyboard === true;
        if (typeof cfg.agent === "string" && cfg.agent.length)
          this.config.agent = createAgent(cfg.agent);
        else if (isAgent(cfg.agent))
          this.config.agent = cfg.agent;
        else
          this.config.agent = void 0;
        this.config.allowAgentFwd = cfg.agentForward === true && this.config.agent !== void 0;
        let authHandler = this.config.authHandler = typeof cfg.authHandler === "function" || Array.isArray(cfg.authHandler) ? cfg.authHandler : void 0;
        this.config.strictVendor = typeof cfg.strictVendor === "boolean" ? cfg.strictVendor : true;
        const debug = this.config.debug = typeof cfg.debug === "function" ? cfg.debug : void 0;
        if (cfg.agentForward === true && !this.config.allowAgentFwd) {
          throw new Error(
            "You must set a valid agent path to allow agent forwarding"
          );
        }
        let callbacks = this._callbacks = [];
        this._chanMgr = new ChannelManager(this);
        this._forwarding = {};
        this._forwardingUnix = {};
        this._acceptX11 = 0;
        this._agentFwdEnabled = false;
        this._agent = this.config.agent ? this.config.agent : void 0;
        this._remoteVer = void 0;
        let privateKey;
        if (this.config.privateKey) {
          privateKey = parseKey(this.config.privateKey, cfg.passphrase);
          if (privateKey instanceof Error)
            throw new Error(`Cannot parse privateKey: ${privateKey.message}`);
          if (Array.isArray(privateKey)) {
            privateKey = privateKey[0];
          }
          if (privateKey.getPrivatePEM() === null) {
            throw new Error(
              "privateKey value does not contain a (valid) private key"
            );
          }
        }
        let hostVerifier;
        if (typeof cfg.hostVerifier === "function") {
          const hashCb = cfg.hostVerifier;
          let hashAlgo;
          if (HASHES.indexOf(cfg.hostHash) !== -1) {
            hashAlgo = cfg.hostHash;
          }
          hostVerifier = /* @__PURE__ */ __name((key2, verify) => {
            if (hashAlgo)
              key2 = createHash(hashAlgo).update(key2).digest("hex");
            const ret = hashCb(key2, verify);
            if (ret !== void 0)
              verify(ret);
          }, "hostVerifier");
        }
        const sock = this._sock = cfg.sock || new Socket();
        let ready2 = false;
        let sawHeader = false;
        if (this._protocol)
          this._protocol.cleanup();
        const DEBUG_HANDLER = !debug ? void 0 : (p2, display, msg) => {
          debug(`Debug output from server: ${JSON.stringify(msg)}`);
        };
        let serverSigAlgs;
        const proto = this._protocol = new Protocol({
          ident: this.config.ident,
          offer: allOfferDefaults ? void 0 : algorithms,
          onWrite: /* @__PURE__ */ __name((data) => {
            if (isWritable(sock))
              sock.write(data);
          }, "onWrite"),
          onError: /* @__PURE__ */ __name((err) => {
            if (err.level === "handshake")
              clearTimeout(this._readyTimeout);
            if (!proto._destruct)
              sock.removeAllListeners("data");
            this.emit("error", err);
            try {
              sock.end();
            } catch {
            }
          }, "onError"),
          onHeader: /* @__PURE__ */ __name((header) => {
            sawHeader = true;
            this._remoteVer = header.versions.software;
            if (header.greeting)
              this.emit("greeting", header.greeting);
          }, "onHeader"),
          onHandshakeComplete: /* @__PURE__ */ __name((negotiated) => {
            this.emit("handshake", negotiated);
            if (!ready2) {
              ready2 = true;
              proto.service("ssh-userauth");
            }
          }, "onHandshakeComplete"),
          debug,
          hostVerifier,
          messageHandlers: {
            DEBUG: DEBUG_HANDLER,
            DISCONNECT: /* @__PURE__ */ __name((p2, reason, desc) => {
              if (reason !== DISCONNECT_REASON.BY_APPLICATION) {
                if (!desc) {
                  desc = DISCONNECT_REASON_BY_VALUE[reason];
                  if (desc === void 0)
                    desc = `Unexpected disconnection reason: ${reason}`;
                }
                const err = new Error(desc);
                err.code = reason;
                this.emit("error", err);
              }
              sock.end();
            }, "DISCONNECT"),
            SERVICE_ACCEPT: /* @__PURE__ */ __name((p2, name) => {
              if (name === "ssh-userauth")
                tryNextAuth();
            }, "SERVICE_ACCEPT"),
            EXT_INFO: /* @__PURE__ */ __name((p2, exts) => {
              if (serverSigAlgs === void 0) {
                for (const ext of exts) {
                  if (ext.name === "server-sig-algs") {
                    serverSigAlgs = ext.algs;
                    return;
                  }
                }
                serverSigAlgs = null;
              }
            }, "EXT_INFO"),
            USERAUTH_BANNER: /* @__PURE__ */ __name((p2, msg) => {
              this.emit("banner", msg);
            }, "USERAUTH_BANNER"),
            USERAUTH_SUCCESS: /* @__PURE__ */ __name((p2) => {
              resetKA();
              clearTimeout(this._readyTimeout);
              this.emit("ready");
            }, "USERAUTH_SUCCESS"),
            USERAUTH_FAILURE: /* @__PURE__ */ __name((p2, authMethods, partialSuccess) => {
              if (curAuth.keyAlgos) {
                const oldKeyAlgo = curAuth.keyAlgos[0][0];
                if (debug)
                  debug(`Client: ${curAuth.type} (${oldKeyAlgo}) auth failed`);
                curAuth.keyAlgos.shift();
                if (curAuth.keyAlgos.length) {
                  const [keyAlgo, hashAlgo] = curAuth.keyAlgos[0];
                  switch (curAuth.type) {
                    case "agent":
                      proto.authPK(
                        curAuth.username,
                        curAuth.agentCtx.currentKey(),
                        keyAlgo
                      );
                      return;
                    case "publickey":
                      proto.authPK(curAuth.username, curAuth.key, keyAlgo);
                      return;
                    case "hostbased":
                      proto.authHostbased(
                        curAuth.username,
                        curAuth.key,
                        curAuth.localHostname,
                        curAuth.localUsername,
                        keyAlgo,
                        (buf, cb) => {
                          const signature = curAuth.key.sign(buf, hashAlgo);
                          if (signature instanceof Error) {
                            signature.message = `Error while signing with key: ${signature.message}`;
                            signature.level = "client-authentication";
                            this.emit("error", signature);
                            return tryNextAuth();
                          }
                          cb(signature);
                        }
                      );
                      return;
                  }
                } else {
                  curAuth.keyAlgos = void 0;
                }
              }
              if (curAuth.type === "agent") {
                const pos = curAuth.agentCtx.pos();
                debug && debug(`Client: Agent key #${pos + 1} failed`);
                return tryNextAgentKey();
              }
              debug && debug(`Client: ${curAuth.type} auth failed`);
              curPartial = partialSuccess;
              curAuthsLeft = authMethods;
              tryNextAuth();
            }, "USERAUTH_FAILURE"),
            USERAUTH_PASSWD_CHANGEREQ: /* @__PURE__ */ __name((p2, prompt) => {
              if (curAuth.type === "password") {
                this.emit("change password", prompt, (newPassword) => {
                  proto.authPassword(
                    this.config.username,
                    this.config.password,
                    newPassword
                  );
                });
              }
            }, "USERAUTH_PASSWD_CHANGEREQ"),
            USERAUTH_PK_OK: /* @__PURE__ */ __name((p2) => {
              let keyAlgo;
              let hashAlgo;
              if (curAuth.keyAlgos)
                [keyAlgo, hashAlgo] = curAuth.keyAlgos[0];
              if (curAuth.type === "agent") {
                const key2 = curAuth.agentCtx.currentKey();
                proto.authPK(curAuth.username, key2, keyAlgo, (buf, cb) => {
                  const opts = { hash: hashAlgo };
                  curAuth.agentCtx.sign(key2, buf, opts, (err, signed) => {
                    if (err) {
                      err.level = "agent";
                      this.emit("error", err);
                    } else {
                      return cb(signed);
                    }
                    tryNextAgentKey();
                  });
                });
              } else if (curAuth.type === "publickey") {
                proto.authPK(curAuth.username, curAuth.key, keyAlgo, (buf, cb) => {
                  const signature = curAuth.key.sign(buf, hashAlgo);
                  if (signature instanceof Error) {
                    signature.message = `Error signing data with key: ${signature.message}`;
                    signature.level = "client-authentication";
                    this.emit("error", signature);
                    return tryNextAuth();
                  }
                  cb(signature);
                });
              }
            }, "USERAUTH_PK_OK"),
            USERAUTH_INFO_REQUEST: /* @__PURE__ */ __name((p2, name, instructions, prompts) => {
              if (curAuth.type === "keyboard-interactive") {
                const nprompts = Array.isArray(prompts) ? prompts.length : 0;
                if (nprompts === 0) {
                  debug && debug(
                    "Client: Sending automatic USERAUTH_INFO_RESPONSE"
                  );
                  proto.authInfoRes();
                  return;
                }
                curAuth.prompt(
                  name,
                  instructions,
                  "",
                  prompts,
                  (answers) => {
                    proto.authInfoRes(answers);
                  }
                );
              }
            }, "USERAUTH_INFO_REQUEST"),
            REQUEST_SUCCESS: /* @__PURE__ */ __name((p2, data) => {
              if (callbacks.length)
                callbacks.shift()(false, data);
            }, "REQUEST_SUCCESS"),
            REQUEST_FAILURE: /* @__PURE__ */ __name((p2) => {
              if (callbacks.length)
                callbacks.shift()(true);
            }, "REQUEST_FAILURE"),
            GLOBAL_REQUEST: /* @__PURE__ */ __name((p2, name, wantReply, data) => {
              switch (name) {
                case "hostkeys-00@openssh.com":
                  hostKeysProve(this, data, (err, keys) => {
                    if (err)
                      return;
                    this.emit("hostkeys", keys);
                  });
                  if (wantReply)
                    proto.requestSuccess();
                  break;
                default:
                  if (wantReply)
                    proto.requestFailure();
              }
            }, "GLOBAL_REQUEST"),
            CHANNEL_OPEN: /* @__PURE__ */ __name((p2, info) => {
              onCHANNEL_OPEN(this, info);
            }, "CHANNEL_OPEN"),
            CHANNEL_OPEN_CONFIRMATION: /* @__PURE__ */ __name((p2, info) => {
              const channel = this._chanMgr.get(info.recipient);
              if (typeof channel !== "function")
                return;
              const isSFTP = channel.type === "sftp";
              const type = isSFTP ? "session" : channel.type;
              const chanInfo = {
                type,
                incoming: {
                  id: info.recipient,
                  window: MAX_WINDOW,
                  packetSize: PACKET_SIZE,
                  state: "open"
                },
                outgoing: {
                  id: info.sender,
                  window: info.window,
                  packetSize: info.packetSize,
                  state: "open"
                }
              };
              const instance = isSFTP ? new SFTP(this, chanInfo, { debug }) : new Channel(this, chanInfo);
              this._chanMgr.update(info.recipient, instance);
              channel(void 0, instance);
            }, "CHANNEL_OPEN_CONFIRMATION"),
            CHANNEL_OPEN_FAILURE: /* @__PURE__ */ __name((p2, recipient, reason, description) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "function")
                return;
              const info = { reason, description };
              onChannelOpenFailure(this, recipient, info, channel);
            }, "CHANNEL_OPEN_FAILURE"),
            CHANNEL_DATA: /* @__PURE__ */ __name((p2, recipient, data) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.incoming.window === 0)
                return;
              channel.incoming.window -= data.length;
              if (channel.push(data) === false) {
                channel._waitChanDrain = true;
                return;
              }
              if (channel.incoming.window <= WINDOW_THRESHOLD)
                windowAdjust(channel);
            }, "CHANNEL_DATA"),
            CHANNEL_EXTENDED_DATA: /* @__PURE__ */ __name((p2, recipient, data, type) => {
              if (type !== STDERR)
                return;
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.incoming.window === 0)
                return;
              channel.incoming.window -= data.length;
              if (!channel.stderr.push(data)) {
                channel._waitChanDrain = true;
                return;
              }
              if (channel.incoming.window <= WINDOW_THRESHOLD)
                windowAdjust(channel);
            }, "CHANNEL_EXTENDED_DATA"),
            CHANNEL_WINDOW_ADJUST: /* @__PURE__ */ __name((p2, recipient, amount) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              channel.outgoing.window += amount;
              if (channel._waitWindow) {
                channel._waitWindow = false;
                if (channel._chunk) {
                  channel._write(channel._chunk, null, channel._chunkcb);
                } else if (channel._chunkcb) {
                  channel._chunkcb();
                } else if (channel._chunkErr) {
                  channel.stderr._write(
                    channel._chunkErr,
                    null,
                    channel._chunkcbErr
                  );
                } else if (channel._chunkcbErr) {
                  channel._chunkcbErr();
                }
              }
            }, "CHANNEL_WINDOW_ADJUST"),
            CHANNEL_SUCCESS: /* @__PURE__ */ __name((p2, recipient) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              this._resetKA();
              if (channel._callbacks.length)
                channel._callbacks.shift()(false);
            }, "CHANNEL_SUCCESS"),
            CHANNEL_FAILURE: /* @__PURE__ */ __name((p2, recipient) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              this._resetKA();
              if (channel._callbacks.length)
                channel._callbacks.shift()(true);
            }, "CHANNEL_FAILURE"),
            CHANNEL_REQUEST: /* @__PURE__ */ __name((p2, recipient, type, wantReply, data) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              const exit = channel._exit;
              if (exit.code !== void 0)
                return;
              switch (type) {
                case "exit-status":
                  channel.emit("exit", exit.code = data);
                  return;
                case "exit-signal":
                  channel.emit(
                    "exit",
                    exit.code = null,
                    exit.signal = `SIG${data.signal}`,
                    exit.dump = data.coreDumped,
                    exit.desc = data.errorMessage
                  );
                  return;
              }
              if (wantReply)
                p2.channelFailure(channel.outgoing.id);
            }, "CHANNEL_REQUEST"),
            CHANNEL_EOF: /* @__PURE__ */ __name((p2, recipient) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.incoming.state !== "open")
                return;
              channel.incoming.state = "eof";
              if (channel.readable)
                channel.push(null);
              if (channel.stderr.readable)
                channel.stderr.push(null);
            }, "CHANNEL_EOF"),
            CHANNEL_CLOSE: /* @__PURE__ */ __name((p2, recipient) => {
              onCHANNEL_CLOSE(this, recipient, this._chanMgr.get(recipient));
            }, "CHANNEL_CLOSE")
          }
        });
        sock.pause();
        const kainterval = this.config.keepaliveInterval;
        const kacountmax = this.config.keepaliveCountMax;
        let kacount = 0;
        let katimer;
        const sendKA = /* @__PURE__ */ __name(() => {
          if (++kacount > kacountmax) {
            clearInterval(katimer);
            if (sock.readable) {
              const err = new Error("Keepalive timeout");
              err.level = "client-timeout";
              this.emit("error", err);
              sock.destroy();
            }
            return;
          }
          if (isWritable(sock)) {
            callbacks.push(resetKA);
            proto.ping();
          } else {
            clearInterval(katimer);
          }
        }, "sendKA");
        function resetKA() {
          if (kainterval > 0) {
            kacount = 0;
            clearInterval(katimer);
            if (isWritable(sock))
              katimer = setInterval(sendKA, kainterval);
          }
        }
        __name(resetKA, "resetKA");
        this._resetKA = resetKA;
        const onDone = /* @__PURE__ */ (() => {
          let called = false;
          return () => {
            if (called)
              return;
            called = true;
            if (wasConnected && !sawHeader) {
              const err = makeError("Connection lost before handshake", "protocol", true);
              this.emit("error", err);
            }
          };
        })();
        const onConnect = /* @__PURE__ */ (() => {
          let called = false;
          return () => {
            if (called)
              return;
            called = true;
            wasConnected = true;
            debug && debug("Socket connected");
            this.emit("connect");
            cryptoInit.then(() => {
              proto.start();
              sock.on("data", (data) => {
                try {
                  proto.parse(data, 0, data.length);
                } catch (ex) {
                  this.emit("error", ex);
                  try {
                    if (isWritable(sock))
                      sock.end();
                  } catch {
                  }
                }
              });
              if (sock.stderr && typeof sock.stderr.resume === "function")
                sock.stderr.resume();
              sock.resume();
            }).catch((err) => {
              this.emit("error", err);
              try {
                if (isWritable(sock))
                  sock.end();
              } catch {
              }
            });
          };
        })();
        let wasConnected = false;
        sock.on("connect", onConnect).on("timeout", () => {
          this.emit("timeout");
        }).on("error", (err) => {
          debug && debug(`Socket error: ${err.message}`);
          clearTimeout(this._readyTimeout);
          err.level = "client-socket";
          this.emit("error", err);
        }).on("end", () => {
          debug && debug("Socket ended");
          onDone();
          proto.cleanup();
          clearTimeout(this._readyTimeout);
          clearInterval(katimer);
          this.emit("end");
        }).on("close", () => {
          debug && debug("Socket closed");
          onDone();
          proto.cleanup();
          clearTimeout(this._readyTimeout);
          clearInterval(katimer);
          this.emit("close");
          const callbacks_ = callbacks;
          callbacks = this._callbacks = [];
          const err = new Error("No response from server");
          for (let i = 0; i < callbacks_.length; ++i)
            callbacks_[i](err);
          this._chanMgr.cleanup(err);
        });
        let curAuth;
        let curPartial = null;
        let curAuthsLeft = null;
        const authsAllowed = ["none"];
        if (this.config.password !== void 0)
          authsAllowed.push("password");
        if (privateKey !== void 0)
          authsAllowed.push("publickey");
        if (this._agent !== void 0)
          authsAllowed.push("agent");
        if (this.config.tryKeyboard)
          authsAllowed.push("keyboard-interactive");
        if (privateKey !== void 0 && this.config.localHostname !== void 0 && this.config.localUsername !== void 0) {
          authsAllowed.push("hostbased");
        }
        if (Array.isArray(authHandler))
          authHandler = makeSimpleAuthHandler(authHandler);
        else if (typeof authHandler !== "function")
          authHandler = makeSimpleAuthHandler(authsAllowed);
        let hasSentAuth = false;
        const doNextAuth = /* @__PURE__ */ __name((nextAuth) => {
          if (hasSentAuth)
            return;
          hasSentAuth = true;
          if (nextAuth === false) {
            const err = new Error("All configured authentication methods failed");
            err.level = "client-authentication";
            this.emit("error", err);
            this.end();
            return;
          }
          if (typeof nextAuth === "string") {
            const type = nextAuth;
            if (authsAllowed.indexOf(type) === -1)
              return skipAuth(`Authentication method not allowed: ${type}`);
            const username = this.config.username;
            switch (type) {
              case "password":
                nextAuth = { type, username, password: this.config.password };
                break;
              case "publickey":
                nextAuth = { type, username, key: privateKey };
                break;
              case "hostbased":
                nextAuth = {
                  type,
                  username,
                  key: privateKey,
                  localHostname: this.config.localHostname,
                  localUsername: this.config.localUsername
                };
                break;
              case "agent":
                nextAuth = {
                  type,
                  username,
                  agentCtx: new AgentContext(this._agent)
                };
                break;
              case "keyboard-interactive":
                nextAuth = {
                  type,
                  username,
                  prompt: /* @__PURE__ */ __name((...args) => this.emit("keyboard-interactive", ...args), "prompt")
                };
                break;
              case "none":
                nextAuth = { type, username };
                break;
              default:
                return skipAuth(
                  `Skipping unsupported authentication method: ${nextAuth}`
                );
            }
          } else if (typeof nextAuth !== "object" || nextAuth === null) {
            return skipAuth(
              `Skipping invalid authentication attempt: ${nextAuth}`
            );
          } else {
            const username = nextAuth.username;
            if (typeof username !== "string") {
              return skipAuth(
                `Skipping invalid authentication attempt: ${nextAuth}`
              );
            }
            const type = nextAuth.type;
            switch (type) {
              case "password": {
                const { password } = nextAuth;
                if (typeof password !== "string" && !Buffer.isBuffer(password))
                  return skipAuth("Skipping invalid password auth attempt");
                nextAuth = { type, username, password };
                break;
              }
              case "publickey": {
                const key2 = parseKey(nextAuth.key, nextAuth.passphrase);
                if (key2 instanceof Error)
                  return skipAuth("Skipping invalid key auth attempt");
                if (!key2.isPrivateKey())
                  return skipAuth("Skipping non-private key");
                nextAuth = { type, username, key: key2 };
                break;
              }
              case "hostbased": {
                const { localHostname, localUsername } = nextAuth;
                const key2 = parseKey(nextAuth.key, nextAuth.passphrase);
                if (key2 instanceof Error || typeof localHostname !== "string" || typeof localUsername !== "string") {
                  return skipAuth("Skipping invalid hostbased auth attempt");
                }
                if (!key2.isPrivateKey())
                  return skipAuth("Skipping non-private key");
                nextAuth = { type, username, key: key2, localHostname, localUsername };
                break;
              }
              case "agent": {
                let agent = nextAuth.agent;
                if (typeof agent === "string" && agent.length) {
                  agent = createAgent(agent);
                } else if (!isAgent(agent)) {
                  return skipAuth(
                    `Skipping invalid agent: ${nextAuth.agent}`
                  );
                }
                nextAuth = { type, username, agentCtx: new AgentContext(agent) };
                break;
              }
              case "keyboard-interactive": {
                const { prompt } = nextAuth;
                if (typeof prompt !== "function") {
                  return skipAuth(
                    "Skipping invalid keyboard-interactive auth attempt"
                  );
                }
                nextAuth = { type, username, prompt };
                break;
              }
              case "none":
                nextAuth = { type, username };
                break;
              default:
                return skipAuth(
                  `Skipping unsupported authentication method: ${nextAuth}`
                );
            }
          }
          curAuth = nextAuth;
          try {
            const username = curAuth.username;
            switch (curAuth.type) {
              case "password":
                proto.authPassword(username, curAuth.password);
                break;
              case "publickey": {
                let keyAlgo;
                curAuth.keyAlgos = getKeyAlgos(this, curAuth.key, serverSigAlgs);
                if (curAuth.keyAlgos) {
                  if (curAuth.keyAlgos.length) {
                    keyAlgo = curAuth.keyAlgos[0][0];
                  } else {
                    return skipAuth(
                      "Skipping key authentication (no mutual hash algorithm)"
                    );
                  }
                }
                proto.authPK(username, curAuth.key, keyAlgo);
                break;
              }
              case "hostbased": {
                let keyAlgo;
                let hashAlgo;
                curAuth.keyAlgos = getKeyAlgos(this, curAuth.key, serverSigAlgs);
                if (curAuth.keyAlgos) {
                  if (curAuth.keyAlgos.length) {
                    [keyAlgo, hashAlgo] = curAuth.keyAlgos[0];
                  } else {
                    return skipAuth(
                      "Skipping hostbased authentication (no mutual hash algorithm)"
                    );
                  }
                }
                proto.authHostbased(
                  username,
                  curAuth.key,
                  curAuth.localHostname,
                  curAuth.localUsername,
                  keyAlgo,
                  (buf, cb) => {
                    const signature = curAuth.key.sign(buf, hashAlgo);
                    if (signature instanceof Error) {
                      signature.message = `Error while signing with key: ${signature.message}`;
                      signature.level = "client-authentication";
                      this.emit("error", signature);
                      return tryNextAuth();
                    }
                    cb(signature);
                  }
                );
                break;
              }
              case "agent":
                curAuth.agentCtx.init((err) => {
                  if (err) {
                    err.level = "agent";
                    this.emit("error", err);
                    return tryNextAuth();
                  }
                  tryNextAgentKey();
                });
                break;
              case "keyboard-interactive":
                proto.authKeyboard(username);
                break;
              case "none":
                proto.authNone(username);
                break;
            }
          } finally {
            hasSentAuth = false;
          }
        }, "doNextAuth");
        function skipAuth(msg) {
          debug && debug(msg);
          process.nextTick(tryNextAuth);
        }
        __name(skipAuth, "skipAuth");
        function tryNextAuth() {
          hasSentAuth = false;
          const auth = authHandler(curAuthsLeft, curPartial, doNextAuth);
          if (hasSentAuth || auth === void 0)
            return;
          doNextAuth(auth);
        }
        __name(tryNextAuth, "tryNextAuth");
        const tryNextAgentKey = /* @__PURE__ */ __name(() => {
          if (curAuth.type === "agent") {
            const key2 = curAuth.agentCtx.nextKey();
            if (key2 === false) {
              debug && debug("Agent: No more keys left to try");
              debug && debug("Client: agent auth failed");
              tryNextAuth();
            } else {
              const pos = curAuth.agentCtx.pos();
              let keyAlgo;
              curAuth.keyAlgos = getKeyAlgos(this, key2, serverSigAlgs);
              if (curAuth.keyAlgos) {
                if (curAuth.keyAlgos.length) {
                  keyAlgo = curAuth.keyAlgos[0][0];
                } else {
                  debug && debug(
                    `Agent: Skipping key #${pos + 1} (no mutual hash algorithm)`
                  );
                  tryNextAgentKey();
                  return;
                }
              }
              debug && debug(`Agent: Trying key #${pos + 1}`);
              proto.authPK(curAuth.username, key2, keyAlgo);
            }
          }
        }, "tryNextAgentKey");
        const startTimeout = /* @__PURE__ */ __name(() => {
          if (this.config.readyTimeout > 0) {
            this._readyTimeout = setTimeout(() => {
              const err = new Error("Timed out while waiting for handshake");
              err.level = "client-timeout";
              this.emit("error", err);
              sock.destroy();
            }, this.config.readyTimeout);
          }
        }, "startTimeout");
        if (!cfg.sock) {
          let host = this.config.host;
          const forceIPv4 = this.config.forceIPv4;
          const forceIPv6 = this.config.forceIPv6;
          debug && debug(`Client: Trying ${host} on port ${this.config.port} ...`);
          const doConnect = /* @__PURE__ */ __name(() => {
            startTimeout();
            sock.connect({
              host,
              port: this.config.port,
              localAddress: this.config.localAddress,
              localPort: this.config.localPort
            });
            sock.setMaxListeners(0);
            sock.setTimeout(typeof cfg.timeout === "number" ? cfg.timeout : 0);
          }, "doConnect");
          if (!forceIPv4 && !forceIPv6 || forceIPv4 && forceIPv6) {
            doConnect();
          } else {
            dnsLookup(host, forceIPv4 ? 4 : 6, (err, address, family) => {
              if (err) {
                const type = forceIPv4 ? "IPv4" : "IPv6";
                const error = new Error(
                  `Error while looking up ${type} address for '${host}': ${err}`
                );
                clearTimeout(this._readyTimeout);
                error.level = "client-dns";
                this.emit("error", error);
                this.emit("close");
                return;
              }
              host = address;
              doConnect();
            });
          }
        } else {
          startTimeout();
          if (typeof sock.connecting === "boolean") {
            if (!sock.connecting) {
              onConnect();
            }
          } else {
            onConnect();
          }
        }
        return this;
      }
      end() {
        if (this._sock && isWritable(this._sock)) {
          this._protocol.disconnect(DISCONNECT_REASON.BY_APPLICATION);
          this._sock.end();
        }
        return this;
      }
      destroy() {
        this._sock && isWritable(this._sock) && this._sock.destroy();
        return this;
      }
      exec(cmd, opts, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        if (typeof opts === "function") {
          cb = opts;
          opts = {};
        }
        const extraOpts = { allowHalfOpen: opts.allowHalfOpen !== false };
        openChannel(this, "session", extraOpts, (err, chan) => {
          if (err) {
            cb(err);
            return;
          }
          const todo = [];
          function reqCb(err2) {
            if (err2) {
              chan.close();
              cb(err2);
              return;
            }
            if (todo.length)
              todo.shift()();
          }
          __name(reqCb, "reqCb");
          if (this.config.allowAgentFwd === true || opts && opts.agentForward === true && this._agent !== void 0) {
            todo.push(() => reqAgentFwd(chan, reqCb));
          }
          if (typeof opts === "object" && opts !== null) {
            if (typeof opts.env === "object" && opts.env !== null)
              reqEnv(chan, opts.env);
            if (typeof opts.pty === "object" && opts.pty !== null || opts.pty === true) {
              todo.push(() => reqPty(chan, opts.pty, reqCb));
            }
            if (typeof opts.x11 === "object" && opts.x11 !== null || opts.x11 === "number" || opts.x11 === true) {
              todo.push(() => reqX11(chan, opts.x11, reqCb));
            }
          }
          todo.push(() => reqExec(chan, cmd, opts, cb));
          todo.shift()();
        });
        return this;
      }
      shell(wndopts, opts, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        if (typeof wndopts === "function") {
          cb = wndopts;
          wndopts = opts = void 0;
        } else if (typeof opts === "function") {
          cb = opts;
          opts = void 0;
        }
        if (wndopts && (wndopts.x11 !== void 0 || wndopts.env !== void 0)) {
          opts = wndopts;
          wndopts = void 0;
        }
        openChannel(this, "session", (err, chan) => {
          if (err) {
            cb(err);
            return;
          }
          const todo = [];
          function reqCb(err2) {
            if (err2) {
              chan.close();
              cb(err2);
              return;
            }
            if (todo.length)
              todo.shift()();
          }
          __name(reqCb, "reqCb");
          if (this.config.allowAgentFwd === true || opts && opts.agentForward === true && this._agent !== void 0) {
            todo.push(() => reqAgentFwd(chan, reqCb));
          }
          if (wndopts !== false)
            todo.push(() => reqPty(chan, wndopts, reqCb));
          if (typeof opts === "object" && opts !== null) {
            if (typeof opts.env === "object" && opts.env !== null)
              reqEnv(chan, opts.env);
            if (typeof opts.x11 === "object" && opts.x11 !== null || opts.x11 === "number" || opts.x11 === true) {
              todo.push(() => reqX11(chan, opts.x11, reqCb));
            }
          }
          todo.push(() => reqShell(chan, cb));
          todo.shift()();
        });
        return this;
      }
      subsys(name, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        openChannel(this, "session", (err, chan) => {
          if (err) {
            cb(err);
            return;
          }
          reqSubsystem(chan, name, (err2, stream) => {
            if (err2) {
              cb(err2);
              return;
            }
            cb(void 0, stream);
          });
        });
        return this;
      }
      forwardIn(bindAddr, bindPort, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const wantReply = typeof cb === "function";
        if (wantReply) {
          this._callbacks.push((had_err, data) => {
            if (had_err) {
              cb(had_err !== true ? had_err : new Error(`Unable to bind to ${bindAddr}:${bindPort}`));
              return;
            }
            let realPort = bindPort;
            if (bindPort === 0 && data && data.length >= 4) {
              realPort = readUInt32BE(data, 0);
              if (!(this._protocol._compatFlags & COMPAT.DYN_RPORT_BUG))
                bindPort = realPort;
            }
            this._forwarding[`${bindAddr}:${bindPort}`] = realPort;
            cb(void 0, realPort);
          });
        }
        this._protocol.tcpipForward(bindAddr, bindPort, wantReply);
        return this;
      }
      unforwardIn(bindAddr, bindPort, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const wantReply = typeof cb === "function";
        if (wantReply) {
          this._callbacks.push((had_err) => {
            if (had_err) {
              cb(had_err !== true ? had_err : new Error(`Unable to unbind from ${bindAddr}:${bindPort}`));
              return;
            }
            delete this._forwarding[`${bindAddr}:${bindPort}`];
            cb();
          });
        }
        this._protocol.cancelTcpipForward(bindAddr, bindPort, wantReply);
        return this;
      }
      forwardOut(srcIP, srcPort, dstIP, dstPort, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const cfg = {
          srcIP,
          srcPort,
          dstIP,
          dstPort
        };
        if (typeof cb !== "function")
          cb = noop;
        openChannel(this, "direct-tcpip", cfg, cb);
        return this;
      }
      openssh_noMoreSessions(cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const wantReply = typeof cb === "function";
        if (!this.config.strictVendor || this.config.strictVendor && RE_OPENSSH.test(this._remoteVer)) {
          if (wantReply) {
            this._callbacks.push((had_err) => {
              if (had_err) {
                cb(had_err !== true ? had_err : new Error("Unable to disable future sessions"));
                return;
              }
              cb();
            });
          }
          this._protocol.openssh_noMoreSessions(wantReply);
          return this;
        }
        if (!wantReply)
          return this;
        process.nextTick(
          cb,
          new Error(
            "strictVendor enabled and server is not OpenSSH or compatible version"
          )
        );
        return this;
      }
      openssh_forwardInStreamLocal(socketPath, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const wantReply = typeof cb === "function";
        if (!this.config.strictVendor || this.config.strictVendor && RE_OPENSSH.test(this._remoteVer)) {
          if (wantReply) {
            this._callbacks.push((had_err) => {
              if (had_err) {
                cb(had_err !== true ? had_err : new Error(`Unable to bind to ${socketPath}`));
                return;
              }
              this._forwardingUnix[socketPath] = true;
              cb();
            });
          }
          this._protocol.openssh_streamLocalForward(socketPath, wantReply);
          return this;
        }
        if (!wantReply)
          return this;
        process.nextTick(
          cb,
          new Error(
            "strictVendor enabled and server is not OpenSSH or compatible version"
          )
        );
        return this;
      }
      openssh_unforwardInStreamLocal(socketPath, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        const wantReply = typeof cb === "function";
        if (!this.config.strictVendor || this.config.strictVendor && RE_OPENSSH.test(this._remoteVer)) {
          if (wantReply) {
            this._callbacks.push((had_err) => {
              if (had_err) {
                cb(had_err !== true ? had_err : new Error(`Unable to unbind from ${socketPath}`));
                return;
              }
              delete this._forwardingUnix[socketPath];
              cb();
            });
          }
          this._protocol.openssh_cancelStreamLocalForward(socketPath, wantReply);
          return this;
        }
        if (!wantReply)
          return this;
        process.nextTick(
          cb,
          new Error(
            "strictVendor enabled and server is not OpenSSH or compatible version"
          )
        );
        return this;
      }
      openssh_forwardOutStreamLocal(socketPath, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        if (typeof cb !== "function")
          cb = noop;
        if (!this.config.strictVendor || this.config.strictVendor && RE_OPENSSH.test(this._remoteVer)) {
          openChannel(this, "direct-streamlocal@openssh.com", { socketPath }, cb);
          return this;
        }
        process.nextTick(
          cb,
          new Error(
            "strictVendor enabled and server is not OpenSSH or compatible version"
          )
        );
        return this;
      }
      sftp(env, cb) {
        if (!this._sock || !isWritable(this._sock))
          throw new Error("Not connected");
        if (typeof env === "function") {
          cb = env;
          env = void 0;
        }
        openChannel(this, "sftp", (err, sftp) => {
          if (err) {
            cb(err);
            return;
          }
          const reqSubsystemCb = /* @__PURE__ */ __name((err2, sftp_) => {
            if (err2) {
              cb(err2);
              return;
            }
            function removeListeners() {
              sftp.removeListener("ready", onReady);
              sftp.removeListener("error", onError);
              sftp.removeListener("exit", onExit);
              sftp.removeListener("close", onExit);
            }
            __name(removeListeners, "removeListeners");
            function onReady() {
              removeListeners();
              cb(void 0, sftp);
            }
            __name(onReady, "onReady");
            function onError(err3) {
              removeListeners();
              cb(err3);
            }
            __name(onError, "onError");
            function onExit(code, signal) {
              removeListeners();
              let msg;
              if (typeof code === "number")
                msg = `Received exit code ${code} while establishing SFTP session`;
              else if (signal !== void 0)
                msg = `Received signal ${signal} while establishing SFTP session`;
              else
                msg = "Received unexpected SFTP session termination";
              const err3 = new Error(msg);
              err3.code = code;
              err3.signal = signal;
              cb(err3);
            }
            __name(onExit, "onExit");
            sftp.on("ready", onReady).on("error", onError).on("exit", onExit).on("close", onExit);
            sftp._init();
          }, "reqSubsystemCb");
          if (typeof env === "object" && env !== null) {
            reqEnv(sftp, env, (err2) => {
              if (err2) {
                cb(err2);
                return;
              }
              reqSubsystem(sftp, "sftp", reqSubsystemCb);
            });
          } else {
            reqSubsystem(sftp, "sftp", reqSubsystemCb);
          }
        });
        return this;
      }
      setNoDelay(noDelay) {
        if (this._sock && typeof this._sock.setNoDelay === "function")
          this._sock.setNoDelay(noDelay);
        return this;
      }
    };
    function openChannel(self2, type, opts, cb) {
      const initWindow = MAX_WINDOW;
      const maxPacket = PACKET_SIZE;
      if (typeof opts === "function") {
        cb = opts;
        opts = {};
      }
      const wrapper = /* @__PURE__ */ __name((err, stream) => {
        cb(err, stream);
      }, "wrapper");
      wrapper.type = type;
      const localChan = self2._chanMgr.add(wrapper);
      if (localChan === -1) {
        cb(new Error("No free channels available"));
        return;
      }
      switch (type) {
        case "session":
        case "sftp":
          self2._protocol.session(localChan, initWindow, maxPacket);
          break;
        case "direct-tcpip":
          self2._protocol.directTcpip(localChan, initWindow, maxPacket, opts);
          break;
        case "direct-streamlocal@openssh.com":
          self2._protocol.openssh_directStreamLocal(
            localChan,
            initWindow,
            maxPacket,
            opts
          );
          break;
        default:
          throw new Error(`Unsupported channel type: ${type}`);
      }
    }
    __name(openChannel, "openChannel");
    function reqX11(chan, screen, cb) {
      const cfg = {
        single: false,
        protocol: "MIT-MAGIC-COOKIE-1",
        cookie: void 0,
        screen: 0
      };
      if (typeof screen === "function") {
        cb = screen;
      } else if (typeof screen === "object" && screen !== null) {
        if (typeof screen.single === "boolean")
          cfg.single = screen.single;
        if (typeof screen.screen === "number")
          cfg.screen = screen.screen;
        if (typeof screen.protocol === "string")
          cfg.protocol = screen.protocol;
        if (typeof screen.cookie === "string")
          cfg.cookie = screen.cookie;
        else if (Buffer.isBuffer(screen.cookie))
          cfg.cookie = screen.cookie.hexSlice(0, screen.cookie.length);
      }
      if (cfg.cookie === void 0)
        cfg.cookie = randomCookie();
      const wantReply = typeof cb === "function";
      if (chan.outgoing.state !== "open") {
        if (wantReply)
          cb(new Error("Channel is not open"));
        return;
      }
      if (wantReply) {
        chan._callbacks.push((had_err) => {
          if (had_err) {
            cb(had_err !== true ? had_err : new Error("Unable to request X11"));
            return;
          }
          chan._hasX11 = true;
          ++chan._client._acceptX11;
          chan.once("close", () => {
            if (chan._client._acceptX11)
              --chan._client._acceptX11;
          });
          cb();
        });
      }
      chan._client._protocol.x11Forward(chan.outgoing.id, cfg, wantReply);
    }
    __name(reqX11, "reqX11");
    function reqPty(chan, opts, cb) {
      let rows = 24;
      let cols = 80;
      let width = 640;
      let height = 480;
      let term = "vt100";
      let modes = null;
      if (typeof opts === "function") {
        cb = opts;
      } else if (typeof opts === "object" && opts !== null) {
        if (typeof opts.rows === "number")
          rows = opts.rows;
        if (typeof opts.cols === "number")
          cols = opts.cols;
        if (typeof opts.width === "number")
          width = opts.width;
        if (typeof opts.height === "number")
          height = opts.height;
        if (typeof opts.term === "string")
          term = opts.term;
        if (typeof opts.modes === "object")
          modes = opts.modes;
      }
      const wantReply = typeof cb === "function";
      if (chan.outgoing.state !== "open") {
        if (wantReply)
          cb(new Error("Channel is not open"));
        return;
      }
      if (wantReply) {
        chan._callbacks.push((had_err) => {
          if (had_err) {
            cb(had_err !== true ? had_err : new Error("Unable to request a pseudo-terminal"));
            return;
          }
          cb();
        });
      }
      chan._client._protocol.pty(
        chan.outgoing.id,
        rows,
        cols,
        height,
        width,
        term,
        modes,
        wantReply
      );
    }
    __name(reqPty, "reqPty");
    function reqAgentFwd(chan, cb) {
      const wantReply = typeof cb === "function";
      if (chan.outgoing.state !== "open") {
        wantReply && cb(new Error("Channel is not open"));
        return;
      }
      if (chan._client._agentFwdEnabled) {
        wantReply && cb(false);
        return;
      }
      chan._client._agentFwdEnabled = true;
      chan._callbacks.push((had_err) => {
        if (had_err) {
          chan._client._agentFwdEnabled = false;
          if (wantReply) {
            cb(had_err !== true ? had_err : new Error("Unable to request agent forwarding"));
          }
          return;
        }
        if (wantReply)
          cb();
      });
      chan._client._protocol.openssh_agentForward(chan.outgoing.id, true);
    }
    __name(reqAgentFwd, "reqAgentFwd");
    function reqShell(chan, cb) {
      if (chan.outgoing.state !== "open") {
        cb(new Error("Channel is not open"));
        return;
      }
      chan._callbacks.push((had_err) => {
        if (had_err) {
          cb(had_err !== true ? had_err : new Error("Unable to open shell"));
          return;
        }
        chan.subtype = "shell";
        cb(void 0, chan);
      });
      chan._client._protocol.shell(chan.outgoing.id, true);
    }
    __name(reqShell, "reqShell");
    function reqExec(chan, cmd, opts, cb) {
      if (chan.outgoing.state !== "open") {
        cb(new Error("Channel is not open"));
        return;
      }
      chan._callbacks.push((had_err) => {
        if (had_err) {
          cb(had_err !== true ? had_err : new Error("Unable to exec"));
          return;
        }
        chan.subtype = "exec";
        chan.allowHalfOpen = opts.allowHalfOpen !== false;
        cb(void 0, chan);
      });
      chan._client._protocol.exec(chan.outgoing.id, cmd, true);
    }
    __name(reqExec, "reqExec");
    function reqEnv(chan, env, cb) {
      const wantReply = typeof cb === "function";
      if (chan.outgoing.state !== "open") {
        if (wantReply)
          cb(new Error("Channel is not open"));
        return;
      }
      if (wantReply) {
        chan._callbacks.push((had_err) => {
          if (had_err) {
            cb(had_err !== true ? had_err : new Error("Unable to set environment"));
            return;
          }
          cb();
        });
      }
      const keys = Object.keys(env || {});
      for (let i = 0; i < keys.length; ++i) {
        const key2 = keys[i];
        const val = env[key2];
        chan._client._protocol.env(chan.outgoing.id, key2, val, wantReply);
      }
    }
    __name(reqEnv, "reqEnv");
    function reqSubsystem(chan, name, cb) {
      if (chan.outgoing.state !== "open") {
        cb(new Error("Channel is not open"));
        return;
      }
      chan._callbacks.push((had_err) => {
        if (had_err) {
          cb(had_err !== true ? had_err : new Error(`Unable to start subsystem: ${name}`));
          return;
        }
        chan.subtype = "subsystem";
        cb(void 0, chan);
      });
      chan._client._protocol.subsystem(chan.outgoing.id, name, true);
    }
    __name(reqSubsystem, "reqSubsystem");
    function onCHANNEL_OPEN(self2, info) {
      let localChan = -1;
      let reason;
      const accept = /* @__PURE__ */ __name(() => {
        const chanInfo = {
          type: info.type,
          incoming: {
            id: localChan,
            window: MAX_WINDOW,
            packetSize: PACKET_SIZE,
            state: "open"
          },
          outgoing: {
            id: info.sender,
            window: info.window,
            packetSize: info.packetSize,
            state: "open"
          }
        };
        const stream = new Channel(self2, chanInfo);
        self2._chanMgr.update(localChan, stream);
        self2._protocol.channelOpenConfirm(
          info.sender,
          localChan,
          MAX_WINDOW,
          PACKET_SIZE
        );
        return stream;
      }, "accept");
      const reject = /* @__PURE__ */ __name(() => {
        if (reason === void 0) {
          if (localChan === -1)
            reason = CHANNEL_OPEN_FAILURE.RESOURCE_SHORTAGE;
          else
            reason = CHANNEL_OPEN_FAILURE.CONNECT_FAILED;
        }
        if (localChan !== -1)
          self2._chanMgr.remove(localChan);
        self2._protocol.channelOpenFail(info.sender, reason, "");
      }, "reject");
      const reserveChannel = /* @__PURE__ */ __name(() => {
        localChan = self2._chanMgr.add();
        if (localChan === -1) {
          reason = CHANNEL_OPEN_FAILURE.RESOURCE_SHORTAGE;
          if (self2.config.debug) {
            self2.config.debug(
              "Client: Automatic rejection of incoming channel open: no channels available"
            );
          }
        }
        return localChan !== -1;
      }, "reserveChannel");
      const data = info.data;
      switch (info.type) {
        case "forwarded-tcpip": {
          const val = self2._forwarding[`${data.destIP}:${data.destPort}`];
          if (val !== void 0 && reserveChannel()) {
            if (data.destPort === 0)
              data.destPort = val;
            self2.emit("tcp connection", data, accept, reject);
            return;
          }
          break;
        }
        case "forwarded-streamlocal@openssh.com":
          if (self2._forwardingUnix[data.socketPath] !== void 0 && reserveChannel()) {
            self2.emit("unix connection", data, accept, reject);
            return;
          }
          break;
        case "auth-agent@openssh.com":
          if (self2._agentFwdEnabled && typeof self2._agent.getStream === "function" && reserveChannel()) {
            self2._agent.getStream((err, stream) => {
              if (err)
                return reject();
              const upstream = accept();
              upstream.pipe(stream).pipe(upstream);
            });
            return;
          }
          break;
        case "x11":
          if (self2._acceptX11 !== 0 && reserveChannel()) {
            self2.emit("x11", data, accept, reject);
            return;
          }
          break;
        default:
          reason = CHANNEL_OPEN_FAILURE.UNKNOWN_CHANNEL_TYPE;
          if (self2.config.debug) {
            self2.config.debug(
              `Client: Automatic rejection of unsupported incoming channel open type: ${info.type}`
            );
          }
      }
      if (reason === void 0) {
        reason = CHANNEL_OPEN_FAILURE.ADMINISTRATIVELY_PROHIBITED;
        if (self2.config.debug) {
          self2.config.debug(
            "Client: Automatic rejection of unexpected incoming channel open for: " + info.type
          );
        }
      }
      reject();
    }
    __name(onCHANNEL_OPEN, "onCHANNEL_OPEN");
    var randomCookie = (() => {
      const buffer = Buffer.allocUnsafe(16);
      return () => {
        randomFillSync(buffer, 0, 16);
        return buffer.hexSlice(0, 16);
      };
    })();
    function makeSimpleAuthHandler(authList) {
      if (!Array.isArray(authList))
        throw new Error("authList must be an array");
      let a = 0;
      return (authsLeft, partialSuccess, cb) => {
        if (a === authList.length)
          return false;
        return authList[a++];
      };
    }
    __name(makeSimpleAuthHandler, "makeSimpleAuthHandler");
    function hostKeysProve(client, keys_, cb) {
      if (!client._sock || !isWritable(client._sock))
        return;
      if (typeof cb !== "function")
        cb = noop;
      if (!Array.isArray(keys_))
        throw new TypeError("Invalid keys argument type");
      const keys = [];
      for (const key2 of keys_) {
        const parsed = parseKey(key2);
        if (parsed instanceof Error)
          throw parsed;
        keys.push(parsed);
      }
      if (!client.config.strictVendor || client.config.strictVendor && RE_OPENSSH.test(client._remoteVer)) {
        client._callbacks.push((had_err, data) => {
          if (had_err) {
            cb(had_err !== true ? had_err : new Error("Server failed to prove supplied keys"));
            return;
          }
          const ret = [];
          let keyIdx = 0;
          bufferParser.init(data, 0);
          while (bufferParser.avail()) {
            if (keyIdx === keys.length)
              break;
            const key2 = keys[keyIdx++];
            const keyPublic = key2.getPublicSSH();
            const sigEntry = bufferParser.readString();
            sigParser.init(sigEntry, 0);
            const type = sigParser.readString(true);
            let value = sigParser.readString();
            let algo;
            if (type !== key2.type) {
              if (key2.type === "ssh-rsa") {
                switch (type) {
                  case "rsa-sha2-256":
                    algo = "sha256";
                    break;
                  case "rsa-sha2-512":
                    algo = "sha512";
                    break;
                  default:
                    continue;
                }
              } else {
                continue;
              }
            }
            const sessionID = client._protocol._kex.sessionID;
            const verifyData = Buffer.allocUnsafe(
              4 + 29 + 4 + sessionID.length + 4 + keyPublic.length
            );
            let p2 = 0;
            writeUInt32BE(verifyData, 29, p2);
            verifyData.utf8Write("hostkeys-prove-00@openssh.com", p2 += 4, 29);
            writeUInt32BE(verifyData, sessionID.length, p2 += 29);
            bufferCopy(sessionID, verifyData, 0, sessionID.length, p2 += 4);
            writeUInt32BE(verifyData, keyPublic.length, p2 += sessionID.length);
            bufferCopy(keyPublic, verifyData, 0, keyPublic.length, p2 += 4);
            if (!(value = sigSSHToASN1(value, type)))
              continue;
            if (key2.verify(verifyData, value, algo) === true)
              ret.push(key2);
          }
          sigParser.clear();
          bufferParser.clear();
          cb(null, ret);
        });
        client._protocol.openssh_hostKeysProve(keys);
        return;
      }
      process.nextTick(
        cb,
        new Error(
          "strictVendor enabled and server is not OpenSSH or compatible version"
        )
      );
    }
    __name(hostKeysProve, "hostKeysProve");
    function getKeyAlgos(client, key2, serverSigAlgs) {
      switch (key2.type) {
        case "ssh-rsa":
          if (client._protocol._compatFlags & COMPAT.IMPLY_RSA_SHA2_SIGALGS) {
            if (!Array.isArray(serverSigAlgs))
              serverSigAlgs = ["rsa-sha2-256", "rsa-sha2-512"];
            else
              serverSigAlgs = ["rsa-sha2-256", "rsa-sha2-512", ...serverSigAlgs];
          }
          if (Array.isArray(serverSigAlgs)) {
            if (serverSigAlgs.indexOf("rsa-sha2-256") !== -1)
              return [["rsa-sha2-256", "sha256"]];
            if (serverSigAlgs.indexOf("rsa-sha2-512") !== -1)
              return [["rsa-sha2-512", "sha512"]];
            if (serverSigAlgs.indexOf("ssh-rsa") === -1)
              return [];
          }
          return [["ssh-rsa", "sha1"]];
      }
    }
    __name(getKeyAlgos, "getKeyAlgos");
    module.exports = Client2;
  }
});

// node_modules/ssh2/lib/http-agents.js
var require_http_agents = __commonJS({
  "node_modules/ssh2/lib/http-agents.js"(exports) {
    "use strict";
    var { Agent: HttpAgent } = require_http();
    var { Agent: HttpsAgent } = require_https();
    var { connect: tlsConnect } = require_tls();
    var Client2;
    for (const ctor of [HttpAgent, HttpsAgent]) {
      class SSHAgent extends ctor {
        static {
          __name(this, "SSHAgent");
        }
        constructor(connectCfg, agentOptions) {
          super(agentOptions);
          this._connectCfg = connectCfg;
          this._defaultSrcIP = agentOptions && agentOptions.srcIP || "localhost";
        }
        createConnection(options, cb) {
          const srcIP = options && options.localAddress || this._defaultSrcIP;
          const srcPort = options && options.localPort || 0;
          const dstIP = options.host;
          const dstPort = options.port;
          if (Client2 === void 0)
            Client2 = require_client();
          const client = new Client2();
          let triedForward = false;
          client.on("ready", () => {
            client.forwardOut(srcIP, srcPort, dstIP, dstPort, (err, stream) => {
              triedForward = true;
              if (err) {
                client.end();
                return cb(err);
              }
              stream.once("close", () => client.end());
              cb(null, decorateStream(stream, ctor, options));
            });
          }).on("error", cb).on("close", () => {
            if (!triedForward)
              cb(new Error("Unexpected connection close"));
          }).connect(this._connectCfg);
        }
      }
      exports[ctor === HttpAgent ? "SSHTTPAgent" : "SSHTTPSAgent"] = SSHAgent;
    }
    function noop() {
    }
    __name(noop, "noop");
    function decorateStream(stream, ctor, options) {
      if (ctor === HttpAgent) {
        stream.setKeepAlive = noop;
        stream.setNoDelay = noop;
        stream.setTimeout = noop;
        stream.ref = noop;
        stream.unref = noop;
        stream.destroySoon = stream.destroy;
        return stream;
      }
      options.socket = stream;
      const wrapped = tlsConnect(options);
      const onClose = /* @__PURE__ */ (() => {
        let called = false;
        return () => {
          if (called)
            return;
          called = true;
          if (stream.isPaused())
            stream.resume();
        };
      })();
      wrapped.on("end", onClose).on("close", onClose);
      return wrapped;
    }
    __name(decorateStream, "decorateStream");
  }
});

// node_modules/ssh2/lib/server.js
var require_server = __commonJS({
  "node_modules/ssh2/lib/server.js"(exports, module) {
    "use strict";
    var { Server: netServer } = require_net();
    var EventEmitter = require_events();
    var { listenerCount } = EventEmitter;
    var {
      CHANNEL_OPEN_FAILURE,
      DEFAULT_CIPHER,
      DEFAULT_COMPRESSION,
      DEFAULT_KEX,
      DEFAULT_MAC,
      DEFAULT_SERVER_HOST_KEY,
      DISCONNECT_REASON,
      DISCONNECT_REASON_BY_VALUE,
      SUPPORTED_CIPHER,
      SUPPORTED_COMPRESSION,
      SUPPORTED_KEX,
      SUPPORTED_MAC,
      SUPPORTED_SERVER_HOST_KEY
    } = require_constants();
    var { init: cryptoInit } = require_crypto2();
    var { KexInit } = require_kex();
    var { parseKey } = require_keyParser();
    var Protocol = require_Protocol();
    var { SFTP } = require_SFTP();
    var { writeUInt32BE } = require_utils();
    var {
      Channel,
      MAX_WINDOW,
      PACKET_SIZE,
      windowAdjust,
      WINDOW_THRESHOLD
    } = require_Channel();
    var {
      ChannelManager,
      generateAlgorithmList,
      isWritable,
      onChannelOpenFailure,
      onCHANNEL_CLOSE
    } = require_utils2();
    var MAX_PENDING_AUTHS = 10;
    var AuthContext = class extends EventEmitter {
      static {
        __name(this, "AuthContext");
      }
      constructor(protocol, username, service, method, cb) {
        super();
        this.username = this.user = username;
        this.service = service;
        this.method = method;
        this._initialResponse = false;
        this._finalResponse = false;
        this._multistep = false;
        this._cbfinal = (allowed, methodsLeft, isPartial) => {
          if (!this._finalResponse) {
            this._finalResponse = true;
            cb(this, allowed, methodsLeft, isPartial);
          }
        };
        this._protocol = protocol;
      }
      accept() {
        this._cleanup && this._cleanup();
        this._initialResponse = true;
        this._cbfinal(true);
      }
      reject(methodsLeft, isPartial) {
        this._cleanup && this._cleanup();
        this._initialResponse = true;
        this._cbfinal(false, methodsLeft, isPartial);
      }
    };
    var KeyboardAuthContext = class extends AuthContext {
      static {
        __name(this, "KeyboardAuthContext");
      }
      constructor(protocol, username, service, method, submethods, cb) {
        super(protocol, username, service, method, cb);
        this._multistep = true;
        this._cb = void 0;
        this._onInfoResponse = (responses) => {
          const callback = this._cb;
          if (callback) {
            this._cb = void 0;
            callback(responses);
          }
        };
        this.submethods = submethods;
        this.on("abort", () => {
          this._cb && this._cb(new Error("Authentication request aborted"));
        });
      }
      prompt(prompts, title, instructions, cb) {
        if (!Array.isArray(prompts))
          prompts = [prompts];
        if (typeof title === "function") {
          cb = title;
          title = instructions = void 0;
        } else if (typeof instructions === "function") {
          cb = instructions;
          instructions = void 0;
        } else if (typeof cb !== "function") {
          cb = void 0;
        }
        for (let i = 0; i < prompts.length; ++i) {
          if (typeof prompts[i] === "string") {
            prompts[i] = {
              prompt: prompts[i],
              echo: true
            };
          }
        }
        this._cb = cb;
        this._initialResponse = true;
        this._protocol.authInfoReq(title, instructions, prompts);
      }
    };
    var PKAuthContext = class extends AuthContext {
      static {
        __name(this, "PKAuthContext");
      }
      constructor(protocol, username, service, method, pkInfo, cb) {
        super(protocol, username, service, method, cb);
        this.key = { algo: pkInfo.keyAlgo, data: pkInfo.key };
        this.hashAlgo = pkInfo.hashAlgo;
        this.signature = pkInfo.signature;
        this.blob = pkInfo.blob;
      }
      accept() {
        if (!this.signature) {
          this._initialResponse = true;
          this._protocol.authPKOK(this.key.algo, this.key.data);
        } else {
          AuthContext.prototype.accept.call(this);
        }
      }
    };
    var HostbasedAuthContext = class extends AuthContext {
      static {
        __name(this, "HostbasedAuthContext");
      }
      constructor(protocol, username, service, method, pkInfo, cb) {
        super(protocol, username, service, method, cb);
        this.key = { algo: pkInfo.keyAlgo, data: pkInfo.key };
        this.hashAlgo = pkInfo.hashAlgo;
        this.signature = pkInfo.signature;
        this.blob = pkInfo.blob;
        this.localHostname = pkInfo.localHostname;
        this.localUsername = pkInfo.localUsername;
      }
    };
    var PwdAuthContext = class extends AuthContext {
      static {
        __name(this, "PwdAuthContext");
      }
      constructor(protocol, username, service, method, password, cb) {
        super(protocol, username, service, method, cb);
        this.password = password;
        this._changeCb = void 0;
      }
      requestChange(prompt, cb) {
        if (this._changeCb)
          throw new Error("Change request already in progress");
        if (typeof prompt !== "string")
          throw new Error("prompt argument must be a string");
        if (typeof cb !== "function")
          throw new Error("Callback argument must be a function");
        this._changeCb = cb;
        this._protocol.authPasswdChg(prompt);
      }
    };
    var Session = class extends EventEmitter {
      static {
        __name(this, "Session");
      }
      constructor(client, info, localChan) {
        super();
        this.type = "session";
        this.subtype = void 0;
        this.server = true;
        this._ending = false;
        this._channel = void 0;
        this._chanInfo = {
          type: "session",
          incoming: {
            id: localChan,
            window: MAX_WINDOW,
            packetSize: PACKET_SIZE,
            state: "open"
          },
          outgoing: {
            id: info.sender,
            window: info.window,
            packetSize: info.packetSize,
            state: "open"
          }
        };
      }
    };
    var Server = class extends EventEmitter {
      static {
        __name(this, "Server");
      }
      constructor(cfg, listener) {
        super();
        if (typeof cfg !== "object" || cfg === null)
          throw new Error("Missing configuration object");
        const hostKeys = /* @__PURE__ */ Object.create(null);
        const hostKeyAlgoOrder = [];
        const hostKeys_ = cfg.hostKeys;
        if (!Array.isArray(hostKeys_))
          throw new Error("hostKeys must be an array");
        const cfgAlgos = typeof cfg.algorithms === "object" && cfg.algorithms !== null ? cfg.algorithms : {};
        const hostKeyAlgos = generateAlgorithmList(
          cfgAlgos.serverHostKey,
          DEFAULT_SERVER_HOST_KEY,
          SUPPORTED_SERVER_HOST_KEY
        );
        for (let i = 0; i < hostKeys_.length; ++i) {
          let privateKey;
          if (Buffer.isBuffer(hostKeys_[i]) || typeof hostKeys_[i] === "string")
            privateKey = parseKey(hostKeys_[i]);
          else
            privateKey = parseKey(hostKeys_[i].key, hostKeys_[i].passphrase);
          if (privateKey instanceof Error)
            throw new Error(`Cannot parse privateKey: ${privateKey.message}`);
          if (Array.isArray(privateKey)) {
            privateKey = privateKey[0];
          }
          if (privateKey.getPrivatePEM() === null)
            throw new Error("privateKey value contains an invalid private key");
          if (hostKeyAlgoOrder.includes(privateKey.type))
            continue;
          if (privateKey.type === "ssh-rsa") {
            let sha1Pos = hostKeyAlgos.indexOf("ssh-rsa");
            const sha256Pos = hostKeyAlgos.indexOf("rsa-sha2-256");
            const sha512Pos = hostKeyAlgos.indexOf("rsa-sha2-512");
            if (sha1Pos === -1) {
              sha1Pos = Infinity;
            }
            [sha1Pos, sha256Pos, sha512Pos].sort(compareNumbers).forEach((pos) => {
              if (pos === -1)
                return;
              let type;
              switch (pos) {
                case sha1Pos:
                  type = "ssh-rsa";
                  break;
                case sha256Pos:
                  type = "rsa-sha2-256";
                  break;
                case sha512Pos:
                  type = "rsa-sha2-512";
                  break;
                default:
                  return;
              }
              hostKeys[type] = privateKey;
              hostKeyAlgoOrder.push(type);
            });
          } else {
            hostKeys[privateKey.type] = privateKey;
            hostKeyAlgoOrder.push(privateKey.type);
          }
        }
        const algorithms = {
          kex: generateAlgorithmList(
            cfgAlgos.kex,
            DEFAULT_KEX,
            SUPPORTED_KEX
          ).concat(["kex-strict-s-v00@openssh.com"]),
          serverHostKey: hostKeyAlgoOrder,
          cs: {
            cipher: generateAlgorithmList(
              cfgAlgos.cipher,
              DEFAULT_CIPHER,
              SUPPORTED_CIPHER
            ),
            mac: generateAlgorithmList(cfgAlgos.hmac, DEFAULT_MAC, SUPPORTED_MAC),
            compress: generateAlgorithmList(
              cfgAlgos.compress,
              DEFAULT_COMPRESSION,
              SUPPORTED_COMPRESSION
            ),
            lang: []
          },
          sc: void 0
        };
        algorithms.sc = algorithms.cs;
        if (typeof listener === "function")
          this.on("connection", listener);
        const origDebug = typeof cfg.debug === "function" ? cfg.debug : void 0;
        const ident = cfg.ident ? Buffer.from(cfg.ident) : void 0;
        const offer = new KexInit(algorithms);
        this._srv = new netServer((socket) => {
          if (this._connections >= this.maxConnections) {
            socket.destroy();
            return;
          }
          ++this._connections;
          socket.once("close", () => {
            --this._connections;
          });
          let debug;
          if (origDebug) {
            const debugPrefix = `[${process.hrtime().join(".")}] `;
            debug = /* @__PURE__ */ __name((msg) => {
              origDebug(`${debugPrefix}${msg}`);
            }, "debug");
          }
          new Client2(socket, hostKeys, ident, offer, debug, this, cfg);
        }).on("error", (err) => {
          this.emit("error", err);
        }).on("listening", () => {
          this.emit("listening");
        }).on("close", () => {
          this.emit("close");
        });
        this._connections = 0;
        this.maxConnections = Infinity;
      }
      injectSocket(socket) {
        this._srv.emit("connection", socket);
      }
      listen(...args) {
        this._srv.listen(...args);
        return this;
      }
      address() {
        return this._srv.address();
      }
      getConnections(cb) {
        this._srv.getConnections(cb);
        return this;
      }
      close(cb) {
        this._srv.close(cb);
        return this;
      }
      ref() {
        this._srv.ref();
        return this;
      }
      unref() {
        this._srv.unref();
        return this;
      }
    };
    Server.KEEPALIVE_CLIENT_INTERVAL = 15e3;
    Server.KEEPALIVE_CLIENT_COUNT_MAX = 3;
    var Client2 = class extends EventEmitter {
      static {
        __name(this, "Client");
      }
      constructor(socket, hostKeys, ident, offer, debug, server, srvCfg) {
        super();
        let exchanges = 0;
        let acceptedAuthSvc = false;
        let pendingAuths = [];
        let authCtx;
        let kaTimer;
        let onPacket;
        const unsentGlobalRequestsReplies = [];
        this._sock = socket;
        this._chanMgr = new ChannelManager(this);
        this._debug = debug;
        this.noMoreSessions = false;
        this.authenticated = false;
        function onClientPreHeaderError(err) {
        }
        __name(onClientPreHeaderError, "onClientPreHeaderError");
        this.on("error", onClientPreHeaderError);
        const DEBUG_HANDLER = !debug ? void 0 : (p2, display, msg) => {
          debug(`Debug output from client: ${JSON.stringify(msg)}`);
        };
        const kaIntvl = typeof srvCfg.keepaliveInterval === "number" && isFinite(srvCfg.keepaliveInterval) && srvCfg.keepaliveInterval > 0 ? srvCfg.keepaliveInterval : typeof Server.KEEPALIVE_CLIENT_INTERVAL === "number" && isFinite(Server.KEEPALIVE_CLIENT_INTERVAL) && Server.KEEPALIVE_CLIENT_INTERVAL > 0 ? Server.KEEPALIVE_CLIENT_INTERVAL : -1;
        const kaCountMax = typeof srvCfg.keepaliveCountMax === "number" && isFinite(srvCfg.keepaliveCountMax) && srvCfg.keepaliveCountMax >= 0 ? srvCfg.keepaliveCountMax : typeof Server.KEEPALIVE_CLIENT_COUNT_MAX === "number" && isFinite(Server.KEEPALIVE_CLIENT_COUNT_MAX) && Server.KEEPALIVE_CLIENT_COUNT_MAX >= 0 ? Server.KEEPALIVE_CLIENT_COUNT_MAX : -1;
        let kaCurCount = 0;
        if (kaIntvl !== -1 && kaCountMax !== -1) {
          this.once("ready", () => {
            const onClose = /* @__PURE__ */ __name(() => {
              clearInterval(kaTimer);
            }, "onClose");
            this.on("close", onClose).on("end", onClose);
            kaTimer = setInterval(() => {
              if (++kaCurCount > kaCountMax) {
                clearInterval(kaTimer);
                const err = new Error("Keepalive timeout");
                err.level = "client-timeout";
                this.emit("error", err);
                this.end();
              } else {
                proto.ping();
              }
            }, kaIntvl);
          });
          onPacket = /* @__PURE__ */ __name(() => {
            kaTimer && kaTimer.refresh();
            kaCurCount = 0;
          }, "onPacket");
        }
        const proto = this._protocol = new Protocol({
          server: true,
          hostKeys,
          ident,
          offer,
          onPacket,
          greeting: srvCfg.greeting,
          banner: srvCfg.banner,
          onWrite: /* @__PURE__ */ __name((data) => {
            if (isWritable(socket))
              socket.write(data);
          }, "onWrite"),
          onError: /* @__PURE__ */ __name((err) => {
            if (!proto._destruct)
              socket.removeAllListeners("data");
            this.emit("error", err);
            try {
              socket.end();
            } catch {
            }
          }, "onError"),
          onHeader: /* @__PURE__ */ __name((header) => {
            this.removeListener("error", onClientPreHeaderError);
            const info = {
              ip: socket.remoteAddress,
              family: socket.remoteFamily,
              port: socket.remotePort,
              header
            };
            if (!server.emit("connection", this, info)) {
              proto.disconnect(DISCONNECT_REASON.BY_APPLICATION);
              socket.end();
              return;
            }
            if (header.greeting)
              this.emit("greeting", header.greeting);
          }, "onHeader"),
          onHandshakeComplete: /* @__PURE__ */ __name((negotiated) => {
            if (++exchanges > 1)
              this.emit("rekey");
            this.emit("handshake", negotiated);
          }, "onHandshakeComplete"),
          debug,
          messageHandlers: {
            DEBUG: DEBUG_HANDLER,
            DISCONNECT: /* @__PURE__ */ __name((p2, reason, desc) => {
              if (reason !== DISCONNECT_REASON.BY_APPLICATION) {
                if (!desc) {
                  desc = DISCONNECT_REASON_BY_VALUE[reason];
                  if (desc === void 0)
                    desc = `Unexpected disconnection reason: ${reason}`;
                }
                const err = new Error(desc);
                err.code = reason;
                this.emit("error", err);
              }
              socket.end();
            }, "DISCONNECT"),
            CHANNEL_OPEN: /* @__PURE__ */ __name((p2, info) => {
              if (info.type === "session" && this.noMoreSessions || !this.authenticated) {
                const reasonCode = CHANNEL_OPEN_FAILURE.ADMINISTRATIVELY_PROHIBITED;
                return proto.channelOpenFail(info.sender, reasonCode);
              }
              let localChan = -1;
              let reason;
              let replied = false;
              let accept;
              const reject = /* @__PURE__ */ __name(() => {
                if (replied)
                  return;
                replied = true;
                if (reason === void 0) {
                  if (localChan === -1)
                    reason = CHANNEL_OPEN_FAILURE.RESOURCE_SHORTAGE;
                  else
                    reason = CHANNEL_OPEN_FAILURE.CONNECT_FAILED;
                }
                if (localChan !== -1)
                  this._chanMgr.remove(localChan);
                proto.channelOpenFail(info.sender, reason, "");
              }, "reject");
              const reserveChannel = /* @__PURE__ */ __name(() => {
                localChan = this._chanMgr.add();
                if (localChan === -1) {
                  reason = CHANNEL_OPEN_FAILURE.RESOURCE_SHORTAGE;
                  if (debug) {
                    debug("Automatic rejection of incoming channel open: no channels available");
                  }
                }
                return localChan !== -1;
              }, "reserveChannel");
              const data = info.data;
              switch (info.type) {
                case "session":
                  if (listenerCount(this, "session") && reserveChannel()) {
                    accept = /* @__PURE__ */ __name(() => {
                      if (replied)
                        return;
                      replied = true;
                      const instance = new Session(this, info, localChan);
                      this._chanMgr.update(localChan, instance);
                      proto.channelOpenConfirm(
                        info.sender,
                        localChan,
                        MAX_WINDOW,
                        PACKET_SIZE
                      );
                      return instance;
                    }, "accept");
                    this.emit("session", accept, reject);
                    return;
                  }
                  break;
                case "direct-tcpip":
                  if (listenerCount(this, "tcpip") && reserveChannel()) {
                    accept = /* @__PURE__ */ __name(() => {
                      if (replied)
                        return;
                      replied = true;
                      const chanInfo = {
                        type: void 0,
                        incoming: {
                          id: localChan,
                          window: MAX_WINDOW,
                          packetSize: PACKET_SIZE,
                          state: "open"
                        },
                        outgoing: {
                          id: info.sender,
                          window: info.window,
                          packetSize: info.packetSize,
                          state: "open"
                        }
                      };
                      const stream = new Channel(this, chanInfo, { server: true });
                      this._chanMgr.update(localChan, stream);
                      proto.channelOpenConfirm(
                        info.sender,
                        localChan,
                        MAX_WINDOW,
                        PACKET_SIZE
                      );
                      return stream;
                    }, "accept");
                    this.emit("tcpip", accept, reject, data);
                    return;
                  }
                  break;
                case "direct-streamlocal@openssh.com":
                  if (listenerCount(this, "openssh.streamlocal") && reserveChannel()) {
                    accept = /* @__PURE__ */ __name(() => {
                      if (replied)
                        return;
                      replied = true;
                      const chanInfo = {
                        type: void 0,
                        incoming: {
                          id: localChan,
                          window: MAX_WINDOW,
                          packetSize: PACKET_SIZE,
                          state: "open"
                        },
                        outgoing: {
                          id: info.sender,
                          window: info.window,
                          packetSize: info.packetSize,
                          state: "open"
                        }
                      };
                      const stream = new Channel(this, chanInfo, { server: true });
                      this._chanMgr.update(localChan, stream);
                      proto.channelOpenConfirm(
                        info.sender,
                        localChan,
                        MAX_WINDOW,
                        PACKET_SIZE
                      );
                      return stream;
                    }, "accept");
                    this.emit("openssh.streamlocal", accept, reject, data);
                    return;
                  }
                  break;
                default:
                  reason = CHANNEL_OPEN_FAILURE.UNKNOWN_CHANNEL_TYPE;
                  if (debug) {
                    debug(`Automatic rejection of unsupported incoming channel open type: ${info.type}`);
                  }
              }
              if (reason === void 0) {
                reason = CHANNEL_OPEN_FAILURE.ADMINISTRATIVELY_PROHIBITED;
                if (debug) {
                  debug(`Automatic rejection of unexpected incoming channel open for: ${info.type}`);
                }
              }
              reject();
            }, "CHANNEL_OPEN"),
            CHANNEL_OPEN_CONFIRMATION: /* @__PURE__ */ __name((p2, info) => {
              const channel = this._chanMgr.get(info.recipient);
              if (typeof channel !== "function")
                return;
              const chanInfo = {
                type: channel.type,
                incoming: {
                  id: info.recipient,
                  window: MAX_WINDOW,
                  packetSize: PACKET_SIZE,
                  state: "open"
                },
                outgoing: {
                  id: info.sender,
                  window: info.window,
                  packetSize: info.packetSize,
                  state: "open"
                }
              };
              const instance = new Channel(this, chanInfo, { server: true });
              this._chanMgr.update(info.recipient, instance);
              channel(void 0, instance);
            }, "CHANNEL_OPEN_CONFIRMATION"),
            CHANNEL_OPEN_FAILURE: /* @__PURE__ */ __name((p2, recipient, reason, description) => {
              const channel = this._chanMgr.get(recipient);
              if (typeof channel !== "function")
                return;
              const info = { reason, description };
              onChannelOpenFailure(this, recipient, info, channel);
            }, "CHANNEL_OPEN_FAILURE"),
            CHANNEL_DATA: /* @__PURE__ */ __name((p2, recipient, data) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                channel = channel._channel;
                if (!channel)
                  return;
              }
              if (channel.incoming.window === 0)
                return;
              channel.incoming.window -= data.length;
              if (channel.push(data) === false) {
                channel._waitChanDrain = true;
                return;
              }
              if (channel.incoming.window <= WINDOW_THRESHOLD)
                windowAdjust(channel);
            }, "CHANNEL_DATA"),
            CHANNEL_EXTENDED_DATA: /* @__PURE__ */ __name((p2, recipient, data, type) => {
            }, "CHANNEL_EXTENDED_DATA"),
            CHANNEL_WINDOW_ADJUST: /* @__PURE__ */ __name((p2, recipient, amount) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                channel = channel._channel;
                if (!channel)
                  return;
              }
              channel.outgoing.window += amount;
              if (channel._waitWindow) {
                channel._waitWindow = false;
                if (channel._chunk) {
                  channel._write(channel._chunk, null, channel._chunkcb);
                } else if (channel._chunkcb) {
                  channel._chunkcb();
                } else if (channel._chunkErr) {
                  channel.stderr._write(
                    channel._chunkErr,
                    null,
                    channel._chunkcbErr
                  );
                } else if (channel._chunkcbErr) {
                  channel._chunkcbErr();
                }
              }
            }, "CHANNEL_WINDOW_ADJUST"),
            CHANNEL_SUCCESS: /* @__PURE__ */ __name((p2, recipient) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                channel = channel._channel;
                if (!channel)
                  return;
              }
              if (channel._callbacks.length)
                channel._callbacks.shift()(false);
            }, "CHANNEL_SUCCESS"),
            CHANNEL_FAILURE: /* @__PURE__ */ __name((p2, recipient) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                channel = channel._channel;
                if (!channel)
                  return;
              }
              if (channel._callbacks.length)
                channel._callbacks.shift()(true);
            }, "CHANNEL_FAILURE"),
            CHANNEL_REQUEST: /* @__PURE__ */ __name((p2, recipient, type, wantReply, data) => {
              const session = this._chanMgr.get(recipient);
              if (typeof session !== "object" || session === null)
                return;
              let replied = false;
              let accept;
              let reject;
              if (session.constructor !== Session) {
                if (wantReply)
                  proto.channelFailure(session.outgoing.id);
                return;
              }
              if (wantReply) {
                if (type !== "shell" && type !== "exec" && type !== "subsystem") {
                  accept = /* @__PURE__ */ __name(() => {
                    if (replied || session._ending || session._channel)
                      return;
                    replied = true;
                    proto.channelSuccess(session._chanInfo.outgoing.id);
                  }, "accept");
                }
                reject = /* @__PURE__ */ __name(() => {
                  if (replied || session._ending || session._channel)
                    return;
                  replied = true;
                  proto.channelFailure(session._chanInfo.outgoing.id);
                }, "reject");
              }
              if (session._ending) {
                reject && reject();
                return;
              }
              switch (type) {
                // "pre-real session start" requests
                case "env":
                  if (listenerCount(session, "env")) {
                    session.emit("env", accept, reject, {
                      key: data.name,
                      val: data.value
                    });
                    return;
                  }
                  break;
                case "pty-req":
                  if (listenerCount(session, "pty")) {
                    session.emit("pty", accept, reject, data);
                    return;
                  }
                  break;
                case "window-change":
                  if (listenerCount(session, "window-change"))
                    session.emit("window-change", accept, reject, data);
                  else
                    reject && reject();
                  break;
                case "x11-req":
                  if (listenerCount(session, "x11")) {
                    session.emit("x11", accept, reject, data);
                    return;
                  }
                  break;
                // "post-real session start" requests
                case "signal":
                  if (listenerCount(session, "signal")) {
                    session.emit("signal", accept, reject, {
                      name: data
                    });
                    return;
                  }
                  break;
                // XXX: is `auth-agent-req@openssh.com` really "post-real session
                // start"?
                case "auth-agent-req@openssh.com":
                  if (listenerCount(session, "auth-agent")) {
                    session.emit("auth-agent", accept, reject);
                    return;
                  }
                  break;
                // "real session start" requests
                case "shell":
                  if (listenerCount(session, "shell")) {
                    accept = /* @__PURE__ */ __name(() => {
                      if (replied || session._ending || session._channel)
                        return;
                      replied = true;
                      if (wantReply)
                        proto.channelSuccess(session._chanInfo.outgoing.id);
                      const channel = new Channel(
                        this,
                        session._chanInfo,
                        { server: true }
                      );
                      channel.subtype = session.subtype = type;
                      session._channel = channel;
                      return channel;
                    }, "accept");
                    session.emit("shell", accept, reject);
                    return;
                  }
                  break;
                case "exec":
                  if (listenerCount(session, "exec")) {
                    accept = /* @__PURE__ */ __name(() => {
                      if (replied || session._ending || session._channel)
                        return;
                      replied = true;
                      if (wantReply)
                        proto.channelSuccess(session._chanInfo.outgoing.id);
                      const channel = new Channel(
                        this,
                        session._chanInfo,
                        { server: true }
                      );
                      channel.subtype = session.subtype = type;
                      session._channel = channel;
                      return channel;
                    }, "accept");
                    session.emit("exec", accept, reject, {
                      command: data
                    });
                    return;
                  }
                  break;
                case "subsystem": {
                  let useSFTP = data === "sftp";
                  accept = /* @__PURE__ */ __name(() => {
                    if (replied || session._ending || session._channel)
                      return;
                    replied = true;
                    if (wantReply)
                      proto.channelSuccess(session._chanInfo.outgoing.id);
                    let instance;
                    if (useSFTP) {
                      instance = new SFTP(this, session._chanInfo, {
                        server: true,
                        debug
                      });
                    } else {
                      instance = new Channel(
                        this,
                        session._chanInfo,
                        { server: true }
                      );
                      instance.subtype = session.subtype = `${type}:${data}`;
                    }
                    session._channel = instance;
                    return instance;
                  }, "accept");
                  if (data === "sftp") {
                    if (listenerCount(session, "sftp")) {
                      session.emit("sftp", accept, reject);
                      return;
                    }
                    useSFTP = false;
                  }
                  if (listenerCount(session, "subsystem")) {
                    session.emit("subsystem", accept, reject, {
                      name: data
                    });
                    return;
                  }
                  break;
                }
              }
              debug && debug(
                `Automatic rejection of incoming channel request: ${type}`
              );
              reject && reject();
            }, "CHANNEL_REQUEST"),
            CHANNEL_EOF: /* @__PURE__ */ __name((p2, recipient) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                if (!channel._ending) {
                  channel._ending = true;
                  channel.emit("eof");
                  channel.emit("end");
                }
                channel = channel._channel;
                if (!channel)
                  return;
              }
              if (channel.incoming.state !== "open")
                return;
              channel.incoming.state = "eof";
              if (channel.readable)
                channel.push(null);
            }, "CHANNEL_EOF"),
            CHANNEL_CLOSE: /* @__PURE__ */ __name((p2, recipient) => {
              let channel = this._chanMgr.get(recipient);
              if (typeof channel !== "object" || channel === null)
                return;
              if (channel.constructor === Session) {
                channel._ending = true;
                channel.emit("close");
                channel = channel._channel;
                if (!channel)
                  return;
              }
              onCHANNEL_CLOSE(this, recipient, channel);
            }, "CHANNEL_CLOSE"),
            // Begin service/auth-related ==========================================
            SERVICE_REQUEST: /* @__PURE__ */ __name((p2, service) => {
              if (exchanges === 0 || acceptedAuthSvc || this.authenticated || service !== "ssh-userauth") {
                proto.disconnect(DISCONNECT_REASON.SERVICE_NOT_AVAILABLE);
                socket.end();
                return;
              }
              acceptedAuthSvc = true;
              proto.serviceAccept(service);
            }, "SERVICE_REQUEST"),
            USERAUTH_REQUEST: /* @__PURE__ */ __name((p2, username, service, method, methodData) => {
              if (exchanges === 0 || this.authenticated || authCtx && (authCtx.username !== username || authCtx.service !== service) || method !== "password" && method !== "publickey" && method !== "hostbased" && method !== "keyboard-interactive" && method !== "none" || pendingAuths.length === MAX_PENDING_AUTHS) {
                proto.disconnect(DISCONNECT_REASON.PROTOCOL_ERROR);
                socket.end();
                return;
              } else if (service !== "ssh-connection") {
                proto.disconnect(DISCONNECT_REASON.SERVICE_NOT_AVAILABLE);
                socket.end();
                return;
              }
              let ctx;
              switch (method) {
                case "keyboard-interactive":
                  ctx = new KeyboardAuthContext(
                    proto,
                    username,
                    service,
                    method,
                    methodData,
                    onAuthDecide
                  );
                  break;
                case "publickey":
                  ctx = new PKAuthContext(
                    proto,
                    username,
                    service,
                    method,
                    methodData,
                    onAuthDecide
                  );
                  break;
                case "hostbased":
                  ctx = new HostbasedAuthContext(
                    proto,
                    username,
                    service,
                    method,
                    methodData,
                    onAuthDecide
                  );
                  break;
                case "password":
                  if (authCtx && authCtx instanceof PwdAuthContext && authCtx._changeCb) {
                    const cb = authCtx._changeCb;
                    authCtx._changeCb = void 0;
                    cb(methodData.newPassword);
                    return;
                  }
                  ctx = new PwdAuthContext(
                    proto,
                    username,
                    service,
                    method,
                    methodData,
                    onAuthDecide
                  );
                  break;
                case "none":
                  ctx = new AuthContext(
                    proto,
                    username,
                    service,
                    method,
                    onAuthDecide
                  );
                  break;
              }
              if (authCtx) {
                if (!authCtx._initialResponse) {
                  return pendingAuths.push(ctx);
                } else if (authCtx._multistep && !authCtx._finalResponse) {
                  authCtx._cleanup && authCtx._cleanup();
                  authCtx.emit("abort");
                }
              }
              authCtx = ctx;
              if (listenerCount(this, "authentication"))
                this.emit("authentication", authCtx);
              else
                authCtx.reject();
            }, "USERAUTH_REQUEST"),
            USERAUTH_INFO_RESPONSE: /* @__PURE__ */ __name((p2, responses) => {
              if (authCtx && authCtx instanceof KeyboardAuthContext)
                authCtx._onInfoResponse(responses);
            }, "USERAUTH_INFO_RESPONSE"),
            // End service/auth-related ============================================
            GLOBAL_REQUEST: /* @__PURE__ */ __name((p2, name, wantReply, data) => {
              const reply = {
                type: null,
                buf: null
              };
              function setReply(type, buf) {
                reply.type = type;
                reply.buf = buf;
                sendReplies();
              }
              __name(setReply, "setReply");
              if (wantReply)
                unsentGlobalRequestsReplies.push(reply);
              if ((name === "tcpip-forward" || name === "cancel-tcpip-forward" || name === "no-more-sessions@openssh.com" || name === "streamlocal-forward@openssh.com" || name === "cancel-streamlocal-forward@openssh.com") && listenerCount(this, "request") && this.authenticated) {
                let accept;
                let reject;
                if (wantReply) {
                  let replied = false;
                  accept = /* @__PURE__ */ __name((chosenPort) => {
                    if (replied)
                      return;
                    replied = true;
                    let bufPort;
                    if (name === "tcpip-forward" && data.bindPort === 0 && typeof chosenPort === "number") {
                      bufPort = Buffer.allocUnsafe(4);
                      writeUInt32BE(bufPort, chosenPort, 0);
                    }
                    setReply("SUCCESS", bufPort);
                  }, "accept");
                  reject = /* @__PURE__ */ __name(() => {
                    if (replied)
                      return;
                    replied = true;
                    setReply("FAILURE");
                  }, "reject");
                }
                if (name === "no-more-sessions@openssh.com") {
                  this.noMoreSessions = true;
                  accept && accept();
                  return;
                }
                this.emit("request", accept, reject, name, data);
              } else if (wantReply) {
                setReply("FAILURE");
              }
            }, "GLOBAL_REQUEST")
          }
        });
        socket.pause();
        cryptoInit.then(() => {
          proto.start();
          socket.on("data", (data) => {
            try {
              proto.parse(data, 0, data.length);
            } catch (ex) {
              this.emit("error", ex);
              try {
                if (isWritable(socket))
                  socket.end();
              } catch {
              }
            }
          });
          socket.resume();
        }).catch((err) => {
          this.emit("error", err);
          try {
            if (isWritable(socket))
              socket.end();
          } catch {
          }
        });
        socket.on("error", (err) => {
          err.level = "socket";
          this.emit("error", err);
        }).once("end", () => {
          debug && debug("Socket ended");
          proto.cleanup();
          this.emit("end");
        }).once("close", () => {
          debug && debug("Socket closed");
          proto.cleanup();
          this.emit("close");
          const err = new Error("No response from server");
          this._chanMgr.cleanup(err);
        });
        const onAuthDecide = /* @__PURE__ */ __name((ctx, allowed, methodsLeft, isPartial) => {
          if (authCtx === ctx && !this.authenticated) {
            if (allowed) {
              authCtx = void 0;
              this.authenticated = true;
              proto.authSuccess();
              pendingAuths = [];
              this.emit("ready");
            } else {
              proto.authFailure(methodsLeft, isPartial);
              if (pendingAuths.length) {
                authCtx = pendingAuths.pop();
                if (listenerCount(this, "authentication"))
                  this.emit("authentication", authCtx);
                else
                  authCtx.reject();
              }
            }
          }
        }, "onAuthDecide");
        function sendReplies() {
          while (unsentGlobalRequestsReplies.length > 0 && unsentGlobalRequestsReplies[0].type) {
            const reply = unsentGlobalRequestsReplies.shift();
            if (reply.type === "SUCCESS")
              proto.requestSuccess(reply.buf);
            if (reply.type === "FAILURE")
              proto.requestFailure();
          }
        }
        __name(sendReplies, "sendReplies");
      }
      end() {
        if (this._sock && isWritable(this._sock)) {
          this._protocol.disconnect(DISCONNECT_REASON.BY_APPLICATION);
          this._sock.end();
        }
        return this;
      }
      x11(originAddr, originPort, cb) {
        const opts = { originAddr, originPort };
        openChannel(this, "x11", opts, cb);
        return this;
      }
      forwardOut(boundAddr, boundPort, remoteAddr, remotePort, cb) {
        const opts = { boundAddr, boundPort, remoteAddr, remotePort };
        openChannel(this, "forwarded-tcpip", opts, cb);
        return this;
      }
      openssh_forwardOutStreamLocal(socketPath, cb) {
        const opts = { socketPath };
        openChannel(this, "forwarded-streamlocal@openssh.com", opts, cb);
        return this;
      }
      rekey(cb) {
        let error;
        try {
          this._protocol.rekey();
        } catch (ex) {
          error = ex;
        }
        if (typeof cb === "function") {
          if (error)
            process.nextTick(cb, error);
          else
            this.once("rekey", cb);
        }
      }
      setNoDelay(noDelay) {
        if (this._sock && typeof this._sock.setNoDelay === "function")
          this._sock.setNoDelay(noDelay);
        return this;
      }
    };
    function openChannel(self2, type, opts, cb) {
      const initWindow = MAX_WINDOW;
      const maxPacket = PACKET_SIZE;
      if (typeof opts === "function") {
        cb = opts;
        opts = {};
      }
      const wrapper = /* @__PURE__ */ __name((err, stream) => {
        cb(err, stream);
      }, "wrapper");
      wrapper.type = type;
      const localChan = self2._chanMgr.add(wrapper);
      if (localChan === -1) {
        cb(new Error("No free channels available"));
        return;
      }
      switch (type) {
        case "forwarded-tcpip":
          self2._protocol.forwardedTcpip(localChan, initWindow, maxPacket, opts);
          break;
        case "x11":
          self2._protocol.x11(localChan, initWindow, maxPacket, opts);
          break;
        case "forwarded-streamlocal@openssh.com":
          self2._protocol.openssh_forwardedStreamLocal(
            localChan,
            initWindow,
            maxPacket,
            opts
          );
          break;
        default:
          throw new Error(`Unsupported channel type: ${type}`);
      }
    }
    __name(openChannel, "openChannel");
    function compareNumbers(a, b) {
      return a - b;
    }
    __name(compareNumbers, "compareNumbers");
    module.exports = Server;
    module.exports.IncomingClient = Client2;
  }
});

// node_modules/ssh2/lib/keygen.js
var require_keygen = __commonJS({
  "node_modules/ssh2/lib/keygen.js"(exports, module) {
    "use strict";
    var {
      createCipheriv,
      generateKeyPair: generateKeyPair_,
      generateKeyPairSync: generateKeyPairSync_,
      getCurves,
      randomBytes
    } = require_crypto();
    var { Ber } = require_lib();
    var bcrypt_pbkdf = require_bcrypt_pbkdf().pbkdf;
    var { CIPHER_INFO } = require_crypto2();
    var SALT_LEN = 16;
    var DEFAULT_ROUNDS = 16;
    var curves = getCurves();
    var ciphers = new Map(Object.entries(CIPHER_INFO));
    function makeArgs(type, opts) {
      if (typeof type !== "string")
        throw new TypeError("Key type must be a string");
      const publicKeyEncoding = { type: "spki", format: "der" };
      const privateKeyEncoding = { type: "pkcs8", format: "der" };
      switch (type.toLowerCase()) {
        case "rsa": {
          if (typeof opts !== "object" || opts === null)
            throw new TypeError("Missing options object for RSA key");
          const modulusLength = opts.bits;
          if (!Number.isInteger(modulusLength))
            throw new TypeError("RSA bits must be an integer");
          if (modulusLength <= 0 || modulusLength > 16384)
            throw new RangeError("RSA bits must be non-zero and <= 16384");
          return ["rsa", { modulusLength, publicKeyEncoding, privateKeyEncoding }];
        }
        case "ecdsa": {
          if (typeof opts !== "object" || opts === null)
            throw new TypeError("Missing options object for ECDSA key");
          if (!Number.isInteger(opts.bits))
            throw new TypeError("ECDSA bits must be an integer");
          let namedCurve;
          switch (opts.bits) {
            case 256:
              namedCurve = "prime256v1";
              break;
            case 384:
              namedCurve = "secp384r1";
              break;
            case 521:
              namedCurve = "secp521r1";
              break;
            default:
              throw new Error("ECDSA bits must be 256, 384, or 521");
          }
          if (!curves.includes(namedCurve))
            throw new Error("Unsupported ECDSA bits value");
          return ["ec", { namedCurve, publicKeyEncoding, privateKeyEncoding }];
        }
        case "ed25519":
          return ["ed25519", { publicKeyEncoding, privateKeyEncoding }];
        default:
          throw new Error(`Unsupported key type: ${type}`);
      }
    }
    __name(makeArgs, "makeArgs");
    function parseDERs(keyType, pub, priv) {
      switch (keyType) {
        case "rsa": {
          let reader = new Ber.Reader(priv);
          reader.readSequence();
          if (reader.readInt() !== 0)
            throw new Error("Unsupported version in RSA private key");
          reader.readSequence();
          if (reader.readOID() !== "1.2.840.113549.1.1.1")
            throw new Error("Bad RSA private OID");
          if (reader.readByte() !== Ber.Null)
            throw new Error("Malformed RSA private key (expected null)");
          if (reader.readByte() !== 0) {
            throw new Error(
              "Malformed RSA private key (expected zero-length null)"
            );
          }
          reader = new Ber.Reader(reader.readString(Ber.OctetString, true));
          reader.readSequence();
          if (reader.readInt() !== 0)
            throw new Error("Unsupported version in RSA private key");
          const n = reader.readString(Ber.Integer, true);
          const e = reader.readString(Ber.Integer, true);
          const d = reader.readString(Ber.Integer, true);
          const p2 = reader.readString(Ber.Integer, true);
          const q = reader.readString(Ber.Integer, true);
          reader.readString(Ber.Integer, true);
          reader.readString(Ber.Integer, true);
          const iqmp = reader.readString(Ber.Integer, true);
          const keyName = Buffer.from("ssh-rsa");
          const privBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + n.length + 4 + e.length + 4 + d.length + 4 + iqmp.length + 4 + p2.length + 4 + q.length
          );
          let pos = 0;
          privBuf.writeUInt32BE(keyName.length, pos += 0);
          privBuf.set(keyName, pos += 4);
          privBuf.writeUInt32BE(n.length, pos += keyName.length);
          privBuf.set(n, pos += 4);
          privBuf.writeUInt32BE(e.length, pos += n.length);
          privBuf.set(e, pos += 4);
          privBuf.writeUInt32BE(d.length, pos += e.length);
          privBuf.set(d, pos += 4);
          privBuf.writeUInt32BE(iqmp.length, pos += d.length);
          privBuf.set(iqmp, pos += 4);
          privBuf.writeUInt32BE(p2.length, pos += iqmp.length);
          privBuf.set(p2, pos += 4);
          privBuf.writeUInt32BE(q.length, pos += p2.length);
          privBuf.set(q, pos += 4);
          const pubBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + e.length + 4 + n.length
          );
          pos = 0;
          pubBuf.writeUInt32BE(keyName.length, pos += 0);
          pubBuf.set(keyName, pos += 4);
          pubBuf.writeUInt32BE(e.length, pos += keyName.length);
          pubBuf.set(e, pos += 4);
          pubBuf.writeUInt32BE(n.length, pos += e.length);
          pubBuf.set(n, pos += 4);
          return { sshName: keyName.toString(), priv: privBuf, pub: pubBuf };
        }
        case "ec": {
          let reader = new Ber.Reader(pub);
          reader.readSequence();
          reader.readSequence();
          if (reader.readOID() !== "1.2.840.10045.2.1")
            throw new Error("Bad ECDSA public OID");
          reader.readOID();
          let pubBin = reader.readString(Ber.BitString, true);
          {
            let i = 0;
            for (; i < pubBin.length && pubBin[i] === 0; ++i) ;
            if (i > 0)
              pubBin = pubBin.slice(i);
          }
          reader = new Ber.Reader(priv);
          reader.readSequence();
          if (reader.readInt() !== 0)
            throw new Error("Unsupported version in ECDSA private key");
          reader.readSequence();
          if (reader.readOID() !== "1.2.840.10045.2.1")
            throw new Error("Bad ECDSA private OID");
          const curveOID = reader.readOID();
          let sshCurveName;
          switch (curveOID) {
            case "1.2.840.10045.3.1.7":
              sshCurveName = "nistp256";
              break;
            case "1.3.132.0.34":
              sshCurveName = "nistp384";
              break;
            case "1.3.132.0.35":
              sshCurveName = "nistp521";
              break;
            default:
              throw new Error("Unsupported curve in ECDSA private key");
          }
          reader = new Ber.Reader(reader.readString(Ber.OctetString, true));
          reader.readSequence();
          if (reader.readInt() !== 1)
            throw new Error("Unsupported version in ECDSA private key");
          const privBin = Buffer.concat([
            Buffer.from([0]),
            reader.readString(Ber.OctetString, true)
          ]);
          const keyName = Buffer.from(`ecdsa-sha2-${sshCurveName}`);
          sshCurveName = Buffer.from(sshCurveName);
          const privBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + sshCurveName.length + 4 + pubBin.length + 4 + privBin.length
          );
          let pos = 0;
          privBuf.writeUInt32BE(keyName.length, pos += 0);
          privBuf.set(keyName, pos += 4);
          privBuf.writeUInt32BE(sshCurveName.length, pos += keyName.length);
          privBuf.set(sshCurveName, pos += 4);
          privBuf.writeUInt32BE(pubBin.length, pos += sshCurveName.length);
          privBuf.set(pubBin, pos += 4);
          privBuf.writeUInt32BE(privBin.length, pos += pubBin.length);
          privBuf.set(privBin, pos += 4);
          const pubBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + sshCurveName.length + 4 + pubBin.length
          );
          pos = 0;
          pubBuf.writeUInt32BE(keyName.length, pos += 0);
          pubBuf.set(keyName, pos += 4);
          pubBuf.writeUInt32BE(sshCurveName.length, pos += keyName.length);
          pubBuf.set(sshCurveName, pos += 4);
          pubBuf.writeUInt32BE(pubBin.length, pos += sshCurveName.length);
          pubBuf.set(pubBin, pos += 4);
          return { sshName: keyName.toString(), priv: privBuf, pub: pubBuf };
        }
        case "ed25519": {
          let reader = new Ber.Reader(pub);
          reader.readSequence();
          reader.readSequence();
          if (reader.readOID() !== "1.3.101.112")
            throw new Error("Bad ED25519 public OID");
          let pubBin = reader.readString(Ber.BitString, true);
          {
            let i = 0;
            for (; i < pubBin.length && pubBin[i] === 0; ++i) ;
            if (i > 0)
              pubBin = pubBin.slice(i);
          }
          reader = new Ber.Reader(priv);
          reader.readSequence();
          if (reader.readInt() !== 0)
            throw new Error("Unsupported version in ED25519 private key");
          reader.readSequence();
          if (reader.readOID() !== "1.3.101.112")
            throw new Error("Bad ED25519 private OID");
          reader = new Ber.Reader(reader.readString(Ber.OctetString, true));
          const privBin = reader.readString(Ber.OctetString, true);
          const keyName = Buffer.from("ssh-ed25519");
          const privBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + pubBin.length + 4 + (privBin.length + pubBin.length)
          );
          let pos = 0;
          privBuf.writeUInt32BE(keyName.length, pos += 0);
          privBuf.set(keyName, pos += 4);
          privBuf.writeUInt32BE(pubBin.length, pos += keyName.length);
          privBuf.set(pubBin, pos += 4);
          privBuf.writeUInt32BE(
            privBin.length + pubBin.length,
            pos += pubBin.length
          );
          privBuf.set(privBin, pos += 4);
          privBuf.set(pubBin, pos += privBin.length);
          const pubBuf = Buffer.allocUnsafe(
            4 + keyName.length + 4 + pubBin.length
          );
          pos = 0;
          pubBuf.writeUInt32BE(keyName.length, pos += 0);
          pubBuf.set(keyName, pos += 4);
          pubBuf.writeUInt32BE(pubBin.length, pos += keyName.length);
          pubBuf.set(pubBin, pos += 4);
          return { sshName: keyName.toString(), priv: privBuf, pub: pubBuf };
        }
      }
    }
    __name(parseDERs, "parseDERs");
    function convertKeys(keyType, pub, priv, opts) {
      let format = "new";
      let encrypted;
      let comment = "";
      if (typeof opts === "object" && opts !== null) {
        if (typeof opts.comment === "string" && opts.comment)
          comment = opts.comment;
        if (typeof opts.format === "string" && opts.format)
          format = opts.format;
        if (opts.passphrase) {
          let passphrase;
          if (typeof opts.passphrase === "string")
            passphrase = Buffer.from(opts.passphrase);
          else if (Buffer.isBuffer(opts.passphrase))
            passphrase = opts.passphrase;
          else
            throw new Error("Invalid passphrase");
          if (opts.cipher === void 0)
            throw new Error("Missing cipher name");
          const cipher = ciphers.get(opts.cipher);
          if (cipher === void 0)
            throw new Error("Invalid cipher name");
          if (format === "new") {
            let rounds = DEFAULT_ROUNDS;
            if (opts.rounds !== void 0) {
              if (!Number.isInteger(opts.rounds))
                throw new TypeError("rounds must be an integer");
              if (opts.rounds > 0)
                rounds = opts.rounds;
            }
            const gen = Buffer.allocUnsafe(cipher.keyLen + cipher.ivLen);
            const salt = randomBytes(SALT_LEN);
            const r = bcrypt_pbkdf(
              passphrase,
              passphrase.length,
              salt,
              salt.length,
              gen,
              gen.length,
              rounds
            );
            if (r !== 0)
              return new Error("Failed to generate information to encrypt key");
            const kdfOptions = Buffer.allocUnsafe(4 + salt.length + 4);
            {
              let pos = 0;
              kdfOptions.writeUInt32BE(salt.length, pos += 0);
              kdfOptions.set(salt, pos += 4);
              kdfOptions.writeUInt32BE(rounds, pos += salt.length);
            }
            encrypted = {
              cipher,
              cipherName: opts.cipher,
              kdfName: "bcrypt",
              kdfOptions,
              key: gen.slice(0, cipher.keyLen),
              iv: gen.slice(cipher.keyLen)
            };
          }
        }
      }
      switch (format) {
        case "new": {
          let privateB64 = "-----BEGIN OPENSSH PRIVATE KEY-----\n";
          let publicB64;
          const cipherName = Buffer.from(encrypted ? encrypted.cipherName : "none");
          const kdfName = Buffer.from(encrypted ? encrypted.kdfName : "none");
          const kdfOptions = encrypted ? encrypted.kdfOptions : Buffer.alloc(0);
          const blockLen = encrypted ? encrypted.cipher.blockLen : 8;
          const parsed = parseDERs(keyType, pub, priv);
          const checkInt = randomBytes(4);
          const commentBin = Buffer.from(comment);
          const privBlobLen = 4 + 4 + parsed.priv.length + 4 + commentBin.length;
          let padding = [];
          for (let i = 1; (privBlobLen + padding.length) % blockLen; ++i)
            padding.push(i & 255);
          padding = Buffer.from(padding);
          let privBlob = Buffer.allocUnsafe(privBlobLen + padding.length);
          let extra;
          {
            let pos = 0;
            privBlob.set(checkInt, pos += 0);
            privBlob.set(checkInt, pos += 4);
            privBlob.set(parsed.priv, pos += 4);
            privBlob.writeUInt32BE(commentBin.length, pos += parsed.priv.length);
            privBlob.set(commentBin, pos += 4);
            privBlob.set(padding, pos += commentBin.length);
          }
          if (encrypted) {
            const options = { authTagLength: encrypted.cipher.authLen };
            const cipher = createCipheriv(
              encrypted.cipher.sslName,
              encrypted.key,
              encrypted.iv,
              options
            );
            cipher.setAutoPadding(false);
            privBlob = Buffer.concat([cipher.update(privBlob), cipher.final()]);
            if (encrypted.cipher.authLen > 0)
              extra = cipher.getAuthTag();
            else
              extra = Buffer.alloc(0);
            encrypted.key.fill(0);
            encrypted.iv.fill(0);
          } else {
            extra = Buffer.alloc(0);
          }
          const magicBytes = Buffer.from("openssh-key-v1\0");
          const privBin = Buffer.allocUnsafe(
            magicBytes.length + 4 + cipherName.length + 4 + kdfName.length + 4 + kdfOptions.length + 4 + 4 + parsed.pub.length + 4 + privBlob.length + extra.length
          );
          {
            let pos = 0;
            privBin.set(magicBytes, pos += 0);
            privBin.writeUInt32BE(cipherName.length, pos += magicBytes.length);
            privBin.set(cipherName, pos += 4);
            privBin.writeUInt32BE(kdfName.length, pos += cipherName.length);
            privBin.set(kdfName, pos += 4);
            privBin.writeUInt32BE(kdfOptions.length, pos += kdfName.length);
            privBin.set(kdfOptions, pos += 4);
            privBin.writeUInt32BE(1, pos += kdfOptions.length);
            privBin.writeUInt32BE(parsed.pub.length, pos += 4);
            privBin.set(parsed.pub, pos += 4);
            privBin.writeUInt32BE(privBlob.length, pos += parsed.pub.length);
            privBin.set(privBlob, pos += 4);
            privBin.set(extra, pos += privBlob.length);
          }
          {
            const b642 = privBin.base64Slice(0, privBin.length);
            let formatted = b642.replace(/.{64}/g, "$&\n");
            if (b642.length & 63)
              formatted += "\n";
            privateB64 += formatted;
          }
          {
            const b642 = parsed.pub.base64Slice(0, parsed.pub.length);
            publicB64 = `${parsed.sshName} ${b642}${comment ? ` ${comment}` : ""}`;
          }
          privateB64 += "-----END OPENSSH PRIVATE KEY-----\n";
          return {
            private: privateB64,
            public: publicB64
          };
        }
        default:
          throw new Error("Invalid output key format");
      }
    }
    __name(convertKeys, "convertKeys");
    function noop() {
    }
    __name(noop, "noop");
    module.exports = {
      generateKeyPair: /* @__PURE__ */ __name((keyType, opts, cb) => {
        if (typeof opts === "function") {
          cb = opts;
          opts = void 0;
        }
        if (typeof cb !== "function")
          cb = noop;
        const args = makeArgs(keyType, opts);
        generateKeyPair_(...args, (err, pub, priv) => {
          if (err)
            return cb(err);
          let ret;
          try {
            ret = convertKeys(args[0], pub, priv, opts);
          } catch (ex) {
            return cb(ex);
          }
          cb(null, ret);
        });
      }, "generateKeyPair"),
      generateKeyPairSync: /* @__PURE__ */ __name((keyType, opts) => {
        const args = makeArgs(keyType, opts);
        const { publicKey: pub, privateKey: priv } = generateKeyPairSync_(...args);
        return convertKeys(args[0], pub, priv, opts);
      }, "generateKeyPairSync")
    };
  }
});

// node_modules/ssh2/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/ssh2/lib/index.js"(exports, module) {
    "use strict";
    var {
      AgentProtocol,
      BaseAgent,
      createAgent,
      CygwinAgent,
      OpenSSHAgent,
      PageantAgent
    } = require_agent();
    var {
      SSHTTPAgent: HTTPAgent,
      SSHTTPSAgent: HTTPSAgent
    } = require_http_agents();
    var { parseKey } = require_keyParser();
    var {
      flagsToString,
      OPEN_MODE,
      STATUS_CODE,
      stringToFlags
    } = require_SFTP();
    module.exports = {
      AgentProtocol,
      BaseAgent,
      createAgent,
      Client: require_client(),
      CygwinAgent,
      HTTPAgent,
      HTTPSAgent,
      OpenSSHAgent,
      PageantAgent,
      Server: require_server(),
      utils: {
        parseKey,
        ...require_keygen(),
        sftp: {
          flagsToString,
          OPEN_MODE,
          STATUS_CODE,
          stringToFlags
        }
      }
    };
  }
});

// src/launch.ts
var PASSWORD_RE = /^[A-Za-z0-9!@#%^*_+=.,:-]{8,64}$/;
function validRootPassword(p2) {
  return PASSWORD_RE.test(p2);
}
__name(validRootPassword, "validRootPassword");
async function sealLaunchPayload(env, payload) {
  if (payload && typeof payload.rootPassword === "string" && payload.rootPassword) {
    if (!validRootPassword(payload.rootPassword)) throw new Error("root \u5BC6\u7801\u9700 8-64 \u4F4D\uFF0C\u4EC5\u5141\u8BB8\u5B57\u6BCD\u6570\u5B57\u53CA !@#%^*_+=.,:-");
    payload.rootPasswordEnc = await seal(env, payload.rootPassword);
  }
  delete payload.rootPassword;
  return payload;
}
__name(sealLaunchPayload, "sealLaunchPayload");
function cloudInit(password) {
  return [
    "#cloud-config",
    "ssh_pwauth: true",
    "disable_root: false",
    "chpasswd:",
    "  expire: false",
    "  users:",
    "    - {name: root, password: '" + password + "', type: text}",
    "runcmd:",
    '  - [ sh, -c, "rm -f /etc/ssh/sshd_config.d/*cloud*.conf /etc/ssh/sshd_config.d/60-cloudimg-settings.conf" ]',
    `  - [ sh, -c, "sed -i -E 's/^#?PermitRootLogin.*/PermitRootLogin yes/; s/^#?PasswordAuthentication.*/PasswordAuthentication yes/' /etc/ssh/sshd_config" ]`,
    '  - [ sh, -c, "systemctl restart sshd || systemctl restart ssh || service sshd restart" ]',
    ""
  ].join("\n");
}
__name(cloudInit, "cloudInit");
async function buildLaunchBody(env, c, p2, fallbackName) {
  if (!p2.availabilityDomain || !p2.shape || !p2.imageId || !p2.subnetId) throw new Error("\u53EF\u7528\u57DF\u3001Shape\u3001\u955C\u50CF\u3001\u5B50\u7F51\u5FC5\u586B");
  const flex = /\.Flex$/i.test(p2.shape);
  const boot = Number(p2.bootVolumeSizeInGBs || 50);
  if (boot < 47 || boot > 32768) throw new Error("\u542F\u52A8\u5377\u5BB9\u91CF\u9700\u5728 47\u201332768 GB \u4E4B\u95F4");
  const body = {
    availabilityDomain: p2.availabilityDomain,
    compartmentId: p2.compartmentId || c.compartmentOCID,
    displayName: String(p2.displayName || fallbackName).slice(0, 100),
    shape: p2.shape,
    sourceDetails: { sourceType: "image", imageId: p2.imageId, bootVolumeSizeInGBs: boot },
    createVnicDetails: { subnetId: p2.subnetId, assignPublicIp: p2.assignPublicIp !== false },
    metadata: {}
  };
  if (p2.assignIpv6) body.createVnicDetails.assignIpv6Ip = true;
  if (flex) {
    const ocpus = Number(p2.ocpus || 1), mem = Number(p2.memoryInGBs || ocpus * 6);
    if (!(ocpus > 0 && ocpus <= 128) || !(mem >= 1 && mem <= 2048)) throw new Error("CPU \u6216\u5185\u5B58\u8D85\u51FA\u8303\u56F4");
    body.shapeConfig = { ocpus, memoryInGBs: mem };
  }
  if (p2.sshPublicKey) body.metadata.ssh_authorized_keys = String(p2.sshPublicKey).trim();
  let password = p2.rootPassword || "";
  if (!password && p2.rootPasswordEnc) password = await unseal(env, p2.rootPasswordEnc.ciphertext, p2.rootPasswordEnc.iv);
  if (password) {
    if (!validRootPassword(password)) throw new Error("root \u5BC6\u7801\u9700 8-64 \u4F4D\uFF0C\u4EC5\u5141\u8BB8\u5B57\u6BCD\u6570\u5B57\u53CA !@#%^*_+=.,:-");
    body.metadata.user_data = b64e(new TextEncoder().encode(cloudInit(password)));
  }
  if (!Object.keys(body.metadata).length) delete body.metadata;
  return body;
}
__name(buildLaunchBody, "buildLaunchBody");

// src/oci-features.ts
var te = new TextEncoder();
var td = new TextDecoder();
var fjson = /* @__PURE__ */ __name((v, status = 200) => new Response(JSON.stringify(v), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
}), "fjson");
var b64e = /* @__PURE__ */ __name((v) => {
  let s = "";
  for (const n of v) s += String.fromCharCode(n);
  return btoa(s);
}, "b64e");
var b64d = /* @__PURE__ */ __name((v) => Uint8Array.from(atob(v), (c) => c.charCodeAt(0)), "b64d");
var hexid = /* @__PURE__ */ __name((n = 16) => {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, (x) => x.toString(16).padStart(2, "0")).join("");
}, "hexid");
var nowSec = /* @__PURE__ */ __name(() => Math.floor(Date.now() / 1e3), "nowSec");
async function fkey(env) {
  const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({
    name: "HKDF",
    hash: "SHA-256",
    salt: te.encode("Ounerk-v1"),
    info: te.encode("OCI-feature-store")
  }, master, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
__name(fkey, "fkey");
async function seal(env, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await fkey(env), te.encode(value));
  return { ciphertext: b64e(new Uint8Array(data)), iv: b64e(iv) };
}
__name(seal, "seal");
async function unseal(env, ciphertext, iv) {
  const data = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(iv) }, await fkey(env), b64d(ciphertext));
  return td.decode(data);
}
__name(unseal, "unseal");
function derLen(n) {
  if (n < 128) return [n];
  const a = [];
  while (n > 0) {
    a.unshift(n & 255);
    n >>= 8;
  }
  return [128 | a.length, ...a];
}
__name(derLen, "derLen");
function der(tag, body) {
  const h = Uint8Array.from([tag, ...derLen(body.length)]);
  const o = new Uint8Array(h.length + body.length);
  o.set(h);
  o.set(body, h.length);
  return o;
}
__name(der, "der");
function cat(parts) {
  const o = new Uint8Array(parts.reduce((n, p2) => n + p2.length, 0));
  let i = 0;
  for (const p2 of parts) {
    o.set(p2, i);
    i += p2.length;
  }
  return o;
}
__name(cat, "cat");
function pkcs8(input) {
  const pem2 = input.replace(/^\uFEFF/, "").replace(/\r/g, "").trim();
  if (/BEGIN ENCRYPTED PRIVATE KEY|Proc-Type:\s*4,ENCRYPTED/i.test(pem2))
    throw new Error("\u68C0\u6D4B\u5230\u52A0\u5BC6\u79C1\u94A5\u3002\u8BF7\u5148\u5728\u672C\u5730\u89E3\u5BC6\uFF0C\u518D\u5BFC\u5165\u672A\u52A0\u5BC6 PEM \u79C1\u94A5\u3002");
  const match = pem2.match(/-----BEGIN ([A-Z0-9 ]*PRIVATE KEY)-----([\s\S]*?)-----END ([A-Z0-9 ]*PRIVATE KEY)-----/);
  if (!match) throw new Error("\u672A\u627E\u5230\u6709\u6548 PEM \u79C1\u94A5\u5757\u3002\u652F\u6301 RSA PRIVATE KEY\uFF08PKCS#1\uFF09\u548C PRIVATE KEY\uFF08PKCS#8\uFF09\u3002");
  if (match[1] !== match[3]) throw new Error("PEM \u8D77\u6B62\u6807\u8BB0\u4E0D\u5339\u914D\u3002");
  const label = match[1];
  const body = match[2].replace(/\s/g, "");
  if (label !== "RSA PRIVATE KEY" && label !== "PRIVATE KEY")
    throw new Error("\u4E0D\u652F\u6301 " + label + " \u683C\u5F0F\uFF1B\u8BF7\u4F7F\u7528 RSA PKCS#1 \u6216 PKCS#8 PEM \u79C1\u94A5\u3002");
  if (!body || !/^[A-Za-z0-9+/]+={0,2}$/.test(body) || body.length % 4 === 1)
    throw new Error("PEM \u5185\u5BB9\u4E0D\u662F\u6709\u6548\u7684 Base64 \u7F16\u7801\u3002");
  let raw;
  try {
    raw = b64d(body);
  } catch {
    throw new Error("PEM Base64 \u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u79C1\u94A5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u3002");
  }
  if (raw.length < 64) throw new Error("\u79C1\u94A5\u5185\u5BB9\u4E0D\u5B8C\u6574\u6216\u4E0D\u662F\u6709\u6548 RSA \u79C1\u94A5\u3002");
  if (label === "RSA PRIVATE KEY") {
    const oid = Uint8Array.from([6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1, 5, 0]);
    return der(48, cat([Uint8Array.from([2, 1, 0]), der(48, oid), der(4, raw)]));
  }
  return raw;
}
__name(pkcs8, "pkcs8");
async function signedRequest(c, method, path, body, service = "iaas") {
  const host = service + "." + c.region + (service === "identity" || service === "usageapi" || service === "email" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const bytes = te.encode(body);
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    headers["content-type"] = "application/json";
    headers["x-content-sha256"] = digest;
    lines.push("content-type: application/json", "content-length: " + bytes.length, "x-content-sha256: " + digest);
  }
  const key2 = await crypto.subtle.importKey(
    "pkcs8",
    pkcs8(c.privateKey),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key2, te.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  const response = await fetch("https://" + host + path, { method, headers, body });
  const text = await response.text();
  return { response, text };
}
__name(signedRequest, "signedRequest");
async function signedBinaryRequest(c, method, path, body, service = "objectstorage", contentType = "application/octet-stream") {
  const host = service + "." + c.region + (service === "identity" || service === "usageapi" || service === "email" ? ".oci.oraclecloud.com" : ".oraclecloud.com");
  const date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const digest = b64e(new Uint8Array(await crypto.subtle.digest("SHA-256", body)));
    headers["content-type"] = contentType;
    headers["content-length"] = String(body.length);
    headers["x-content-sha256"] = digest;
    lines.push("content-type: " + contentType, "content-length: " + body.length, "x-content-sha256: " + digest);
  }
  const key2 = await crypto.subtle.importKey(
    "pkcs8",
    pkcs8(c.privateKey),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = b64e(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key2, te.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + signature + '"';
  const response = await fetch("https://" + host + path, { method, headers, body });
  const bytes = new Uint8Array(await response.arrayBuffer());
  return { response, bytes };
}
__name(signedBinaryRequest, "signedBinaryRequest");
async function readAccount(env, id) {
  const r = await env.DB.prepare("SELECT * FROM oci_accounts WHERE id=?").bind(id).first();
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    tenancyOCID: r.tenancy_ocid,
    userOCID: r.user_ocid,
    fingerprint: r.fingerprint,
    region: r.region,
    compartmentOCID: r.compartment_ocid,
    privateKey: await unseal(env, r.private_key_ciphertext, r.private_key_iv)
  };
}
__name(readAccount, "readAccount");
async function migrateLegacyAccount(env) {
  const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM oci_accounts").first();
  if (Number(count?.n || 0) > 0) return;
  const old = await env.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first();
  if (!old) return;
  const master = await crypto.subtle.importKey("raw", te.encode(env.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  const legacyKey = await crypto.subtle.deriveKey({
    name: "HKDF",
    hash: "SHA-256",
    salt: te.encode("Ounerk-v1"),
    info: te.encode("OCI-private-config")
  }, master, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64d(old.iv) }, legacyKey, b64d(old.ciphertext));
  const c = JSON.parse(td.decode(plain));
  const encrypted = await seal(env, c.privateKey);
  const id = hexid(), now = nowSec();
  await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(id, "\u9ED8\u8BA4 OCI \u8D26\u53F7", c.tenancyOCID, c.userOCID, c.fingerprint, c.region, c.compartmentOCID, encrypted.ciphertext, encrypted.iv, "unknown", now, now).run();
}
__name(migrateLegacyAccount, "migrateLegacyAccount");
async function accountRows(env) {
  const r = await env.DB.prepare("SELECT id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,plan_type,status,last_error,last_checked_at,created_at,updated_at FROM oci_accounts ORDER BY updated_at DESC").all();
  return r.results || [];
}
__name(accountRows, "accountRows");
async function listAll(c, path, service = "iaas") {
  let next = "";
  const out = [];
  for (let i = 0; i < 20; i++) {
    const sep = path.includes("?") ? "&" : "?";
    const x = await signedRequest(c, "GET", path + (next ? sep + "page=" + encodeURIComponent(next) : ""), void 0, service);
    if (!x.response.ok) throw new Error("OCI " + x.response.status + " [" + service + "." + c.region + ".oraclecloud.com" + path + "]: " + x.text.slice(0, 700));
    const page = JSON.parse(x.text);
    out.push(...Array.isArray(page) ? page : []);
    const h = x.response.headers.get("opc-next-page");
    if (!h) break;
    next = h;
  }
  return out;
}
__name(listAll, "listAll");
async function writeTaskLog(env, taskId, accountId, level, message, detail) {
  await env.DB.prepare("INSERT INTO task_logs(task_id,account_id,level,message,detail,created_at) VALUES(?,?,?,?,?,?)").bind(taskId, accountId, level, message, detail || null, nowSec()).run();
}
__name(writeTaskLog, "writeTaskLog");
async function secretGet(env, key2) {
  const r = await env.DB.prepare("SELECT ciphertext,iv FROM system_secrets WHERE key=?").bind(key2).first();
  return r ? unseal(env, r.ciphertext, r.iv) : null;
}
__name(secretGet, "secretGet");
async function secretPut(env, key2, value) {
  const x = await seal(env, value);
  await env.DB.prepare("INSERT INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?) ON CONFLICT(key) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at").bind(key2, x.ciphertext, x.iv, nowSec()).run();
}
__name(secretPut, "secretPut");
var b32chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
function base32Encode(data) {
  let bits = 0, value = 0, out = "";
  for (const byte of data) {
    value = value << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      out += b32chars[value >>> bits - 5 & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += b32chars[value << 5 - bits & 31];
  return out;
}
__name(base32Encode, "base32Encode");
function base32Decode(text) {
  let bits = 0, value = 0;
  const out = [];
  for (const ch of text.toUpperCase().replace(/=|\s/g, "")) {
    const n = b32chars.indexOf(ch);
    if (n < 0) continue;
    value = value << 5 | n;
    bits += 5;
    if (bits >= 8) {
      out.push(value >>> bits - 8 & 255);
      bits -= 8;
    }
  }
  return Uint8Array.from(out);
}
__name(base32Decode, "base32Decode");
async function totpCode(secret, at = Date.now()) {
  const key2 = await crypto.subtle.importKey("raw", base32Decode(secret), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const counter = Math.floor(at / 3e4);
  const msg = new Uint8Array(8);
  let n = counter;
  for (let i = 7; i >= 0; i--) {
    msg[i] = n & 255;
    n = Math.floor(n / 256);
  }
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key2, msg));
  const offset = mac[mac.length - 1] & 15;
  const bin = (mac[offset] & 127) << 24 | (mac[offset + 1] & 255) << 16 | (mac[offset + 2] & 255) << 8 | mac[offset + 3] & 255;
  return String(bin % 1e6).padStart(6, "0");
}
__name(totpCode, "totpCode");
async function verifyTotp(env, code, pending = false) {
  const secret = await secretGet(env, pending ? "totp.pending" : "totp.active");
  if (!secret || !/^\d{6}$/.test(code)) return false;
  for (const offset of [-3e4, 0, 3e4]) if (await totpCode(secret, Date.now() + offset) === code) return true;
  return false;
}
__name(verifyTotp, "verifyTotp");
async function isTotpEnabled(env) {
  return !!await secretGet(env, "totp.active");
}
__name(isTotpEnabled, "isTotpEnabled");
async function notifyTelegram(env, text) {
  const token2 = await secretGet(env, "telegram.bot_token");
  const chat = await secretGet(env, "telegram.chat_id");
  if (!token2 || !chat) return false;
  const r = await fetch("https://api.telegram.org/bot" + token2 + "/sendMessage", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true })
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.ok === false) throw new Error(d.description || "Telegram API " + r.status);
  return true;
}
__name(notifyTelegram, "notifyTelegram");
function errText(x) {
  return x instanceof Error ? x.message : String(x);
}
__name(errText, "errText");
async function audit(env, action, id, detail) {
  await env.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind(action, id, JSON.stringify(detail ?? {}), nowSec()).run();
}
__name(audit, "audit");
async function getInstanceVnic(c, iid) {
  const p2 = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(iid));
  const a = p2.find((x) => x.lifecycleState === "ATTACHED" && x.vnicId);
  if (!a) throw new Error("\u5B9E\u4F8B\u6CA1\u6709\u5DF2\u9644\u52A0\u7684 VNIC");
  const v = await signedRequest(c, "GET", "/20160918/vnics/" + encodeURIComponent(a.vnicId));
  if (!v.response.ok) throw new Error("\u8BFB\u53D6 VNIC \u5931\u8D25\uFF1A" + v.response.status);
  return JSON.parse(v.text);
}
__name(getInstanceVnic, "getInstanceVnic");
function ipv4ToInt(ip) {
  const p2 = ip.split(".");
  if (p2.length !== 4 || p2.some((x) => !/^\d{1,3}$/.test(x) || Number(x) > 255)) return null;
  return p2.reduce((n, x) => n * 256 + Number(x) >>> 0, 0);
}
__name(ipv4ToInt, "ipv4ToInt");
function inCidrs(ip, cidrs) {
  if (!cidrs || !cidrs.length) return true;
  const value = ipv4ToInt(ip);
  if (value === null) return false;
  return cidrs.some((c) => {
    const [base, bitsRaw] = String(c).split("/");
    if (!base || !bitsRaw) return false;
    const n = ipv4ToInt(base);
    const bits = Number(bitsRaw);
    if (n === null || !Number.isInteger(bits) || bits < 0 || bits > 32) return false;
    const mask = bits === 0 ? 0 : 4294967295 << 32 - bits >>> 0;
    return (value & mask) >>> 0 === (n & mask) >>> 0;
  });
}
__name(inCidrs, "inCidrs");
async function changeIPv4(env, c, iid, reservedId, cidrs) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const privs = await listAll(c, "/20160918/privateIps?vnicId=" + encodeURIComponent(vnic.id));
  const priv = privs.find((x) => x.isPrimary) || privs[0];
  if (!priv?.id) throw new Error("\u627E\u4E0D\u5230 VNIC \u79C1\u7F51 IP");
  if (reservedId) {
    const current = await signedRequest(c, "GET", "/20160918/publicIps/" + encodeURIComponent(reservedId));
    if (!current.response.ok) throw new Error("\u8BFB\u53D6\u9884\u7559 IP \u5931\u8D25\uFF1A" + current.text.slice(0, 400));
    const existing = JSON.parse(current.text), ip = existing.ipAddress || "";
    if (!inCidrs(ip, cidrs)) throw new Error("\u9884\u7559 IPv4 \u4E0D\u5728\u6307\u5B9A CIDR \u8303\u56F4\u5185\uFF0C\u672A\u6267\u884C\u7ED1\u5B9A");
    const put = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(reservedId), JSON.stringify({ privateIpId: priv.id }));
    if (!put.response.ok) throw new Error("\u7ED1\u5B9A\u9884\u7559 IP \u5931\u8D25\uFF1A" + put.text.slice(0, 500));
    return { ip, privateIpId: priv.id };
  }
  const old = await listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID));
  for (const ip of old) {
    if (ip.privateIpId === priv.id && String(ip.lifetime).toUpperCase() === "EPHEMERAL" && ip.id) {
      await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(ip.id));
    }
  }
  const made = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
    compartmentId: c.compartmentOCID,
    lifetime: "EPHEMERAL",
    privateIpId: priv.id
  }));
  if (!made.response.ok) throw new Error("\u521B\u5EFA IPv4 \u5931\u8D25\uFF1A" + made.text.slice(0, 500));
  const item = JSON.parse(made.text);
  if (!inCidrs(item.ipAddress || "", cidrs)) {
    if (item.id) await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(item.id));
    throw new Error("\u65B0\u5206\u914D IPv4 \u4E0D\u5728\u6307\u5B9A CIDR \u8303\u56F4\u5185\uFF0C\u7A0D\u540E\u91CD\u8BD5");
  }
  return { ip: item.ipAddress || "", publicIpId: item.id, privateIpId: priv.id };
}
__name(changeIPv4, "changeIPv4");
async function changeIPv6(c, iid, enable) {
  const v = await getInstanceVnic(c, iid);
  const vnic = v.vnic || v;
  const old = await listAll(c, "/20160918/ipv6s?vnicId=" + encodeURIComponent(vnic.id));
  if (!enable) {
    for (const x of old) if (x.id) await signedRequest(c, "DELETE", "/20160918/ipv6s/" + encodeURIComponent(x.id));
    return { ipv6: [] };
  }
  if (old.length) return { ipv6: old };
  const made = await signedRequest(c, "POST", "/20160918/ipv6s", JSON.stringify({ vnicId: vnic.id }));
  if (!made.response.ok) throw new Error("\u5206\u914D IPv6 \u5931\u8D25\uFF1A" + made.text.slice(0, 500));
  return { ipv6: [JSON.parse(made.text)] };
}
__name(changeIPv6, "changeIPv6");
async function handleDns(env, req, u) {
  const token2 = await secretGet(env, "cloudflare.api_token");
  if (u.pathname === "/api/dns/status" && req.method === "GET") return fjson({ configured: !!token2 });
  if (!u.pathname.startsWith("/api/dns/")) return null;
  if (!token2) return fjson({ error: "\u8BF7\u5148\u5728\u7CFB\u7EDF\u8BBE\u7F6E\u4E2D\u914D\u7F6E Cloudflare API Token" }, 400);
  const cf = /* @__PURE__ */ __name(async (path, method = "GET", body) => {
    const r = await fetch("https://api.cloudflare.com/client/v4" + path, {
      method,
      headers: { authorization: "Bearer " + token2, "content-type": "application/json" },
      body: body === void 0 ? void 0 : JSON.stringify(body)
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || d.success === false) throw new Error(d.errors?.map((x) => x.message).join("; ") || "Cloudflare API " + r.status);
    return d;
  }, "cf");
  try {
    if (u.pathname === "/api/dns/zones" && req.method === "GET") {
      const d = await cf("/zones?per_page=100&order=name");
      return fjson({ items: (d.result || []).map((x) => ({ id: x.id, name: x.name, status: x.status })) });
    }
    const m = u.pathname.match(/^\/api\/dns\/zones\/([^/]+)\/records(?:\/([^/]+))?$/);
    if (m) {
      const zid = encodeURIComponent(m[1]), rid = m[2] ? encodeURIComponent(m[2]) : "";
      if (!rid && req.method === "GET") {
        const d = await cf("/zones/" + zid + "/dns_records?per_page=100");
        return fjson({ items: d.result || [] });
      }
      if (!rid && req.method === "POST") {
        const b = await req.json();
        const d = await cf("/zones/" + zid + "/dns_records", "POST", b);
        return fjson({ item: d.result }, 201);
      }
      if (rid && req.method === "PUT") {
        const b = await req.json();
        const d = await cf("/zones/" + zid + "/dns_records/" + rid, "PUT", b);
        return fjson({ item: d.result });
      }
      if (rid && req.method === "DELETE") {
        await cf("/zones/" + zid + "/dns_records/" + rid, "DELETE");
        return fjson({ ok: true });
      }
    }
  } catch (e) {
    return fjson({ error: errText(e) }, 400);
  }
  return fjson({ error: "DNS API \u4E0D\u5B58\u5728" }, 404);
}
__name(handleDns, "handleDns");
async function handleOciFeatures(req, env) {
  const u = new URL(req.url);
  try {
    if (u.pathname === "/api/accounts" && req.method === "GET") {
      await migrateLegacyAccount(env);
      return fjson({ items: await accountRows(env) });
    }
    if (u.pathname === "/api/accounts" && req.method === "POST") {
      const b = await req.json();
      const name = String(b.name || "").trim();
      const region = String(b.region || "").trim();
      const privateKey = String(b.privateKey || "").trim();
      if (!name || !b.tenancyOCID || !b.userOCID || !b.fingerprint || !/^[a-z0-9-]+$/.test(region) || !privateKey.includes("-----BEGIN"))
        return fjson({ error: "\u8D26\u53F7\u540D\u79F0\u3001OCI OCID\u3001Fingerprint\u3001Region\u3001Compartment \u548C PEM \u79C1\u94A5\u5FC5\u987B\u5B8C\u6574\u586B\u5199" }, 400);
      try {
        await crypto.subtle.importKey("pkcs8", pkcs8(privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
      } catch (e) {
        return fjson({ error: e instanceof Error ? e.message : "RSA \u79C1\u94A5\u89E3\u6790\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 PEM \u683C\u5F0F\u53CA\u5BC6\u94A5\u5B8C\u6574\u6027\u3002" }, 400);
      }
      const id = hexid();
      const encrypted = await seal(env, privateKey);
      const now = nowSec();
      await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(id, name, b.tenancyOCID, b.userOCID, b.fingerprint, region, b.compartmentOCID || b.tenancyOCID, encrypted.ciphertext, encrypted.iv, now, now).run();
      await audit(env, "OCI_ACCOUNT_CREATE", id, { name, region });
      return fjson({ ok: true, id }, 201);
    }
    const am = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)(?:\/(.*))?$/);
    if (am) {
      const id = am[1], action = am[2] || "";
      const c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
      if (!action && req.method === "GET") {
        const rows = await accountRows(env);
        return fjson({ item: rows.find((x) => x.id === id) });
      }
      if (!action && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM oci_accounts WHERE id=?").bind(id).run();
        await audit(env, "OCI_ACCOUNT_DELETE", id, {});
        return fjson({ ok: true });
      }
      if (!action && req.method === "PATCH") {
        const b = await req.json();
        await env.DB.prepare("UPDATE oci_accounts SET name=COALESCE(?,name),region=COALESCE(?,region),compartment_ocid=COALESCE(?,compartment_ocid),tenancy_ocid=COALESCE(?,tenancy_ocid),user_ocid=COALESCE(?,user_ocid),fingerprint=COALESCE(?,fingerprint),updated_at=? WHERE id=?").bind(b.name || null, b.region || null, b.compartmentOCID || null, b.tenancyOCID || null, b.userOCID || null, b.fingerprint || null, nowSec(), id).run();
        if (b.privateKey) {
          const x = await seal(env, String(b.privateKey));
          await env.DB.prepare("UPDATE oci_accounts SET private_key_ciphertext=?,private_key_iv=?,updated_at=? WHERE id=?").bind(x.ciphertext, x.iv, nowSec(), id).run();
        }
        await audit(env, "OCI_ACCOUNT_UPDATE", id, { name: b.name, region: b.region });
        return fjson({ ok: true });
      }
      if (action === "plan-type" && req.method === "POST") {
        const b = await req.json();
        const plan = String(b.planType || "");
        if (!["free", "paid", "trial", "unknown"].includes(plan)) return fjson({ error: "\u5957\u9910\u7C7B\u578B\u65E0\u6548" }, 400);
        await env.DB.prepare("UPDATE oci_accounts SET plan_type=?,updated_at=? WHERE id=?").bind(plan, nowSec(), id).run();
        return fjson({ ok: true, planType: plan });
      }
      if (action === "compartments" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/compartments?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&accessLevel=ACCESSIBLE&compartmentIdInSubtree=true&limit=100", void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "regions" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/regionSubscriptions?tenancyId=" + encodeURIComponent(c.tenancyOCID), void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "batch-launch" && req.method === "POST") {
        const b = await req.json();
        const count = Math.max(1, Math.min(20, Number(b.targetCount) || 1));
        if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId) return fjson({ error: "\u53EF\u7528\u57DF\u3001Shape\u3001\u955C\u50CF\u548C\u5B50\u7F51\u5FC5\u586B" }, 400);
        const taskId = hexid(), now = nowSec();
        const payload = { availabilityDomain: b.availabilityDomain, shape: b.shape, imageId: b.imageId, subnetId: b.subnetId, displayName: b.displayName, ocpus: b.ocpus, memoryInGBs: b.memoryInGBs, bootVolumeSizeInGBs: b.bootVolumeSizeInGBs, sshPublicKey: b.sshPublicKey, assignPublicIp: b.assignPublicIp, assignIpv6: b.assignIpv6, rootPassword: b.rootPassword };
        await sealLaunchPayload(env, payload);
        await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(taskId, id, "launch", "running", "\u6279\u91CF\u5F00\u673A " + count + " \u53F0", JSON.stringify(payload), count, Math.max(30, Number(b.intervalSec) || 60), now, now, now).run();
        await writeTaskLog(env, taskId, id, "info", "\u6279\u91CF\u5F00\u673A\u4EFB\u52A1\u5DF2\u521B\u5EFA\uFF0C\u76EE\u6807\u6570\u91CF " + count);
        return fjson({ ok: true, taskId, targetCount: count }, 202);
      }
      if (action === "test" && req.method === "POST") {
        const x = await signedRequest(c, "GET", "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=1");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await env.DB.prepare("UPDATE oci_accounts SET status='valid',last_error=NULL,last_checked_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), id).run();
        return fjson({ ok: true, message: "OCI API \u7B7E\u540D\u8BA4\u8BC1\u6210\u529F" });
      }
      if (action === "instances" && req.method === "POST") {
        const b = await req.json();
        if (!b.displayName) return fjson({ error: "\u5B9E\u4F8B\u540D\u79F0\u5FC5\u586B" }, 400);
        const body = await buildLaunchBody(env, c, b, "Ounerk-instance");
        const x = await signedRequest(c, "POST", "/20160918/instances", JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 700) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "INSTANCE_CREATE", item.id, { shape: b.shape, displayName: b.displayName });
        return fjson({ item }, 202);
      }
      if (action === "instances" && req.method === "GET") {
        const items = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100");
        return fjson({ items });
      }
      if (action === "launch-options" && req.method === "GET") {
        const [ads, shapes, images, subnets] = await Promise.all([
          // Availability Domains are served by Identity, not Compute (iaas).
          listAll(c, "/20160918/availabilityDomains?compartmentId=" + encodeURIComponent(c.tenancyOCID), "identity"),
          listAll(c, "/20160918/shapes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/images?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100"),
          listAll(c, "/20160918/subnets?compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ availabilityDomains: ads, shapes, images, subnets });
      }
      if (action === "network" && req.method === "GET") {
        const [vcns, subnets, securityLists, vnicAttachments, reservedIps] = await Promise.all([
          listAll(c, "/20160918/vcns?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/subnets?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/securityLists?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ vcns, subnets, securityLists, vnicAttachments, publicIps: reservedIps });
      }
      if (action === "vcns" && req.method === "POST") {
        const b = await req.json();
        if (!b.cidrBlock || !b.displayName) return fjson({ error: "VCN \u540D\u79F0\u548C CIDR \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vcns", JSON.stringify({
          compartmentId: c.compartmentOCID,
          displayName: b.displayName,
          cidrBlock: b.cidrBlock,
          dnsLabel: b.dnsLabel || void 0
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VCN_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "subnets" && req.method === "POST") {
        const b = await req.json();
        if (!b.vcnId || !b.cidrBlock || !b.displayName) return fjson({ error: "VCN\u3001\u5B50\u7F51\u540D\u79F0\u548C CIDR \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/subnets", JSON.stringify({
          compartmentId: c.compartmentOCID,
          vcnId: b.vcnId,
          displayName: b.displayName,
          cidrBlock: b.cidrBlock,
          routeTableId: b.routeTableId,
          securityListIds: b.securityListIds || [],
          dhcpOptionsId: b.dhcpOptionsId,
          prohibitPublicIpOnVnic: b.prohibitPublicIpOnVnic === true
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SUBNET_CREATE", JSON.parse(x.text).id, { cidrBlock: b.cidrBlock });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      const deleteNet = action.match(/^(vcns|subnets)\/(ocid1\.(?:vcn|subnet)\.[^/]+)$/);
      if (deleteNet && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u7F51\u7EDC\u8D44\u6E90\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const path = deleteNet[1] === "vcns" ? "/20160918/vcns/" : "/20160918/subnets/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(deleteNet[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, deleteNet[1] === "vcns" ? "VCN_DELETE" : "SUBNET_DELETE", deleteNet[2], {});
        return fjson({ ok: true }, 202);
      }
      if (action === "volumes" && req.method === "GET") {
        const [volumes, boots, attachments] = await Promise.all([
          listAll(c, "/20160918/volumes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/bootVolumes?compartmentId=" + encodeURIComponent(c.compartmentOCID)),
          listAll(c, "/20160918/volumeAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID))
        ]);
        return fjson({ volumes, bootVolumes: boots, attachments });
      }
      if (action === "reserved-ips" && req.method === "GET") {
        return fjson({ items: await listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID)) });
      }
      if (action === "reserved-ips" && req.method === "POST") {
        const b = await req.json();
        const x = await signedRequest(c, "POST", "/20160918/publicIps", JSON.stringify({
          compartmentId: c.compartmentOCID,
          lifetime: "RESERVED",
          displayName: String(b.displayName || "Ounerk-reserved")
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "RESERVED_IP_CREATE", item.id, { ip: item.ipAddress });
        return fjson({ item }, 201);
      }
      const rip = action.match(/^reserved-ips\/(ocid1\.publicip\.[^/]+)$/);
      if (rip && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u9884\u7559 IP \u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/publicIps/" + encodeURIComponent(rip[1]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_DELETE", rip[1], {});
        return fjson({ ok: true });
      }
      if (rip && req.method === "POST") {
        const b = await req.json();
        if (!b.privateIpId) return fjson({ error: "\u7F3A\u5C11\u76EE\u6807 privateIpId" }, 400);
        const x = await signedRequest(c, "PUT", "/20160918/publicIps/" + encodeURIComponent(rip[1]), JSON.stringify({ privateIpId: b.privateIpId }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "RESERVED_IP_ATTACH", rip[1], { privateIpId: b.privateIpId });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (action === "volume-attachments" && req.method === "POST") {
        const b = await req.json();
        if (!b.instanceId || !b.volumeId) return fjson({ error: "instanceId \u548C volumeId \u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/volumeAttachments", JSON.stringify({
          instanceId: b.instanceId,
          volumeId: b.volumeId,
          type: b.type || "iscsi",
          displayName: b.displayName || "Ounerk-volume"
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        const item = JSON.parse(x.text);
        await audit(env, "VOLUME_ATTACH", item.id, { instanceId: b.instanceId, volumeId: b.volumeId });
        return fjson({ item }, 202);
      }
      if (action === "volume-attachments" && req.method === "DELETE") {
        const aid = u.searchParams.get("attachmentId") || "";
        if (!aid.startsWith("ocid1.volumeattachment.")) return fjson({ error: "volume attachment OCID \u65E0\u6548" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/volumeAttachments/" + encodeURIComponent(aid));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VOLUME_DETACH", aid, {});
        return fjson({ ok: true }, 202);
      }
      const vm = action.match(/^(volumes|boot-volumes)\/(ocid1\.(?:volume|bootvolume)\.[^/]+)$/);
      if (vm && req.method === "PATCH") {
        const b = await req.json(), boot = vm[1] === "boot-volumes";
        const path = boot ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const body = {};
        if (Number(b.sizeInGBs) > 0) body.sizeInGBs = Number(b.sizeInGBs);
        if (Number(b.vpusPerGB) >= 0) body.vpusPerGB = Number(b.vpusPerGB);
        if (!Object.keys(body).length) return fjson({ error: "\u8BF7\u586B\u5199\u6269\u5BB9\u5BB9\u91CF\u6216 VPU" }, 400);
        const x = await signedRequest(c, "PUT", path + encodeURIComponent(vm[2]), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, boot ? "BOOT_VOLUME_UPDATE" : "VOLUME_UPDATE", vm[2], body);
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vm && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664\u5377\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const path = vm[1] === "boot-volumes" ? "/20160918/bootVolumes/" : "/20160918/volumes/";
        const x = await signedRequest(c, "DELETE", path + encodeURIComponent(vm[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, vm[1] === "boot-volumes" ? "BOOT_VOLUME_DELETE" : "VOLUME_DELETE", vm[2], {});
        return fjson({ ok: true }, 202);
      }
      const vnicRoute = action.match(/^instances\/(ocid1\.instance\.[^/]+)\/vnics(?:\/(ocid1\.vnicattachment\.[^/]+))?$/);
      if (vnicRoute && req.method === "GET" && !vnicRoute[2]) {
        const items = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&instanceId=" + encodeURIComponent(vnicRoute[1]));
        return fjson({ items });
      }
      if (vnicRoute && req.method === "POST" && !vnicRoute[2]) {
        const b = await req.json();
        if (!b.subnetId) return fjson({ error: "\u8BF7\u5148\u9009\u62E9\u5B50\u7F51" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/vnicAttachments", JSON.stringify({
          instanceId: vnicRoute[1],
          createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false, displayName: b.displayName || "Ounerk-VNIC" }
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_ATTACH", vnicRoute[1], { subnetId: b.subnetId });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      if (vnicRoute && req.method === "PATCH" && vnicRoute[2]) {
        const b = await req.json();
        if (!b.vnicId) return fjson({ error: "\u4FEE\u6539 VNIC \u9700\u8981 vnicId" }, 400);
        const body = {};
        if (b.displayName) body.displayName = b.displayName;
        if (b.hostnameLabel) body.hostnameLabel = b.hostnameLabel;
        if (b.skipSourceDestCheck !== void 0) body.skipSourceDestCheck = !!b.skipSourceDestCheck;
        const x = await signedRequest(c, "PUT", "/20160918/vnics/" + encodeURIComponent(b.vnicId), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_UPDATE", b.vnicId, body);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (vnicRoute && req.method === "DELETE" && vnicRoute[2]) {
        const x = await signedRequest(c, "DELETE", "/20160918/vnicAttachments/" + encodeURIComponent(vnicRoute[2]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "VNIC_DETACH", vnicRoute[2], {});
        return fjson({ ok: true }, 202);
      }
      const sec = action.match(/^security-lists\/(ocid1\.securitylist\.[^/]+)$/);
      if (sec && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) });
      }
      if (sec && req.method === "PATCH") {
        const b = await req.json();
        const current = await signedRequest(c, "GET", "/20160918/securityLists/" + encodeURIComponent(sec[1]));
        if (!current.response.ok) return fjson({ error: "\u8BFB\u53D6\u5B89\u5168\u5217\u8868\u5931\u8D25\uFF1A" + current.response.status }, 502);
        const old = JSON.parse(current.text);
        const body = {
          displayName: b.displayName || old.displayName,
          ingressSecurityRules: Array.isArray(b.ingressSecurityRules) ? b.ingressSecurityRules : old.ingressSecurityRules,
          egressSecurityRules: Array.isArray(b.egressSecurityRules) ? b.egressSecurityRules : old.egressSecurityRules
        };
        const x = await signedRequest(c, "PUT", "/20160918/securityLists/" + encodeURIComponent(sec[1]), JSON.stringify(body));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "SECURITY_LIST_UPDATE", sec[1], { ingress: body.ingressSecurityRules.length, egress: body.egressSecurityRules.length });
        return fjson({ item: JSON.parse(x.text) }, 202);
      }
      const userRoute = action.match(/^iam\/users\/(ocid1\.user\.[^/]+)$/);
      if (userRoute && req.method === "PATCH") {
        const b = await req.json();
        const x = await signedRequest(c, "PUT", "/20160918/users/" + encodeURIComponent(userRoute[1]), JSON.stringify({
          email: b.email,
          description: b.description,
          freeformTags: b.freeformTags
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_UPDATE", userRoute[1], { emailChanged: !!b.email });
        return fjson({ item: JSON.parse(x.text) });
      }
      if (userRoute && req.method === "DELETE") {
        if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664 IAM \u7528\u6237\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/users/" + encodeURIComponent(userRoute[1]), void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_DELETE", userRoute[1], {});
        return fjson({ ok: true }, 202);
      }
      const iid = action.match(/^instances\/(ocid1\.instance\.[^/]+)(?:\/(.*))?$/);
      if (iid) {
        const instanceId = decodeURIComponent(iid[1]), sub = iid[2] || "";
        if (!sub && req.method === "GET") {
          const x = await signedRequest(c, "GET", "/20160918/instances/" + encodeURIComponent(instanceId));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          return fjson({ item: JSON.parse(x.text) });
        }
        if (sub === "ips" && req.method === "GET") {
          const vnic = await getInstanceVnic(c, instanceId), v = vnic.vnic || vnic;
          const [privateIps, publicIps, ipv6] = await Promise.all([
            listAll(c, "/20160918/privateIps?vnicId=" + encodeURIComponent(v.id)),
            listAll(c, "/20160918/publicIps?scope=REGION&compartmentId=" + encodeURIComponent(c.compartmentOCID)),
            listAll(c, "/20160918/ipv6s?vnicId=" + encodeURIComponent(v.id))
          ]);
          return fjson({ vnic: v, privateIps, publicIps: publicIps.filter((x) => privateIps.some((p2) => p2.id === x.privateIpId)), ipv6 });
        }
        if (sub === "rename" && req.method === "PATCH") {
          const b = await req.json(), name = String(b.displayName || "").trim();
          if (!name) return fjson({ error: "\u5B9E\u4F8B\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify({ displayName: name.slice(0, 100) }));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RENAME", instanceId, { displayName: name });
          return fjson({ item: JSON.parse(x.text) });
        }
        if (sub === "action" && req.method === "POST") {
          const b = await req.json();
          if (!["START", "STOP", "SOFTRESET", "RESET"].includes(b.action)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u5B9E\u4F8B\u64CD\u4F5C" }, 400);
          const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(instanceId) + "?action=" + b.action, "{}");
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_" + b.action, instanceId, {});
          return fjson({ ok: true }, 202);
        }
        if (sub === "spec" && req.method === "PATCH") {
          const b = await req.json();
          const body = {};
          if (b.shape) body.shape = b.shape;
          if (b.ocpus || b.memoryInGBs) body.shapeConfig = { ocpus: Number(b.ocpus), memoryInGBs: Number(b.memoryInGBs) };
          if (!Object.keys(body).length) return fjson({ error: "\u8BF7\u586B\u5199\u76EE\u6807 Shape \u6216 CPU/\u5185\u5B58" }, 400);
          const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(instanceId), JSON.stringify(body));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_RESIZE", instanceId, body);
          return fjson({ ok: true, item: JSON.parse(x.text) }, 202);
        }
        if (sub === "terminate" && req.method === "POST") {
          const b = await req.json();
          if (b.confirm !== true) return fjson({ error: "\u7EC8\u6B62\u5B9E\u4F8B\u9700\u8981\u4E8C\u6B21\u786E\u8BA4" }, 400);
          const preserve = b.preserveBootVolume !== false;
          const x = await signedRequest(c, "DELETE", "/20160918/instances/" + encodeURIComponent(instanceId) + "?preserveBootVolume=" + String(preserve));
          if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
          await audit(env, "INSTANCE_TERMINATE", instanceId, { preserveBootVolume: preserve });
          return fjson({ ok: true }, 202);
        }
        if (sub === "change-ip" && req.method === "POST") {
          const b = await req.json();
          const r = await changeIPv4(env, c, instanceId, b.reservedIpId, b.cidrList);
          await audit(env, "INSTANCE_CHANGE_IPV4", instanceId, r);
          if (b.dnsRecord) {
            const token2 = await secretGet(env, "cloudflare.api_token");
            if (token2) await syncDnsFromWorker(token2, String(b.dnsRecord), r.ip, b.zoneId, !!b.proxied);
          }
          return fjson(r);
        }
        if (sub === "ipv6" && req.method === "POST") {
          const b = await req.json();
          const r = await changeIPv6(c, instanceId, b.enabled !== false);
          await audit(env, "INSTANCE_IPV6", instanceId, { enabled: b.enabled !== false, count: r.ipv6.length });
          return fjson(r);
        }
      }
      if (action === "quotas" && req.method === "GET") {
        const services = await listAll(c, "/20181025/services?compartmentId=" + encodeURIComponent(c.tenancyOCID), "limits").catch(() => []);
        const result = [];
        for (const s of services.slice(0, 12)) {
          const service = encodeURIComponent(s.name || "");
          const [defs, vals] = await Promise.all([
            listAll(c, "/20181025/limitDefinitions?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&serviceName=" + service, "limits").catch(() => []),
            listAll(c, "/20181025/limitValues?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&serviceName=" + service, "limits").catch(() => [])
          ]);
          const map = new Map(defs.map((d) => [d.name, d]));
          for (const v of vals) result.push({ service: s.name, name: v.name, description: map.get(v.name)?.description || "", value: v.value, availabilityDomain: v.availabilityDomain || "" });
        }
        return fjson({ items: result, services });
      }
      if (action === "tenant" && req.method === "GET") {
        const [tenant, regions, users] = await Promise.all([
          signedRequest(c, "GET", "/20160918/tenancies/" + encodeURIComponent(c.tenancyOCID), void 0, "identity"),
          signedRequest(c, "GET", "/20160918/regionSubscriptions?tenancyId=" + encodeURIComponent(c.tenancyOCID), void 0, "identity"),
          signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", void 0, "identity")
        ]);
        return fjson({
          tenancy: tenant.response.ok ? JSON.parse(tenant.text) : null,
          regions: regions.response.ok ? JSON.parse(regions.text) : [],
          users: users.response.ok ? JSON.parse(users.text) : []
        });
      }
      if (action === "iam/users" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/users?compartmentId=" + encodeURIComponent(c.tenancyOCID) + "&limit=100", void 0, "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "iam/users" && req.method === "POST") {
        const b = await req.json();
        if (!b.name || !b.email) return fjson({ error: "\u7528\u6237\u540D\u548C\u90AE\u7BB1\u5FC5\u586B" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/users", JSON.stringify({
          compartmentId: c.tenancyOCID,
          name: b.name,
          description: b.description || b.name,
          email: b.email
        }), "identity");
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        await audit(env, "IAM_USER_CREATE", null, { name: b.name, email: b.email });
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "serial-console" && req.method === "GET") {
        const x = await signedRequest(c, "GET", "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID), void 0);
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ items: JSON.parse(x.text) });
      }
      if (action === "serial-console" && req.method === "POST") {
        const b = await req.json();
        if (!b.publicKey) return fjson({ error: "\u521B\u5EFA\u4E32\u884C\u63A7\u5236\u53F0\u8FDE\u63A5\u9700\u8981 SSH \u516C\u94A5" }, 400);
        const x = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({
          compartmentId: c.compartmentOCID,
          instanceId: b.instanceId,
          publicKey: b.publicKey
        }));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ item: JSON.parse(x.text) }, 201);
      }
      if (action === "serial-console" && req.method === "DELETE") {
        const connectionId = u.searchParams.get("connectionId") || "";
        if (!connectionId) return fjson({ error: "\u7F3A\u5C11 connectionId" }, 400);
        const x = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(connectionId));
        if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
        return fjson({ ok: true });
      }
      return fjson({ error: "\u8D26\u53F7\u8D44\u6E90\u63A5\u53E3\u4E0D\u5B58\u5728" }, 404);
    }
    if (u.pathname === "/api/oci-cidrs" && req.method === "GET") {
      const region = u.searchParams.get("region") || "";
      const r = await fetch("https://docs.oracle.com/en-us/iaas/tools/public_ip_ranges.json", { cf: { cacheTtl: 3600, cacheEverything: true } });
      if (!r.ok) return fjson({ error: "\u83B7\u53D6 OCI \u5B98\u65B9 IP \u6BB5\u5931\u8D25\uFF1A" + r.status }, 502);
      const d = await r.json();
      const items = (d.regions || []).filter((x) => !region || x.region === region).flatMap((x) => (x.cidr ?? []).map((cidr) => ({ region: x.region, cidr: typeof cidr === "string" ? cidr : cidr.cidr })));
      return fjson({ items });
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM monitoring_rules ORDER BY created_at DESC").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/monitoring/rules" && req.method === "POST") {
      const b = await req.json();
      if (!await readAccount(env, String(b.accountId || ""))) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!["instance-health", "traffic-guard"].includes(b.ruleType)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u76D1\u63A7\u7C7B\u578B" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(id, b.accountId, b.ruleType, b.enabled === false ? 0 : 1, Number(b.threshold || 0), b.action || "notify", JSON.stringify(b.settings || {}), now, now).run();
      return fjson({ ok: true, id }, 201);
    }
    const mr = u.pathname.match(/^\/api\/monitoring\/rules\/([a-f0-9]+)$/);
    if (mr && req.method === "PATCH") {
      const b = await req.json();
      await env.DB.prepare("UPDATE monitoring_rules SET enabled=COALESCE(?,enabled),threshold=COALESCE(?,threshold),action=COALESCE(?,action),settings_json=COALESCE(?,settings_json),updated_at=? WHERE id=?").bind(b.enabled === void 0 ? null : b.enabled ? 1 : 0, b.threshold === void 0 ? null : Number(b.threshold), b.action || null, b.settings === void 0 ? null : JSON.stringify(b.settings), nowSec(), mr[1]).run();
      return fjson({ ok: true });
    }
    if (mr && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM monitoring_rules WHERE id=?").bind(mr[1]).run();
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/domains" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM domain_monitors ORDER BY domain").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/domains" && req.method === "POST") {
      const b = await req.json(), domain = String(b.domain || "").trim().toLowerCase();
      if (!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/.test(domain)) return fjson({ error: "\u57DF\u540D\u683C\u5F0F\u65E0\u6548" }, 400);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO domain_monitors(id,domain,enabled,created_at,updated_at) VALUES(?,?,?,?,?) ON CONFLICT(domain) DO UPDATE SET enabled=1,updated_at=excluded.updated_at").bind(id, domain, 1, now, now).run();
      return fjson({ ok: true, id });
    }
    const dm = u.pathname.match(/^\/api\/domains\/([a-f0-9]+)$/);
    if (dm && req.method === "PATCH") {
      const b = await req.json();
      await env.DB.prepare("UPDATE domain_monitors SET enabled=?,updated_at=? WHERE id=?").bind(b.enabled ? 1 : 0, nowSec(), dm[1]).run();
      return fjson({ ok: true });
    }
    if (dm && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM domain_monitors WHERE id=?").bind(dm[1]).run();
      return fjson({ ok: true });
    }
    const traffic = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/traffic$/);
    if (traffic && req.method === "POST") {
      const c = await readAccount(env, traffic[1]);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const b = await req.json(), start = new Date(b.start || Date.now() - 7 * 864e5), end = new Date(b.end || Date.now());
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return fjson({ error: "\u65F6\u95F4\u8303\u56F4\u65E0\u6548" }, 400);
      const attachments = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID));
      const vnicIds = attachments.map((x) => x.vnicId).filter(Boolean);
      const rows = [];
      for (const vnicId of vnicIds.slice(0, 100)) {
        const queries = ["VnicFromNetworkBytes", "VnicToNetworkBytes"];
        const values = [];
        for (const metric of queries) {
          const query = metric + '[1h]{resourceId = "' + vnicId + '"}.sum()';
          const x = await signedRequest(c, "POST", "/20180401/metrics/actions/summarizeMetricsData", JSON.stringify({
            compartmentId: c.compartmentOCID,
            summarizeMetricsDataDetails: { namespace: "oci_vcn", query, startTime: start.toISOString(), endTime: end.toISOString() }
          }), "monitoring");
          if (!x.response.ok) throw new Error("OCI Monitoring " + x.response.status + ": " + x.text.slice(0, 400));
          const points = JSON.parse(x.text);
          values.push((points || []).reduce((sum, item) => sum + (item.aggregatedDatapoints || []).reduce((a, p2) => a + Number(p2.value || 0), 0), 0));
        }
        rows.push({ vnicId, inboundBytes: values[0] || 0, outboundBytes: values[1] || 0, totalBytes: (values[0] || 0) + (values[1] || 0) });
      }
      return fjson({ start: start.toISOString(), end: end.toISOString(), items: rows, totalBytes: rows.reduce((a, x) => a + x.totalBytes, 0) });
    }
    const cost = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/cost$/);
    if (cost && req.method === "POST") {
      const c = await readAccount(env, cost[1]);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const b = await req.json();
      const start = /* @__PURE__ */ new Date(b.startDate + "T00:00:00Z"), end = /* @__PURE__ */ new Date(b.endDate + "T00:00:00Z");
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return fjson({ error: "\u65E5\u671F\u8303\u56F4\u65E0\u6548" }, 400);
      end.setUTCDate(end.getUTCDate() + 1);
      const body = { tenantId: c.tenancyOCID, timeUsageStarted: start.toISOString(), timeUsageEnded: end.toISOString(), granularity: b.granularity || "DAILY", queryType: "COST", groupBy: ["service", "skuName"], isAggregateByTime: false };
      const x = await signedRequest(c, "POST", "/20200107/usage", JSON.stringify(body), "usageapi");
      if (!x.response.ok) return fjson({ error: "OCI Usage " + x.response.status + ": " + x.text.slice(0, 700) }, 502);
      return fjson({ result: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/namespace" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const x = await signedRequest(c, "GET", "/n/", void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI Object Storage " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ namespace: x.text.replace(/"/g, "").trim() });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "";
      if (!ns) return fjson({ error: "\u7F3A\u5C11 Object Storage namespace" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b?compartmentId=" + encodeURIComponent(c.compartmentOCID), void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "POST") {
      const b = await req.json(), c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!b.namespace || !b.name) return fjson({ error: "namespace \u548C Bucket \u540D\u79F0\u5FC5\u586B" }, 400);
      const x = await signedRequest(c, "POST", "/n/" + encodeURIComponent(b.namespace) + "/b", JSON.stringify({
        compartmentId: c.compartmentOCID,
        name: b.name,
        publicAccessType: b.publicAccessType || "NoPublicAccess",
        storageTier: b.storageTier || "Standard",
        versioning: b.versioning || "Disabled"
      }), "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_CREATE", b.name, { namespace: b.namespace });
      return fjson({ ok: true, item: x.text ? JSON.parse(x.text) : null }, 201);
    }
    if (u.pathname === "/api/object-storage/buckets" && req.method === "DELETE") {
      if (u.searchParams.get("confirm") !== "true") return fjson({ error: "\u5220\u9664 Bucket \u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "\u7F3A\u5C11 namespace \u6216 bucket" }, 400);
      const x = await signedRequest(c, "DELETE", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket), void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await audit(env, "BUCKET_DELETE", bucket, { namespace: ns });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/object-storage/objects" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "";
      if (!ns || !bucket) return fjson({ error: "\u7F3A\u5C11 namespace \u6216 bucket" }, 400);
      const x = await signedRequest(c, "GET", "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o?limit=100", void 0, "objectstorage");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      return fjson({ items: JSON.parse(x.text) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "PUT") {
      const b = await req.json(), c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!b.namespace || !b.bucket || !b.objectName || typeof b.dataBase64 !== "string") return fjson({ error: "namespace\u3001bucket\u3001objectName \u548C dataBase64 \u5FC5\u586B" }, 400);
      const bytes = b64d(b.dataBase64);
      if (bytes.length > 4 * 1024 * 1024) return fjson({ error: "\u5355\u6B21\u4E0A\u4F20\u9650\u5236 4 MB\uFF0C\u8BF7\u5206\u7247\u4E0A\u4F20\u5927\u6587\u4EF6" }, 413);
      const path = "/n/" + encodeURIComponent(b.namespace) + "/b/" + encodeURIComponent(b.bucket) + "/o/" + encodeURIComponent(b.objectName);
      const x = await signedBinaryRequest(c, "PUT", path, bytes, "objectstorage", b.contentType || "application/octet-stream");
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_UPLOAD", String(b.objectName), { bucket: b.bucket, size: bytes.length });
      return fjson({ ok: true, size: bytes.length }, 201);
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "GET") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "\u7F3A\u5C11 namespace\u3001bucket \u6216 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "GET", path);
      if (x.bytes.length > 4 * 1024 * 1024) return fjson({ error: "\u5355\u6B21\u4E0B\u8F7D\u9650\u5236 4 MB\uFF0C\u8BF7\u4F7F\u7528\u5BF9\u8C61\u5B58\u50A8\u5BA2\u6237\u7AEF\u4E0B\u8F7D\u5927\u6587\u4EF6" }, 413);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      return fjson({ objectName: name, contentType: x.response.headers.get("content-type") || "application/octet-stream", dataBase64: b64e(x.bytes) });
    }
    if (u.pathname === "/api/object-storage/object" && req.method === "DELETE") {
      const id = u.searchParams.get("accountId") || "", c = await readAccount(env, id);
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const ns = u.searchParams.get("namespace") || "", bucket = u.searchParams.get("bucket") || "", name = u.searchParams.get("objectName") || "";
      if (!ns || !bucket || !name) return fjson({ error: "\u7F3A\u5C11 namespace\u3001bucket \u6216 objectName" }, 400);
      const path = "/n/" + encodeURIComponent(ns) + "/b/" + encodeURIComponent(bucket) + "/o/" + encodeURIComponent(name);
      const x = await signedBinaryRequest(c, "DELETE", path);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + td.decode(x.bytes).slice(0, 500) }, 502);
      await audit(env, "OBJECT_DELETE", name, { bucket });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/system/totp" && req.method === "GET") {
      return fjson({ enabled: await isTotpEnabled(env), pending: !!await secretGet(env, "totp.pending") });
    }
    if (u.pathname === "/api/system/totp/generate" && req.method === "POST") {
      const secret = base32Encode(crypto.getRandomValues(new Uint8Array(20)));
      await secretPut(env, "totp.pending", secret);
      const uri = "otpauth://totp/Ounerk?secret=" + secret + "&issuer=Ounerk&algorithm=SHA1&digits=6&period=30";
      return fjson({ secret, otpauthUrl: uri });
    }
    if (u.pathname === "/api/system/totp/enable" && req.method === "POST") {
      const b = await req.json();
      if (!await verifyTotp(env, String(b.code || ""), true)) return fjson({ error: "\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" }, 400);
      const secret = await secretGet(env, "totp.pending");
      if (!secret) return fjson({ error: "\u8BF7\u5148\u751F\u6210 TOTP \u5BC6\u94A5" }, 400);
      await secretPut(env, "totp.active", secret);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key='totp.pending'").run();
      return fjson({ ok: true, enabled: true });
    }
    if (u.pathname === "/api/system/totp/disable" && req.method === "POST") {
      const b = await req.json();
      if (!await verifyTotp(env, String(b.code || ""))) return fjson({ error: "\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" }, 400);
      await env.DB.prepare("DELETE FROM system_secrets WHERE key IN ('totp.active','totp.pending')").run();
      return fjson({ ok: true, enabled: false });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "GET") {
      const keys = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      const items = {};
      for (const k of keys) items[k] = !!await secretGet(env, k);
      return fjson({ items });
    }
    if (u.pathname === "/api/system/secrets" && req.method === "PUT") {
      const b = await req.json();
      const allowed = ["telegram.bot_token", "telegram.chat_id", "cloudflare.api_token"];
      for (const k of allowed) if (typeof b[k] === "string" && b[k].trim()) await secretPut(env, k, b[k].trim());
      await audit(env, "SYSTEM_SECRET_UPDATE", null, { keys: allowed.filter((k) => !!b[k]) });
      return fjson({ ok: true });
    }
    if (u.pathname === "/api/notifications/test" && req.method === "POST") {
      const sent = await notifyTelegram(env, "Ounerk \u901A\u77E5\u6D4B\u8BD5\u6210\u529F");
      if (!sent) return fjson({ error: "\u8BF7\u5148\u914D\u7F6E Telegram Bot Token \u548C Chat ID" }, 400);
      return fjson({ ok: true });
    }
    if (u.pathname.startsWith("/api/dns/")) return await handleDns(env, req, u);
    if (u.pathname === "/api/tasks" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT id,account_id,task_type,status,name,target_count,success_count,attempt_count,interval_sec,next_run_at,last_message,last_error,created_at,updated_at FROM tasks ORDER BY created_at DESC LIMIT 200").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/tasks" && req.method === "POST") {
      const b = await req.json();
      const id = hexid(), accountId = String(b.accountId || "");
      if (!await readAccount(env, accountId)) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
      if (!["launch", "change-ip", "resize", "change-ipv6"].includes(b.taskType)) return fjson({ error: "\u4E0D\u652F\u6301\u7684\u4EFB\u52A1\u7C7B\u578B" }, 400);
      const taskPayload = { ...b.payload || {} };
      if (taskPayload.dayGap && !/^(?:[0-9]|1[0-9]|2[0-3])-(?:[1-9]|1[0-9]|2[0-4])$/.test(String(taskPayload.dayGap))) return fjson({ error: "\u6BCF\u65E5\u5F00\u673A\u65F6\u6BB5\u683C\u5F0F\u65E0\u6548\uFF0C\u5E94\u4E3A 1-8 \u6216\u7559\u7A7A" }, 400);
      const payload = JSON.stringify(await sealLaunchPayload(env, taskPayload));
      const interval = Math.max(30, Math.min(3600, Number(b.intervalSec) || 60));
      await env.DB.prepare("INSERT INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,interval_sec,next_run_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(id, accountId, b.taskType, "running", String(b.name || b.taskType), payload, Math.min(100, Math.max(1, Number(b.targetCount) || 1)), interval, nowSec(), nowSec(), nowSec()).run();
      await writeTaskLog(env, id, accountId, "info", "\u4EFB\u52A1\u5DF2\u521B\u5EFA");
      return fjson({ ok: true, id }, 201);
    }
    const tm = u.pathname.match(/^\/api\/tasks\/([a-f0-9]+)(?:\/(run))?$/);
    if (tm) {
      const id = tm[1];
      if (tm[2] === "run" && req.method === "POST") {
        await env.DB.prepare("UPDATE tasks SET next_run_at=?,status='running',updated_at=? WHERE id=?").bind(nowSec(), nowSec(), id).run();
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "PATCH") {
        const b = await req.json();
        await env.DB.prepare("UPDATE tasks SET status=COALESCE(?,status),interval_sec=COALESCE(?,interval_sec),updated_at=? WHERE id=?").bind(b.status || null, b.intervalSec ? Math.max(30, Number(b.intervalSec)) : null, nowSec(), id).run();
        return fjson({ ok: true });
      }
      if (!tm[2] && req.method === "DELETE") {
        await env.DB.prepare("DELETE FROM tasks WHERE id=?").bind(id).run();
        return fjson({ ok: true });
      }
    }
    if (u.pathname === "/api/task-logs" && req.method === "GET") {
      const id = u.searchParams.get("taskId");
      const r = id ? await env.DB.prepare("SELECT * FROM task_logs WHERE task_id=? ORDER BY id DESC LIMIT 200").bind(id).all() : await env.DB.prepare("SELECT * FROM task_logs ORDER BY id DESC LIMIT 200").all();
      return fjson({ items: r.results || [] });
    }
    if (u.pathname === "/api/backup/export" && req.method === "GET") {
      const [accounts, system, rules, monitors, tasks, logs, auditRows] = await Promise.all([
        env.DB.prepare("SELECT * FROM oci_accounts").all(),
        env.DB.prepare("SELECT * FROM system_secrets").all(),
        env.DB.prepare("SELECT * FROM monitoring_rules").all(),
        env.DB.prepare("SELECT * FROM domain_monitors").all(),
        env.DB.prepare("SELECT * FROM tasks").all(),
        env.DB.prepare("SELECT * FROM task_logs ORDER BY id DESC LIMIT 1000").all(),
        env.DB.prepare("SELECT * FROM audit_logs ORDER BY id DESC LIMIT 2000").all()
      ]);
      return fjson({ format: "ounerk-backup-v1", exportedAt: (/* @__PURE__ */ new Date()).toISOString(), accounts: accounts.results || [], systemSecrets: system.results || [], monitoringRules: rules.results || [], domainMonitors: monitors.results || [], tasks: tasks.results || [], taskLogs: logs.results || [], auditLogs: auditRows.results || [] });
    }
    if (u.pathname === "/api/backup/import" && req.method === "POST") {
      const b = await req.json();
      if (b.format !== "ounerk-backup-v1" || !Array.isArray(b.accounts) || !Array.isArray(b.systemSecrets)) return fjson({ error: "\u5907\u4EFD\u6587\u4EF6\u683C\u5F0F\u4E0D\u6B63\u786E" }, 400);
      for (const x of b.accounts) {
        if (!x.id || !x.private_key_ciphertext || !x.private_key_iv) continue;
        await env.DB.prepare("INSERT OR REPLACE INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.name, x.tenancy_ocid, x.user_ocid, x.fingerprint, x.region, x.compartment_ocid, x.private_key_ciphertext, x.private_key_iv, x.status || "unknown", x.created_at || nowSec(), nowSec()).run();
      }
      for (const x of b.systemSecrets) if (x.key && x.ciphertext && x.iv)
        await env.DB.prepare("INSERT OR REPLACE INTO system_secrets(key,ciphertext,iv,updated_at) VALUES(?,?,?,?)").bind(x.key, x.ciphertext, x.iv, nowSec()).run();
      for (const x of b.monitoringRules || []) if (x.id && x.account_id)
        await env.DB.prepare("INSERT OR REPLACE INTO monitoring_rules(id,account_id,rule_type,enabled,threshold,action,settings_json,last_triggered_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.account_id, x.rule_type, x.enabled, x.threshold, x.action, x.settings_json || "{}", x.last_triggered_at, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.domainMonitors || []) if (x.id && x.domain)
        await env.DB.prepare("INSERT OR REPLACE INTO domain_monitors(id,domain,enabled,last_checked_at,domain_expiry,certificate_expiry,notified_days_json,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.domain, x.enabled, x.last_checked_at, x.domain_expiry, x.certificate_expiry, x.notified_days_json || "[]", x.last_error, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.tasks || []) if (x.id && x.account_id && x.payload_json)
        await env.DB.prepare("INSERT OR REPLACE INTO tasks(id,account_id,task_type,status,name,payload_json,target_count,success_count,attempt_count,interval_sec,next_run_at,locked_until,last_message,last_error,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(x.id, x.account_id, x.task_type, x.status, x.name, x.payload_json, x.target_count, x.success_count, x.attempt_count, x.interval_sec, x.next_run_at, x.locked_until, x.last_message, x.last_error, x.created_at || nowSec(), nowSec()).run();
      for (const x of b.taskLogs || []) if (x.task_id && x.level && x.message)
        await env.DB.prepare("INSERT OR IGNORE INTO task_logs(id,task_id,account_id,level,message,detail,created_at) VALUES(?,?,?,?,?,?,?)").bind(x.id, x.task_id, x.account_id, x.level, x.message, x.detail, x.created_at || nowSec()).run();
      for (const x of b.auditLogs || []) if (x.action)
        await env.DB.prepare("INSERT OR IGNORE INTO audit_logs(id,action,resource_id,detail,created_at) VALUES(?,?,?,?,?)").bind(x.id, x.action, x.resource_id, x.detail, x.created_at || nowSec()).run();
      await audit(env, "BACKUP_IMPORT", null, { accounts: b.accounts.length, secrets: b.systemSecrets.length });
      return fjson({ ok: true, importedAccounts: b.accounts.length });
    }
  } catch (e) {
    return fjson({ error: errText(e) }, 400);
  }
  return null;
}
__name(handleOciFeatures, "handleOciFeatures");
async function syncDnsFromWorker(token2, record, ip, zoneId, proxied = false) {
  const base = "https://api.cloudflare.com/client/v4";
  let zid = zoneId;
  if (!zid) {
    const zones = await fetch(base + "/zones?per_page=100", { headers: { authorization: "Bearer " + token2 } });
    const zd = await zones.json();
    const z = (zd.result || []).filter((x) => record === x.name || record.endsWith("." + x.name)).sort((a, b) => b.name.length - a.name.length)[0];
    if (!z) throw new Error("\u627E\u4E0D\u5230\u57DF\u540D\u6240\u5C5E Cloudflare Zone");
    zid = z.id;
  }
  const type = ip.includes(":") ? "AAAA" : "A";
  const headers = { authorization: "Bearer " + token2, "content-type": "application/json" };
  const query = await fetch(base + "/zones/" + zid + "/dns_records?type=" + type + "&name=" + encodeURIComponent(record), { headers });
  const qd = await query.json();
  const old = qd.result?.[0];
  const body = { type, name: record, content: ip, ttl: 1, proxied };
  const r = await fetch(base + "/zones/" + zid + "/dns_records" + (old ? "/" + old.id : ""), {
    method: old ? "PUT" : "POST",
    headers,
    body: JSON.stringify(body)
  });
  const d = await r.json();
  if (!r.ok || d.success === false) throw new Error(d.errors?.[0]?.message || "Cloudflare DNS \u66F4\u65B0\u5931\u8D25");
  return d.result;
}
__name(syncDnsFromWorker, "syncDnsFromWorker");
async function checkDomainMonitors(env) {
  const due = await env.DB.prepare("SELECT * FROM domain_monitors WHERE enabled=1 AND (last_checked_at IS NULL OR last_checked_at<?) LIMIT 20").bind(nowSec() - 86400).all();
  for (const d of due.results || []) {
    try {
      const rdap = await fetch("https://rdap.org/domain/" + encodeURIComponent(d.domain), { headers: { accept: "application/rdap+json, application/json" } });
      let domainExpiry = "";
      if (rdap.ok) {
        const data = await rdap.json();
        const event = (data.events || []).find((x) => /expiration/i.test(x.eventAction || ""));
        if (event?.eventDate) domainExpiry = event.eventDate;
      }
      let certificateExpiry = "";
      const cert = await fetch("https://crt.sh/?q=%25." + encodeURIComponent(d.domain) + "&output=json");
      if (cert.ok) {
        const rows = await cert.json();
        const dates = rows.map((x) => x.not_after).filter(Boolean).sort();
        certificateExpiry = dates[0] || "";
      }
      const notified = new Set(JSON.parse(d.notified_days_json || "[]"));
      const dueDates = [30, 14, 7, 1, 0];
      for (const [label, value] of [["\u57DF\u540D", domainExpiry], ["SSL \u8BC1\u4E66", certificateExpiry]]) {
        if (!value) continue;
        const days = Math.ceil((new Date(value).getTime() - Date.now()) / 864e5);
        for (const n of dueDates) {
          const key2 = (label === "\u57DF\u540D" ? 100 : 200) + n;
          if (days <= n && days >= 0 && !notified.has(key2)) {
            await notifyTelegram(env, "Ounerk \u5230\u671F\u63D0\u9192\uFF1A" + d.domain + " \u7684" + label + "\u5C06\u5728 " + days + " \u5929\u540E\u5230\u671F\u3002");
            notified.add(key2);
          }
        }
      }
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,domain_expiry=?,certificate_expiry=?,notified_days_json=?,last_error=NULL,updated_at=? WHERE id=?").bind(nowSec(), domainExpiry || null, certificateExpiry || null, JSON.stringify([...notified]), nowSec(), d.id).run();
    } catch (e) {
      await env.DB.prepare("UPDATE domain_monitors SET last_checked_at=?,last_error=?,updated_at=? WHERE id=?").bind(nowSec(), errText(e), nowSec(), d.id).run();
    }
  }
}
__name(checkDomainMonitors, "checkDomainMonitors");
async function runMonitoringRules(env) {
  const rules = await env.DB.prepare("SELECT * FROM monitoring_rules WHERE enabled=1 AND (last_triggered_at IS NULL OR last_triggered_at<?)").bind(nowSec() - 300).all();
  for (const rule of rules.results || []) {
    try {
      const c = await readAccount(env, rule.account_id);
      if (!c) continue;
      const settings = JSON.parse(rule.settings_json || "{}");
      if (rule.rule_type === "instance-health") {
        const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
        const previous = settings.states || {};
        const next = {};
        for (const inst of instances) {
          const id = inst.id, state = String(inst.lifecycleState || "");
          next[id] = state;
          if (previous[id] === "RUNNING" && state !== "RUNNING") {
            await notifyTelegram(env, "Ounerk \u5B9E\u4F8B\u505C\u673A\u63D0\u9192\uFF1A" + (inst.displayName || id) + " \u5F53\u524D\u72B6\u6001 " + state).catch(() => false);
            if (rule.action === "restart" && state === "STOPPED") {
              const x = await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(id) + "?action=START", "{}");
              await writeTaskLog(env, null, rule.account_id, x.response.ok ? "success" : "error", "\u505C\u673A\u4FDD\u6D3B " + id + "\uFF1A" + x.response.status);
            }
          }
        }
        await env.DB.prepare("UPDATE monitoring_rules SET settings_json=?,last_triggered_at=?,updated_at=? WHERE id=?").bind(JSON.stringify({ ...settings, states: next }), nowSec(), nowSec(), rule.id).run();
      } else if (rule.rule_type === "traffic-guard" && Number(rule.threshold) > 0) {
        const attachments = await listAll(c, "/20160918/vnicAttachments?compartmentId=" + encodeURIComponent(c.compartmentOCID));
        const start = new Date(Date.UTC((/* @__PURE__ */ new Date()).getUTCFullYear(), (/* @__PURE__ */ new Date()).getUTCMonth(), 1));
        const end = /* @__PURE__ */ new Date();
        let total = 0;
        for (const a of attachments.slice(0, 80)) {
          if (!a.vnicId) continue;
          for (const metric of ["VnicFromNetworkBytes", "VnicToNetworkBytes"]) {
            const query = metric + '[1d]{resourceId = "' + a.vnicId + '"}.sum()';
            const x = await signedRequest(c, "POST", "/20180401/metrics/actions/summarizeMetricsData", JSON.stringify({
              compartmentId: c.compartmentOCID,
              summarizeMetricsDataDetails: { namespace: "oci_vcn", query, startTime: start.toISOString(), endTime: end.toISOString() }
            }), "monitoring");
            if (x.response.ok) {
              const rows = JSON.parse(x.text);
              total += (rows || []).reduce((n, row) => n + (row.aggregatedDatapoints || []).reduce((a2, p2) => a2 + Number(p2.value || 0), 0), 0);
            }
          }
        }
        const gb = total / 1e9;
        if (gb >= Number(rule.threshold)) {
          if (rule.action === "shutdown") {
            const instances = await listAll(c, "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID));
            for (const inst of instances.filter((x) => x.lifecycleState === "RUNNING")) {
              await signedRequest(c, "POST", "/20160918/instances/" + encodeURIComponent(inst.id) + "?action=STOP", "{}");
            }
            await notifyTelegram(env, "Ounerk \u6D41\u91CF\u5B88\u62A4\uFF1A\u8D26\u53F7 " + c.name + " \u672C\u6708\u6D41\u91CF\u7EA6 " + gb.toFixed(1) + " GB\uFF0C\u5DF2\u63D0\u4EA4\u505C\u6B62\u8FD0\u884C\u5B9E\u4F8B\u8BF7\u6C42\u3002").catch(() => false);
            await env.DB.prepare("UPDATE monitoring_rules SET enabled=0,last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
          } else {
            await notifyTelegram(env, "Ounerk \u6D41\u91CF\u63D0\u9192\uFF1A\u8D26\u53F7 " + c.name + " \u672C\u6708\u6D41\u91CF\u7EA6 " + gb.toFixed(1) + " GB\uFF0C\u5DF2\u8FBE\u5230\u9608\u503C " + rule.threshold + " GB\u3002").catch(() => false);
          }
        }
      }
      await env.DB.prepare("UPDATE monitoring_rules SET last_triggered_at=?,updated_at=? WHERE id=?").bind(nowSec(), nowSec(), rule.id).run();
    } catch (e) {
      await writeTaskLog(env, null, rule.account_id, "error", "\u76D1\u63A7\u4EFB\u52A1\u5931\u8D25\uFF1A" + errText(e));
    }
  }
}
__name(runMonitoringRules, "runMonitoringRules");
async function scheduledOciTasks(env) {
  const due = await env.DB.prepare("SELECT id,account_id,task_type,payload_json,attempt_count,interval_sec,target_count,success_count FROM tasks WHERE status='running' AND next_run_at<=? AND (locked_until IS NULL OR locked_until<?) ORDER BY next_run_at LIMIT 5").bind(nowSec(), nowSec()).all();
  for (const task of due.results || []) {
    try {
      const schedule = JSON.parse(task.payload_json || "{}").dayGap;
      const match = typeof schedule === "string" ? /^(\d{1,2})-(\d{1,2})$/.exec(schedule) : null;
      if (match) {
        const startHour = Number(match[1]), endHour = Number(match[2]);
        const now = /* @__PURE__ */ new Date();
        const hour = now.getUTCHours() + now.getUTCMinutes() / 60;
        if (hour < startHour || hour >= endHour) {
          const next = new Date(now);
          if (hour >= endHour) next.setUTCDate(next.getUTCDate() + 1);
          next.setUTCHours(startHour, 0, 0, 0);
          await env.DB.prepare("UPDATE tasks SET next_run_at=?,updated_at=? WHERE id=?").bind(Math.floor(next.getTime() / 1e3), nowSec(), task.id).run();
          continue;
        }
      }
    } catch {
    }
    const lock = await env.DB.prepare("UPDATE tasks SET locked_until=?,updated_at=? WHERE id=? AND (locked_until IS NULL OR locked_until<?)").bind(nowSec() + 110, nowSec(), task.id, nowSec()).run();
    if (!lock.meta.changes) continue;
    try {
      const c = await readAccount(env, task.account_id);
      if (!c) throw new Error("OCI \u8D26\u53F7\u914D\u7F6E\u4E0D\u5B58\u5728");
      const p2 = JSON.parse(task.payload_json || "{}");
      let result = null;
      if (task.task_type === "launch") {
        const body = await buildLaunchBody(env, c, p2, "Ounerk-" + task.id.slice(0, 6));
        const x = await signedRequest(c, "POST", "/20160918/instances", JSON.stringify(body));
        if (!x.response.ok) {
          let detail = x.text;
          try {
            const parsed = JSON.parse(x.text);
            detail = parsed.message ? parsed.message + " [" + (parsed.code || "OCI") + "]" : x.text;
          } catch {
          }
          throw new Error("OCI " + x.response.status + ": " + detail.slice(0, 500));
        }
        result = JSON.parse(x.text);
      } else if (task.task_type === "change-ip") {
        result = await changeIPv4(env, c, p2.instanceId, p2.reservedIpId, p2.cidrList);
        if (p2.dnsRecord) {
          const token2 = await secretGet(env, "cloudflare.api_token");
          if (token2) await syncDnsFromWorker(token2, p2.dnsRecord, result.ip, p2.zoneId, !!p2.proxied);
        }
      } else if (task.task_type === "change-ipv6") {
        result = await changeIPv6(c, p2.instanceId, p2.enabled !== false);
      } else if (task.task_type === "resize") {
        const body = {};
        if (p2.shape) body.shape = p2.shape;
        if (p2.ocpus || p2.memoryInGBs) body.shapeConfig = { ocpus: Number(p2.ocpus), memoryInGBs: Number(p2.memoryInGBs) };
        const x = await signedRequest(c, "PUT", "/20160918/instances/" + encodeURIComponent(p2.instanceId), JSON.stringify(body));
        if (!x.response.ok) {
          let detail = x.text;
          try {
            const parsed = JSON.parse(x.text);
            detail = parsed.message ? parsed.message + " [" + (parsed.code || "OCI") + "]" : x.text;
          } catch {
          }
          throw new Error("OCI " + x.response.status + ": " + detail.slice(0, 500));
        }
        result = JSON.parse(x.text);
      }
      const count = Number(task.success_count || 0) + 1;
      await writeTaskLog(env, task.id, task.account_id, "success", "\u4EFB\u52A1\u6267\u884C\u6210\u529F", JSON.stringify(result));
      if (task.task_type === "launch") await notifyTelegram(env, "Ounerk \u5F00\u673A\u6210\u529F\uFF1A" + (result?.displayName || "") + "\uFF08" + (result?.shape || "") + "\uFF09").catch(() => false);
      if (task.task_type === "change-ip" && result?.ip) await notifyTelegram(env, "Ounerk \u6362 IP \u6210\u529F\uFF1A" + result.ip).catch(() => false);
      if (count >= Number(task.target_count || 1)) {
        await env.DB.prepare("UPDATE tasks SET status='completed',success_count=?,last_message=?,last_error=NULL,locked_until=NULL,updated_at=? WHERE id=?").bind(count, "\u4EFB\u52A1\u5B8C\u6210", nowSec(), task.id).run();
        await notifyTelegram(env, "Ounerk \u4EFB\u52A1\u5B8C\u6210\uFF1A" + task.task_type + "\uFF08" + task.id + "\uFF09").catch(() => false);
      } else {
        await env.DB.prepare("UPDATE tasks SET success_count=?,attempt_count=attempt_count+1,next_run_at=?,locked_until=NULL,last_message=?,last_error=NULL,updated_at=? WHERE id=?").bind(count, nowSec() + Number(task.interval_sec || 60), "\u672C\u8F6E\u6210\u529F", nowSec(), task.id).run();
      }
    } catch (e) {
      const message = errText(e);
      const attempts = Number(task.attempt_count || 0) + 1;
      const interval = Math.max(30, Number(task.interval_sec || 60));
      const capacity = /capacity|outofhost|insufficientcapacity|out of host/i.test(message);
      const throttled = /TooManyRequests|\b429\b|rate/i.test(message);
      const permanent = /NotAuthorized|NotAuthenticated|InvalidParameter|LimitExceeded|QuotaExceeded|InvalidKey|CannotParse|\b400\b.*Invalid/i.test(message) && !capacity;
      const backoff = capacity ? interval : Math.min(throttled ? 1800 : 600, interval * Math.pow(2, Math.min(attempts - 1, 4)));
      await writeTaskLog(env, task.id, task.account_id, capacity ? "warn" : "error", message);
      await env.DB.prepare("UPDATE tasks SET status=?,attempt_count=?,next_run_at=?,locked_until=NULL,last_error=?,last_message=?,updated_at=? WHERE id=?").bind(permanent ? "failed" : "running", attempts, nowSec() + backoff, message, capacity ? "\u5BB9\u91CF\u4E0D\u8DB3\uFF0C\u7A0D\u540E\u81EA\u52A8\u91CD\u8BD5" : "\u6267\u884C\u5931\u8D25\uFF0C\u7A0D\u540E\u91CD\u8BD5", nowSec(), task.id).run();
      if (permanent) await notifyTelegram(env, "Ounerk \u4EFB\u52A1\u5931\u8D25\uFF1A" + message).catch(() => false);
    }
  }
  await runMonitoringRules(env).catch(() => false);
  await checkDomainMonitors(env).catch(() => false);
}
__name(scheduledOciTasks, "scheduledOciTasks");

// src/keys.ts
var b64e2 = /* @__PURE__ */ __name((u) => {
  let s = "";
  for (const n of u) s += String.fromCharCode(n);
  return btoa(s);
}, "b64e");
var b64d2 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "b64d");
var te2 = new TextEncoder();
function pemWrap(label, der3, cols = 64) {
  const re = new RegExp("(.{" + cols + "})", "g");
  return "-----BEGIN " + label + "-----\n" + b64e2(der3).replace(re, "$1\n").replace(/\n$/, "") + "\n-----END " + label + "-----\n";
}
__name(pemWrap, "pemWrap");
function concat(parts) {
  const o = new Uint8Array(parts.reduce((n, p2) => n + p2.length, 0));
  let at = 0;
  for (const p2 of parts) {
    o.set(p2, at);
    at += p2.length;
  }
  return o;
}
__name(concat, "concat");
var u32 = /* @__PURE__ */ __name((n) => {
  const o = new Uint8Array(4);
  new DataView(o.buffer).setUint32(0, n);
  return o;
}, "u32");
var sshString = /* @__PURE__ */ __name((b) => concat([u32(b.length), b]), "sshString");
function mpint(bytes) {
  let i = 0;
  while (i < bytes.length - 1 && bytes[i] === 0) i++;
  let b = bytes.slice(i);
  if (b[0] & 128) {
    const t = new Uint8Array(b.length + 1);
    t.set(b, 1);
    b = t;
  }
  return b;
}
__name(mpint, "mpint");
function b64urlToBytes(s) {
  return b64d2(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - s.length % 4) % 4));
}
__name(b64urlToBytes, "b64urlToBytes");
function tlv(buf, off) {
  const tag = buf[off];
  let len = buf[off + 1];
  let p2 = off + 2;
  if (len & 128) {
    const n = len & 127;
    len = 0;
    for (let i = 0; i < n; i++) len = len << 8 | buf[p2++];
  }
  return { tag, start: p2, end: p2 + len };
}
__name(tlv, "tlv");
var eq = /* @__PURE__ */ __name((a, b) => a.length === b.length && b.every((v, i) => a[i] === v), "eq");
var OID_RSA = [42, 134, 72, 134, 247, 13, 1, 1, 1];
var OID_ED25519 = [43, 101, 112];
function openSshEd25519(seed, pub, comment = "ounerk") {
  const keyType = sshString(te2.encode("ssh-ed25519"));
  const pubBlob = concat([keyType, sshString(pub)]);
  const check = crypto.getRandomValues(new Uint8Array(4));
  let priv = concat([check, check, keyType, sshString(pub), sshString(concat([seed, pub])), sshString(te2.encode(comment))]);
  const pad = (8 - priv.length % 8) % 8;
  priv = concat([priv, Uint8Array.from({ length: pad }, (_, i) => i + 1)]);
  const body = concat([te2.encode("openssh-key-v1\0"), sshString(te2.encode("none")), sshString(te2.encode("none")), sshString(new Uint8Array(0)), u32(1), sshString(pubBlob), sshString(priv)]);
  return pemWrap("OPENSSH PRIVATE KEY", body, 70);
}
__name(openSshEd25519, "openSshEd25519");
async function normalizePrivateKey(pem2) {
  const text = pem2.trim().replace(/\r\n/g, "\n");
  const m = text.match(/-----BEGIN PRIVATE KEY-----([\s\S]+?)-----END PRIVATE KEY-----/);
  if (!m) return text;
  const der3 = b64d2(m[1].replace(/\s+/g, ""));
  const seq = tlv(der3, 0), ver = tlv(der3, seq.start), alg = tlv(der3, ver.end), oidT = tlv(der3, alg.start), oct = tlv(der3, alg.end);
  const oid = der3.slice(oidT.start, oidT.end), inner = der3.slice(oct.start, oct.end);
  if (eq(oid, OID_RSA)) return pemWrap("RSA PRIVATE KEY", inner);
  if (eq(oid, OID_ED25519)) {
    const o2 = tlv(inner, 0), seed = inner.slice(o2.start, o2.end);
    const key2 = await crypto.subtle.importKey("pkcs8", der3, { name: "Ed25519" }, true, ["sign"]);
    const jwk = await crypto.subtle.exportKey("jwk", key2);
    return openSshEd25519(seed, b64urlToBytes(jwk.x));
  }
  throw new Error("\u6682\u4E0D\u652F\u6301\u8BE5 PKCS#8 \u79C1\u94A5\u7C7B\u578B\uFF08\u4EC5\u652F\u6301 RSA / Ed25519\uFF09\uFF0C\u8BF7\u8F6C\u6362\u4E3A OpenSSH \u6216 PEM(RSA) \u683C\u5F0F");
}
__name(normalizePrivateKey, "normalizePrivateKey");
async function generateRsaKeypair() {
  const kp = await crypto.subtle.generateKey({ name: "RSASSA-PKCS1-v1_5", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" }, true, ["sign", "verify"]);
  const pkcs82 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", kp.privateKey));
  const jwk = await crypto.subtle.exportKey("jwk", kp.publicKey);
  const blob = concat([sshString(te2.encode("ssh-rsa")), sshString(mpint(b64urlToBytes(jwk.e))), sshString(mpint(b64urlToBytes(jwk.n)))]);
  const pem2 = await normalizePrivateKey(pemWrap("PRIVATE KEY", pkcs82));
  return { privatePem: pem2, publicOpenSsh: "ssh-rsa " + b64e2(blob) };
}
__name(generateRsaKeypair, "generateRsaKeypair");
async function generateEd25519Keypair() {
  const kp = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
  const pkcs82 = new Uint8Array(await crypto.subtle.exportKey("pkcs8", kp.privateKey));
  const raw = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  const pem2 = await normalizePrivateKey(pemWrap("PRIVATE KEY", pkcs82));
  return { privatePem: pem2, publicOpenSsh: "ssh-ed25519 " + b64e2(concat([sshString(te2.encode("ssh-ed25519")), sshString(raw)])) };
}
__name(generateEd25519Keypair, "generateEd25519Keypair");

// src/extras.ts
var APP_VERSION = "1.0.0";
var ocidOk = /* @__PURE__ */ __name((s, kind) => new RegExp("^ocid1\\." + kind + "\\.[A-Za-z0-9._-]+$").test(s), "ocidOk");
var enc = encodeURIComponent;
async function oci(c, method, path, body, service = "iaas") {
  const x = await signedRequest(c, method, path, body === void 0 ? void 0 : JSON.stringify(body), service);
  if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 600));
  return x.text ? JSON.parse(x.text) : null;
}
__name(oci, "oci");
async function overview(c) {
  const comp = enc(c.compartmentOCID);
  const [instances, attachments] = await Promise.all([
    listAll(c, "/20160918/instances?compartmentId=" + comp + "&limit=100"),
    listAll(c, "/20160918/vnicAttachments?compartmentId=" + comp + "&limit=100")
  ]);
  const live = attachments.filter((a) => a.lifecycleState === "ATTACHED" && a.vnicId);
  const vnics = /* @__PURE__ */ new Map();
  await Promise.all(live.slice(0, 40).map(async (a) => {
    try {
      vnics.set(a.vnicId, await oci(c, "GET", "/20160918/vnics/" + enc(a.vnicId)));
    } catch {
    }
  }));
  return instances.filter((i) => i.lifecycleState !== "TERMINATED").map((i) => {
    const mine = live.filter((a) => a.instanceId === i.id);
    const list = mine.map((a) => vnics.get(a.vnicId)).filter(Boolean);
    const primary = list.find((v) => v.isPrimary) || list[0];
    return {
      id: i.id,
      displayName: i.displayName,
      lifecycleState: i.lifecycleState,
      shape: i.shape,
      shapeConfig: i.shapeConfig,
      availabilityDomain: i.availabilityDomain,
      region: i.region,
      timeCreated: i.timeCreated,
      imageId: i.imageId,
      publicIp: primary?.publicIp || null,
      privateIp: primary?.privateIp || null,
      ipv6: primary?.ipv6Addresses || [],
      vnicCount: mine.length,
      subnetId: primary?.subnetId || null
    };
  });
}
__name(overview, "overview");
async function ensureNetwork(env, c) {
  const comp = c.compartmentOCID;
  const subnets = await listAll(c, "/20160918/subnets?compartmentId=" + enc(comp));
  const existing = subnets.find((s) => !s.prohibitPublicIpOnVnic && s.lifecycleState === "AVAILABLE");
  if (existing) return { created: false, subnet: existing };
  const vcn = await oci(c, "POST", "/20160918/vcns", { compartmentId: comp, displayName: "ounerk-vcn", cidrBlocks: ["10.0.0.0/16"], dnsLabel: "ounerk" + hexid(2) });
  const igw = await oci(c, "POST", "/20160918/internetGateways", { compartmentId: comp, vcnId: vcn.id, isEnabled: true, displayName: "ounerk-igw" });
  await oci(c, "PUT", "/20160918/routeTables/" + enc(vcn.defaultRouteTableId), { routeRules: [{ destination: "0.0.0.0/0", destinationType: "CIDR_BLOCK", networkEntityId: igw.id }] });
  await oci(c, "PUT", "/20160918/securityLists/" + enc(vcn.defaultSecurityListId), {
    ingressSecurityRules: [{ protocol: "all", source: "0.0.0.0/0", isStateless: false, description: "Ounerk allow all" }],
    egressSecurityRules: [{ protocol: "all", destination: "0.0.0.0/0", isStateless: false }]
  });
  const subnet = await oci(c, "POST", "/20160918/subnets", {
    compartmentId: comp,
    vcnId: vcn.id,
    displayName: "ounerk-subnet",
    cidrBlock: "10.0.0.0/24",
    routeTableId: vcn.defaultRouteTableId,
    securityListIds: [vcn.defaultSecurityListId],
    dhcpOptionsId: vcn.defaultDhcpOptionsId,
    prohibitPublicIpOnVnic: false
  });
  await audit(env, "NETWORK_BOOTSTRAP", vcn.id, { subnet: subnet.id });
  return { created: true, vcn, subnet };
}
__name(ensureNetwork, "ensureNetwork");
async function openAllPorts(env, c, sid) {
  const old = await oci(c, "GET", "/20160918/securityLists/" + enc(sid));
  const has = /* @__PURE__ */ __name((src) => (old.ingressSecurityRules || []).some((r) => r.protocol === "all" && r.source === src && !r.tcpOptions && !r.udpOptions), "has");
  const base = (old.ingressSecurityRules || []).slice();
  const add = ["0.0.0.0/0", "::/0"].filter((s) => !has(s));
  if (!add.length) return { changed: false, item: old };
  const mk = /* @__PURE__ */ __name((src) => ({ protocol: "all", source: src, sourceType: "CIDR_BLOCK", isStateless: false, description: "Ounerk open all" }), "mk");
  const put = /* @__PURE__ */ __name((rules) => oci(c, "PUT", "/20160918/securityLists/" + enc(sid), { displayName: old.displayName, ingressSecurityRules: rules, egressSecurityRules: old.egressSecurityRules }), "put");
  let item;
  try {
    item = await put([...base, ...add.map(mk)]);
  } catch (e) {
    const v4 = add.filter((s) => !s.includes(":"));
    if (!v4.length) throw e;
    item = await put([...base, ...v4.map(mk)]);
  }
  await audit(env, "SECURITY_LIST_OPEN_ALL", sid, { added: add });
  return { changed: true, item };
}
__name(openAllPorts, "openAllPorts");
function randomPassword(len = 16) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#%^*_+=";
  const out = new Uint8Array(len);
  crypto.getRandomValues(out);
  let s = "";
  for (const n of out) s += chars[n % chars.length];
  return "A1" + s.slice(2);
}
__name(randomPassword, "randomPassword");
async function handleExtras(req, env, u) {
  try {
    if (u.pathname === "/api/meta" && req.method === "GET") {
      return fjson({
        name: "Ounerk",
        version: APP_VERSION,
        features: ["accounts", "instances", "tasks", "network", "storage", "reserved-ip", "traffic", "cost", "limits", "iam", "object-storage", "dns", "monitoring", "ssh", "sftp", "vnc", "serial-console", "backup", "totp"],
        tunnels: !!env.SSH_TUNNEL && !!env.VNC_TUNNEL
      });
    }
    if (u.pathname === "/api/tools/ssh-keypair" && req.method === "POST") {
      const want = u.searchParams.get("type") === "rsa" ? "rsa" : "ed25519";
      try {
        if (want === "ed25519") {
          const k2 = await generateEd25519Keypair();
          return fjson({ type: "ed25519", privateKey: k2.privatePem, publicKey: k2.publicOpenSsh });
        }
      } catch {
      }
      const k = await generateRsaKeypair();
      return fjson({ type: "rsa", privateKey: k.privatePem, publicKey: k.publicOpenSsh });
    }
    if (u.pathname === "/api/tools/random-password" && req.method === "GET") return fjson({ password: randomPassword(16) });
    if (u.pathname === "/api/logs/tail" && req.method === "GET") {
      const after = Math.max(0, Number(u.searchParams.get("after")) || 0);
      const taskId = u.searchParams.get("taskId");
      const where = taskId ? " AND task_id=?" : "";
      const bind = taskId ? [taskId] : [];
      const r = after ? await env.DB.prepare("SELECT * FROM task_logs WHERE id>?" + where + " ORDER BY id ASC LIMIT 200").bind(after, ...bind).all() : await env.DB.prepare("SELECT * FROM (SELECT * FROM task_logs WHERE 1=1" + where + " ORDER BY id DESC LIMIT 100) ORDER BY id ASC").bind(...bind).all();
      return fjson({ items: r.results || [] });
    }
    const am = u.pathname.match(/^\/api\/accounts\/([a-f0-9]+)\/(.+)$/);
    if (!am) return null;
    const id = am[1], sub = am[2];
    const needsAccount = ["overview", "images", "ensure-network", "clone", "boot-volume-quota"].includes(sub) || /^security-lists\/[^/]+\/open-all$/.test(sub) || /^iam\/users\/[^/]+\/action$/.test(sub) || sub === "availability-domains";
    if (!needsAccount) return null;
    if (sub === "clone" && req.method === "POST") {
      const b = await req.json();
      const region = String(b.region || "").trim();
      if (!/^[a-z0-9-]+$/.test(region)) return fjson({ error: "Region \u65E0\u6548" }, 400);
      const row = await env.DB.prepare("SELECT * FROM oci_accounts WHERE id=?").bind(id).first();
      if (!row) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
      const nid = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO oci_accounts(id,name,tenancy_ocid,user_ocid,fingerprint,region,compartment_ocid,private_key_ciphertext,private_key_iv,plan_type,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(nid, String(b.name || row.name + "-" + region).slice(0, 80), row.tenancy_ocid, row.user_ocid, row.fingerprint, region, row.compartment_ocid, row.private_key_ciphertext, row.private_key_iv, row.plan_type, "unknown", now, now).run();
      await audit(env, "OCI_ACCOUNT_CLONE", nid, { from: id, region });
      return fjson({ ok: true, id: nid }, 201);
    }
    const c = await readAccount(env, id);
    if (!c) return fjson({ error: "OCI \u914D\u7F6E\u4E0D\u5B58\u5728" }, 404);
    if (sub === "boot-volume-quota" && req.method === "GET") {
      const [bootVolumes, blockVolumes] = await Promise.all([
        listAll(c, "/20160918/bootVolumes?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100"),
        listAll(c, "/20160918/volumes?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100")
      ]);
      const activeBoot = bootVolumes.filter((v) => v.lifecycleState !== "TERMINATED");
      const activeBlock = blockVolumes.filter((v) => v.lifecycleState !== "TERMINATED");
      const usedStorageGb = [...activeBoot, ...activeBlock].reduce((sum, v) => sum + Math.max(0, Number(v.sizeInGBs) || 0), 0);
      return fjson({ source: "cloud", cloudChecked: true, usedStorageGb, freeTierReferenceGb: 200, remainingFreeGb: Math.max(0, 200 - usedStorageGb), activeVolumeCount: activeBoot.length + activeBlock.length });
    }
    if (sub === "overview" && req.method === "GET") return fjson({ items: await overview(c) });
    if (sub === "availability-domains" && req.method === "GET") {
      return fjson({ items: await listAll(c, "/20160918/availabilityDomains?compartmentId=" + enc(c.tenancyOCID), "identity") });
    }
    if (sub === "images" && req.method === "GET") {
      const q = new URLSearchParams({ compartmentId: c.compartmentOCID, sortBy: "TIMECREATED", sortOrder: "DESC", lifecycleState: "AVAILABLE", limit: "60" });
      for (const k of ["operatingSystemVersion", "shape"]) {
        const v = u.searchParams.get(k);
        if (v) q.set(k, v);
      }
      const items = await listAll(c, "/20160918/images?" + q.toString());
      return fjson({ items: items.slice(0, 1e3) });
    }
    if (sub === "ensure-network" && req.method === "POST") return fjson(await ensureNetwork(env, c), 201);
    const sec = sub.match(/^security-lists\/([^/]+)\/open-all$/);
    if (sec && req.method === "POST") {
      if (!ocidOk(sec[1], "securitylist")) return fjson({ error: "\u5B89\u5168\u5217\u8868 OCID \u65E0\u6548" }, 400);
      const b = await req.json().catch(() => ({}));
      if (b.confirm !== true) return fjson({ error: "\u653E\u884C\u6240\u6709\u7AEF\u53E3\u4F1A\u8BA9\u8BE5\u5B89\u5168\u5217\u8868\u5BF9\u516C\u7F51\u5B8C\u5168\u5F00\u653E\uFF0C\u9700\u8981 confirm=true \u4E8C\u6B21\u786E\u8BA4" }, 400);
      return fjson(await openAllPorts(env, c, sec[1]));
    }
    const iam = sub.match(/^iam\/users\/([^/]+)\/action$/);
    if (iam && req.method === "POST") {
      const uid = iam[1];
      if (!ocidOk(uid, "user")) return fjson({ error: "\u7528\u6237 OCID \u65E0\u6548" }, 400);
      const b = await req.json();
      const base = "/20160918/users/" + enc(uid);
      switch (b.action) {
        case "reset-password": {
          if (b.confirm !== true) return fjson({ error: "\u91CD\u7F6E\u5BC6\u7801\u9700\u8981\u4E8C\u6B21\u786E\u8BA4" }, 400);
          const r = await oci(c, "POST", base + "/uiPassword", {}, "identity");
          await audit(env, "IAM_USER_RESET_PASSWORD", uid, {});
          return fjson({ ok: true, password: r?.password || null });
        }
        case "list-mfa":
          return fjson({ items: await listAll(c, base + "/mfaTotpDevices", "identity") });
        case "clear-mfa": {
          if (b.confirm !== true) return fjson({ error: "\u6E05\u9664 MFA \u9700\u8981\u4E8C\u6B21\u786E\u8BA4" }, 400);
          const devs = await listAll(c, base + "/mfaTotpDevices", "identity");
          for (const d of devs) await oci(c, "DELETE", base + "/mfaTotpDevices/" + enc(d.id), void 0, "identity");
          await audit(env, "IAM_USER_CLEAR_MFA", uid, { count: devs.length });
          return fjson({ ok: true, removed: devs.length });
        }
        case "list-keys":
          return fjson({ items: await listAll(c, base + "/apiKeys", "identity") });
        case "delete-key": {
          const fp = String(b.fingerprint || "");
          if (!/^[0-9a-f:]{47}$/i.test(fp)) return fjson({ error: "\u6307\u7EB9\u683C\u5F0F\u65E0\u6548" }, 400);
          if (b.confirm !== true) return fjson({ error: "\u5220\u9664 API Key \u9700\u8981\u4E8C\u6B21\u786E\u8BA4" }, 400);
          await oci(c, "DELETE", base + "/apiKeys/" + enc(fp), void 0, "identity");
          await audit(env, "IAM_USER_DELETE_API_KEY", uid, { fingerprint: fp });
          return fjson({ ok: true });
        }
        case "unblock": {
          await oci(c, "PUT", base + "/state/", { blocked: false }, "identity");
          await audit(env, "IAM_USER_UNBLOCK", uid, {});
          return fjson({ ok: true });
        }
        default:
          return fjson({ error: "\u4E0D\u652F\u6301\u7684\u7528\u6237\u64CD\u4F5C" }, 400);
      }
    }
    return null;
  } catch (e) {
    return fjson({ error: e instanceof Error ? e.message : "\u8BF7\u6C42\u5931\u8D25" }, 502);
  }
}
__name(handleExtras, "handleExtras");

// src/ssh.ts
import { DurableObject } from "cloudflare:workers";

// src/tunnel.ts
var import_ssh2 = __toESM(require_lib2(), 1);
import { connect } from "cloudflare:sockets";
import { Duplex } from "node:stream";
var SSH_ALGORITHMS = {
  cipher: ["aes128-gcm@openssh.com", "aes256-gcm@openssh.com", "aes128-ctr", "aes192-ctr", "aes256-ctr"]
};
function socketDuplex(hostname, port) {
  const sock = connect({ hostname, port }, { secureTransport: "off", allowHalfOpen: false });
  const reader = sock.readable.getReader();
  const writer = sock.writable.getWriter();
  const d = new Duplex({
    read() {
    },
    write(chunk, _enc, cb) {
      writer.write(new Uint8Array(chunk)).then(() => cb(), (e) => cb(e));
    },
    final(cb) {
      writer.close().then(() => cb(), () => cb());
    },
    destroy(err, cb) {
      try {
        void reader.cancel().catch(() => {
        });
      } catch {
      }
      try {
        void sock.close().catch(() => {
        });
      } catch {
      }
      cb(err);
    }
  });
  (async () => {
    try {
      await sock.opened;
      for (; ; ) {
        const { value, done } = await reader.read();
        if (done) break;
        d.push(Buffer.from(value));
      }
      d.push(null);
    } catch (e) {
      d.destroy(e);
    }
  })();
  return d;
}
__name(socketDuplex, "socketDuplex");
var HostKeyMismatch = class extends Error {
  constructor(got, expected) {
    super("\u4E3B\u673A\u6307\u7EB9\u4E0E\u5DF2\u4FDD\u5B58\u7684\u4E0D\u4E00\u81F4\uFF0C\u5DF2\u62D2\u7EDD\u8FDE\u63A5\uFF08\u53EF\u80FD\u906D\u9047\u4E2D\u95F4\u4EBA\u653B\u51FB\uFF0C\u6216\u670D\u52A1\u5668\u91CD\u88C5\u8FC7\uFF09\u3002");
    this.got = got;
    this.expected = expected;
  }
  got;
  expected;
  static {
    __name(this, "HostKeyMismatch");
  }
};
function hexToSshFingerprint(hex2) {
  const bytes = new Uint8Array(hex2.match(/../g).map((h) => parseInt(h, 16)));
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return "SHA256:" + btoa(s).replace(/=+$/, "");
}
__name(hexToSshFingerprint, "hexToSshFingerprint");
async function sshConnect(t, timeoutMs = 15e3) {
  const privateKey = t.privateKey ? await normalizePrivateKey(t.privateKey) : void 0;
  return new Promise((resolve, reject) => {
    const client = new import_ssh2.Client();
    let mismatch = null;
    let settled = false;
    const done = /* @__PURE__ */ __name((fn) => {
      if (!settled) {
        settled = true;
        fn();
      }
    }, "done");
    client.once("ready", () => done(() => resolve(client)));
    client.once("error", (err) => done(() => {
      try {
        client.end();
      } catch {
      }
      reject(mismatch || err);
    }));
    client.once("close", () => done(() => reject(mismatch || new Error("SSH \u8FDE\u63A5\u5DF2\u5173\u95ED"))));
    client.on("keyboard-interactive", (_name, _instr, _lang, prompts, finish) => {
      finish(prompts.map(() => t.password || ""));
    });
    const cfg = {
      sock: t.sock ?? socketDuplex(t.host, t.port),
      username: t.username,
      readyTimeout: timeoutMs,
      algorithms: SSH_ALGORITHMS,
      keepaliveInterval: 2e4,
      keepaliveCountMax: 3,
      hostHash: "sha256",
      hostVerifier: /* @__PURE__ */ __name((hash2) => {
        if (t.skipHostCheck) return true;
        const got = String(hash2).toLowerCase();
        if (!t.expectedFingerprint) {
          t.onFingerprint?.(got);
          return true;
        }
        if (t.expectedFingerprint.toLowerCase() === got) return true;
        mismatch = new HostKeyMismatch(got, t.expectedFingerprint);
        return false;
      }, "hostVerifier")
    };
    if (privateKey) {
      cfg.privateKey = privateKey;
      if (t.passphrase) cfg.passphrase = t.passphrase;
    }
    if (t.password) {
      cfg.password = t.password;
      cfg.tryKeyboard = true;
    }
    try {
      client.connect(cfg);
    } catch (e) {
      done(() => reject(e));
    }
  });
}
__name(sshConnect, "sshConnect");
function forwardOut(client, host, port) {
  return new Promise((resolve, reject) => {
    client.forwardOut("127.0.0.1", 0, host, port, (err, stream) => err ? reject(err) : resolve(stream));
  });
}
__name(forwardOut, "forwardOut");
function describeSshError(e) {
  const m = e instanceof Error ? e.message : String(e);
  if (/All configured authentication methods failed/i.test(m)) return "\u8BA4\u8BC1\u5931\u8D25\uFF1A\u7528\u6237\u540D\u3001\u5BC6\u7801\u6216\u5BC6\u94A5\u4E0D\u6B63\u786E";
  if (/Timed out while waiting for handshake/i.test(m)) return "SSH \u63E1\u624B\u8D85\u65F6\uFF1A\u8BF7\u786E\u8BA4\u4E3B\u673A\u3001\u7AEF\u53E3\u53EF\u4ECE Cloudflare \u8BBF\u95EE\uFF08\u5B89\u5168\u5217\u8868/\u9632\u706B\u5899\u9700\u653E\u884C\uFF09";
  if (/ECONNREFUSED|refused/i.test(m)) return "\u8FDE\u63A5\u88AB\u62D2\u7EDD\uFF1A\u76EE\u6807\u7AEF\u53E3\u672A\u5F00\u653E";
  if (/Disallowed operation called within global scope/i.test(m)) return "\u8FD0\u884C\u65F6\u9650\u5236\uFF1A\u8BF7\u68C0\u67E5 Worker \u90E8\u7F72\u662F\u5426\u5305\u542B nodejs_compat";
  return m;
}
__name(describeSshError, "describeSshError");

// src/ssh.ts
var MAX_FILE = 25 * 1024 * 1024;
var HOST_RE = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9.-]{0,251}[a-zA-Z0-9])?|\[?[0-9a-fA-F:]+\]?)$/;
function publicRow(r) {
  return {
    id: r.id,
    name: r.name,
    host: r.host,
    port: r.port,
    username: r.username,
    authType: r.auth_type,
    hasSecret: !!r.secret_ciphertext,
    hasPassphrase: !!r.passphrase_ciphertext,
    hostFingerprint: r.host_fingerprint ? hexToSshFingerprint(r.host_fingerprint) : null,
    accountId: r.account_id,
    instanceId: r.instance_id,
    sortOrder: r.sort_order,
    createdAt: r.created_at,
    updatedAt: r.updated_at
  };
}
__name(publicRow, "publicRow");
async function loadRow(env, id) {
  return env.DB.prepare("SELECT * FROM ssh_connections WHERE id=?").bind(id).first();
}
__name(loadRow, "loadRow");
function validate(b, partial) {
  const out = {};
  if (!partial || b.name !== void 0) {
    const name = String(b.name || "").trim().slice(0, 80);
    if (!name) throw new Error("\u8FDE\u63A5\u540D\u79F0\u5FC5\u586B");
    out.name = name;
  }
  if (!partial || b.host !== void 0) {
    const host = String(b.host || "").trim();
    if (!host || !HOST_RE.test(host)) throw new Error("\u4E3B\u673A\u5730\u5740\u65E0\u6548");
    out.host = host.replace(/^\[|\]$/g, "");
  }
  if (!partial || b.port !== void 0) {
    const port = Number(b.port ?? 22);
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("\u7AEF\u53E3\u65E0\u6548");
    out.port = port;
  }
  if (!partial || b.username !== void 0) {
    const username = String(b.username || "").trim();
    if (!username || username.length > 64 || /\s/.test(username)) throw new Error("\u7528\u6237\u540D\u65E0\u6548");
    out.username = username;
  }
  if (!partial || b.authType !== void 0) {
    const authType = String(b.authType || "password");
    if (!["password", "key"].includes(authType)) throw new Error("\u8BA4\u8BC1\u65B9\u5F0F\u65E0\u6548");
    out.authType = authType;
  }
  return out;
}
__name(validate, "validate");
async function connectFromRow(env, r, onFp) {
  if (!r.secret_ciphertext || !r.secret_iv) throw new Error("\u8BE5\u8FDE\u63A5\u6CA1\u6709\u4FDD\u5B58\u5BC6\u7801\u6216\u79C1\u94A5");
  const secret = await unseal(env, r.secret_ciphertext, r.secret_iv);
  const passphrase = r.passphrase_ciphertext && r.passphrase_iv ? await unseal(env, r.passphrase_ciphertext, r.passphrase_iv) : void 0;
  return sshConnect({
    host: r.host,
    port: r.port,
    username: r.username,
    ...r.auth_type === "key" ? { privateKey: secret, passphrase } : { password: secret },
    expectedFingerprint: r.host_fingerprint,
    onFingerprint: onFp
  });
}
__name(connectFromRow, "connectFromRow");
async function handleSsh(req, env, u) {
  if (!u.pathname.startsWith("/api/ssh/")) return null;
  try {
    if (u.pathname === "/api/ssh/ws" && req.method === "GET") {
      if (req.headers.get("Upgrade") !== "websocket") return fjson({ error: "\u9700\u8981 WebSocket \u8FDE\u63A5" }, 426);
      const origin = req.headers.get("Origin");
      if (!origin || new URL(origin).host !== u.host) return fjson({ error: "\u6765\u6E90\u6821\u9A8C\u5931\u8D25" }, 403);
      const id2 = u.searchParams.get("id") || "";
      if (!await loadRow(env, id2)) return fjson({ error: "SSH \u8FDE\u63A5\u4E0D\u5B58\u5728" }, 404);
      const stub = env.SSH_TUNNEL.get(env.SSH_TUNNEL.idFromName("shell:" + id2 + ":" + hexid(4)));
      return stub.fetch(new Request("https://ssh.internal/shell?id=" + encodeURIComponent(id2) + "&cols=" + (u.searchParams.get("cols") || "80") + "&rows=" + (u.searchParams.get("rows") || "24"), req));
    }
    if (u.pathname === "/api/ssh/connections" && req.method === "GET") {
      const r = await env.DB.prepare("SELECT * FROM ssh_connections ORDER BY sort_order, created_at").all();
      return fjson({ items: (r.results || []).map(publicRow) });
    }
    if (u.pathname === "/api/ssh/connections" && req.method === "POST") {
      const b = await req.json();
      const v = validate(b, false);
      const secretRaw = String(v.authType === "key" ? b.privateKey || "" : b.password || "");
      if (!secretRaw) return fjson({ error: v.authType === "key" ? "\u8BF7\u586B\u5199\u79C1\u94A5" : "\u8BF7\u586B\u5199\u5BC6\u7801" }, 400);
      if (v.authType === "key" && !secretRaw.includes("-----BEGIN")) return fjson({ error: "\u79C1\u94A5\u5FC5\u987B\u662F PEM / OpenSSH \u683C\u5F0F\u6587\u672C" }, 400);
      const id2 = hexid(), now = nowSec();
      const sec = await seal(env, secretRaw);
      const pass = b.passphrase ? await seal(env, String(b.passphrase)) : null;
      const max = await env.DB.prepare("SELECT COALESCE(MAX(sort_order),0)+1 AS n FROM ssh_connections").first();
      await env.DB.prepare("INSERT INTO ssh_connections(id,name,host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(id2, v.name, v.host, v.port, v.username, v.authType, sec.ciphertext, sec.iv, pass?.ciphertext ?? null, pass?.iv ?? null, b.accountId || null, b.instanceId || null, max?.n || 1, now, now).run();
      await audit(env, "SSH_CONNECTION_CREATE", id2, { name: v.name, host: v.host });
      return fjson({ ok: true, id: id2 }, 201);
    }
    if (u.pathname === "/api/ssh/connections/reorder" && req.method === "POST") {
      const b = await req.json();
      const ids = Array.isArray(b.ids) ? b.ids.map(String) : [];
      await env.DB.batch(ids.map((id2, i) => env.DB.prepare("UPDATE ssh_connections SET sort_order=? WHERE id=?").bind(i + 1, id2)));
      return fjson({ ok: true });
    }
    const m = u.pathname.match(/^\/api\/ssh\/connections\/([a-f0-9]+)(?:\/(.*))?$/);
    if (!m) return fjson({ error: "\u63A5\u53E3\u4E0D\u5B58\u5728" }, 404);
    const id = m[1], sub = m[2] || "";
    const row = await loadRow(env, id);
    if (!row) return fjson({ error: "SSH \u8FDE\u63A5\u4E0D\u5B58\u5728" }, 404);
    if (!sub && req.method === "PATCH") {
      const b = await req.json();
      const v = validate(b, true);
      const sets = [], vals = [];
      const map = { name: "name", host: "host", port: "port", username: "username", authType: "auth_type" };
      for (const k of Object.keys(v)) {
        sets.push(map[k] + "=?");
        vals.push(v[k]);
      }
      const secretRaw = String((v.authType || row.auth_type) === "key" ? b.privateKey || "" : b.password || "");
      if (secretRaw) {
        const s = await seal(env, secretRaw);
        sets.push("secret_ciphertext=?", "secret_iv=?");
        vals.push(s.ciphertext, s.iv);
      }
      if (b.passphrase) {
        const s = await seal(env, String(b.passphrase));
        sets.push("passphrase_ciphertext=?", "passphrase_iv=?");
        vals.push(s.ciphertext, s.iv);
      }
      if (b.resetFingerprint || v.host !== void 0 && v.host !== row.host || v.port !== void 0 && v.port !== row.port) sets.push("host_fingerprint=NULL");
      if (!sets.length) return fjson({ ok: true });
      sets.push("updated_at=?");
      vals.push(nowSec());
      await env.DB.prepare("UPDATE ssh_connections SET " + sets.join(",") + " WHERE id=?").bind(...vals, id).run();
      await audit(env, "SSH_CONNECTION_UPDATE", id, { fields: Object.keys(v), resetFingerprint: !!b.resetFingerprint });
      return fjson({ ok: true });
    }
    if (!sub && req.method === "DELETE") {
      await env.DB.prepare("DELETE FROM ssh_connections WHERE id=?").bind(id).run();
      await audit(env, "SSH_CONNECTION_DELETE", id, { name: row.name });
      return fjson({ ok: true });
    }
    if (sub === "duplicate" && req.method === "POST") {
      const nid = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO ssh_connections(id,name,host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order,created_at,updated_at) SELECT ?,name||' \u526F\u672C',host,port,username,auth_type,secret_ciphertext,secret_iv,passphrase_ciphertext,passphrase_iv,account_id,instance_id,sort_order+1,?,? FROM ssh_connections WHERE id=?").bind(nid, now, now, id).run();
      return fjson({ ok: true, id: nid }, 201);
    }
    if (sub === "test" && req.method === "POST") {
      let fp = null;
      const c = await connectFromRow(env, row, (h) => {
        fp = h;
      });
      c.end();
      if (fp) await env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, id).run();
      return fjson({ ok: true, hostFingerprint: fp ? hexToSshFingerprint(fp) : row.host_fingerprint ? hexToSshFingerprint(row.host_fingerprint) : null });
    }
    const f = sub.match(/^files(?:\/(list|download|view|write|upload|mkdir|rename|delete))?$/);
    if (f) {
      const op = f[1] || "list";
      const stub = env.SSH_TUNNEL.get(env.SSH_TUNNEL.idFromName("sftp:" + id));
      const target = new URL("https://ssh.internal/sftp");
      target.searchParams.set("id", id);
      target.searchParams.set("op", op);
      for (const k of ["path", "to"]) {
        const v = u.searchParams.get(k);
        if (v !== null) target.searchParams.set(k, v);
      }
      const init = { method: req.method };
      if (req.method !== "GET" && req.method !== "HEAD") {
        init.body = req.body;
        init.headers = { "content-type": req.headers.get("content-type") || "application/octet-stream" };
      }
      return stub.fetch(new Request(target.toString(), init));
    }
    return fjson({ error: "\u63A5\u53E3\u4E0D\u5B58\u5728" }, 404);
  } catch (e) {
    return fjson({ error: describeSshError(e) }, 400);
  }
}
__name(handleSsh, "handleSsh");
var p = /* @__PURE__ */ __name((fn) => new Promise((res, rej) => fn((e, v) => e ? rej(e) : res(v))), "p");
var isDir = /* @__PURE__ */ __name((mode) => (mode & 61440) === 16384, "isDir");
var isLink = /* @__PURE__ */ __name((mode) => (mode & 61440) === 40960, "isLink");
async function rmrf(sftp, path) {
  const st = await p((cb) => sftp.lstat(path, cb));
  if (isDir(st.mode)) {
    const list = await p((cb) => sftp.readdir(path, cb));
    for (const e of list) if (e.filename !== "." && e.filename !== "..") await rmrf(sftp, path.replace(/\/$/, "") + "/" + e.filename);
    await p((cb) => sftp.rmdir(path, cb));
  } else {
    await p((cb) => sftp.unlink(path, cb));
  }
}
__name(rmrf, "rmrf");
var SshTunnel = class extends DurableObject {
  static {
    __name(this, "SshTunnel");
  }
  async fetch(req) {
    const u = new URL(req.url);
    const id = u.searchParams.get("id") || "";
    const row = await loadRow(this.env, id);
    if (!row) return fjson({ error: "SSH \u8FDE\u63A5\u4E0D\u5B58\u5728" }, 404);
    if (u.pathname === "/shell") return this.shell(req, row, Number(u.searchParams.get("cols")) || 80, Number(u.searchParams.get("rows")) || 24);
    if (u.pathname === "/sftp") return this.sftp(req, row, u);
    return fjson({ error: "not found" }, 404);
  }
  shell(req, row, cols, rows) {
    if (req.headers.get("Upgrade") !== "websocket") return new Response("\u9700\u8981 WebSocket", { status: 426 });
    const pair = new WebSocketPair();
    const client = pair[0], server = pair[1];
    server.accept();
    const status = /* @__PURE__ */ __name((type, message) => {
      try {
        server.send(JSON.stringify({ type, message }));
      } catch {
      }
    }, "status");
    let ssh = null, stream = null, closed = false, lastActive = Date.now();
    const queue = [];
    const cleanup = /* @__PURE__ */ __name(() => {
      if (closed) return;
      closed = true;
      clearInterval(idle);
      try {
        stream?.close();
      } catch {
      }
      try {
        ssh?.end();
      } catch {
      }
      try {
        server.close(1e3, "closed");
      } catch {
      }
    }, "cleanup");
    const idle = setInterval(() => {
      if (Date.now() - lastActive > 30 * 6e4) {
        status("error", "\u7A7A\u95F2\u8D85\u8FC7 30 \u5206\u949F\uFF0C\u8FDE\u63A5\u5DF2\u5173\u95ED");
        cleanup();
      }
    }, 3e4);
    const feed = /* @__PURE__ */ __name((d) => {
      lastActive = Date.now();
      if (typeof d === "string") {
        let m;
        try {
          m = JSON.parse(d);
        } catch {
          return;
        }
        if (m.type === "resize" && stream) {
          try {
            stream.setWindow(Math.max(1, m.rows | 0), Math.max(1, m.cols | 0), 0, 0);
          } catch {
          }
        } else if (m.type === "input" && typeof m.data === "string") {
          if (stream) stream.write(m.data);
          else queue.push(m.data);
        } else if (m.type === "ping") status("pong", "");
      } else {
        const b = new Uint8Array(d);
        if (stream) stream.write(Buffer.from(b));
        else queue.push(b);
      }
    }, "feed");
    let chain = Promise.resolve();
    server.addEventListener("message", (ev) => {
      const d = ev.data;
      chain = chain.then(async () => feed(typeof d === "string" ? d : d instanceof Blob ? await d.arrayBuffer() : d)).catch(() => {
      });
    });
    server.addEventListener("close", cleanup);
    server.addEventListener("error", cleanup);
    (async () => {
      try {
        status("info", "\u6B63\u5728\u8FDE\u63A5 " + row.host + ":" + row.port + " ...");
        let fp = null;
        ssh = await connectFromRow(this.env, row, (h) => {
          fp = h;
        });
        if (fp) {
          await this.env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, row.id).run();
          status("info", "\u9996\u6B21\u8FDE\u63A5\uFF0C\u5DF2\u8BB0\u5F55\u4E3B\u673A\u6307\u7EB9 " + hexToSshFingerprint(fp));
        }
        ssh.on("close", cleanup);
        ssh.on("error", cleanup);
        stream = await new Promise((res, rej) => ssh.shell({ term: "xterm-256color", cols, rows }, (e, s) => e ? rej(e) : res(s)));
        stream.on("data", (d) => {
          try {
            server.send(new Uint8Array(d));
          } catch {
            cleanup();
          }
        });
        stream.stderr.on("data", (d) => {
          try {
            server.send(new Uint8Array(d));
          } catch {
            cleanup();
          }
        });
        stream.on("close", cleanup);
        status("ready", "\u5DF2\u8FDE\u63A5");
        for (const q of queue.splice(0)) stream.write(typeof q === "string" ? q : Buffer.from(q));
      } catch (e) {
        status("error", describeSshError(e));
        cleanup();
      }
    })();
    return new Response(null, { status: 101, webSocket: client });
  }
  async sftp(req, row, u) {
    const op = u.searchParams.get("op") || "list";
    const path = u.searchParams.get("path") || "";
    let ssh = null;
    try {
      let fp = null;
      ssh = await connectFromRow(this.env, row, (h) => {
        fp = h;
      });
      if (fp) await this.env.DB.prepare("UPDATE ssh_connections SET host_fingerprint=? WHERE id=? AND host_fingerprint IS NULL").bind(fp, row.id).run();
      const sftp = await p((cb) => ssh.sftp(cb));
      const real = path || await p((cb) => sftp.realpath(".", cb));
      if (op === "list") {
        const list = await p((cb) => sftp.readdir(real, cb));
        const items = list.filter((e) => e.filename !== "." && e.filename !== "..").map((e) => ({
          name: e.filename,
          size: e.attrs.size,
          mtime: e.attrs.mtime,
          mode: e.attrs.mode,
          type: isDir(e.attrs.mode) ? "dir" : isLink(e.attrs.mode) ? "link" : "file"
        })).sort((a, b) => (a.type === "dir" ? 0 : 1) - (b.type === "dir" ? 0 : 1) || a.name.localeCompare(b.name));
        return fjson({ path: real, items });
      }
      if (op === "download" || op === "view") {
        const st = await p((cb) => sftp.stat(real, cb));
        const limit = op === "view" ? 1024 * 1024 : MAX_FILE;
        if (isDir(st.mode)) return fjson({ error: "\u8FD9\u662F\u76EE\u5F55" }, 400);
        if (st.size > limit) return fjson({ error: "\u6587\u4EF6\u8FC7\u5927\uFF08" + (op === "view" ? "\u5728\u7EBF\u67E5\u770B\u4E0A\u9650 1 MB" : "\u5355\u6B21\u4E0B\u8F7D\u4E0A\u9650 25 MB") + "\uFF09\uFF0C\u8BF7\u4F7F\u7528 scp/rsync" }, 413);
        const data = await p((cb) => sftp.readFile(real, cb));
        if (op === "view") return fjson({ path: real, size: st.size, content: new TextDecoder("utf-8", { fatal: false }).decode(data) });
        const name = real.split("/").pop() || "file";
        return new Response(new Uint8Array(data), { headers: {
          "content-type": "application/octet-stream",
          "cache-control": "no-store",
          "content-disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(name)
        } });
      }
      if (op === "write" || op === "upload") {
        if (!path) return fjson({ error: "\u7F3A\u5C11\u76EE\u6807\u8DEF\u5F84" }, 400);
        let data;
        if (op === "write") {
          const b = await req.json();
          data = new TextEncoder().encode(String(b.content ?? ""));
        } else data = new Uint8Array(await req.arrayBuffer());
        if (data.length > MAX_FILE) return fjson({ error: "\u6587\u4EF6\u8FC7\u5927\uFF0C\u5355\u6B21\u4E0A\u4F20\u4E0A\u9650 25 MB" }, 413);
        await p((cb) => sftp.writeFile(path, Buffer.from(data), cb));
        await audit(this.env, op === "write" ? "SFTP_WRITE" : "SFTP_UPLOAD", row.id, { path, size: data.length });
        return fjson({ ok: true, size: data.length });
      }
      if (op === "mkdir") {
        if (!path) return fjson({ error: "\u7F3A\u5C11\u76EE\u5F55\u8DEF\u5F84" }, 400);
        await p((cb) => sftp.mkdir(path, cb));
        return fjson({ ok: true });
      }
      if (op === "rename") {
        const to = u.searchParams.get("to") || "";
        if (!path || !to) return fjson({ error: "\u7F3A\u5C11\u6E90\u6216\u76EE\u6807\u8DEF\u5F84" }, 400);
        await p((cb) => sftp.rename(path, to, cb));
        await audit(this.env, "SFTP_RENAME", row.id, { from: path, to });
        return fjson({ ok: true });
      }
      if (op === "delete") {
        if (!path || path === "/" || path.split("/").filter(Boolean).length < 1) return fjson({ error: "\u62D2\u7EDD\u5220\u9664\u6839\u76EE\u5F55\u6216\u7A7A\u8DEF\u5F84" }, 400);
        await rmrf(sftp, path);
        await audit(this.env, "SFTP_DELETE", row.id, { path });
        return fjson({ ok: true });
      }
      return fjson({ error: "\u4E0D\u652F\u6301\u7684\u64CD\u4F5C" }, 400);
    } catch (e) {
      return fjson({ error: describeSshError(e) }, 502);
    } finally {
      try {
        ssh?.end();
      } catch {
      }
    }
  }
};

// src/vnc.ts
import { DurableObject as DurableObject2 } from "cloudflare:workers";
var SESSION_TTL = 30 * 60;
async function pollActive(c, id) {
  for (let i = 0; i < 12; i++) {
    const x = await signedRequest(c, "GET", "/20160918/instanceConsoleConnections/" + encodeURIComponent(id));
    if (!x.response.ok) throw new Error("OCI " + x.response.status + ": " + x.text.slice(0, 400));
    const item = JSON.parse(x.text);
    if (item.lifecycleState === "ACTIVE") return item;
    if (item.lifecycleState === "FAILED" || item.lifecycleState === "DELETED") throw new Error("\u63A7\u5236\u53F0\u8FDE\u63A5\u72B6\u6001\uFF1A" + item.lifecycleState);
    await new Promise((r) => setTimeout(r, 2e3));
  }
  throw new Error("\u63A7\u5236\u53F0\u8FDE\u63A5\u521B\u5EFA\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
__name(pollActive, "pollActive");
async function cleanupVncSessions(env) {
  const rows = await env.DB.prepare("SELECT * FROM vnc_sessions WHERE expires_at<?").bind(nowSec()).all();
  for (const r of rows.results || []) {
    try {
      const c = await readAccount(env, r.account_id);
      if (c) await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(r.connection_id));
    } catch {
    }
    await env.DB.prepare("DELETE FROM vnc_sessions WHERE id=?").bind(r.id).run();
  }
}
__name(cleanupVncSessions, "cleanupVncSessions");
async function handleVnc(req, env, u) {
  if (!u.pathname.startsWith("/api/vnc/")) return null;
  try {
    if (u.pathname === "/api/vnc/ws" && req.method === "GET") {
      if (req.headers.get("Upgrade") !== "websocket") return fjson({ error: "\u9700\u8981 WebSocket \u8FDE\u63A5" }, 426);
      const origin = req.headers.get("Origin");
      if (!origin || new URL(origin).host !== u.host) return fjson({ error: "\u6765\u6E90\u6821\u9A8C\u5931\u8D25" }, 403);
      const sid = u.searchParams.get("session") || "";
      const row = await env.DB.prepare("SELECT id FROM vnc_sessions WHERE id=? AND expires_at>?").bind(sid, nowSec()).first();
      if (!row) return fjson({ error: "\u4F1A\u8BDD\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u521B\u5EFA" }, 404);
      const stub = env.VNC_TUNNEL.get(env.VNC_TUNNEL.idFromName("vnc:" + sid + ":" + hexid(4)));
      return stub.fetch(new Request("https://vnc.internal/tunnel?session=" + encodeURIComponent(sid) + "&cols=" + (u.searchParams.get("cols") || "80") + "&rows=" + (u.searchParams.get("rows") || "24"), req));
    }
    if (u.pathname === "/api/vnc/console-connections" && req.method === "GET") {
      const c = await readAccount(env, u.searchParams.get("accountId") || "");
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const instanceId = u.searchParams.get("instanceId");
      const q = "/20160918/instanceConsoleConnections?compartmentId=" + encodeURIComponent(c.compartmentOCID) + (instanceId ? "&instanceId=" + encodeURIComponent(instanceId) : "");
      const x = await signedRequest(c, "GET", q);
      if (!x.response.ok) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      const items = JSON.parse(x.text).filter((i) => i.lifecycleState !== "DELETED");
      return fjson({ items });
    }
    if (u.pathname === "/api/vnc/start" && req.method === "POST") {
      const b = await req.json();
      const c = await readAccount(env, String(b.accountId || ""));
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      if (!/^ocid1\.instance\./.test(String(b.instanceId || ""))) return fjson({ error: "\u5B9E\u4F8B OCID \u65E0\u6548" }, 400);
      const kind = b.kind === "serial" ? "serial" : "vnc";
      const { privatePem, publicOpenSsh } = await generateRsaKeypair();
      const made = await signedRequest(c, "POST", "/20160918/instanceConsoleConnections", JSON.stringify({ instanceId: b.instanceId, publicKey: publicOpenSsh }));
      if (!made.response.ok) return fjson({ error: "OCI " + made.response.status + ": " + made.text.slice(0, 600) }, 502);
      const created = JSON.parse(made.text);
      const active = await pollActive(c, created.id);
      const sealed = await seal(env, privatePem);
      const id = hexid(), now = nowSec();
      await env.DB.prepare("INSERT INTO vnc_sessions(id,account_id,instance_id,connection_id,region,key_ciphertext,key_iv,kind,created_at,expires_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(id, c.id, b.instanceId, active.id, c.region, sealed.ciphertext, sealed.iv, kind, now, now + SESSION_TTL).run();
      await audit(env, "CONSOLE_CONNECTION_CREATE", active.id, { instanceId: b.instanceId, kind });
      return fjson({ ok: true, sessionId: id, connectionId: active.id, kind, expiresAt: now + SESSION_TTL }, 201);
    }
    const del = u.pathname.match(/^\/api\/vnc\/console-connections\/([^/]+)$/);
    if (del && req.method === "DELETE") {
      const c = await readAccount(env, u.searchParams.get("accountId") || "");
      if (!c) return fjson({ error: "OCI Profile \u4E0D\u5B58\u5728" }, 404);
      const cid = decodeURIComponent(del[1]);
      const x = await signedRequest(c, "DELETE", "/20160918/instanceConsoleConnections/" + encodeURIComponent(cid));
      if (!x.response.ok && x.response.status !== 404) return fjson({ error: "OCI " + x.response.status + ": " + x.text.slice(0, 500) }, 502);
      await env.DB.prepare("DELETE FROM vnc_sessions WHERE connection_id=?").bind(cid).run();
      await audit(env, "CONSOLE_CONNECTION_DELETE", cid, {});
      return fjson({ ok: true });
    }
    return fjson({ error: "\u63A5\u53E3\u4E0D\u5B58\u5728" }, 404);
  } catch (e) {
    return fjson({ error: describeSshError(e) }, 400);
  }
}
__name(handleVnc, "handleVnc");
var VncTunnel = class extends DurableObject2 {
  static {
    __name(this, "VncTunnel");
  }
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname !== "/tunnel" || req.headers.get("Upgrade") !== "websocket") return new Response("\u9700\u8981 WebSocket", { status: 426 });
    const row = await this.env.DB.prepare("SELECT * FROM vnc_sessions WHERE id=? AND expires_at>?").bind(u.searchParams.get("session") || "", nowSec()).first();
    if (!row) return fjson({ error: "\u4F1A\u8BDD\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F" }, 404);
    const cols = Number(u.searchParams.get("cols")) || 80, rows = Number(u.searchParams.get("rows")) || 24;
    const pair = new WebSocketPair();
    const client = pair[0], server = pair[1];
    server.accept();
    const kind = row.kind === "serial" ? "serial" : "vnc";
    const status = /* @__PURE__ */ __name((type, message) => {
      if (kind === "serial") {
        try {
          server.send(JSON.stringify({ type, message }));
        } catch {
        }
      }
    }, "status");
    let a = null, b = null, stream = null, closed = false;
    const queue = [];
    const cleanup = /* @__PURE__ */ __name(() => {
      if (closed) return;
      closed = true;
      try {
        stream?.close();
      } catch {
      }
      try {
        b?.end();
      } catch {
      }
      try {
        a?.end();
      } catch {
      }
      try {
        server.close(1e3, "closed");
      } catch {
      }
    }, "cleanup");
    const handle = /* @__PURE__ */ __name((d) => {
      if (typeof d === "string") {
        if (kind !== "serial") return;
        let m;
        try {
          m = JSON.parse(d);
        } catch {
          return;
        }
        if (m.type === "resize" && stream) {
          try {
            stream.setWindow(Math.max(1, m.rows | 0), Math.max(1, m.cols | 0), 0, 0);
          } catch {
          }
        } else if (m.type === "input" && typeof m.data === "string") {
          if (stream) stream.write(m.data);
        }
        return;
      }
      const bytes = new Uint8Array(d);
      if (stream) stream.write(Buffer.from(bytes));
      else queue.push(bytes);
    }, "handle");
    let chain = Promise.resolve();
    server.addEventListener("message", (ev) => {
      const d = ev.data;
      chain = chain.then(async () => handle(typeof d === "string" ? d : d instanceof Blob ? await d.arrayBuffer() : d)).catch(() => {
      });
    });
    server.addEventListener("close", cleanup);
    server.addEventListener("error", cleanup);
    (async () => {
      try {
        status("info", "\u6B63\u5728\u8FDE\u63A5 OCI \u63A7\u5236\u53F0\u7F51\u5173 ...");
        const key2 = await unseal(this.env, row.key_ciphertext, row.key_iv);
        a = await sshConnect({ host: "instance-console." + row.region + ".oci.oraclecloud.com", port: 443, username: row.connection_id, privateKey: key2, skipHostCheck: true }, 2e4);
        a.on("error", cleanup);
        a.on("close", cleanup);
        const target = kind === "serial" ? row.connection_id : row.instance_id;
        const hop = await forwardOut(a, target, 22);
        b = await sshConnect({ sock: hop, host: target, port: 22, username: target, privateKey: key2, skipHostCheck: true }, 2e4);
        b.on("error", cleanup);
        b.on("close", cleanup);
        if (kind === "serial") {
          stream = await new Promise((res, rej) => b.shell({ term: "xterm-256color", cols, rows }, (e, s) => e ? rej(e) : res(s)));
        } else {
          stream = await forwardOut(b, row.instance_id, 5900);
        }
        stream.on("data", (d) => {
          try {
            server.send(new Uint8Array(d));
          } catch {
            cleanup();
          }
        });
        stream.on("close", cleanup);
        status("ready", "\u5DF2\u8FDE\u63A5");
        for (const q of queue.splice(0)) stream.write(Buffer.from(q));
      } catch (e) {
        status("error", describeSshError(e));
        cleanup();
      }
    })();
    const headers = {};
    if ((req.headers.get("Sec-WebSocket-Protocol") || "").split(",").map((s) => s.trim()).includes("binary")) headers["Sec-WebSocket-Protocol"] = "binary";
    return new Response(null, { status: 101, webSocket: client, headers });
  }
};

// src/schema.generated.ts
var SCHEMA_STATEMENTS = [
  "CREATE TABLE IF NOT EXISTS sessions ( token_hash TEXT PRIMARY KEY, csrf_hash TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)",
  "CREATE TABLE IF NOT EXISTS login_limits ( ip_hash TEXT PRIMARY KEY, window_started_at INTEGER NOT NULL, attempts INTEGER NOT NULL, blocked_until INTEGER NOT NULL DEFAULT 0 )",
  "CREATE TABLE IF NOT EXISTS app_config ( id INTEGER PRIMARY KEY CHECK (id = 1), ciphertext TEXT NOT NULL, iv TEXT NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS audit_logs ( id INTEGER PRIMARY KEY AUTOINCREMENT, action TEXT NOT NULL, resource_id TEXT, detail TEXT, created_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC)",
  "CREATE TABLE IF NOT EXISTS oci_accounts ( id TEXT PRIMARY KEY, name TEXT NOT NULL, tenancy_ocid TEXT NOT NULL, user_ocid TEXT NOT NULL, fingerprint TEXT NOT NULL, region TEXT NOT NULL, compartment_ocid TEXT NOT NULL, private_key_ciphertext TEXT NOT NULL, private_key_iv TEXT NOT NULL, passphrase_ciphertext TEXT, passphrase_iv TEXT, proxy_url TEXT, plan_type TEXT, regions_json TEXT, tenant_meta_json TEXT, status TEXT NOT NULL DEFAULT 'unknown', last_error TEXT, last_checked_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_oci_accounts_updated ON oci_accounts(updated_at DESC)",
  "CREATE TABLE IF NOT EXISTS tasks ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, task_type TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'running', name TEXT, payload_json TEXT NOT NULL, target_count INTEGER NOT NULL DEFAULT 1, success_count INTEGER NOT NULL DEFAULT 0, attempt_count INTEGER NOT NULL DEFAULT 0, interval_sec INTEGER NOT NULL DEFAULT 60, next_run_at INTEGER NOT NULL DEFAULT 0, locked_until INTEGER, last_message TEXT, last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, FOREIGN KEY(account_id) REFERENCES oci_accounts(id) ON DELETE CASCADE )",
  "CREATE INDEX IF NOT EXISTS idx_tasks_due ON tasks(status,next_run_at)",
  "CREATE INDEX IF NOT EXISTS idx_tasks_account ON tasks(account_id,created_at DESC)",
  "CREATE TABLE IF NOT EXISTS task_logs ( id INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT, account_id TEXT, level TEXT NOT NULL, message TEXT NOT NULL, detail TEXT, created_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_task_logs_created ON task_logs(created_at DESC)",
  "CREATE TABLE IF NOT EXISTS system_secrets ( key TEXT PRIMARY KEY, ciphertext TEXT NOT NULL, iv TEXT NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS monitoring_rules ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, rule_type TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1, threshold REAL, action TEXT NOT NULL DEFAULT 'notify', settings_json TEXT NOT NULL DEFAULT '{}', last_triggered_at INTEGER, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, FOREIGN KEY(account_id) REFERENCES oci_accounts(id) ON DELETE CASCADE )",
  "CREATE TABLE IF NOT EXISTS domain_monitors ( id TEXT PRIMARY KEY, domain TEXT NOT NULL UNIQUE, enabled INTEGER NOT NULL DEFAULT 1, last_checked_at INTEGER, domain_expiry TEXT, certificate_expiry TEXT, notified_days_json TEXT NOT NULL DEFAULT '[]', last_error TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE TABLE IF NOT EXISTS ssh_connections ( id TEXT PRIMARY KEY, name TEXT NOT NULL, host TEXT NOT NULL, port INTEGER NOT NULL DEFAULT 22, username TEXT NOT NULL, auth_type TEXT NOT NULL DEFAULT 'password', secret_ciphertext TEXT, secret_iv TEXT, passphrase_ciphertext TEXT, passphrase_iv TEXT, host_fingerprint TEXT, account_id TEXT, instance_id TEXT, sort_order INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL )",
  "CREATE INDEX IF NOT EXISTS idx_ssh_connections_sort ON ssh_connections(sort_order, created_at)",
  "CREATE TABLE IF NOT EXISTS vnc_sessions ( id TEXT PRIMARY KEY, account_id TEXT NOT NULL, instance_id TEXT NOT NULL, connection_id TEXT NOT NULL, region TEXT NOT NULL, kind TEXT NOT NULL DEFAULT 'vnc', key_ciphertext TEXT NOT NULL, key_iv TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL )"
];

// src/schema.ts
var ready = null;
function ensureSchema(db) {
  if (!ready) {
    ready = (async () => {
      await db.batch(SCHEMA_STATEMENTS.map((s) => db.prepare(s)));
    })().catch((err) => {
      ready = null;
      throw err;
    });
  }
  return ready;
}
__name(ensureSchema, "ensureSchema");

// src/index.ts
var INLINE_UI = { "js/main.js": { "body": `import { api, h, mount, store, toast, fail, act } from "./core.js";
import * as P1 from "./pages-core.js";
import * as P2 from "./pages-infra.js";
import * as P3 from "./pages-tools.js";

const NAV = [
  ["\u6982\u89C8", [["dashboard", "\u{1F3E0}", "\u4EEA\u8868\u76D8", P1.dashboard], ["accounts", "\u{1F511}", "OCI \u8D26\u53F7", P1.accounts]]],
  ["\u8BA1\u7B97", [["instances", "\u{1F5A5}\uFE0F", "\u5B9E\u4F8B", P1.instances], ["tasks", "\u23F1\uFE0F", "\u5F00\u673A / \u6362 IP \u4EFB\u52A1", P1.tasks]]],
  ["\u8D44\u6E90", [["network", "\u{1F310}", "\u7F51\u7EDC", P2.network], ["storage", "\u{1F4BE}", "\u5B58\u50A8\u5377", P2.storage], ["ips", "\u{1F4CC}", "\u9884\u7559 IP", P2.reservedIps], ["objects", "\u{1F4E6}", "\u5BF9\u8C61\u5B58\u50A8", P2.objects]]],
  ["\u8FD0\u7EF4", [["ssh", "\u2328\uFE0F", "SSH / SFTP", P3.ssh], ["console", "\u{1F4FA}", "VNC / \u4E32\u884C\u63A7\u5236\u53F0", P3.consolePage], ["dns", "\u2601\uFE0F", "Cloudflare DNS", P3.dns]]],
  ["\u7EDF\u8BA1", [["traffic", "\u{1F4C8}", "\u6D41\u91CF\u7EDF\u8BA1", P2.traffic], ["cost", "\u{1F4B0}", "\u8D39\u7528\u5206\u6790", P2.cost], ["quotas", "\u{1F4CA}", "\u914D\u989D", P2.quotas], ["tenant", "\u{1F465}", "\u79DF\u6237 / IAM", P2.tenant]]],
  ["\u7CFB\u7EDF", [["monitor", "\u{1F514}", "\u76D1\u63A7", P3.monitor], ["logs", "\u{1F4DC}", "\u65E5\u5FD7", P3.logs], ["settings", "\u2699\uFE0F", "\u7CFB\u7EDF\u8BBE\u7F6E", P3.settings]]]
];
const ROUTES = Object.fromEntries(NAV.flatMap(([, items]) => items.map(([k, , l, fn]) => [k, { label: l, fn }])));

const root = document.getElementById("root");
let cleanup = null;
let activeNavGroup = "\u6982\u89C8";
let setNavGroup = () => {};

function loginView() {
  const pw = h("input", { type: "password", placeholder: "\u9762\u677F\u5BC6\u7801", autocomplete: "current-password", autofocus: true });
  const code = h("input", { inputmode: "numeric", placeholder: "TOTP \u9A8C\u8BC1\u7801\uFF08\u672A\u5F00\u542F\u53EF\u7559\u7A7A\uFF09", autocomplete: "one-time-code", maxlength: "8" });
  const submit = act(async () => {
    await api("/api/auth/login", "POST", { password: pw.value, code: code.value.trim() });
    boot();
  });
  const onEnter = (e) => { if (e.key === "Enter") submit({ currentTarget: null }); };
  pw.addEventListener("keydown", onEnter); code.addEventListener("keydown", onEnter);
  mount(root, h("div", { class: "login" }, h("div", { class: "card" },
    h("div", { class: "brand" }, h("i", null, "O"), "Ounerk"),
    h("p", { class: "muted small" }, "Oracle Cloud \u7BA1\u7406\u9762\u677F \xB7 Cloudflare Workers"),
    h("label", { class: "f" }, h("span", null, "\u5BC6\u7801"), pw),
    h("label", { class: "f" }, h("span", null, "\u4E8C\u6B65\u9A8C\u8BC1"), code),
    h("button", { class: "btn pri", style: "width:100%;justify-content:center", onclick: submit }, "\u767B\u5F55"))));
}

async function loadAccounts() {
  try { store.accounts = (await api("/api/accounts")).items || []; } catch { store.accounts = []; }
  if (!store.accounts.find((a) => a.id === store.accountId)) store.accountId = store.accounts[0]?.id || "";
}

function layout() {
  const navSections = new Map();
  const navNodes = NAV.map(([g, items]) => {
    const links = h("div", { class: "nav-items" }, items.map(([k, ic, l]) => h("a", { href: "#/" + k, "data-k": k, title: l, onclick: () => side.classList.remove("open") }, h("span", { class: "nav-icon" }, ic), h("span", { class: "nav-label" }, l))));
    const groupIcons = {
      "\u6982\u89C8": '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M14.172 7.878 8 2.52 1.828 7.878l-.656-.756 6.5-5.641h.656l6.5 5.641-.656.756Z"/><path fill-rule="evenodd" d="M4 8.101V13h2.125V9.759l.5-.5h2.75l.5.5V13H12V8.101h1V13.5l-.5.5h-9l-.5-.5V8.101h1ZM8.875 13h-1.75v-2.741h1.75V13Z"/></svg>',
      "\u8BA1\u7B97": '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill-rule="evenodd" d="M5 13L7 11H58L60 13V45L58 47H33.998V52H45.542V56H18.458V52H29.998V47H7L5 45V13ZM56 43H9V15H56V43Z"/></svg>',
      "\u8D44\u6E90": '<svg viewBox="0 0 16 16" aria-hidden="true"><g fill-rule="evenodd"><path d="M1.5 3l.5-.5h4.75l.419.227.852 1.306H14l.5.5V13l-.5.5H2l-.5-.5V3zm1 .5v9h11V5.033H7.75l-.419-.227L6.48 3.5H2.5z"/><path d="M14 8H2V7h12v1z"/></g></svg>',
      "\u7EDF\u8BA1": '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7.75 13A4.749 4.749 0 016.5 3.67V2.638A5.75 5.75 0 1013.363 9.5H12.33A4.769 4.769 0 017.75 13z"/><path d="M8 1.5l-.5.5v6l.5.5h6l.5-.5A6.508 6.508 0 008 1.5zm.5 6V2.522A5.51 5.51 0 0113.478 7.5H8.5z"/></svg>',
      "\u8FD0\u7EF4": "\u2692",
      "\u7CFB\u7EDF": "\u2699"
    };
    const header = h("button", { type: "button", class: "grp", title: g, "aria-label": g, "aria-expanded": "false", onclick: () => setNavGroup(activeNavGroup === g ? null : g) }, h("span", { class: "nav-group-left" }, h("span", { class: "nav-group-icon", html: groupIcons[g] || "\u2022" }), h("span", { class: "nav-group-label" }, g)), h("span", { class: "nav-group-chevron" }, "\u203A"));
    const section = h("div", { class: "nav-section" }, header, links);
    navSections.set(g, { section, header, links });
    return section;
  });
  const side = h("nav", { class: "side" }, h("div", { class: "brand" }, h("i", null, "O"), h("span", { class: "brand-label" }, "Ounerk"), h("button", { type:"button", class:"side-collapse-btn", title:"\u6298\u53E0\u83DC\u5355", "aria-label":"\u6298\u53E0\u83DC\u5355" }, "\u2039")), navNodes);
  const initialKey = (location.hash.replace(/^#\\//, "").split("?")[0]) || "dashboard";
  activeNavGroup = NAV.find(([, items]) => items.some(([key]) => key === initialKey))?.[0] || "\u6982\u89C8";
  setNavGroup = (group) => {
    activeNavGroup = group;
    navSections.forEach(({ section, header, links }, name) => {
      const expanded = name === group;
      section.classList.toggle("expanded", expanded);
      header.setAttribute("aria-expanded", String(expanded));
      links.hidden = !expanded;
    });
  };
  setNavGroup(activeNavGroup);
  // Measure every submenu group while visible, then apply the longest group's width globally.
  const navWidths = [...navSections.values()].map(({ links }) => {
    const wasHidden = links.hidden;
    links.hidden = false;
    links.style.position = "absolute";
    links.style.visibility = "hidden";
    const width = links.scrollWidth;
    links.style.position = "";
    links.style.visibility = "";
    links.hidden = wasHidden;
    return width;
  });
  const submenuWidth = Math.max(0, ...navWidths);
  side.style.setProperty("--submenu-width", submenuWidth + "px");
  const collapsed = localStorage.getItem("ounerk.sidebar.collapsed") === "1";
  const layoutRoot = h("div", { class: "layout" + (collapsed ? " sidebar-collapsed" : "") });
  const sel = h("select", { title: "\u5F53\u524D OCI \u8D26\u53F7", onchange: (e) => { store.accountId = e.target.value; route(); } });
  const fillSel = () => mount(sel, store.accounts.length ? store.accounts.map((a) => h("option", { value: a.id, selected: a.id === store.accountId }, a.name + " \xB7 " + a.region)) : h("option", { value: "" }, "\uFF08\u5C1A\u65E0\u8D26\u53F7\uFF09"));
  fillSel();
  let toggle;
  const sideToggle = side.querySelector(".side-collapse-btn");
  const applySidebarState = (value) => {
    const isCollapsed = !!value;
    layoutRoot.classList.toggle("sidebar-collapsed", isCollapsed);
    side.classList.toggle("collapsed", isCollapsed);
    layoutRoot.style.gridTemplateColumns = isCollapsed ? "68px minmax(0, 1fr)" : "216px minmax(0, 1fr)";
    side.querySelectorAll(".brand-label,.nav-group-label,.nav-label").forEach((el) => { el.hidden = isCollapsed; });
    side.querySelectorAll("a").forEach((el) => {
      el.style.justifyContent = isCollapsed ? "center" : "";
      el.style.padding = isCollapsed ? "10px 6px" : "";
      el.title = el.querySelector(".nav-label")?.textContent || el.title;
    });
    side.querySelectorAll(".nav-icon").forEach((el) => {
      el.style.width = isCollapsed ? "100%" : "";
      el.style.textAlign = isCollapsed ? "center" : "";
    });
    localStorage.setItem("ounerk.sidebar.collapsed", isCollapsed ? "1" : "0");
    sideToggle.textContent = isCollapsed ? "\u203A" : "\u2039";
    sideToggle.title = isCollapsed ? "\u5C55\u5F00\u83DC\u5355" : "\u6298\u53E0\u83DC\u5355";
    sideToggle.setAttribute("aria-label", sideToggle.title);
    if (toggle) {
      toggle.textContent = isCollapsed ? "\u5C55\u5F00\u83DC\u5355" : "\u6536\u8D77\u83DC\u5355";
      toggle.title = isCollapsed ? "\u5C55\u5F00\u4FA7\u680F" : "\u6298\u53E0\u4FA7\u680F";
      toggle.setAttribute("aria-expanded", String(!isCollapsed));
    }
  };
  toggle = h("button", { type: "button", class: "btn sidebar-toggle", title: collapsed ? "\u5C55\u5F00\u4FA7\u680F" : "\u6298\u53E0\u4FA7\u680F", "aria-expanded": String(!collapsed) }, collapsed ? "\u5C55\u5F00\u83DC\u5355" : "\u6536\u8D77\u83DC\u5355");
  toggle.addEventListener("click", () => applySidebarState(!layoutRoot.classList.contains("sidebar-collapsed")));
  sideToggle.addEventListener("click", () => applySidebarState(!layoutRoot.classList.contains("sidebar-collapsed")));
  const top = h("div", { class: "top" },
    h("button", { class: "btn menu-btn", onclick: () => side.classList.toggle("open") }, "\u2630"),
    toggle, sel, h("span", { class: "sp" }),
    h("button", { class: "btn sm", onclick: () => location.reload() }, "\u5237\u65B0"),
    h("button", { class: "btn sm", onclick: act(async () => { await api("/api/auth/logout", "POST"); location.reload(); }) }, "\u9000\u51FA"));
  const page = h("div", { class: "page", id: "page" });
  mount(layoutRoot, side, h("div", { class: "main" }, top, page));
  mount(root, layoutRoot);
  applySidebarState(collapsed);
  window.__refreshAccountSelect = () => fillSel();
}
async function route() {
  if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
  const key = (location.hash.replace(/^#\\//, "").split("?")[0]) || "dashboard";
  const r = ROUTES[key] || ROUTES.dashboard;
  const activeGroup = NAV.find(([, items]) => items.some(([itemKey]) => itemKey === key))?.[0] || "\u6982\u89C8";
  setNavGroup(activeGroup);
  document.querySelectorAll(".side a").forEach((a) => a.classList.toggle("on", a.dataset.k === (ROUTES[key] ? key : "dashboard")));
  const box = document.getElementById("page");
  mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));
  try { cleanup = (await r.fn(box)) || null; } catch (e) { mount(box, h("div", { class: "card" }, h("b", null, "\u52A0\u8F7D\u5931\u8D25"), h("p", null, e.message))); }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
window.__route = route;

async function boot() {
  try {
    const h0 = await fetch("/api/health").then((r) => r.json());
    if (!h0.panelPasswordConfigured || !h0.sessionSecretReady || !h0.encryptionSecretReady || !h0.secretsDistinct) {
      mount(root, h("div", { class: "login" }, h("div", { class: "card" }, h("h1", null, "\u9700\u8981\u914D\u7F6E Secrets"),
        h("p", null, "\u8BF7\u5728 Cloudflare \u63A7\u5236\u53F0 \u2192 Workers \u2192 ounerk \u2192 Settings \u2192 Variables and Secrets \u4E2D\uFF0C\u4EE5 Secret \u7C7B\u578B\u8BBE\u7F6E\uFF1A"),
        h("p", { class: "mono" }, "PANEL_PASSWORD\\nSESSION_SECRET\uFF08\u226532 \u4F4D\u968F\u673A\uFF09\\nKEY_ENCRYPTION_SECRET\uFF08\u226532 \u4F4D\u968F\u673A\uFF0C\u4E14\u4E0E SESSION_SECRET \u4E0D\u540C\uFF09"),
        h("button", { class: "btn", onclick: () => location.reload() }, "\u5DF2\u914D\u7F6E\uFF0C\u91CD\u8BD5"))));
      return;
    }
    await api("/api/auth/me");
  } catch { loginView(); return; }
  await loadAccounts();
  layout();
  route();
}
boot();
window.__reloadAccounts = async () => { await loadAccounts(); window.__refreshAccountSelect?.(); };
export { toast, fail };
`, "type": "text/javascript; charset=utf-8" }, "js/pages-core.js": { "body": `import { api, h, mount, store, toast, fail, act, modal, confirmBox, formDialog, table, tabs, badge, stateBadge, fmtTime, short, copyable, download, requireAccount, acc } from "./core.js";

const reloadAccounts = () => window.__reloadAccounts?.();
const ociStatusBadge = (status) => status === "valid" ? badge("\u6709\u6548", "ok") : stateBadge(status);

/* ============================================================== \u4EEA\u8868\u76D8 */
export async function dashboard(box) {
  const [a, t, l] = await Promise.all([api("/api/accounts"), api("/api/tasks"), api("/api/logs/tail")]);
  const tasks = t.items || [], accounts = a.items || [];
  const running = tasks.filter((x) => x.status === "running").length;
  const stat = (n, label, href) => h("a", { href, class: "card", style: "text-decoration:none;color:inherit" }, h("div", { class: "stat" }, n), h("div", { class: "muted" }, label));
  mount(box, h("h1", null, "\u4EEA\u8868\u76D8"),
    h("div", { class: "grid" },
      stat(accounts.length, "OCI \u8D26\u53F7", "#/accounts"), stat(running, "\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1", "#/tasks"),
      stat(tasks.filter((x) => x.status === "completed").length, "\u5DF2\u5B8C\u6210\u4EFB\u52A1", "#/tasks"), stat(tasks.filter((x) => x.status === "failed").length, "\u5931\u8D25\u4EFB\u52A1", "#/tasks")),
    h("h2", null, "\u8D26\u53F7\u72B6\u6001"),
    table([{ title: "\u540D\u79F0", key: "name" }, { title: "\u533A\u57DF", key: "region" }, { title: "\u5957\u9910", render: (r) => ({ free: "Free Tier", trial: "Trial", paid: "Pay As You Go / Paid", unknown: "\u9700\u624B\u52A8\u8BBE\u7F6E" }[r.plan_type || "unknown"] || "\u9700\u624B\u52A8\u8BBE\u7F6E") },
      { title: "\u72B6\u6001", render: (r) => ociStatusBadge(r.status) }, { title: "\u6700\u8FD1\u68C0\u6D4B", render: (r) => fmtTime(r.last_checked_at) }], accounts, { empty: "\u5C1A\u672A\u6DFB\u52A0 OCI \u8D26\u53F7\uFF0C\u70B9\u51FB\u5DE6\u4FA7\u300COCI \u8D26\u53F7\u300D\u5F00\u59CB\u3002" }),
    h("h2", null, "\u6700\u8FD1\u65E5\u5FD7"),
    table([{ title: "\u65F6\u95F4", render: (r) => fmtTime(r.created_at) }, { title: "\u7EA7\u522B", render: (r) => stateBadge(r.level) }, { title: "\u5185\u5BB9", key: "message" }], (l.items || []).slice(-10).reverse(), { empty: "\u6682\u65E0\u65E5\u5FD7" }));
}

/* ============================================================== OCI \u8D26\u53F7 */
function accountForm(edit) {
  const f = [
    { name: "importText", label: "\u667A\u80FD\u5BFC\u5165 config / \u63A7\u5236\u53F0\u7247\u6BB5 / \u79C1\u94A5\uFF08\u76F4\u63A5\u7C98\u8D34\uFF09", type: "textarea", value: "", placeholder: "\u76F4\u63A5\u7C98\u8D34 OCI config\u3001\u63A7\u5236\u53F0\u914D\u7F6E\u7247\u6BB5\u3001JSON \u6216\u5305\u542B PEM \u79C1\u94A5\u7684\u5B8C\u6574\u6587\u672C\uFF1B\u4E5F\u53EF\u9009\u62E9 config + PEM \u6587\u4EF6", full: true },
    { name: "name", label: "\u8D26\u53F7\u540D\u79F0", value: edit?.name, required: true },
    { name: "region", label: "Region\uFF08\u5982 ap-tokyo-1\uFF09", value: edit?.region, required: true },
    { name: "tenancyOCID", label: "Tenancy OCID", value: edit?.tenancy_ocid, required: !edit, full: true },
    { name: "userOCID", label: "User OCID", value: edit?.user_ocid, required: !edit, full: true },
    { name: "fingerprint", label: "API Key Fingerprint", value: edit?.fingerprint, required: !edit, full: true },
    { name: "compartmentOCID", label: "Compartment OCID\uFF08\u7559\u7A7A = Tenancy \u6839\u533A\u95F4\uFF09", value: edit?.compartment_ocid, full: true },
    { name: "privateKey", label: edit ? "\u79C1\u94A5 PEM\uFF08\u7559\u7A7A\u5219\u4E0D\u4FEE\u6539\uFF09" : "API \u79C1\u94A5 PEM", type: "textarea", required: !edit, placeholder: "-----BEGIN RSA PRIVATE KEY----- \u6216 -----BEGIN PRIVATE KEY-----", full: true }
  ];
  const parseImport = (raw, inputs) => {
    const text = String(raw || "").replace(/^\\uFEFF/, "").replace(/\\r/g, "");
    const values = {};
    const normKey = (key) => String(key).toLowerCase().replace(/[\\s_.-]/g, "");
    const aliases = {
      name: ["name", "accountname", "\u8D26\u53F7\u540D\u79F0"], region: ["region", "regionidentifier", "\u533A\u57DF"],
      tenancyOCID: ["tenancy", "tenancyocid", "\u79DF\u6237ocid"],
      userOCID: ["user", "userocid", "\u7528\u6237ocid"],
      fingerprint: ["fingerprint", "keyfingerprint", "apikeyfingerprint", "\u6307\u7EB9"],
      compartmentOCID: ["compartment", "compartmentocid", "\u533A\u95F4ocid"]
    };
    let obj = null;
    try { obj = JSON.parse(text); } catch {}
    const sources = [];
    if (obj && typeof obj === "object") {
      sources.push(obj);
      if (obj.config && typeof obj.config === "object") sources.push(obj.config);
      if (obj.credentials && typeof obj.credentials === "object") sources.push(obj.credentials);
    }
    let profileName = "";
    for (const line of text.split("\\n")) {
      const section = line.match(/^\\s*\\[([^\\]]+)\\]\\s*$/);
      if (section) { if (!profileName && section[1].trim().toLowerCase() !== "default") profileName = section[1].trim(); continue; }
      const m = line.match(/^\\s*([\\w .-]+)\\s*=\\s*(.*?)\\s*$/);
      if (m && !m[1].startsWith("#")) values[normKey(m[1])] = m[2].replace(/^["']|["']$/g, "");
      const c = line.match(/^\\s*(?:export\\s+)?([\\w .-]+)\\s*:\\s*(.*?)\\s*$/);
      if (c) values[normKey(c[1])] = c[2].replace(/^["']|["']$/g, "");
    }
    for (const source of sources) for (const [k,v] of Object.entries(source)) {
      if (typeof v === "string") values[normKey(k)] = v;
      else if (v != null && typeof v !== "object") values[normKey(k)] = String(v);
    }
    for (const [field, keys] of Object.entries(aliases)) {
      const hit = keys.map(k => values[normKey(k)]).find(v => v && v.trim());
      if (hit) inputs[field].value = hit.trim();
    }
    const key = text.match(/-----BEGIN (?:RSA )?PRIVATE KEY-----[\\s\\S]+?-----END (?:RSA )?PRIVATE KEY-----|-----BEGIN ENCRYPTED PRIVATE KEY-----[\\s\\S]+?-----END ENCRYPTED PRIVATE KEY-----/);
    const jsonKey = values.privatekey || values.apiprivatekey;
    if (key) inputs.privateKey.value = key[0].trim();
    else if (jsonKey && jsonKey.includes("-----BEGIN")) inputs.privateKey.value = jsonKey.trim();
    if (!inputs.name.value.trim()) inputs.name.value = profileName || (inputs.region.value.trim() ? "OCI-" + inputs.region.value.trim() : "OCI\u8D26\u53F7");
    const count = Object.values(aliases).filter(keys => keys.some(k => values[normKey(k)])).length + ((key || (jsonKey && jsonKey.includes("-----BEGIN"))) ? 1 : 0);
    if (!count) throw new Error("\u672A\u8BC6\u522B\u5230 OCI \u914D\u7F6E\u3002\u8BF7\u7C98\u8D34 config/\u63A7\u5236\u53F0\u7247\u6BB5\uFF0C\u6216\u540C\u65F6\u9009\u62E9 config \u4E0E PEM \u79C1\u94A5\u6587\u4EF6\u3002");
    if (values.keyfile && !inputs.privateKey.value.trim()) throw new Error("\u8BC6\u522B\u5230 key_file \u8DEF\u5F84\uFF0C\u4F46\u6D4F\u89C8\u5668\u65E0\u6CD5\u8BFB\u53D6\u670D\u52A1\u5668\u672C\u5730\u8DEF\u5F84\uFF1B\u8BF7\u540C\u65F6\u9009\u62E9\u5BF9\u5E94\u7684 .pem \u79C1\u94A5\u6587\u4EF6\u3002");
    return count;
  };
  return formDialog(edit ? "\u7F16\u8F91\u8D26\u53F7" : "\u6DFB\u52A0 OCI \u8D26\u53F7", f, {
    size: "wide",
    extra: (inputs) => {
      const source = inputs.importText;
      const picker = h("input", { type: "file", accept: ".pem,.key,.txt,.config,.json", multiple: true });
      const parse = () => {
        const n = parseImport(source.value, inputs);
        toast("\u5DF2\u81EA\u52A8\u8BC6\u522B\u5E76\u586B\u5165 " + n + " \u9879 OCI \u914D\u7F6E", "ok");
      };
      const autoParse = () => {
        if (!source.value.trim()) return;
        try { parseImport(source.value, inputs); } catch { /* \u8F93\u5165\u5C1A\u672A\u5B8C\u6574\u65F6\u7EE7\u7EED\u7B49\u5F85\u540E\u7EED\u5185\u5BB9 */ }
      };
      source.addEventListener("input", autoParse);
      source.addEventListener("paste", () => queueMicrotask(autoParse));
      picker.onchange = act(async () => {
        const files = Array.from(picker.files || []);
        if (!files.length) return;
        let joined = source.value.trim();
        for (const file of files) joined += (joined ? "\\n\\n" : "") + "# " + file.name + "\\n" + await file.text();
        source.value = joined;
        autoParse();
      });
      return h("div", { class: "full" },
        h("div", { class: "row", style: "margin:8px 0" }, picker),
        h("p", { class: "small muted" }, "\u7C98\u8D34\u6216\u8F93\u5165\u65F6\u81EA\u52A8\u8BC6\u522B\u5E76\u586B\u5165\u4E0B\u65B9\u5B57\u6BB5\uFF0C\u65E0\u9700\u70B9\u51FB\u89E3\u6790\u3002\u652F\u6301 OCI config\u3001\u63A7\u5236\u53F0\u7247\u6BB5\u3001JSON\u3001RSA PKCS#1 / PKCS#8 PEM\uFF1B\u79C1\u94A5\u4EC5\u5728\u6D4F\u89C8\u5668\u8BFB\u53D6\u540E\u52A0\u5BC6\u4FDD\u5B58\u3002"));
    }
  });
}

export async function accounts(box) {
  const load = async () => {
    const [{ items }] = await Promise.all([api("/api/accounts")]);
    mount(box, h("h1", null, "OCI \u8D26\u53F7", h("button", { class: "btn pri", onclick: add }, "\uFF0B \u6DFB\u52A0"), h("button", { class: "btn", onclick: act(importBackup) }, "\u5BFC\u5165\u5907\u4EFD")),
      table([
        { title: "\u540D\u79F0", render: (r) => h("b", null, r.name) }, { title: "\u533A\u57DF", key: "region" },
        { title: "Tenancy", render: (r) => copyable(r.tenancy_ocid, short(r.tenancy_ocid)) },
        { title: "\u5957\u9910", render: (r) => h("select", { title: "OCI API \u4E0D\u63D0\u4F9B\u53EF\u53EF\u9760\u8BC6\u522B Free Tier / Trial / Paid \u7684\u5957\u9910\u5B57\u6BB5\uFF0C\u8BF7\u6309\u63A7\u5236\u53F0\u201C\u5347\u7EA7\u548C\u7BA1\u7406\u4ED8\u6B3E\u201D\u9875\u9762\u9009\u62E9", onchange: act(async (e) => { await api("/api/accounts/" + r.id + "/plan-type", "POST", { planType: e.target.value }); }, { ok: "\u5957\u9910\u5DF2\u66F4\u65B0" }) }, [["unknown","\u672A\u8BC6\u522B\uFF08\u624B\u52A8\u9009\u62E9\uFF09"],["free","Free Tier"],["trial","Trial"],["paid","Pay As You Go / Paid"]].map(([v,l]) => h("option", { value: v, selected: v === (r.plan_type || "unknown") }, l))) },
        { title: "\u72B6\u6001", render: (r) => h("span", null, ociStatusBadge(r.status), r.last_error ? h("div", { class: "small muted", title: r.last_error }, short(r.last_error, 30)) : null) },
        { title: "\u64CD\u4F5C", render: (r) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: act(async () => { await api("/api/accounts/" + r.id + "/test", "POST"); await load(); await reloadAccounts(); }, { ok: "OCI API \u8BA4\u8BC1\u6210\u529F" }) }, "\u6D4B\u8BD5"),
          h("button", { class: "btn sm", onclick: () => edit(r) }, "\u7F16\u8F91"),
          h("button", { class: "btn sm", onclick: () => clone(r) }, "\u514B\u9686\u5230\u5176\u4ED6\u533A\u57DF"),
          h("button", { class: "btn sm", onclick: () => compartments(r) }, "\u9009\u62E9\u533A\u95F4"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u8D26\u53F7\u300C" + r.name + "\u300D\uFF1F\u76F8\u5173\u4EFB\u52A1\u5C06\u65E0\u6CD5\u7EE7\u7EED\u6267\u884C\u3002")) { await api("/api/accounts/" + r.id, "DELETE"); await load(); await reloadAccounts(); } }) }, "\u5220\u9664")) }
      ], items, { empty: "\u8FD8\u6CA1\u6709 OCI \u8D26\u53F7\u3002\u70B9\u51FB\u300C\u6DFB\u52A0\u300D\uFF0C\u586B\u5199\u79DF\u6237 OCID\u3001\u7528\u6237 OCID\u3001\u6307\u7EB9\u3001Region \u4E0E\u79C1\u94A5\u3002" }));
  };
  const add = async () => {
    const v = await accountForm(); if (!v) return;
    delete v.importText;
    try {
      const created = await api("/api/accounts", "POST", v);
      await api("/api/accounts/" + created.id + "/test", "POST");
      toast("\u8D26\u53F7\u5DF2\u4FDD\u5B58\uFF0COCI \u8BA4\u8BC1\u6821\u9A8C\u6210\u529F", "ok");
      await load(); await reloadAccounts();
    } catch (e) {
      toast("\u8D26\u53F7\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u81EA\u52A8\u6821\u9A8C\u672A\u901A\u8FC7\uFF1A" + (e?.message || String(e)), "err");
      await load(); await reloadAccounts();
    }
  };
  const edit = async (r) => { const v = await accountForm(r); if (!v) return; if (!v.privateKey) delete v.privateKey; try { await api("/api/accounts/" + r.id, "PATCH", v); toast("\u5DF2\u4FDD\u5B58", "ok"); await load(); await reloadAccounts(); } catch (e) { fail(e); } };
  const clone = async (r) => {
    let regions = [];
    try { regions = ((await api("/api/accounts/" + r.id + "/regions")).items || []).map((x) => x.regionName).filter(Boolean); } catch { /* \u5FFD\u7565\uFF0C\u5141\u8BB8\u624B\u8F93 */ }
    const v = await formDialog("\u514B\u9686\u8D26\u53F7\u5230\u5176\u4ED6\u533A\u57DF", [
      { name: "region", label: "\u76EE\u6807 Region", type: regions.length ? "select" : "text", options: regions.map((x) => [x, x]), required: true, hint: regions.length ? "\u6765\u81EA\u79DF\u6237\u5DF2\u8BA2\u9605\u533A\u57DF" : "" },
      { name: "name", label: "\u540D\u79F0\uFF08\u53EF\u7A7A\uFF09" }]);
    if (!v) return;
    try { await api("/api/accounts/" + r.id + "/clone", "POST", v); toast("\u5DF2\u514B\u9686", "ok"); await load(); await reloadAccounts(); } catch (e) { fail(e); }
  };
  const compartments = async (r) => {
    const d = await api("/api/accounts/" + r.id + "/compartments");
    const list = [{ id: r.tenancy_ocid, name: "\uFF08\u6839\u533A\u95F4 / Tenancy\uFF09" }, ...(d.items || []).filter((c) => c.lifecycleState === "ACTIVE")];
    const v = await formDialog("\u9009\u62E9\u9ED8\u8BA4\u533A\u95F4", [{ name: "compartmentOCID", label: "Compartment", type: "select", options: list.map((c) => [c.id, c.name + " \u2014 " + short(c.id, 10)]), value: r.compartment_ocid }]);
    if (!v) return;
    await api("/api/accounts/" + r.id, "PATCH", { compartmentOCID: v.compartmentOCID }); toast("\u5DF2\u66F4\u65B0", "ok"); load();
  };
  const importBackup = async () => {
    const i = h("input", { type: "file", accept: ".json" });
    i.onchange = act(async () => { const d = JSON.parse(await i.files[0].text()); const r = await api("/api/backup/import", "POST", d); toast("\u6062\u590D\u5B8C\u6210\uFF1A" + JSON.stringify(r), "ok"); await load(); await reloadAccounts(); });
    i.click();
  };
  await load();
}

/* ============================================================== \u5F00\u673A\u5BF9\u8BDD\u6846\uFF08\u5B9E\u4F8B\u9875\u4E0E\u4EFB\u52A1\u9875\u5171\u7528\uFF09 */
export async function launchDialog(prefill = {}) {
  const [opt, ] = await Promise.all([api(acc() + "/launch-options")]);
  const ads = (opt.availabilityDomains || []).map((a) => a.name);
  const shapes = [...new Set((opt.shapes || []).map((s) => s.shape))].sort();
  const templateDefs = [
    {id:"arm-basic",label:"ARM \u57FA\u7840\u914D\u7F6E",shape:/VM\\.Standard\\.A1\\.Flex/i,cpu:1,mem:6,disk:50},
    {id:"arm-standard",label:"ARM \u6807\u51C6\u914D\u7F6E",shape:/VM\\.Standard\\.A1\\.Flex/i,cpu:2,mem:12,disk:50},
    {id:"arm-performance",label:"ARM \u9AD8\u6027\u80FD\u914D\u7F6E",shape:/VM\\.Standard\\.A1\\.Flex/i,cpu:4,mem:24,disk:50},
    {id:"arm-a2",label:"ARM A2",shape:/VM\\.Standard\\.A2\\.Flex/i,cpu:4,mem:24,disk:200,paid:true,cpuRate:.014,memRate:.002},
    {id:"amd-basic",label:"AMD \u57FA\u7840\u914D\u7F6E",shape:/VM\\.Standard\\.E2\\.1\\.Micro/i,cpu:1,mem:1,disk:50,fixed:true},
    {id:"amd-e3",label:"AMD E3",shape:/VM\\.Standard3\\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.04,memRate:.0015},
    {id:"amd-e4",label:"AMD E4",shape:/VM\\.Standard\\.E4\\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.025,memRate:.0015},
    {id:"amd-e5",label:"AMD E5",shape:/VM\\.Standard\\.E5\\.Flex/i,cpu:4,mem:24,disk:50,paid:true,cpuRate:.03,memRate:.002}
  ].map(t=>({...t,shapeName:shapes.find(s=>t.shape.test(s))||""})).filter(t=>t.shapeName);
  const shapeOptionLabel = (s) => {
    const names = [["VM.Standard.A1.Flex","ARM \u514D\u8D39 A1 Flex"],["VM.Standard.A2.Flex","ARM A2\uFF08\u4ED8\u8D39\uFF09"],["VM.Standard.E2.1.Micro","AMD \u514D\u8D39 E2 Micro"],["VM.Standard3.Flex","AMD E3\uFF08\u4ED8\u8D39\uFF09"],["VM.Standard.E4.Flex","AMD E4\uFF08\u4ED8\u8D39\uFF09"],["VM.Standard.E5.Flex","AMD E5\uFF08\u4ED8\u8D39\uFF09"]];
    const match=names.find(([key])=>s.includes(key));
    return match ? match[1]+" \xB7 "+s : s;
  };
  const templatePrice = (t) => {
    if(!t.paid) return "";
    const hourly=t.cpu*t.cpuRate+t.mem*t.memRate+t.disk*.0255/744;
    return "\u2248 $"+hourly.toFixed(3)+"/h \xB7 \u2248 $"+(hourly*744).toFixed(2)+"/\u6708";
  };

  const subnets = opt.subnets || [];
  let bootQuota = null;
  try { bootQuota = await api(acc() + "/boot-volume-quota"); } catch { /* optional live quota */ }
  const S = {};
  const sel = (opts, val) => h("select", null, opts.map(([v, l]) => h("option", { value: v, selected: v === val }, l)));
  const inp = (v = "", type = "text", ph = "") => h("input", { type, value: v, placeholder: ph });
  S.mode = sel([["now", "\u7ACB\u5373\u521B\u5EFA\u4E00\u6B21"], ["task", "\u62A2\u673A\u4EFB\u52A1\uFF08\u5FAA\u73AF\u91CD\u8BD5\u76F4\u5230\u6210\u529F\uFF09"]], prefill.mode || "now");
  S.name = inp(prefill.displayName || "ounerk-" + Math.random().toString(36).slice(2, 6));
  S.ad = sel(ads.map((a) => [a, a]), prefill.availabilityDomain);
  S.shape = sel(shapes.map((s) => [s, shapeOptionLabel(s)]), prefill.shape || shapes.find((s) => /A1\\.Flex/.test(s)) || shapes[0]);
  S.ocpus = inp(prefill.ocpus || 4, "number"); S.mem = inp(prefill.memoryInGBs || 24, "number");
  S.boot = inp(prefill.bootVolumeSizeInGBs || 50, "number");
  S.dayGap = inp("", "text", "\u4F8B\u5982 1-8\uFF0C\u7559\u7A7A\u5168\u5929");
  S.os = sel([["Canonical Ubuntu", "Ubuntu"], ["Oracle Linux", "Oracle Linux"], ["Oracle Autonomous Linux", "Autonomous Linux"], ["CentOS", "CentOS"], ["", "\u5168\u90E8\u955C\u50CF\uFF08\u542B\u81EA\u5B9A\u4E49\uFF09"]], "Canonical Ubuntu");
  S.image = h("select", null);
  S.subnet = sel(subnets.map((s) => [s.id, s.displayName + " (" + s.cidrBlock + ")"]), prefill.subnetId);
  S.key = h("textarea", { placeholder: "ssh-ed25519 AAAA\u2026\uFF08\u53EF\u7559\u7A7A\uFF0C\u4EC5\u7528\u5BC6\u7801\u767B\u5F55\u65F6\uFF09" }); S.key.value = prefill.sshPublicKey || "";
  S.pw = inp(prefill.rootPassword || "", "text", "\u53EF\u9009\uFF1A\u8BBE\u7F6E root \u5BC6\u7801\uFF088-64 \u4F4D\uFF09");
  if (!prefill.rootPassword) { try { S.pw.value = (await api("/api/tools/random-password")).password; } catch { /* allow manual password entry */ } }
  S.ipv6 = h("input", { type: "checkbox" }); S.pub = h("input", { type: "checkbox" }); S.pub.checked = true;
  S.interval = inp(60, "number"); S.count = inp(1, "number");
  S.dayGap = inp("", "text", "\u4F8B\u5982 1-8\uFF0C\u7559\u7A7A\u5168\u5929");
  const flexRows = h("div", { class: "fgrid full" });
  const taskRows = h("div", { class: "fgrid full" });
  const templateCards = h("div", { class:"boot-template-grid" });
  const renderTemplateCards = () => mount(templateCards, templateDefs.map(t => h("button", {
    type:"button",
    class:"boot-template-card"+(t.shapeName===S.shape.value&&t.cpu===Number(S.ocpus.value)&&t.mem===Number(S.mem.value)&&t.disk===Number(S.boot.value)?" selected":""),
    onclick:()=>{S.shape.value=t.shapeName;S.ocpus.value=t.cpu;S.mem.value=t.mem;S.boot.value=t.disk;refreshShape();}
  },h("strong",null,t.label),h("span",null,t.cpu+" OCPU \xB7 "+t.mem+" GB \u5185\u5B58 \xB7 "+t.disk+" GB \u5F15\u5BFC\u5377"),
    h("span",{class:t.paid?"template-paid":"template-free"},t.paid?"\u4ED8\u8D39\u6A21\u677F \xB7 "+templatePrice(t):"\u514D\u8D39\u914D\u7F6E"))));
  const quickSpecs = h("div", { class: "launch-presets" },
    ...[[1,6],[2,12],[4,24],[8,48]].map(([cpu,mem]) => h("button", { type:"button", class:"btn sm", onclick: () => { S.ocpus.value=cpu; S.mem.value=mem; } }, cpu + " OCPU \xB7 " + mem + " GB")));
  const lab = (t, el, cls = "") => h("label", { class: "f " + cls }, h("span", null, t), el);
  const refreshImages = async () => {
    mount(S.image, h("option", { value: "" }, "\u52A0\u8F7D\u4E2D\u2026"));
    try {
      const q = new URLSearchParams(); if (S.os.value) q.set("operatingSystem", S.os.value); q.set("shape", S.shape.value);
      const d = await api(acc() + "/images?" + q);
      const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
      const latest = new Map();
      const images = [...(d.items || [])].sort((a, b) =>
        new Date(b.timeCreated || 0).getTime() - new Date(a.timeCreated || 0).getTime()
      );
      for (const image of images) {
        const name = String(image.displayName || "");
        if (/GPU|OKE|Cloud-Developer/i.test(name)) continue;
        const rawOs = String(image.operatingSystem || "").trim();
        const osName = /ubuntu/i.test(rawOs) ? "Ubuntu" : rawOs.replace(/^Canonical\\s+/i, "");
        const selectedOs = String(S.os.value || "").trim();
        if (selectedOs && !(/ubuntu/i.test(selectedOs) ? /ubuntu/i.test(rawOs) : selectedOs === "Oracle Autonomous Linux" ? /autonomous/i.test(rawOs) : selectedOs === "CentOS" ? /centos/i.test(rawOs) : rawOs.toLowerCase() === selectedOs.toLowerCase())) continue;
        const version = String(image.operatingSystemVersion || name.match(/\\d{2}\\.\\d{2}/)?.[0] || "").trim();
        if (!version) continue;
        const variant = /minimal/i.test(name) ? "minimal" : "full";
        const key = [osName, version, variant].join("|");
        if (!latest.has(key)) latest.set(key, image);
      }
      const versions = new Map();
      for (const [key, image] of latest) {
        const [osName, version, variant] = key.split("|");
        const groupKey = [osName, version].join("|");
        if (!versions.has(groupKey)) versions.set(groupKey, { osName, version, full: null, minimal: null });
        versions.get(groupKey)[variant] = image;
      }
      const options = [...versions.values()]
        .sort((a, b) => collator.compare(a.osName, b.osName) || collator.compare(a.version, b.version))
        .flatMap((group) => [
          group.full ? h("option", { value: group.full.id }, group.osName + " " + group.version) : null,
          group.minimal ? h("option", { value: group.minimal.id }, group.osName + " " + group.version.replace(/\\s*(?:aarch64\\s*)?minimal\\s*$/i, "").trim() + (group.version.toLowerCase().includes("minimal") ? "" : " Minimal")) : null
        ].filter(Boolean));
      mount(S.image, options.length ? options : h("option", { value: "" }, "\u6CA1\u6709\u517C\u5BB9\u955C\u50CF"));
    } catch (e) { mount(S.image, h("option", { value: "" }, "\u52A0\u8F7D\u5931\u8D25\uFF1A" + e.message)); }
  };
  const refreshShape = () => { const flex = /\\.Flex$/i.test(S.shape.value); flexRows.style.display = flex ? "" : "none"; refreshImages(); renderTemplateCards(); };
  const refreshMode = () => { taskRows.style.display = S.mode.value === "task" ? "" : "none"; };
  S.shape.onchange = refreshShape; S.os.onchange = refreshImages; S.mode.onchange = refreshMode;
  mount(flexRows, lab("OCPU \u6570\u91CF", S.ocpus), lab("\u5185\u5B58 GB", S.mem), h("div", { class: "launch-spec-presets" }, quickSpecs));
  mount(taskRows, lab("\u91CD\u8BD5\u95F4\u9694\uFF08\u79D2\uFF0C\u226530\uFF09", S.interval), lab("\u9700\u8981\u5F00\u51FA\u7684\u6570\u91CF", S.count), lab("\u6BCF\u65E5\u5F00\u673A\u65F6\u6BB5\uFF08UTC \u670D\u52A1\u5668\u65F6\u95F4\uFF09", S.dayGap, "full"));
  const netBtn = h("button", { class: "btn sm", onclick: act(async () => {
    const r = await api(acc() + "/ensure-network", "POST");
    const sn = r.subnet; mount(S.subnet, h("option", { value: sn.id }, sn.displayName + " (" + sn.cidrBlock + ")")); toast(r.created ? "\u5DF2\u81EA\u52A8\u521B\u5EFA VCN \u4E0E\u5B50\u7F51" : "\u5DF2\u6709\u53EF\u7528\u516C\u7F51\u5B50\u7F51", "ok");
  }) }, "\u6CA1\u6709\u5B50\u7F51\uFF1F\u81EA\u52A8\u521B\u5EFA\u7F51\u7EDC");
  const keyBtn = h("button", { class: "btn sm", onclick: act(async () => {
    const k = await api("/api/tools/ssh-keypair", "POST"); S.key.value = k.publicKey;
    download("ounerk_" + S.name.value + "_" + k.type + ".pem", k.privateKey, "text/plain"); toast("\u79C1\u94A5\u5DF2\u4E0B\u8F7D\uFF0C\u8BF7\u59A5\u5584\u4FDD\u5B58\uFF08\u670D\u52A1\u5668\u4E0D\u4FDD\u7559\uFF09", "ok");
  }) }, "\u751F\u6210\u5BC6\u94A5\u5BF9\u5E76\u4E0B\u8F7D\u79C1\u94A5");
  const pwBtn = h("button", { class: "btn sm", onclick: act(async () => { S.pw.value = (await api("/api/tools/random-password")).password; }) }, "\u968F\u673A\u5BC6\u7801");
  const section = (title, hint, content) => h("section", { class: "launch-section" },
    h("div", { class: "launch-section-head" }, h("strong", null, title), hint ? h("span", { class: "small muted" }, hint) : null), content);
  const body = h("div", { class: "launch-form" },
    section("\u4EFB\u52A1\u8BBE\u7F6E", "\u9009\u62E9\u7ACB\u5373\u521B\u5EFA\u6216\u6301\u7EED\u91CD\u8BD5", h("div", { class: "fgrid" },
      lab("\u6267\u884C\u6A21\u5F0F", S.mode, "full"), lab("\u4EFB\u52A1 / \u5B9E\u4F8B\u540D\u79F0", S.name), lab("\u53EF\u7528\u57DF", S.ad), lab("\u91CD\u8BD5\u95F4\u9694\uFF08\u79D2\uFF09", S.interval), lab("\u76EE\u6807\u6570\u91CF", S.count))),
    section("\u9009\u62E9\u5B9E\u4F8B\u6A21\u677F", "\u53EF\u6309\u9700\u81EA\u5B9A\u4E49 CPU\u3001\u5185\u5B58\u4E0E\u5F15\u5BFC\u5377\u5BB9\u91CF\uFF0C\u518D\u8BBE\u7F6E\u7CFB\u7EDF\u955C\u50CF\u3001\u6570\u91CF\u548C\u5F00\u673A\u65F6\u95F4\u3002", h("div", null,
      templateCards, h("div", { class:"fgrid boot-custom-shape" }, lab("Shape\uFF08\u53EF\u624B\u52A8\u9009\u62E9\uFF09", S.shape), h("div", { class:"full boot-disk-presets" }, h("div", { class:"small muted" }, "\u5F15\u5BFC\u5377\u5BB9\u91CF\uFF08GB\uFF09 \xB7 \u514D\u8D39\u8D26\u53F7 200 GB \u53C2\u8003\u989D\u5EA6"), bootQuota ? h("div", { class:"small muted" }, "\u4E91\u7AEF\u5B9E\u65F6\u5DF2\u7528 "+bootQuota.usedStorageGb+" GB \xB7 \u53C2\u8003\u5269\u4F59 "+bootQuota.remainingFreeGb+" GB / 200 GB") : h("div", { class:"small muted" }, "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u4E91\u7AEF\u5F15\u5BFC\u5377\u7528\u91CF"), h("div", { class:"launch-presets" }, ...[47,50,100,150,200].map(v=>h("button",{type:"button",class:"btn sm",onclick:()=>{S.boot.value=v;renderTemplateCards();}},v+" GB"))), lab("\u81EA\u5B9A\u4E49\u5BB9\u91CF",S.boot)), flexRows))),
    section("\u62A2\u673A\u7B56\u7565", "\u4EC5\u5728\u62A2\u673A\u4EFB\u52A1\u6A21\u5F0F\u4E0B\u751F\u6548\uFF1B\u5BB9\u91CF\u4E0D\u8DB3\u65F6\u6309\u95F4\u9694\u81EA\u52A8\u91CD\u8BD5", taskRows),
    section("\u64CD\u4F5C\u7CFB\u7EDF\u4E0E\u7F51\u7EDC", "\u955C\u50CF\u5FC5\u987B\u4E0E\u6240\u9009 Shape \u517C\u5BB9", h("div", { class: "fgrid" },
      lab("\u64CD\u4F5C\u7CFB\u7EDF", S.os), lab("\u955C\u50CF\u7248\u672C", S.image), lab("\u5B50\u7F51", S.subnet, "full"),
      h("div", { class: "full row launch-tools" }, netBtn),
      h("label", { class: "f" }, h("div", { class: "row" }, S.pub, "\u5206\u914D\u516C\u7F51 IPv4")),
      h("label", { class: "f" }, h("div", { class: "row" }, S.ipv6, "\u5206\u914D IPv6")))),
    section("\u767B\u5F55\u914D\u7F6E", "\u5DF2\u81EA\u52A8\u751F\u6210\u521D\u59CB\u5BC6\u7801\uFF0C\u53EF\u67E5\u770B\u5E76\u590D\u5236\uFF1B\u4E5F\u53EF\u624B\u52A8\u4FEE\u6539\u3002", h("div", { class: "fgrid" },
      lab("SSH \u516C\u94A5", S.key, "full"),
      h("div", { class: "full row launch-tools" }, keyBtn),
      lab("\u81EA\u52A8\u751F\u6210\u7684\u521D\u59CB\u5BC6\u7801", S.pw, "full"),
      h("div", { class: "full row launch-tools" }, pwBtn, h("span", { class: "small muted" }, "\u5BC6\u7801\u901A\u8FC7 cloud-init \u914D\u7F6E\uFF0C\u8BF7\u59A5\u5584\u4FDD\u5B58")))));
  
  renderTemplateCards(); refreshShape(); refreshMode();
  return new Promise((resolve) => {
    let done = false;
    modal({ title: prefill.mode === "task" ? "\u65B0\u5EFA\u62A2\u673A\u4EFB\u52A1" : "\u521B\u5EFA OCI \u5B9E\u4F8B", size: "wide launch-dialog", body, onClose: () => { if (!done) resolve(false); },
      actions: [{ label: "\u53D6\u6D88", run: (c) => { done = true; resolve(false); c(); } }, { label: S.mode.value === "task" ? "\u521B\u5EFA\u62A2\u673A\u4EFB\u52A1" : "\u63D0\u4EA4\u521B\u5EFA", cls: "pri", run: async (c) => {
        const flex = /\\.Flex$/i.test(S.shape.value);
        const payload = { availabilityDomain: S.ad.value, shape: S.shape.value, imageId: S.image.value, subnetId: S.subnet.value, displayName: S.name.value.trim(),
          bootVolumeSizeInGBs: Number(S.boot.value), sshPublicKey: S.key.value.trim() || undefined, rootPassword: S.pw.value || undefined, dayGap: S.dayGap.value.trim(),
          assignPublicIp: S.pub.checked, assignIpv6: S.ipv6.checked };
        if (!payload.displayName) throw new Error("\u8BF7\u8F93\u5165\u5B9E\u4F8B\u540D\u79F0");
        if (!payload.availabilityDomain || !payload.shape) throw new Error("\u8BF7\u9009\u62E9\u53EF\u7528\u57DF\u548C Shape");
        if (!payload.imageId || !payload.subnetId) throw new Error("\u8BF7\u9009\u62E9\u955C\u50CF\u4E0E\u5B50\u7F51");
        if (Number(payload.bootVolumeSizeInGBs) < 47 || Number(payload.bootVolumeSizeInGBs) > 32768) throw new Error("\u542F\u52A8\u5377\u5BB9\u91CF\u9700\u5728 47\u201332768 GB \u4E4B\u95F4");
        if (payload.dayGap && !/^(?:[0-9]|1[0-9]|2[0-3])-(?:[1-9]|1[0-9]|2[0-4])$/.test(payload.dayGap)) throw new Error("\u6BCF\u65E5\u5F00\u673A\u65F6\u6BB5\u683C\u5F0F\u5E94\u4E3A 1-8\uFF0C\u7559\u7A7A\u8868\u793A\u5168\u5929");
        if (flex) { payload.ocpus = Number(S.ocpus.value); payload.memoryInGBs = Number(S.mem.value); }
        const createRetryTask = async () => api("/api/tasks", "POST", { accountId: store.accountId, taskType: "launch", name: "\u62A2\u673A " + payload.displayName, payload, targetCount: Number(S.count.value) || 1, intervalSec: Math.max(30, Number(S.interval.value) || 60) });
        if (S.mode.value === "now") {
          try {
            await api(acc() + "/instances", "POST", payload);
            toast("OCI \u5DF2\u63A5\u53D7\u521B\u5EFA\u8BF7\u6C42", "ok");
          } catch (e) {
            if (!/out of host capacity|outofhostcapacity|insufficientcapacity|capacity/i.test(e?.message || String(e))) throw e;
            await createRetryTask();
            toast("\u5F53\u524D OCI \u4E3B\u673A\u5BB9\u91CF\u4E0D\u8DB3\uFF0C\u5DF2\u81EA\u52A8\u8F6C\u4E3A\u62A2\u673A\u4EFB\u52A1\uFF0C\u7A0D\u540E\u6309\u95F4\u9694\u91CD\u8BD5", "ok");
          }
        } else {
          if (!Number.isInteger(Number(S.count.value)) || Number(S.count.value) < 1 || Number(S.count.value) > 100) throw new Error("\u76EE\u6807\u6570\u91CF\u9700\u4E3A 1\u2013100");
          if (!Number.isInteger(Number(S.interval.value)) || Number(S.interval.value) < 30) throw new Error("\u91CD\u8BD5\u95F4\u9694\u4E0D\u80FD\u5C11\u4E8E 30 \u79D2");
          await createRetryTask();
          toast("\u62A2\u673A\u4EFB\u52A1\u5DF2\u521B\u5EFA\uFF1A\u5BB9\u91CF\u4E0D\u8DB3\u65F6\u4F1A\u81EA\u52A8\u91CD\u8BD5\uFF0C\u53EF\u5728\u4EFB\u52A1\u9875\u67E5\u770B\u65E5\u5FD7", "ok");
        }
        done = true; resolve(true); c();
      } }] });
  });
}

/* ============================================================== \u5B9E\u4F8B */
export async function instances(box) {
  if (!requireAccount(box)) return;
  let timer = null, alive = true;
  const load = async (quiet) => {
    if (!quiet) mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));
    let items;
    try { items = (await api(acc() + "/overview")).items; } catch (e) { mount(box, h("div", { class: "card" }, h("b", null, "\u65E0\u6CD5\u8BFB\u53D6\u5B9E\u4F8B"), h("p", null, e.message))); return; }
    if (!alive) return;
    mount(box, h("h1", null, "\u5B9E\u4F8B", h("button", { class: "btn pri", onclick: act(async () => { if (await launchDialog()) load(); }) }, "\uFF0B \u521B\u5EFA\u5B9E\u4F8B"), h("button", { class: "btn", onclick: () => load() }, "\u5237\u65B0")),
      table([
        { title: "\u540D\u79F0", render: (r) => h("b", null, r.displayName) },
        { title: "\u72B6\u6001", render: (r) => stateBadge(r.lifecycleState) },
        { title: "\u89C4\u683C", render: (r) => h("span", null, r.shape, r.shapeConfig ? h("div", { class: "small muted" }, r.shapeConfig.ocpus + " OCPU / " + r.shapeConfig.memoryInGBs + " GB") : null) },
        { title: "IPv4", render: (r) => r.publicIp ? copyable(r.publicIp) : h("span", { class: "muted" }, "\u65E0\u516C\u7F51 IP"), },
        { title: "\u5185\u7F51 / IPv6", render: (r) => h("div", { class: "mono" }, r.privateIp || "-", r.ipv6?.length ? h("div", null, r.ipv6[0]) : null) },
        { title: "\u53EF\u7528\u57DF", render: (r) => h("span", { class: "small" }, (r.availabilityDomain || "").split(":").pop()) },
        { title: "\u64CD\u4F5C", render: (r) => h("div", { class: "row" },
          r.lifecycleState === "STOPPED" ? h("button", { class: "btn sm", onclick: act(() => power(r, "START"), { ok: "\u5DF2\u53D1\u9001\u5F00\u673A" }) }, "\u5F00\u673A") : h("button", { class: "btn sm", disabled: r.lifecycleState !== "RUNNING", onclick: act(() => power(r, "STOP"), { ok: "\u5DF2\u53D1\u9001\u5173\u673A" }) }, "\u5173\u673A"),
          h("button", { class: "btn sm", onclick: () => menu(r) }, "\u66F4\u591A")) }
      ], items, { empty: "\u8BE5\u533A\u95F4\u6CA1\u6709\u5B9E\u4F8B\u3002" }));
    if (items.some((i) => ["STARTING", "STOPPING", "PROVISIONING", "TERMINATING"].includes(i.lifecycleState))) timer = setTimeout(() => load(true), 8000);
  };
  const power = async (r, a) => { if (a === "STOP" && !(await confirmBox("\u5173\u673A\u300C" + r.displayName + "\u300D\uFF1F"))) return; await api(acc() + "/instances/" + r.id + "/action", "POST", { action: a }); setTimeout(() => load(true), 1500); };
  const menu = (r) => {
    const item = (label, fn, cls = "") => h("button", { class: "btn " + cls, style: "justify-content:flex-start", onclick: () => { m.close(); fn(); } }, label);
    const m = modal({ title: r.displayName, body: h("div", { class: "grid", style: "grid-template-columns:repeat(auto-fill,minmax(200px,1fr))" },
      item("\u{1F501} \u8F6F\u91CD\u542F", act(() => power(r, "SOFTRESET"), { ok: "\u5DF2\u53D1\u9001" })), item("\u26A1 \u5F3A\u5236\u91CD\u542F", act(async () => { if (await confirmBox("\u5F3A\u5236\u91CD\u542F\u76F8\u5F53\u4E8E\u65AD\u7535\u91CD\u542F\uFF0C\u53EF\u80FD\u4E22\u5931\u6570\u636E\u3002\u7EE7\u7EED\uFF1F")) await power(r, "RESET"); })),
      item("\u{1F30D} \u66F4\u6362 IPv4", () => changeIp(r)), item("\u{1F9EC} IPv6 \u5F00\u5173", () => ipv6(r)), item("\u270F\uFE0F \u91CD\u547D\u540D", () => rename(r)), item("\u{1F4D0} \u8C03\u6574\u89C4\u683C", () => resize(r)),
      item("\u{1F50C} \u7F51\u5361 VNIC", () => vnics(r)), item("\u2328\uFE0F SSH \u8FDE\u63A5", () => goSsh(r)), item("\u{1F4FA} VNC \u63A7\u5236\u53F0", () => { location.hash = "#/console?i=" + encodeURIComponent(r.id); }),
      item("\u{1F5D1}\uFE0F \u7EC8\u6B62\u5B9E\u4F8B", () => terminate(r), "dan")) });
  };
  const goSsh = async (r) => {
    if (!r.publicIp) return toast("\u8BE5\u5B9E\u4F8B\u6CA1\u6709\u516C\u7F51 IPv4", "err");
    const v = await formDialog("\u4FDD\u5B58 SSH \u8FDE\u63A5", [{ name: "name", label: "\u540D\u79F0", value: r.displayName, required: true }, { name: "host", label: "\u4E3B\u673A", value: r.publicIp, required: true }, { name: "port", label: "\u7AEF\u53E3", type: "number", value: 22 }, { name: "username", label: "\u7528\u6237\u540D", value: "ubuntu", required: true }, { name: "authType", label: "\u8BA4\u8BC1", type: "select", options: [["password", "\u5BC6\u7801"], ["key", "\u79C1\u94A5"]] }, { name: "secret", label: "\u5BC6\u7801 / \u79C1\u94A5\u5185\u5BB9", type: "textarea", required: true, full: true }]);
    if (!v) return;
    const body = { name: v.name, host: v.host, port: v.port, username: v.username, authType: v.authType, accountId: store.accountId, instanceId: r.id, ...(v.authType === "key" ? { privateKey: v.secret } : { password: v.secret }) };
    try { const d = await api("/api/ssh/connections", "POST", body); toast("\u5DF2\u4FDD\u5B58\uFF0C\u6B63\u5728\u6253\u5F00 SSH \u9875\u9762", "ok"); location.hash = "#/ssh?open=" + d.id; } catch (e) { fail(e); }
  };
  const rename = async (r) => { const v = await formDialog("\u91CD\u547D\u540D", [{ name: "displayName", label: "\u65B0\u540D\u79F0", value: r.displayName, required: true }]); if (!v) return; try { await api(acc() + "/instances/" + r.id + "/rename", "PATCH", v); toast("\u5DF2\u91CD\u547D\u540D", "ok"); load(true); } catch (e) { fail(e); } };
  const resize = async (r) => {
    const v = await formDialog("\u8C03\u6574\u89C4\u683C\uFF08Flex \u89C4\u683C\u53EF\u6539 CPU/\u5185\u5B58\uFF0C\u6539\u52A8\u4F1A\u91CD\u542F\u5B9E\u4F8B\uFF09", [{ name: "ocpus", label: "OCPU", type: "number", value: r.shapeConfig?.ocpus }, { name: "memoryInGBs", label: "\u5185\u5B58 GB", type: "number", value: r.shapeConfig?.memoryInGBs }, { name: "shape", label: "\u76EE\u6807 Shape\uFF08\u53EF\u7A7A\uFF09", value: "" }, { name: "task", label: "\u5931\u8D25\u65F6\u521B\u5EFA\u5FAA\u73AF\u4EFB\u52A1", type: "checkbox" }]);
    if (!v) return;
    const payload = { instanceId: r.id, ocpus: v.ocpus || undefined, memoryInGBs: v.memoryInGBs || undefined, shape: v.shape || undefined };
    try { if (v.task) await api("/api/tasks", "POST", { accountId: store.accountId, taskType: "resize", name: "\u8C03\u6574\u89C4\u683C " + r.displayName, payload, intervalSec: 60 }); else await api(acc() + "/instances/" + r.id + "/spec", "PATCH", payload); toast("\u5DF2\u63D0\u4EA4", "ok"); load(true); } catch (e) { fail(e); }
  };
  const terminate = async (r) => {
    const v = await formDialog("\u7EC8\u6B62\u5B9E\u4F8B\u300C" + r.displayName + "\u300D", [{ name: "confirmName", label: "\u8F93\u5165\u5B9E\u4F8B\u540D\u79F0\u786E\u8BA4", required: true }, { name: "keep", label: "\u4FDD\u7559\u542F\u52A8\u5377", type: "checkbox", value: true }]);
    if (!v) return; if (v.confirmName !== r.displayName) return toast("\u540D\u79F0\u4E0D\u5339\u914D", "err");
    try { await api(acc() + "/instances/" + r.id + "/terminate", "POST", { confirm: true, preserveBootVolume: v.keep }); toast("\u5DF2\u63D0\u4EA4\u7EC8\u6B62", "ok"); load(true); } catch (e) { fail(e); }
  };
  const ipv6 = async (r) => { const v = await formDialog("IPv6", [{ name: "enabled", label: "\u542F\u7528 IPv6\uFF08\u53D6\u6D88\u52FE\u9009\u5219\u79FB\u9664\uFF09", type: "checkbox", value: !(r.ipv6 && r.ipv6.length) }]); if (!v) return; try { const d = await api(acc() + "/instances/" + r.id + "/ipv6", "POST", { enabled: v.enabled }); toast(v.enabled ? "IPv6\uFF1A" + (d.ipv6[0]?.ipAddress || "\u5DF2\u5206\u914D") : "\u5DF2\u79FB\u9664", "ok"); load(true); } catch (e) { fail(e); } };
  const changeIp = async (r) => {
    const v = await formDialog("\u66F4\u6362 IPv4\uFF08\u9700\u8981\u5B50\u7F51\u8DEF\u7531\u4E0E\u5B89\u5168\u5217\u8868\u5DF2\u653E\u884C\uFF09", [
      { name: "mode", label: "\u6267\u884C\u65B9\u5F0F", type: "select", options: [["now", "\u7ACB\u5373\u6362\u4E00\u6B21"], ["task", "\u5FAA\u73AF\u4EFB\u52A1\uFF1A\u76F4\u5230\u6362\u5230\u6307\u5B9A CIDR"]] },
      { name: "cidr", label: "\u76EE\u6807 CIDR\uFF08\u6BCF\u884C\u4E00\u4E2A\uFF0C\u53EF\u7A7A = \u4EFB\u610F\uFF09", type: "textarea", placeholder: "140.238.0.0/16\\n129.150.0.0/16" },
      { name: "reservedIpId", label: "\u6539\u4E3A\u7ED1\u5B9A\u5DF2\u6709\u9884\u7559 IP\uFF08OCID\uFF0C\u53EF\u7A7A\uFF09", full: true },
      { name: "dnsRecord", label: "\u6362 IP \u540E\u66F4\u65B0 Cloudflare DNS \u8BB0\u5F55\uFF08\u57DF\u540D\uFF0C\u53EF\u7A7A\uFF09" }, { name: "zoneId", label: "Zone ID\uFF08\u53EF\u7A7A\uFF0C\u81EA\u52A8\u5339\u914D\uFF09" },
      { name: "proxied", label: "DNS \u5F00\u542F Cloudflare \u4EE3\u7406", type: "checkbox" }, { name: "interval", label: "\u4EFB\u52A1\u95F4\u9694\uFF08\u79D2\uFF09", type: "number", value: 60 }]);
    if (!v) return;
    const payload = { instanceId: r.id, cidrList: v.cidr.split(/\\s+/).filter(Boolean), reservedIpId: v.reservedIpId || undefined, dnsRecord: v.dnsRecord || undefined, zoneId: v.zoneId || undefined, proxied: v.proxied };
    try {
      if (v.mode === "now") { const d = await api(acc() + "/instances/" + r.id + "/change-ip", "POST", { ...payload, cidrList: payload.cidrList.length ? payload.cidrList : undefined }); toast("\u65B0 IPv4\uFF1A" + d.ip, "ok"); load(true); }
      else { await api("/api/tasks", "POST", { accountId: store.accountId, taskType: "change-ip", name: "\u6362 IP " + r.displayName, payload, targetCount: 1, intervalSec: v.interval }); toast("\u6362 IP \u4EFB\u52A1\u5DF2\u521B\u5EFA", "ok"); }
    } catch (e) { fail(e); }
  };
  const vnics = async (r) => {
    const body = h("div"); const m = modal({ title: "\u7F51\u5361 \u2014 " + r.displayName, size: "wide", body });
    const draw = async () => {
      const d = await api(acc() + "/instances/" + r.id + "/vnics");
      const net = await api(acc() + "/subnets").catch(() => ({ items: [] }));
      mount(body, table([{ title: "\u9644\u4EF6", render: (x) => short(x.id) }, { title: "\u72B6\u6001", render: (x) => stateBadge(x.lifecycleState) }, { title: "VNIC", render: (x) => short(x.vnicId) }, { title: "VLAN tag", key: "vlanTag" },
        { title: "", render: (x) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5206\u79BB\u8BE5\u7F51\u5361\uFF1F")) { await api(acc() + "/instances/" + r.id + "/vnics/" + x.id, "DELETE"); draw(); } }) }, "\u5206\u79BB") }], d.items),
        h("div", { class: "row", style: "margin-top:10px" }, h("button", { class: "btn", onclick: act(async () => {
          const o = await api(acc() + "/launch-options"); const v = await formDialog("\u9644\u52A0\u7F51\u5361", [{ name: "subnetId", label: "\u5B50\u7F51", type: "select", options: o.subnets.map((s) => [s.id, s.displayName]) }, { name: "assignPublicIp", label: "\u5206\u914D\u516C\u7F51 IP", type: "checkbox", value: true }]);
          if (v) { await api(acc() + "/instances/" + r.id + "/vnics", "POST", v); toast("\u5DF2\u63D0\u4EA4", "ok"); draw(); }
        }) }, "\uFF0B \u9644\u52A0\u7F51\u5361")));
    };
    draw().catch(fail);
  };
  await load();
  return () => { alive = false; clearTimeout(timer); };
}

/* ============================================================== \u4EFB\u52A1 */
const TYPE = { launch: "\u5F00\u673A", "change-ip": "\u6362 IPv4", "change-ipv6": "IPv6", resize: "\u8C03\u6574\u89C4\u683C" };
export async function tasks(box) {
  let timer, alive = true;
  const load = async () => {
    const [t] = await Promise.all([api("/api/tasks")]);
    if (!alive) return;
    const names = Object.fromEntries(store.accounts.map((a) => [a.id, a.name]));
    mount(box, h("h1", null, "\u4EFB\u52A1", h("button", { class: "btn pri", onclick: act(async () => { if (!store.accountId) return toast("\u8BF7\u5148\u9009\u62E9\u8D26\u53F7", "err"); if (await launchDialog({ mode: "task" })) load(); }) }, "\uFF0B \u65B0\u5EFA\u62A2\u673A\u4EFB\u52A1"), h("button", { class: "btn", onclick: load }, "\u5237\u65B0")),
      h("p", { class: "muted small" }, "\u4EFB\u52A1\u7531 Worker \u7684 Cron \u6BCF\u5206\u949F\u8C03\u5EA6\uFF08\u95F4\u9694 \u226430 \u79D2\u7684\u4EFB\u52A1\u6BCF\u5206\u949F\u5C1D\u8BD5 2 \u6B21\uFF09\u3002\u5BB9\u91CF\u4E0D\u8DB3\uFF08Out of host capacity\uFF09\u65F6\u4F1A\u6309\u8BBE\u5B9A\u95F4\u9694\u6301\u7EED\u91CD\u8BD5\uFF0C\u76F4\u5230\u6210\u529F\u6216\u624B\u52A8\u505C\u6B62\u3002"),
      table([{ title: "\u4EFB\u52A1", render: (r) => h("div", null, h("b", null, r.name), h("div", { class: "small muted" }, (TYPE[r.task_type] || r.task_type) + " \xB7 " + (names[r.account_id] || short(r.account_id)))) },
        { title: "\u72B6\u6001", render: (r) => ociStatusBadge(r.status) }, { title: "\u8FDB\u5EA6", render: (r) => r.success_count + " / " + r.target_count + "\uFF08\u5C1D\u8BD5 " + r.attempt_count + "\uFF09" },
        { title: "\u95F4\u9694", render: (r) => r.interval_sec + "s" }, { title: "\u4E0B\u6B21", render: (r) => r.status === "running" ? fmtTime(r.next_run_at) : "-" },
        { title: "\u6700\u8FD1\u6D88\u606F", render: (r) => h("span", { class: "small", title: r.last_error || "" }, r.last_message || "-") },
        { title: "\u64CD\u4F5C", render: (r) => h("div", { class: "row" },
          h("button", { class: "btn sm", onclick: () => logs(r) }, "\u65E5\u5FD7"),
          r.status === "running" ? h("button", { class: "btn sm", onclick: act(async () => { await api("/api/tasks/" + r.id, "PATCH", { status: "paused" }); load(); }) }, "\u6682\u505C") : h("button", { class: "btn sm", disabled: r.status === "completed", onclick: act(async () => { await api("/api/tasks/" + r.id, "PATCH", { status: "running" }); await api("/api/tasks/" + r.id + "/run", "POST"); load(); }) }, "\u7EE7\u7EED"),
          h("button", { class: "btn sm", onclick: act(async () => { await api("/api/tasks/" + r.id + "/run", "POST"); toast("\u5DF2\u6392\u961F\uFF0C\u4E0B\u4E00\u8F6E Cron \u6267\u884C", "ok"); load(); }) }, "\u7ACB\u5373\u6267\u884C"),
          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u4EFB\u52A1\uFF1F")) { await api("/api/tasks/" + r.id, "DELETE"); load(); } }) }, "\u5220\u9664")) }],
        t.items, { empty: "\u6682\u65E0\u4EFB\u52A1\u3002" }));
    timer = setTimeout(load, 15000);
  };
  const logs = (r) => {
    const pre = h("div", { class: "logbox" }); let after = 0, stop = false;
    const m = modal({ title: "\u4EFB\u52A1\u65E5\u5FD7 \u2014 " + r.name, size: "wide", body: pre, onClose: () => { stop = true; } });
    const tick = async () => {
      if (stop) return;
      try { const d = await api("/api/logs/tail?taskId=" + r.id + "&after=" + after); for (const l of d.items) { after = Math.max(after, l.id); pre.append(h("div", { class: l.level === "error" ? "e" : l.level === "warn" ? "w" : l.level === "success" ? "s" : "" }, fmtTime(l.created_at) + "  [" + l.level + "]  " + l.message + (l.detail ? "  " + l.detail.slice(0, 200) : ""))); } if (d.items.length) pre.scrollTop = pre.scrollHeight; } catch { /* ignore */ }
      setTimeout(tick, 2500);
    };
    tick();
  };
  await load();
  return () => { alive = false; clearTimeout(timer); };
}
`, "type": "text/javascript; charset=utf-8" }, "js/pages-infra.js": { "body": 'import { api, h, mount, store, toast, fail, act, modal, confirmBox, formDialog, table, tabs, badge, stateBadge, fmtBytes, fmtTime, short, copyable, download, requireAccount, acc } from "./core.js";\n\nconst gb = (n) => (Number(n) / 1073741824).toFixed(2);\n\n/* ============================================================== \u7F51\u7EDC */\nexport async function network(box) {\n  if (!requireAccount(box)) return;\n  const load = async () => {\n    const d = await api(acc() + "/network");\n    const vcnName = Object.fromEntries(d.vcns.map((v) => [v.id, v.displayName]));\n    mount(box, h("h1", null, "\u7F51\u7EDC", h("button", { class: "btn pri", onclick: act(addVcn) }, "\uFF0B VCN"), h("button", { class: "btn", onclick: act(addSubnet) }, "\uFF0B \u5B50\u7F51"),\n      h("button", { class: "btn", onclick: act(async () => { const r = await api(acc() + "/ensure-network", "POST"); toast(r.created ? "\u5DF2\u521B\u5EFA\u5B8C\u6574\u516C\u7F51\u7F51\u7EDC" : "\u5DF2\u5B58\u5728\u53EF\u7528\u516C\u7F51\u5B50\u7F51", "ok"); load(); }) }, "\u4E00\u952E\u521B\u5EFA\u516C\u7F51\u7F51\u7EDC")),\n      h("h2", null, "VCN"),\n      table([{ title: "\u540D\u79F0", key: "displayName" }, { title: "CIDR", render: (v) => (v.cidrBlocks || [v.cidrBlock]).join(", ") }, { title: "\u72B6\u6001", render: (v) => stateBadge(v.lifecycleState) },\n        { title: "", render: (v) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664 VCN\u300C" + v.displayName + "\u300D\uFF1F\u9700\u5148\u5220\u9664\u5176\u5B50\u7F51/\u7F51\u5173\u3002")) { await api(acc() + "/vcns/" + v.id + "?confirm=true", "DELETE"); toast("\u5DF2\u63D0\u4EA4", "ok"); load(); } }) }, "\u5220\u9664") }], d.vcns),\n      h("h2", null, "\u5B50\u7F51"),\n      table([{ title: "\u540D\u79F0", key: "displayName" }, { title: "VCN", render: (s) => vcnName[s.vcnId] || short(s.vcnId) }, { title: "CIDR", key: "cidrBlock" }, { title: "\u516C\u7F51", render: (s) => s.prohibitPublicIpOnVnic ? badge("\u79C1\u6709") : badge("\u516C\u5171", "ok") },\n        { title: "", render: (s) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u5B50\u7F51\u300C" + s.displayName + "\u300D\uFF1F")) { await api(acc() + "/subnets/" + s.id + "?confirm=true", "DELETE"); toast("\u5DF2\u63D0\u4EA4", "ok"); load(); } }) }, "\u5220\u9664") }], d.subnets),\n      h("h2", null, "\u5B89\u5168\u5217\u8868"),\n      table([{ title: "\u540D\u79F0", key: "displayName" }, { title: "VCN", render: (s) => vcnName[s.vcnId] || short(s.vcnId) }, { title: "\u5165\u7AD9/\u51FA\u7AD9\u89C4\u5219", render: (s) => (s.ingressSecurityRules?.length ?? "?") + " / " + (s.egressSecurityRules?.length ?? "?") },\n        { title: "", render: (s) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: () => rules(s.id) }, "\u89C4\u5219"), h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("\u653E\u884C\u8BE5\u5B89\u5168\u5217\u8868\u7684\u5168\u90E8\u5165\u7AD9\u7AEF\u53E3\uFF080.0.0.0/0 \u4E0E ::/0\uFF0C\u6240\u6709\u534F\u8BAE\uFF09\uFF1F\\n\u4EC5\u5EFA\u8BAE\u5728\u5DF2\u6709\u4E3B\u673A\u9632\u706B\u5899\u65F6\u4F7F\u7528\u3002", { label: "\u653E\u884C\u6240\u6709" })) { const r = await api(acc() + "/security-lists/" + s.id + "/open-all", "POST", { confirm: true }); toast(r.changed ? "\u5DF2\u653E\u884C\u6240\u6709\u7AEF\u53E3" : "\u5DF2\u662F\u5168\u5F00\u72B6\u6001", "ok"); load(); } }) }, "\u4E00\u952E\u653E\u884C\u6240\u6709\u7AEF\u53E3")) }], d.securityLists));\n  };\n  const addVcn = async () => { const v = await formDialog("\u521B\u5EFA VCN", [{ name: "displayName", label: "\u540D\u79F0", required: true, value: "ounerk-vcn" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/16", required: true }, { name: "dnsLabel", label: "DNS \u6807\u7B7E\uFF08\u53EF\u7A7A\uFF09" }]); if (v) { await api(acc() + "/vcns", "POST", v); toast("\u5DF2\u521B\u5EFA", "ok"); load(); } };\n  const addSubnet = async () => {\n    const d = await api(acc() + "/network");\n    const v = await formDialog("\u521B\u5EFA\u5B50\u7F51", [{ name: "vcnId", label: "VCN", type: "select", options: d.vcns.map((x) => [x.id, x.displayName]) }, { name: "displayName", label: "\u540D\u79F0", required: true, value: "ounerk-subnet" }, { name: "cidrBlock", label: "CIDR", value: "10.0.0.0/24", required: true }, { name: "prohibit", label: "\u79C1\u6709\u5B50\u7F51\uFF08\u7981\u6B62\u516C\u7F51 IP\uFF09", type: "checkbox" }]);\n    if (!v) return; await api(acc() + "/subnets", "POST", { vcnId: v.vcnId, displayName: v.displayName, cidrBlock: v.cidrBlock, prohibitPublicIpOnVnic: v.prohibit }); toast("\u5DF2\u521B\u5EFA", "ok"); load();\n  };\n  const PROTO = { all: "\u5168\u90E8", "6": "TCP", "17": "UDP", "1": "ICMP", "58": "ICMPv6" };\n  const rules = async (id) => {\n    const body = h("div"); const m = modal({ title: "\u5B89\u5168\u5217\u8868\u89C4\u5219", size: "wide", body });\n    let sl;\n    const save = async (patch) => { await api(acc() + "/security-lists/" + id, "PATCH", patch); toast("\u5DF2\u4FDD\u5B58", "ok"); await draw(); load(); };\n    const portOf = (r) => { const o = r.tcpOptions || r.udpOptions; const p = o?.destinationPortRange; return p ? (p.min === p.max ? p.min : p.min + "-" + p.max) : "\u5168\u90E8"; };\n    const draw = async () => {\n      sl = (await api(acc() + "/security-lists/" + id)).item;\n      const tbl = (list, key, dir) => table([{ title: "\u534F\u8BAE", render: (r) => PROTO[r.protocol] || r.protocol }, { title: dir === "in" ? "\u6765\u6E90" : "\u76EE\u6807", render: (r) => r.source || r.destination }, { title: "\u7AEF\u53E3", render: portOf }, { title: "\u65E0\u72B6\u6001", render: (r) => r.isStateless ? "\u662F" : "\u5426" },\n        { title: "", render: (r) => h("button", { class: "btn sm dan", onclick: act(async () => { await save({ [key]: list.filter((x) => x !== r) }); }) }, "\u5220") }], list, { empty: "\u65E0\u89C4\u5219" });\n      mount(body, h("p", { class: "mono" }, sl.displayName), h("h2", null, "\u5165\u7AD9"), tbl(sl.ingressSecurityRules.map((r, i) => r), "ingressSecurityRules", "in"),\n        h("div", { class: "row", style: "margin:10px 0" }, h("button", { class: "btn", onclick: act(async () => {\n          const v = await formDialog("\u6DFB\u52A0\u5165\u7AD9\u89C4\u5219", [{ name: "protocol", label: "\u534F\u8BAE", type: "select", options: Object.entries(PROTO) }, { name: "source", label: "\u6765\u6E90 CIDR", value: "0.0.0.0/0" }, { name: "min", label: "\u8D77\u59CB\u7AEF\u53E3", type: "number" }, { name: "max", label: "\u7ED3\u675F\u7AEF\u53E3\uFF08\u7A7A=\u540C\u8D77\u59CB\uFF09", type: "number" }, { name: "desc", label: "\u8BF4\u660E" }]);\n          if (!v) return; const rule = { protocol: v.protocol, source: v.source, sourceType: "CIDR_BLOCK", isStateless: false, description: v.desc || undefined };\n          if ((v.protocol === "6" || v.protocol === "17") && v.min !== "") { const opt = { destinationPortRange: { min: v.min, max: v.max === "" ? v.min : v.max } }; rule[v.protocol === "6" ? "tcpOptions" : "udpOptions"] = opt; }\n          await save({ ingressSecurityRules: [...sl.ingressSecurityRules, rule] });\n        }) }, "\uFF0B \u5165\u7AD9\u89C4\u5219")),\n        h("h2", null, "\u51FA\u7AD9"), tbl(sl.egressSecurityRules, "egressSecurityRules", "out"));\n    };\n    draw().catch(fail);\n  };\n  await load();\n}\n\n/* ============================================================== \u5B58\u50A8\u5377 */\nexport async function storage(box) {\n  if (!requireAccount(box)) return;\n  const load = async () => {\n    const [d, ov] = await Promise.all([api(acc() + "/volumes"), api(acc() + "/overview").catch(() => ({ items: [] }))]);\n    const inst = Object.fromEntries(ov.items.map((i) => [i.id, i]));\n    const att = (id, key) => d.attachments.find((a) => a[key] === id && a.lifecycleState !== "DETACHED");\n    const resize = async (r, boot) => {\n      const v = await formDialog("\u8C03\u6574" + (boot ? "\u542F\u52A8\u5377" : "\u5757\u5B58\u50A8\u5377"), [{ name: "sizeInGBs", label: "\u65B0\u5BB9\u91CF GB\uFF08\u53EA\u80FD\u589E\u5927\uFF1B\u542F\u52A8\u5377\u8C03\u6574\u540E\u9700\u5728\u7CFB\u7EDF\u5185\u6269\u5C55\u5206\u533A\uFF09", type: "number", value: r.sizeInGBs }, { name: "vpusPerGB", label: "\u6027\u80FD VPU/GB\uFF080 \u4F4E\u6210\u672C / 10 \u5747\u8861 / 20 \u9AD8\u6027\u80FD\uFF09", type: "number", value: r.vpusPerGB }]);\n      if (!v) return; await api(acc() + "/" + (boot ? "boot-volumes/" : "volumes/") + r.id, "PATCH", v); toast("\u5DF2\u63D0\u4EA4", "ok"); load();\n    };\n    const del = async (r, boot) => { if (await confirmBox("\u5220\u9664" + (boot ? "\u542F\u52A8\u5377" : "\u5757\u5B58\u50A8\u5377") + "\u300C" + r.displayName + "\u300D\uFF1F\u6570\u636E\u4E0D\u53EF\u6062\u590D\u3002")) { await api(acc() + "/" + (boot ? "boot-volumes/" : "volumes/") + r.id + "?confirm=true", "DELETE"); toast("\u5DF2\u63D0\u4EA4", "ok"); load(); } };\n    mount(box, h("h1", null, "\u5B58\u50A8\u5377", h("button", { class: "btn", onclick: load }, "\u5237\u65B0")),\n      h("h2", null, "\u542F\u52A8\u5377"),\n      table([{ title: "\u540D\u79F0", key: "displayName" }, { title: "\u5BB9\u91CF", render: (r) => r.sizeInGBs + " GB" }, { title: "VPU", key: "vpusPerGB" }, { title: "\u72B6\u6001", render: (r) => stateBadge(r.lifecycleState) },\n        { title: "\u6302\u8F7D\u5B9E\u4F8B", render: (r) => { const a = att(r.id, "bootVolumeId"); return a ? (inst[a.instanceId]?.displayName || short(a.instanceId)) : h("span", { class: "muted" }, "\u672A\u6302\u8F7D"); } },\n        { title: "", render: (r) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(() => resize(r, true)) }, "\u8C03\u6574"), h("button", { class: "btn sm dan", onclick: act(() => del(r, true)) }, "\u5220\u9664")) }], d.bootVolumes),\n      h("h2", null, "\u5757\u5B58\u50A8\u5377"),\n      table([{ title: "\u540D\u79F0", key: "displayName" }, { title: "\u5BB9\u91CF", render: (r) => r.sizeInGBs + " GB" }, { title: "VPU", key: "vpusPerGB" }, { title: "\u72B6\u6001", render: (r) => stateBadge(r.lifecycleState) },\n        { title: "\u6302\u8F7D", render: (r) => { const a = att(r.id, "volumeId"); return a ? (inst[a.instanceId]?.displayName || short(a.instanceId)) : h("span", { class: "muted" }, "\u672A\u6302\u8F7D"); } },\n        { title: "", render: (r) => { const a = att(r.id, "volumeId"); return h("div", { class: "row" },\n          a ? h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("\u5206\u79BB\u8BE5\u5377\uFF1F\u8BF7\u5148\u5728\u7CFB\u7EDF\u5185\u5378\u8F7D\u3002")) { await api(acc() + "/volume-attachments?attachmentId=" + encodeURIComponent(a.id), "DELETE"); toast("\u5DF2\u63D0\u4EA4", "ok"); load(); } }) }, "\u5206\u79BB")\n            : h("button", { class: "btn sm", onclick: act(async () => { const v = await formDialog("\u6302\u8F7D\u5230\u5B9E\u4F8B", [{ name: "instanceId", label: "\u5B9E\u4F8B", type: "select", options: ov.items.map((i) => [i.id, i.displayName]) }, { name: "type", label: "\u7C7B\u578B", type: "select", options: [["iscsi", "iSCSI"], ["paravirtualized", "\u534A\u865A\u62DF\u5316"]] }]); if (v) { await api(acc() + "/volume-attachments", "POST", v); toast("\u5DF2\u63D0\u4EA4", "ok"); load(); } }) }, "\u6302\u8F7D"),\n          h("button", { class: "btn sm", onclick: act(() => resize(r, false)) }, "\u8C03\u6574"), h("button", { class: "btn sm dan", onclick: act(() => del(r, false)) }, "\u5220\u9664")); } }], d.volumes, { empty: "\u6CA1\u6709\u5757\u5B58\u50A8\u5377" }));\n  };\n  await load();\n}\n\n/* ============================================================== \u9884\u7559 IP */\nexport async function reservedIps(box) {\n  if (!requireAccount(box)) return;\n  const load = async () => {\n    const [d, ov] = await Promise.all([api(acc() + "/reserved-ips"), api(acc() + "/overview").catch(() => ({ items: [] }))]);\n    const items = d.items.filter((i) => String(i.lifetime).toUpperCase() === "RESERVED");\n    mount(box, h("h1", null, "\u9884\u7559 IP", h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("\u521B\u5EFA\u9884\u7559 IPv4", [{ name: "displayName", label: "\u540D\u79F0", value: "ounerk-reserved" }]); if (v) { const r = await api(acc() + "/reserved-ips", "POST", v); toast("\u5DF2\u521B\u5EFA " + r.item.ipAddress, "ok"); load(); } }) }, "\uFF0B \u521B\u5EFA")),\n      h("p", { class: "muted small" }, "\u9884\u7559 IP \u5728\u8D26\u53F7\u5185\u72EC\u7ACB\u5B58\u5728\uFF0C\u53EF\u7ED1\u5B9A\u5230\u5B9E\u4F8B\u7684\u4E3B VNIC\uFF1B\u914D\u5408\u300C\u6362 IP\u300D\u53EF\u4FDD\u7559\u6EE1\u610F\u7684 IP\u3002\u672A\u7ED1\u5B9A\u7684\u9884\u7559 IP \u53EF\u80FD\u4EA7\u751F\u8D39\u7528\u3002"),\n      table([{ title: "IP", render: (r) => copyable(r.ipAddress) }, { title: "\u540D\u79F0", key: "displayName" }, { title: "\u72B6\u6001", render: (r) => stateBadge(r.lifecycleState) }, { title: "\u7ED1\u5B9A", render: (r) => r.privateIpId ? badge("\u5DF2\u7ED1\u5B9A", "ok") : badge("\u7A7A\u95F2", "warn") },\n        { title: "", render: (r) => h("div", { class: "row" },\n          h("button", { class: "btn sm", onclick: act(async () => {\n            const v = await formDialog("\u7ED1\u5B9A\u5230\u5B9E\u4F8B\uFF08\u4F1A\u66FF\u6362\u8BE5\u5B9E\u4F8B\u5F53\u524D\u516C\u7F51 IP\uFF09", [{ name: "instanceId", label: "\u5B9E\u4F8B", type: "select", options: ov.items.map((i) => [i.id, i.displayName + (i.publicIp ? " \xB7 " + i.publicIp : "")]) }]); if (!v) return;\n            const ips = await api(acc() + "/instances/" + v.instanceId + "/ips"); const p = ips.privateIps.find((x) => x.isPrimary) || ips.privateIps[0];\n            await api(acc() + "/reserved-ips/" + r.id, "POST", { privateIpId: p.id }); toast("\u5DF2\u7ED1\u5B9A", "ok"); load();\n          }) }, "\u7ED1\u5B9A"),\n          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u9884\u7559 IP " + r.ipAddress + "\uFF1F")) { await api(acc() + "/reserved-ips/" + r.id + "?confirm=true", "DELETE"); toast("\u5DF2\u5220\u9664", "ok"); load(); } }) }, "\u5220\u9664")) }], items, { empty: "\u6CA1\u6709\u9884\u7559 IP" }));\n  };\n  await load();\n}\n\n/* ============================================================== \u5BF9\u8C61\u5B58\u50A8 */\nexport async function objects(box) {\n  if (!requireAccount(box)) return;\n  const aid = store.accountId;\n  const { namespace } = await api("/api/object-storage/namespace?accountId=" + aid);\n  let bucket = "";\n  const q = (o) => "?" + new URLSearchParams({ accountId: aid, namespace, ...o });\n  const loadBuckets = async () => {\n    const d = await api("/api/object-storage/buckets" + q({}));\n    mount(box, h("h1", null, h("span", { class: "object-storage-icon", "aria-hidden": "true" }, "\u{1F4E6}"), "\u5BF9\u8C61\u5B58\u50A8", h("span", { class: "badge" }, "namespace: " + namespace), h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("\u521B\u5EFA Bucket", [{ name: "name", label: "\u540D\u79F0", required: true }, { name: "publicAccessType", label: "\u516C\u5F00\u8BBF\u95EE", type: "select", options: [["NoPublicAccess", "\u4E0D\u516C\u5F00"], ["ObjectRead", "\u516C\u5F00\u8BFB\u53D6\u5BF9\u8C61"]] }]); if (v) { await api("/api/object-storage/buckets", "POST", { accountId: aid, namespace, ...v }); toast("\u5DF2\u521B\u5EFA", "ok"); loadBuckets(); } }) }, "\uFF0B Bucket")),\n      table([{ title: "\u540D\u79F0", render: (b) => h("a", { href: "#", onclick: (e) => { e.preventDefault(); bucket = b.name; loadObjects(); } }, b.name) }, { title: "\u521B\u5EFA\u65F6\u95F4", render: (b) => fmtTime(b.timeCreated) },\n        { title: "", render: (b) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664 Bucket\u300C" + b.name + "\u300D\uFF1F\u5FC5\u987B\u4E3A\u7A7A\u3002")) { await api("/api/object-storage/buckets" + q({ bucket: b.name, confirm: "true" }), "DELETE"); loadBuckets(); } }) }, "\u5220\u9664") }], d.items, { empty: "\u6CA1\u6709 Bucket" }));\n  };\n  const loadObjects = async () => {\n    const d = await api("/api/object-storage/objects" + q({ bucket }));\n    mount(box, h("h1", null, h("a", { href: "#", onclick: (e) => { e.preventDefault(); loadBuckets(); } }, "Buckets"), " / " + bucket,\n      h("button", { class: "btn pri", onclick: () => { const i = h("input", { type: "file" }); i.onchange = act(async () => { const f = i.files[0]; if (f.size > 4 * 1024 * 1024) throw new Error("\u5355\u6587\u4EF6\u4E0A\u9650 4 MB"); const buf = new Uint8Array(await f.arrayBuffer()); let s = ""; buf.forEach((b) => (s += String.fromCharCode(b))); await api("/api/object-storage/object", "PUT", { accountId: aid, namespace, bucket, objectName: f.name, dataBase64: btoa(s), contentType: f.type || "application/octet-stream" }); toast("\u5DF2\u4E0A\u4F20", "ok"); loadObjects(); }); i.click(); } }, "\u4E0A\u4F20\uFF08\u22644MB\uFF09")),\n      table([{ title: "\u5BF9\u8C61", key: "name" }, { title: "\u5927\u5C0F", render: (o) => fmtBytes(o.size) }, { title: "\u4FEE\u6539\u65F6\u95F4", render: (o) => fmtTime(o.timeModified) },\n        { title: "", render: (o) => h("div", { class: "row" }, h("button", { class: "btn sm", onclick: act(async () => { const r = await api("/api/object-storage/object" + q({ bucket, objectName: o.name })); const bin = atob(r.dataBase64); const u8 = Uint8Array.from(bin, (c) => c.charCodeAt(0)); download(o.name.split("/").pop(), u8, r.contentType); }) }, "\u4E0B\u8F7D"),\n          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u5BF9\u8C61 " + o.name + "\uFF1F")) { await api("/api/object-storage/object" + q({ bucket, objectName: o.name }), "DELETE"); loadObjects(); } }) }, "\u5220\u9664")) }], d.items?.objects || d.items || [], { empty: "Bucket \u4E3A\u7A7A" }));\n  };\n  await loadBuckets();\n}\n\n/* ============================================================== \u6D41\u91CF */\nexport async function traffic(box) {\n  if (!requireAccount(box)) return;\n  const end = new Date(), start = new Date(Date.now() - 30 * 86400000);\n  const s = h("input", { type: "datetime-local", value: start.toISOString().slice(0, 16) }), e = h("input", { type: "datetime-local", value: end.toISOString().slice(0, 16) });\n  const out = h("div");\n  const run = act(async () => {\n    mount(out, h("div", { class: "empty" }, h("span", { class: "spin" })));\n    const [d, net, ov] = await Promise.all([api(acc() + "/traffic", "POST", { start: new Date(s.value + "Z").toISOString(), end: new Date(e.value + "Z").toISOString() }), api(acc() + "/network"), api(acc() + "/overview")]);\n    const inst = Object.fromEntries(ov.items.map((i) => [i.id, i.displayName])); const v2i = Object.fromEntries(net.vnicAttachments.map((a) => [a.vnicId, a.instanceId]));\n    mount(out, h("div", { class: "grid" }, h("div", { class: "card" }, h("div", { class: "stat" }, gb(d.totalBytes) + " GB"), h("div", { class: "muted" }, "\u533A\u95F4\u5185\u603B\u6D41\u91CF\uFF08\u5165+\u51FA\uFF09")),\n      h("div", { class: "card" }, h("div", { class: "stat" }, gb(d.items.reduce((a, x) => a + x.outboundBytes, 0)) + " GB"), h("div", { class: "muted" }, "\u51FA\u7AD9\uFF08Free Tier \u6BCF\u6708 10 TB \u51FA\u7AD9\u989D\u5EA6\uFF09"))),\n      table([{ title: "\u5B9E\u4F8B", render: (r) => inst[v2i[r.vnicId]] || short(r.vnicId) }, { title: "\u5165\u7AD9", render: (r) => gb(r.inboundBytes) + " GB" }, { title: "\u51FA\u7AD9", render: (r) => gb(r.outboundBytes) + " GB" }, { title: "\u5408\u8BA1", render: (r) => gb(r.totalBytes) + " GB" }], d.items.sort((a, b) => b.totalBytes - a.totalBytes)));\n  });\n  mount(box, h("h1", null, "\u6D41\u91CF\u7EDF\u8BA1"), h("div", { class: "card row" }, h("label", { class: "f", style: "margin:0" }, h("span", null, "\u5F00\u59CB\uFF08UTC\uFF09"), s), h("label", { class: "f", style: "margin:0" }, h("span", null, "\u7ED3\u675F\uFF08UTC\uFF09"), e), h("button", { class: "btn pri", onclick: run }, "\u67E5\u8BE2")), out);\n  run({ currentTarget: null });\n}\n\n/* ============================================================== \u8D39\u7528 */\nexport async function cost(box) {\n  if (!requireAccount(box)) return;\n  const iso = (d) => d.toISOString().slice(0, 10);\n  const s = h("input", { type: "date", value: iso(new Date(Date.now() - 30 * 86400000)) }), e = h("input", { type: "date", value: iso(new Date()) });\n  const out = h("div");\n  const run = act(async () => {\n    mount(out, h("div", { class: "empty" }, h("span", { class: "spin" })));\n    const d = (await api(acc() + "/cost", "POST", { startDate: s.value, endDate: e.value, granularity: "DAILY" })).result;\n    const items = d.items || []; const cur = items.find((i) => i.currency)?.currency || "";\n    const by = {}; for (const i of items) { const k = (i.service || "-") + " / " + (i.skuName || "-"); by[k] = (by[k] || 0) + Number(i.computedAmount || 0); }\n    const rows = Object.entries(by).map(([k, v]) => ({ k, v })).sort((a, b) => b.v - a.v); const total = rows.reduce((a, r) => a + r.v, 0);\n    mount(out, h("div", { class: "card" }, h("div", { class: "stat" }, total.toFixed(4) + " " + cur), h("div", { class: "muted" }, "\u533A\u95F4\u603B\u8D39\u7528\uFF08Free Tier \u8303\u56F4\u5185\u901A\u5E38\u4E3A 0\uFF09")),\n      table([{ title: "\u670D\u52A1 / SKU", key: "k" }, { title: "\u91D1\u989D", render: (r) => r.v.toFixed(4) + " " + cur }], rows, { empty: "\u8BE5\u533A\u95F4\u6CA1\u6709\u8BA1\u8D39\u8BB0\u5F55" }));\n  });\n  mount(box, h("h1", null, "\u8D39\u7528\u5206\u6790"), h("div", { class: "card row" }, s, e, h("button", { class: "btn pri", onclick: run }, "\u67E5\u8BE2")), out);\n  run({ currentTarget: null });\n}\n\n/* ============================================================== \u914D\u989D */\nexport async function quotas(box) {\n  if (!requireAccount(box)) return;\n  mount(box, h("div", { class: "empty" }, h("span", { class: "spin" })));\n  const d = await api(acc() + "/quotas");\n  const q = h("input", { placeholder: "\u641C\u7D22\u670D\u52A1 / \u540D\u79F0\uFF08\u5982 standard-a1-core\uFF09" }); const out = h("div");\n  const draw = () => { const k = q.value.trim().toLowerCase(); const rows = d.items.filter((r) => !k || (r.service + r.name + r.description).toLowerCase().includes(k)); mount(out, table([{ title: "\u670D\u52A1", key: "service" }, { title: "\u9650\u989D\u540D", render: (r) => h("span", { class: "mono" }, r.name) }, { title: "\u8BF4\u660E", key: "description" }, { title: "\u53EF\u7528\u57DF", render: (r) => (r.availabilityDomain || "-").split(":").pop() }, { title: "\u503C", key: "value" }], rows.slice(0, 300))); };\n  q.oninput = draw; mount(box, h("h1", null, "\u914D\u989D / \u670D\u52A1\u9650\u989D"), h("div", { class: "card" }, q), out); draw();\n}\n\n/* ============================================================== \u79DF\u6237 / IAM */\nexport async function tenant(box) {\n  if (!requireAccount(box)) return;\n  const load = async () => {\n    const d = await api(acc() + "/tenant");\n    mount(box, h("h1", null, "\u79DF\u6237 / IAM", h("button", { class: "btn pri", onclick: act(async () => { const v = await formDialog("\u521B\u5EFA IAM \u7528\u6237", [{ name: "name", label: "\u7528\u6237\u540D", required: true }, { name: "email", label: "\u90AE\u7BB1", required: true }, { name: "description", label: "\u63CF\u8FF0" }]); if (v) { await api(acc() + "/iam/users", "POST", v); toast("\u5DF2\u521B\u5EFA", "ok"); load(); } }) }, "\uFF0B \u7528\u6237")),\n      h("div", { class: "card" }, h("b", null, d.tenancy?.name || "Tenancy"), h("div", { class: "mono" }, d.tenancy?.id), h("div", { class: "small muted" }, "\u4E3B\u533A\u57DF\uFF1A" + (d.tenancy?.homeRegionKey || "-"))),\n      h("h2", null, "\u5DF2\u8BA2\u9605\u533A\u57DF"), table([{ title: "Region", key: "regionName" }, { title: "Key", key: "regionKey" }, { title: "\u72B6\u6001", render: (r) => stateBadge(r.status) }, { title: "\u4E3B\u533A\u57DF", render: (r) => r.isHomeRegion ? badge("Home", "info") : "" }], d.regions),\n      h("h2", null, "\u7528\u6237"),\n      table([{ title: "\u540D\u79F0", render: (u) => h("div", null, h("b", null, u.name), h("div", { class: "small muted" }, u.email || "")) }, { title: "\u72B6\u6001", render: (u) => stateBadge(u.lifecycleState) }, { title: "MFA", render: (u) => u.isMfaActivated ? badge("\u5DF2\u542F\u7528", "ok") : badge("\u672A\u542F\u7528") },\n        { title: "\u64CD\u4F5C", render: (u) => h("div", { class: "row" },\n          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("\u91CD\u7F6E\u300C" + u.name + "\u300D\u7684\u63A7\u5236\u53F0\u5BC6\u7801\uFF1F", { danger: false })) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "reset-password", confirm: true }); modal({ title: "\u65B0\u5BC6\u7801\uFF08\u53EA\u663E\u793A\u4E00\u6B21\uFF09", body: h("div", null, h("p", { class: "mono" }, r.password), h("p", { class: "small muted" }, "OCI \u4F1A\u8981\u6C42\u9996\u6B21\u767B\u5F55\u65F6\u4FEE\u6539\u3002")) }); } }) }, "\u91CD\u7F6E\u5BC6\u7801"),\n          h("button", { class: "btn sm", onclick: act(async () => { if (await confirmBox("\u6E05\u9664\u8BE5\u7528\u6237\u6240\u6709 MFA \u8BBE\u5907\uFF1F")) { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "clear-mfa", confirm: true }); toast("\u5DF2\u6E05\u9664 " + r.removed + " \u4E2A\u8BBE\u5907", "ok"); load(); } }) }, "\u6E05\u9664 MFA"),\n          h("button", { class: "btn sm", onclick: act(async () => { const r = await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "list-keys" }); modal({ title: "API Keys \u2014 " + u.name, size: "wide", body: table([{ title: "\u6307\u7EB9", render: (k) => h("span", { class: "mono" }, k.fingerprint) }, { title: "\u72B6\u6001", render: (k) => stateBadge(k.lifecycleState) }, { title: "", render: (k) => h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u8BE5 API Key\uFF1F\u82E5\u662F\u9762\u677F\u5F53\u524D\u4F7F\u7528\u7684 Key\uFF0C\u9762\u677F\u5C06\u5931\u53BB\u8BBF\u95EE\u6743\u9650\u3002")) { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "delete-key", fingerprint: k.fingerprint, confirm: true }); toast("\u5DF2\u5220\u9664", "ok"); } }) }, "\u5220\u9664") }], r.items) }); }) }, "API Keys"),\n          h("button", { class: "btn sm", onclick: act(async () => { await api(acc() + "/iam/users/" + u.id + "/action", "POST", { action: "unblock" }); toast("\u5DF2\u89E3\u9664\u9501\u5B9A", "ok"); }) }, "\u89E3\u9501"),\n          h("button", { class: "btn sm dan", onclick: act(async () => { if (await confirmBox("\u5220\u9664\u7528\u6237\u300C" + u.name + "\u300D\uFF1F")) { await api(acc() + "/iam/users/" + u.id + "?confirm=true", "DELETE"); load(); } }) }, "\u5220\u9664")) }], d.users));\n  };\n  await load();\n}\n', "type": "text/javascript; charset=utf-8" }, "css/app.css": { "body": ':root{--bg:#f5f6f8;--panel:#fff;--panel2:#f0f2f5;--text:#1b1f27;--muted:#667085;--line:#e3e6ec;--brand:#f97316;--brand-ink:#fff;--ok:#16a34a;--warn:#d97706;--err:#dc2626;--info:#2563eb;--shadow:0 1px 3px rgba(16,24,40,.08),0 6px 20px rgba(16,24,40,.06);--r:12px}\n@media (prefers-color-scheme:dark){:root{--bg:#0f1218;--panel:#171b23;--panel2:#1e232d;--text:#e8eaf0;--muted:#98a2b3;--line:#2a303c;--shadow:0 1px 3px rgba(0,0,0,.5)}}\n*{box-sizing:border-box}html,body{margin:0;height:100%}\nbody{font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;background:var(--bg);color:var(--text);-webkit-text-size-adjust:100%}\na{color:var(--info)}button,input,select,textarea{font:inherit;color:inherit}\n.hide{display:none!important}\n.layout{display:grid;grid-template-columns:216px minmax(0,1fr);min-height:100%;transition:grid-template-columns .18s ease}.layout.sidebar-collapsed{grid-template-columns:68px minmax(0,1fr)}\n.side{width:auto;min-width:0;background:var(--panel);border-right:1px solid var(--line);padding:14px 10px;display:flex;flex-direction:column;gap:2px;position:sticky;top:0;height:100vh;overflow:auto}\n.brand{display:flex;align-items:center;gap:10px;padding:6px 10px 14px;font-weight:700;font-size:17px}\n.brand i{width:30px;height:30px;border-radius:8px;background:var(--brand);color:#fff;display:grid;place-items:center;font-style:normal}\n.side a{display:flex;gap:9px;align-items:center;padding:8px 10px;border-radius:8px;color:var(--text);text-decoration:none}\n.side a:hover{background:var(--panel2)}.side a.on{background:var(--brand);color:var(--brand-ink)}\n.side .grp{font-size:11px;color:var(--muted);padding:12px 10px 4px;text-transform:uppercase;letter-spacing:.06em}\n.main{flex:1;min-width:0;display:flex;flex-direction:column}\n.top{display:flex;gap:10px;align-items:center;padding:10px 18px;background:var(--panel);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5;padding-top:calc(10px + env(safe-area-inset-top,0px))}\n.top .sp{flex:1}.top select{max-width:260px}\n.btn.menu-btn{display:none}\n.page{padding:18px;max-width:1280px;width:100%}\nh1{font-size:20px;margin:0 0 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap}\nh1 .btn{font-size:14px;font-weight:400}\nh2{font-size:15px;margin:18px 0 8px}\n.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--shadow);padding:14px;margin-bottom:14px}\n.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))}\n.stat{font-size:26px;font-weight:700}.muted{color:var(--muted)}.small{font-size:12px}\n.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.row.sp{justify-content:space-between}\n.btn{display:inline-flex;gap:6px;align-items:center;border:1px solid var(--line);background:var(--panel);padding:6px 12px;border-radius:8px;cursor:pointer;white-space:nowrap}\n.btn:hover{background:var(--panel2)}.btn.pri{background:var(--brand);border-color:var(--brand);color:var(--brand-ink)}\n.btn.dan{color:var(--err);border-color:color-mix(in srgb,var(--err) 40%,var(--line))}.btn.sm{padding:3px 8px;font-size:12px}\n.btn:disabled{opacity:.5;cursor:not-allowed}\ninput,select,textarea{width:100%;padding:7px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);outline:none}\ninput:focus,select:focus,textarea:focus{border-color:var(--brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--brand) 22%,transparent)}\ntextarea{min-height:90px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px}\ninput[type=checkbox]{width:auto}\nlabel.f{display:block;margin-bottom:10px}label.f>span{display:block;font-size:12px;color:var(--muted);margin-bottom:3px}\n.twrap{overflow:auto;border:1px solid var(--line);border-radius:10px}\ntable{border-collapse:collapse;width:100%;min-width:560px}\nth,td{padding:8px 10px;text-align:left;border-bottom:1px solid var(--line);vertical-align:middle}\nth{font-size:12px;color:var(--muted);background:var(--panel2);white-space:nowrap}tr:last-child td{border-bottom:0}\n.badge{display:inline-block;padding:1px 8px;border-radius:99px;font-size:12px;background:var(--panel2);color:var(--muted)}\n.badge.ok{background:color-mix(in srgb,var(--ok) 16%,transparent);color:var(--ok)}\n.badge.warn{background:color-mix(in srgb,var(--warn) 18%,transparent);color:var(--warn)}\n.badge.err{background:color-mix(in srgb,var(--err) 16%,transparent);color:var(--err)}\n.badge.info{background:color-mix(in srgb,var(--info) 16%,transparent);color:var(--info)}\n.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;word-break:break-all}\n.ovl{position:fixed;inset:0;background:rgba(10,12,18,.55);display:grid;place-items:center;z-index:50;padding:12px}\n.dlg{background:var(--panel);border-radius:14px;width:min(640px,100%);max-height:92vh;display:flex;flex-direction:column;box-shadow:0 20px 60px rgba(0,0,0,.4)}\n.dlg.wide{width:min(980px,100%)}.dlg.full{width:min(1200px,100%)}\n.dlg header{padding:14px 16px;border-bottom:1px solid var(--line);font-weight:600;display:flex;justify-content:space-between;align-items:center}\n.dlg .bd{padding:14px 16px;overflow:auto}.dlg footer{padding:12px 16px;border-top:1px solid var(--line);display:flex;gap:8px;justify-content:flex-end}\n.fgrid{display:grid;gap:0 12px;grid-template-columns:repeat(2,minmax(0,1fr))}.fgrid .full{grid-column:1/-1}\n#toasts{position:fixed;right:14px;bottom:14px;display:flex;flex-direction:column;gap:8px;z-index:99}\n.toast{background:var(--text);color:var(--bg);padding:9px 14px;border-radius:10px;box-shadow:var(--shadow);max-width:360px;word-break:break-word}\n.toast.err{background:var(--err);color:#fff}.toast.ok{background:var(--ok);color:#fff}\n.login{min-height:100vh;display:grid;place-items:center;padding:16px}.login .card{width:min(380px,100%)}\n.tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-bottom:12px;overflow:auto}\n.tabs button{border:0;background:none;padding:8px 12px;cursor:pointer;color:var(--muted);border-bottom:2px solid transparent;white-space:nowrap}\n.tabs button.on{color:var(--brand);border-color:var(--brand);font-weight:600}\n.term{background:#0b0e14;border-radius:10px;padding:6px;height:60vh;min-height:300px}\n.logbox{background:#0b0e14;color:#d6deeb;border-radius:10px;padding:10px;height:56vh;overflow:auto;font:12px/1.55 ui-monospace,Menlo,Consolas,monospace}\n.logbox .e{color:#ff7b72}.logbox .w{color:#e3b341}.logbox .s{color:#56d364}\n.vnc{background:#000;height:68vh;border-radius:10px;overflow:hidden}\n.empty{padding:28px;text-align:center;color:var(--muted)}\n.spin{display:inline-block;width:14px;height:14px;border:2px solid var(--line);border-top-color:var(--brand);border-radius:50%;animation:s .8s linear infinite}\n@keyframes s{to{transform:rotate(360deg)}}\n@media(max-width:860px){\n .side{position:fixed;left:0;top:0;bottom:0;z-index:40;transform:translateX(-100%);transition:transform .2s;box-shadow:var(--shadow)}\n .side.open{transform:none}.btn.menu-btn{display:inline-flex}.page{padding:12px}.fgrid{grid-template-columns:1fr}\n}\n\n/* \u4FA7\u680F\u6298\u53E0\uFF1A\u7531 Grid \u5217\u5BBD\u9A71\u52A8\uFF0C\u4E3B\u5185\u5BB9\u540C\u6B65\u6269\u5C55 */\n.sidebar-toggle{display:inline-flex!important;visibility:visible!important;min-width:92px;justify-content:center;flex:none}\n.layout.sidebar-collapsed .side{padding-left:8px;padding-right:8px;overflow-x:hidden}\n.layout.sidebar-collapsed .side .brand{justify-content:center;padding-left:4px;padding-right:4px}\n.layout.sidebar-collapsed .side .brand-label,\n.layout.sidebar-collapsed .side .nav-group-label,\n.layout.sidebar-collapsed .side .nav-label{display:none}\n.layout.sidebar-collapsed .side .grp{justify-content:center;padding:9px 0}\n.layout.sidebar-collapsed .side .nav-group-left{justify-content:center;width:100%}\n.layout.sidebar-collapsed .side .nav-group-icon{width:100%;flex-basis:100%;font-size:22px}\n.layout.sidebar-collapsed .side a{justify-content:center;padding:10px 6px}\n.layout.sidebar-collapsed .side a .nav-icon{font-size:20px;width:28px;text-align:center}\n.side .nav-section{margin:2px 0}\n.side .grp{width:100%;min-height:42px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border:0;border-radius:7px;background:transparent;color:var(--text);font-family:inherit;font-size:14px;font-weight:500;line-height:1.4;text-align:left;cursor:pointer}\n.side .grp:hover,.side .nav-section.expanded>.grp{background:var(--panel2)}\n.side .nav-group-left{display:flex;align-items:center;gap:11px;min-width:0}\n.side .nav-group-icon{width:25px;flex:0 0 25px;text-align:center;font-size:22px;line-height:1;color:var(--muted)}\n.side .nav-group-label{white-space:nowrap}\n.side .nav-group-chevron{color:var(--muted);font-size:21px;font-weight:400;line-height:1;transition:transform .16s ease}\n.side .nav-section.expanded .nav-group-chevron{transform:rotate(90deg)}\n.side .nav-items{display:grid;gap:3px;padding:2px 0 6px}\n.side .nav-items[hidden]{display:none}\n.layout.sidebar-collapsed .side .nav-group-chevron{display:none}\n.side .nav-items{width:var(--submenu-width,max-content);max-width:100%}\n.side .nav-items a{padding-top:7px;padding-bottom:7px}\n.side .nav-items a .nav-label{font-size:14px}\n.side .nav-items a.on{width:100%;max-width:100%;box-sizing:border-box}\n.object-storage-icon{display:inline-grid;place-items:center;width:28px;height:28px;font-size:22px;line-height:1;vertical-align:middle}\n.launch-dialog{width:min(920px,calc(100vw - 28px));max-height:94vh}\n.launch-dialog .bd{padding:16px;background:var(--bg);overflow:auto}\n.launch-form{display:grid;gap:14px}\n.launch-section{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:14px 16px}\n.launch-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}\n.launch-section-head strong{font-size:14px}\n.launch-section .fgrid{gap:0 14px}\n.launch-section .f{min-width:0}\n.launch-spec-presets{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 8px}\n.launch-presets{display:flex;gap:7px;flex-wrap:wrap}\n.launch-tools{margin:-4px 0 10px}\n.launch-dialog .dlg footer{background:var(--panel);position:sticky;bottom:0}\n@media(max-width:640px){.launch-section-head{display:block}.launch-section-head .small{display:block;margin-top:3px}.launch-dialog .bd{padding:10px}.launch-section{padding:12px}}\n@media(max-width:860px){\n  .layout,.layout.sidebar-collapsed{grid-template-columns:minmax(0,1fr)}\n  .side{width:216px;min-width:216px}\n}\n\n/* \u5B9E\u4F8B\u6A21\u677F\u5361\u7247\u4E0E\u4FA7\u680F\u5185\u53EF\u89C1\u6298\u53E0\u63A7\u4EF6 */\n.boot-template-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:4px 0 14px}\n.boot-template-card{display:flex;flex-direction:column;align-items:flex-start;gap:7px;text-align:left;padding:13px 14px;border:1px solid var(--line);border-radius:11px;background:var(--panel);cursor:pointer;min-height:94px}\n.boot-template-card:hover{border-color:var(--brand)}\n.boot-template-card.selected{border:2px solid var(--brand);background:var(--panel2);padding:12px 13px}\n.boot-template-card strong{font-size:14px}\n.boot-template-card>span{font-size:12px;color:var(--muted)}\n.boot-template-card .template-paid{color:var(--warn);font-weight:600}\n.boot-template-card .template-free{color:var(--ok)}\n.boot-custom-shape{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}\n.side .brand{position:relative;padding-right:38px}\n.side-collapse-btn{position:absolute;right:2px;top:6px;width:28px;height:28px;border:1px solid var(--line);border-radius:7px;background:var(--panel2);color:var(--text);font-size:21px;line-height:1;cursor:pointer;display:grid;place-items:center;z-index:3}\n.layout.sidebar-collapsed .side .brand{padding-right:4px}\n.layout.sidebar-collapsed .side-collapse-btn{right:0;top:40px;width:32px;height:28px}\n@media(max-width:640px){.boot-template-grid{grid-template-columns:1fr}}\n\n.boot-disk-presets{margin:6px 0 12px}.boot-disk-presets>.small{margin-bottom:6px}\n\n.side .brand{position:relative;padding-right:38px}\n.side-collapse-btn{position:absolute;right:2px;top:6px;width:28px;height:28px;border:1px solid var(--line);border-radius:7px;background:var(--panel2);color:var(--text);font-size:21px;line-height:1;cursor:pointer;display:grid;place-items:center;z-index:3}\n.layout.sidebar-collapsed .side .brand{padding-right:4px}\n.layout.sidebar-collapsed .side-collapse-btn{right:0;top:40px;width:32px;height:28px}\n\n.side .nav-group-icon svg{width:22px;height:22px;display:block;fill:currentColor}\n', "type": "text/css; charset=utf-8" } };
var enc2 = new TextEncoder();
var ttl = 28800;
var json = /* @__PURE__ */ __name((v, s = 200, h = {}) => {
  const headers = new Headers({ "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  new Headers(h).forEach((val, key2) => {
    if (key2.toLowerCase() !== "set-cookie") headers.set(key2, val);
  });
  for (const c of h instanceof Headers ? h.getSetCookie() : []) headers.append("Set-Cookie", c);
  return new Response(JSON.stringify(v), { status: s, headers });
}, "json");
var hex = /* @__PURE__ */ __name((b) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join(""), "hex");
var b64 = /* @__PURE__ */ __name((b) => {
  let x = "";
  for (const n of b) x += String.fromCharCode(n);
  return btoa(x);
}, "b64");
var unb64 = /* @__PURE__ */ __name((s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), "unb64");
var hash = /* @__PURE__ */ __name(async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", enc2.encode(s)))), "hash");
var token = /* @__PURE__ */ __name((n = 32) => {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return hex(b);
}, "token");
var equal = /* @__PURE__ */ __name((a, b) => {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}, "equal");
function ck(req, n) {
  for (const p2 of (req.headers.get("Cookie") || "").split(";")) {
    const i = p2.indexOf("=");
    if (i >= 0 && p2.slice(0, i).trim() === n) return decodeURIComponent(p2.slice(i + 1).trim());
  }
  return null;
}
__name(ck, "ck");
async function getSession(req, e) {
  const t = ck(req, "__Host-ounerk_session");
  if (!t) return null;
  return e.DB.prepare("SELECT token_hash,csrf_hash FROM sessions WHERE token_hash=? AND expires_at>?").bind(await hash(t), Math.floor(Date.now() / 1e3)).first();
}
__name(getSession, "getSession");
async function csrf(req, s) {
  const h = req.headers.get("X-CSRF-Token"), c = ck(req, "ounerk_csrf");
  return !!h && !!c && equal(h, c) && equal(await hash(h), s.csrf_hash);
}
__name(csrf, "csrf");
async function key(e) {
  const m = await crypto.subtle.importKey("raw", enc2.encode(e.KEY_ENCRYPTION_SECRET), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: enc2.encode("Ounerk-v1"), info: enc2.encode("OCI-private-config") }, m, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
__name(key, "key");
async function saveEncrypted(c, e) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await key(e), enc2.encode(JSON.stringify(c)));
  await e.DB.prepare("INSERT INTO app_config(id,ciphertext,iv,updated_at) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET ciphertext=excluded.ciphertext,iv=excluded.iv,updated_at=excluded.updated_at").bind(b64(new Uint8Array(ct)), b64(iv), Math.floor(Date.now() / 1e3)).run();
}
__name(saveEncrypted, "saveEncrypted");
async function loadConfig(e) {
  const r = await e.DB.prepare("SELECT ciphertext,iv FROM app_config WHERE id=1").first();
  if (!r) return null;
  const p2 = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(r.iv) }, await key(e), unb64(r.ciphertext));
  return JSON.parse(new TextDecoder().decode(p2));
}
__name(loadConfig, "loadConfig");
function derLength(n) {
  if (n < 128) return [n];
  const a = [];
  while (n > 0) {
    a.unshift(n & 255);
    n >>= 8;
  }
  return [128 | a.length, ...a];
}
__name(derLength, "derLength");
function der2(tag, body) {
  const head = Uint8Array.from([tag, ...derLength(body.length)]);
  const out = new Uint8Array(head.length + body.length);
  out.set(head);
  out.set(body, head.length);
  return out;
}
__name(der2, "der");
function join(parts) {
  const out = new Uint8Array(parts.reduce((n, p2) => n + p2.length, 0));
  let at = 0;
  for (const p2 of parts) {
    out.set(p2, at);
    at += p2.length;
  }
  return out;
}
__name(join, "join");
function pem(input) {
  const s = input.replace(/^\uFEFF/, "").replace(/\r/g, "").trim();
  if (/BEGIN ENCRYPTED PRIVATE KEY|Proc-Type:\s*4,ENCRYPTED/i.test(s)) throw new Error("\u68C0\u6D4B\u5230\u52A0\u5BC6\u79C1\u94A5\u3002\u8BF7\u5728\u672C\u5730\u89E3\u5BC6\u540E\u5BFC\u5165\u672A\u52A0\u5BC6 PEM \u79C1\u94A5\u3002");
  const m = s.match(/-----BEGIN ([A-Z0-9 ]*PRIVATE KEY)-----([\s\S]*?)-----END ([A-Z0-9 ]*PRIVATE KEY)-----/);
  if (!m) throw new Error("\u672A\u627E\u5230\u6709\u6548 PEM \u79C1\u94A5\u5757\u3002\u652F\u6301 RSA PRIVATE KEY\uFF08PKCS#1\uFF09\u548C PRIVATE KEY\uFF08PKCS#8\uFF09\u3002");
  if (m[1] !== m[3]) throw new Error("PEM \u8D77\u6B62\u6807\u8BB0\u4E0D\u5339\u914D\u3002");
  const label = m[1], body = m[2].replace(/\s/g, "");
  if (label !== "RSA PRIVATE KEY" && label !== "PRIVATE KEY") throw new Error("\u4E0D\u652F\u6301 " + label + " \u683C\u5F0F\uFF1B\u8BF7\u4F7F\u7528 RSA PKCS#1 \u6216 PKCS#8 PEM \u79C1\u94A5\u3002");
  if (!body || !/^[A-Za-z0-9+/]+={0,2}$/.test(body) || body.length % 4 === 1) throw new Error("PEM \u5185\u5BB9\u4E0D\u662F\u6709\u6548\u7684 Base64 \u7F16\u7801\u3002");
  let raw;
  try {
    raw = unb64(body);
  } catch {
    throw new Error("PEM Base64 \u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u79C1\u94A5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u3002");
  }
  if (raw.length < 64) throw new Error("\u79C1\u94A5\u5185\u5BB9\u4E0D\u5B8C\u6574\u6216\u4E0D\u662F\u6709\u6548 RSA \u79C1\u94A5\u3002");
  if (label === "RSA PRIVATE KEY") {
    const oid = Uint8Array.from([6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1, 5, 0]);
    return der2(48, join([Uint8Array.from([2, 1, 0]), der2(48, oid), der2(4, raw)]));
  }
  return raw;
}
__name(pem, "pem");
async function oci2(c, method, path, body) {
  const host = "iaas." + c.region + ".oraclecloud.com", date = (/* @__PURE__ */ new Date()).toUTCString();
  const lines = ["(request-target): " + method.toLowerCase() + " " + path, "host: " + host, "date: " + date];
  const headers = { date };
  if (body !== void 0) {
    const bytes = enc2.encode(body);
    const sum = b64(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)));
    headers["content-type"] = "application/json";
    headers["x-content-sha256"] = sum;
    lines.push("content-type: application/json", "content-length: " + bytes.length, "x-content-sha256: " + sum);
  }
  const k = await crypto.subtle.importKey("pkcs8", pem(c.privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = b64(new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", k, enc2.encode(lines.join("\n")))));
  const signed = body !== void 0 ? "(request-target) host date content-type content-length x-content-sha256" : "(request-target) host date";
  headers.authorization = 'Signature version="1",keyId="' + c.tenancyOCID + "/" + c.userOCID + "/" + c.fingerprint + '",algorithm="rsa-sha256",headers="' + signed + '",signature="' + sig + '"';
  const r = await fetch("https://" + host + path, { method, headers, body });
  const text = await r.text();
  return { r, text };
}
__name(oci2, "oci");
async function handler(req, e) {
  const u = new URL(req.url);
  const inline = INLINE_UI[u.pathname.slice(1)];
  if (inline) return new Response(inline.body, { headers: { "content-type": inline.type, "cache-control": "no-store" } });
  if (!u.pathname.startsWith("/api/")) return e.ASSETS.fetch(req);
  if (req.method === "GET" && u.pathname === "/api/health") return json({ ok: true, name: "Ounerk OCI \u7BA1\u7406\u9762\u677F", d1: !!e.DB, panelPasswordConfigured: !!e.PANEL_PASSWORD, sessionSecretReady: !!e.SESSION_SECRET && e.SESSION_SECRET.length >= 32, encryptionSecretReady: !!e.KEY_ENCRYPTION_SECRET && e.KEY_ENCRYPTION_SECRET.length >= 32, secretsDistinct: !!e.SESSION_SECRET && !!e.KEY_ENCRYPTION_SECRET && e.SESSION_SECRET !== e.KEY_ENCRYPTION_SECRET });
  if (!e.DB || !e.PANEL_PASSWORD || !e.SESSION_SECRET || e.SESSION_SECRET.length < 32 || !e.KEY_ENCRYPTION_SECRET || e.KEY_ENCRYPTION_SECRET.length < 32 || e.SESSION_SECRET === e.KEY_ENCRYPTION_SECRET) return json({ error: "Worker Secrets \u914D\u7F6E\u65E0\u6548\u3002\u8BF7\u5728 Cloudflare \u7684 Secrets\uFF08\u4E0D\u662F\u666E\u901A Variables\uFF09\u4E2D\u5206\u522B\u8BBE\u7F6E PANEL_PASSWORD\u3001SESSION_SECRET\u3001KEY_ENCRYPTION_SECRET\uFF1BSESSION_SECRET \u548C KEY_ENCRYPTION_SECRET \u5FC5\u987B\u5404\u81EA\u4E3A\u4E0D\u540C\u7684 32 \u4F4D\u4EE5\u4E0A\u968F\u673A\u503C\u3002" }, 503);
  await ensureSchema(e.DB);
  if (req.method === "POST" && u.pathname === "/api/auth/login") {
    const ip = await hash(e.SESSION_SECRET + ":" + (req.headers.get("CF-Connecting-IP") || "unknown")), now = Math.floor(Date.now() / 1e3);
    const row = await e.DB.prepare("SELECT window_started_at,attempts,blocked_until FROM login_limits WHERE ip_hash=?").bind(ip).first();
    if (row && row.blocked_until > now) return json({ error: "\u5C1D\u8BD5\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002" }, 429);
    if (!row || now - row.window_started_at > 900) await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,0,0) ON CONFLICT(ip_hash) DO UPDATE SET window_started_at=excluded.window_started_at,attempts=0,blocked_until=0").bind(ip, now).run();
    let b;
    try {
      b = await req.json();
    } catch {
      return json({ error: "\u8BF7\u6C42\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
    }
    if (!equal(await hash(b.password || ""), await hash(e.PANEL_PASSWORD))) {
      await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip, now, now + 900).run();
      return json({ error: "\u5BC6\u7801\u9519\u8BEF\u3002" }, 401);
    }
    if (await isTotpEnabled(e) && !await verifyTotp(e, String(b.code || ""))) {
      await e.DB.prepare("INSERT INTO login_limits(ip_hash,window_started_at,attempts,blocked_until) VALUES(?,?,1,0) ON CONFLICT(ip_hash) DO UPDATE SET attempts=attempts+1,blocked_until=CASE WHEN attempts+1>=8 THEN ? ELSE blocked_until END").bind(ip, now, now + 900).run();
      return json({ error: "\u9700\u8981\u6B63\u786E\u7684 TOTP \u9A8C\u8BC1\u7801\u3002" }, 401);
    }
    await e.DB.prepare("DELETE FROM login_limits WHERE ip_hash=?").bind(ip).run();
    const t = token(), c = token(24);
    await e.DB.prepare("INSERT INTO sessions(token_hash,csrf_hash,created_at,expires_at) VALUES(?,?,?,?)").bind(await hash(t), await hash(c), now, now + ttl).run();
    const h = new Headers();
    h.append("Set-Cookie", "__Host-ounerk_session=" + t + "; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=" + ttl);
    h.append("Set-Cookie", "ounerk_csrf=" + c + "; Secure; SameSite=Strict; Path=/; Max-Age=" + ttl);
    return json({ ok: true }, 200, h);
  }
  const s = await getSession(req, e);
  if (req.method === "GET" && u.pathname === "/api/auth/me") {
    if (!s) return json({ authenticated: false }, 401);
    return json({ authenticated: true });
  }
  if (req.method === "POST" && u.pathname === "/api/auth/logout") {
    if (s && !await csrf(req, s)) return json({ error: "CSRF \u6821\u9A8C\u5931\u8D25\u3002" }, 403);
    if (s) await e.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(s.token_hash).run();
    const h = new Headers();
    h.append("Set-Cookie", "__Host-ounerk_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");
    h.append("Set-Cookie", "ounerk_csrf=; Secure; SameSite=Strict; Path=/; Max-Age=0");
    return json({ ok: true }, 200, h);
  }
  if (!s) return json({ error: "\u8BF7\u5148\u767B\u5F55\u3002" }, 401);
  if (req.method !== "GET" && !await csrf(req, s)) return json({ error: "CSRF \u6821\u9A8C\u5931\u8D25\u3002" }, 403);
  const extra = await handleExtras(req, e, u);
  if (extra) return extra;
  const sshR = await handleSsh(req, e, u);
  if (sshR) return sshR;
  const vncR = await handleVnc(req, e, u);
  if (vncR) return vncR;
  const featureResponse = await handleOciFeatures(req, e);
  if (featureResponse) return featureResponse;
  if (req.method === "GET" && u.pathname === "/api/config") {
    const c = await loadConfig(e);
    return json(c ? { tenancyOCID: c.tenancyOCID, userOCID: c.userOCID, fingerprint: c.fingerprint, region: c.region, compartmentOCID: c.compartmentOCID, hasPrivateKey: true, configured: true } : { configured: false, hasPrivateKey: false });
  }
  if (req.method === "POST" && u.pathname === "/api/config") {
    let b;
    try {
      b = await req.json();
    } catch {
      return json({ error: "\u914D\u7F6E\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
    }
    const old = await loadConfig(e), c = { ...b, privateKey: b.privateKey?.trim() || old?.privateKey || "" };
    if (!c.tenancyOCID || !c.userOCID || !c.fingerprint || !c.region || !/^[a-z0-9-]+$/.test(c.region) || !c.compartmentOCID || !c.privateKey.includes("-----BEGIN")) return json({ error: "\u8BF7\u5B8C\u6574\u586B\u5199 OCID\u3001Fingerprint\u3001Region\u3001Compartment \u548C PEM \u79C1\u94A5\u3002" }, 400);
    try {
      await crypto.subtle.importKey("pkcs8", pem(c.privateKey), { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "RSA \u79C1\u94A5\u89E3\u6790\u5931\u8D25\u3002\u8BF7\u68C0\u67E5 PEM \u683C\u5F0F\u53CA\u5BC6\u94A5\u5B8C\u6574\u6027\u3002" }, 400);
    }
    await saveEncrypted(c, e);
    return json({ ok: true });
  }
  if (req.method === "POST" && u.pathname === "/api/oci/test" || req.method === "GET" && u.pathname === "/api/instances" || req.method === "POST" && u.pathname === "/api/instances/action") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      if (req.method === "POST" && u.pathname === "/api/instances/action") {
        let b;
        try {
          b = await req.json();
        } catch {
          return json({ error: "\u8BF7\u6C42\u683C\u5F0F\u9519\u8BEF\u3002" }, 400);
        }
        if (!b.instanceId || !["START", "STOP", "SOFTRESET"].includes(b.action || "")) return json({ error: "\u4E0D\u652F\u6301\u7684\u64CD\u4F5C\u3002" }, 400);
        const p3 = "/20160918/instances/" + encodeURIComponent(b.instanceId) + "?action=" + b.action;
        const x2 = await oci2(c, "POST", p3, "{}");
        if (!x2.r.ok) return json({ error: "OCI " + x2.r.status + ": " + x2.text.slice(0, 500) }, 502);
        return json({ ok: true });
      }
      const p2 = "/20160918/instances?compartmentId=" + encodeURIComponent(c.compartmentOCID) + "&limit=100";
      const x = await oci2(c, "GET", p2);
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      if (u.pathname === "/api/oci/test") return json({ ok: true, message: "OCI API \u7B7E\u540D\u8BA4\u8BC1\u6210\u529F\u3002" });
      return json({ items: JSON.parse(x.text) });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u8BF7\u6C42\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/oci/catalog") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const type = u.searchParams.get("type") || "";
      const paths = { images: "/20160918/images", shapes: "/20160918/shapes", availabilityDomains: "/20160918/availabilityDomains", vcns: "/20160918/vcns", subnets: "/20160918/subnets", bootVolumes: "/20160918/bootVolumes", volumes: "/20160918/volumes", vnicAttachments: "/20160918/vnicAttachments" };
      if (!Object.prototype.hasOwnProperty.call(paths, type)) return json({ error: "\u4E0D\u652F\u6301\u7684\u8D44\u6E90\u7C7B\u578B\u3002" }, 400);
      const apiPath = paths[type];
      if (!apiPath) return json({ error: "\u4E0D\u652F\u6301\u7684\u8D44\u6E90\u7C7B\u578B\u3002" }, 400);
      const q = new URLSearchParams({ compartmentId: c.compartmentOCID, limit: "100" });
      if (type === "images") {
        q.set("sortBy", "TIMECREATED");
        q.set("sortOrder", "DESC");
      }
      const x = await oci2(c, "GET", apiPath + "?" + q.toString());
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      return json({ items: JSON.parse(x.text), type });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u67E5\u8BE2\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/oci/resource") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const type = u.searchParams.get("type") || "", id = u.searchParams.get("id") || "";
      const roots = { instance: "/20160918/instances/", vnic: "/20160918/vnics/", bootVolume: "/20160918/bootVolumes/", volume: "/20160918/volumes/" };
      const root = roots[type];
      if (!root || !/^ocid1\.[a-zA-Z0-9._-]+$/.test(id)) return json({ error: "\u8D44\u6E90\u7C7B\u578B\u6216 OCID \u65E0\u6548\u3002" }, 400);
      const x = await oci2(c, "GET", root + encodeURIComponent(id));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 500) }, 502);
      return json({ item: JSON.parse(x.text) });
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "OCI \u67E5\u8BE2\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/create") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.availabilityDomain || !b.shape || !b.imageId || !b.subnetId || !b.displayName?.trim()) return json({ error: "\u53EF\u7528\u57DF\u3001\u89C4\u683C\u3001\u955C\u50CF\u3001\u5B50\u7F51\u548C\u5B9E\u4F8B\u540D\u79F0\u5747\u4E3A\u5FC5\u586B\u9879\u3002" }, 400);
      if (!/^ocid1\.image\./.test(b.imageId) || !/^ocid1\.subnet\./.test(b.subnetId)) return json({ error: "\u955C\u50CF\u6216\u5B50\u7F51 OCID \u683C\u5F0F\u65E0\u6548\u3002" }, 400);
      const ocpus = Number(b.ocpus || 1), memory = Number(b.memoryInGBs || 6), boot = Number(b.bootVolumeSizeInGBs || 50);
      if (!Number.isFinite(ocpus) || ocpus <= 0 || ocpus > 128 || !Number.isFinite(memory) || memory < 1 || memory > 2048 || !Number.isInteger(boot) || boot < 50 || boot > 32768) return json({ error: "CPU\u3001\u5185\u5B58\u6216\u542F\u52A8\u5377\u5BB9\u91CF\u8D85\u51FA\u5141\u8BB8\u8303\u56F4\u3002" }, 400);
      const metadata = {};
      if (b.sshPublicKey?.trim()) metadata.ssh_authorized_keys = b.sshPublicKey.trim();
      const body = { availabilityDomain: b.availabilityDomain, compartmentId: c.compartmentOCID, displayName: b.displayName.trim().slice(0, 100), shape: b.shape, shapeConfig: { ocpus, memoryInGBs: memory }, sourceDetails: { sourceType: "image", imageId: b.imageId, bootVolumeSizeInGBs: boot }, createVnicDetails: { subnetId: b.subnetId, assignPublicIp: b.assignPublicIp !== false }, ...Object.keys(metadata).length ? { metadata } : {} };
      const x = await oci2(c, "POST", "/20160918/instances", JSON.stringify(body));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 700) }, 502);
      const item = JSON.parse(x.text);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_CREATE", item.id, JSON.stringify({ shape: b.shape, displayName: b.displayName }), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, item }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u521B\u5EFA\u5B9E\u4F8B\u8BF7\u6C42\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/terminate") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.instanceId || !/^ocid1\.instance\./.test(b.instanceId)) return json({ error: "\u5B9E\u4F8B OCID \u65E0\u6548\u3002" }, 400);
      const preserve = b.preserveBootVolume !== false;
      const x = await oci2(c, "DELETE", "/20160918/instances/" + encodeURIComponent(b.instanceId) + "?preserveBootVolume=" + String(preserve));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 600) }, 502);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_TERMINATE", b.instanceId, JSON.stringify({ preserveBootVolume: preserve }), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, message: preserve ? "\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF0C\u4FDD\u7559\u542F\u52A8\u5377\u3002" : "\u7EC8\u6B62\u8BF7\u6C42\u5DF2\u63D0\u4EA4\uFF0C\u540C\u65F6\u5220\u9664\u542F\u52A8\u5377\u3002" }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u7EC8\u6B62\u5B9E\u4F8B\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "POST" && u.pathname === "/api/instances/resize") {
    try {
      const c = await loadConfig(e);
      if (!c) return json({ error: "\u8BF7\u5148\u4FDD\u5B58 OCI API \u914D\u7F6E\u3002" }, 400);
      const b = await req.json();
      if (!b.instanceId || !/^ocid1\.instance\./.test(b.instanceId) || !b.shape) return json({ error: "\u5B9E\u4F8B OCID \u548C\u76EE\u6807 Shape \u5FC5\u586B\u3002" }, 400);
      const detail = await oci2(c, "GET", "/20160918/instances/" + encodeURIComponent(b.instanceId));
      if (!detail.r.ok) return json({ error: "\u8BFB\u53D6\u5B9E\u4F8B\u5931\u8D25\uFF1A" + detail.r.status }, 502);
      const current = JSON.parse(detail.text), body = { shape: b.shape };
      if (b.ocpus !== void 0 || b.memoryInGBs !== void 0) body.shapeConfig = { ocpus: Number(b.ocpus ?? current["shape-config"]?.ocpus), memoryInGBs: Number(b.memoryInGBs ?? current["shape-config"]?.memoryInGBs) };
      const x = await oci2(c, "PUT", "/20160918/instances/" + encodeURIComponent(b.instanceId), JSON.stringify(body));
      if (!x.r.ok) return json({ error: "OCI " + x.r.status + ": " + x.text.slice(0, 600) }, 502);
      await e.DB.prepare("INSERT INTO audit_logs(action,resource_id,detail,created_at) VALUES(?,?,?,?)").bind("INSTANCE_RESIZE", b.instanceId, JSON.stringify(body), Math.floor(Date.now() / 1e3)).run();
      return json({ ok: true, item: JSON.parse(x.text) }, 202);
    } catch (err) {
      return json({ error: err instanceof Error ? err.message : "\u8C03\u6574\u5B9E\u4F8B\u89C4\u683C\u5931\u8D25\u3002" }, 400);
    }
  }
  if (req.method === "GET" && u.pathname === "/api/audit") {
    const rows = await e.DB.prepare("SELECT action,resource_id,detail,created_at FROM audit_logs ORDER BY id DESC LIMIT 100").all();
    return json({ items: rows.results || [] });
  }
  return json({ error: "\u63A5\u53E3\u4E0D\u5B58\u5728\u3002" }, 404);
}
__name(handler, "handler");
var index_default = { fetch(req, env) {
  return handler(req, env).catch((err) => {
    console.error("Ounerk request failure", err);
    return json({ error: err instanceof Error ? err.message : "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF\uFF0C\u8BF7\u68C0\u67E5 Worker \u65E5\u5FD7\u3002" }, 500);
  });
}, scheduled(_controller, env, ctx) {
  ctx.waitUntil((async () => {
    await ensureSchema(env.DB);
    await scheduledOciTasks(env);
    await cleanupVncSessions(env).catch(() => {
    });
    await new Promise((r) => setTimeout(r, 3e4));
    await scheduledOciTasks(env);
  })());
} };
export {
  SshTunnel,
  VncTunnel,
  index_default as default
};
//# sourceMappingURL=index.js.map
