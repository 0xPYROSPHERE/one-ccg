var unityFramework = (() => {
  var _0x2ed2d1 = typeof document !== "undefined" && document["currentScript"] ? document["currentScript"]["src"] : undefined;
  if (typeof __filename !== "undefined") _0x2ed2d1 = _0x2ed2d1 || __filename;
  return function (_0x38309a) {
    _0x38309a = _0x38309a || {};
    var _0xf3cdc = typeof _0x38309a != "undefined" ? _0x38309a : {}, _0x4e31e9, _0x587eca;
    _0xf3cdc["ready"] = new Promise(function (_0x286a62, _0x5a3c80) {
      _0x4e31e9 = _0x286a62, _0x587eca = _0x5a3c80;
    });
    function _0x49768d(_0x1cf953, _0x51ad68) {
      return _0xa52cdc("The JavaScript function 'Pointer_stringify(ptrToSomeCString)' is obsoleted and will be removed in a future Unity version. Please call 'UTF8ToString(ptrToSomeCString)' instead."), _0x18a291(_0x1cf953, _0x51ad68);
    }
    _0xf3cdc["Pointer_stringify"] = _0x49768d;
    var _0x4a56d3 = "(^|\\n)(\\s+at\\s+|)jsStackTrace(\\s+\\(|@)([^\\n]+):\\d+:\\d+(\\)|)(\\n|$)", _0x14686e = _0x2460a9()["match"](new RegExp(_0x4a56d3));
    if (_0x14686e) _0xf3cdc["stackTraceRegExp"] = new RegExp(_0x4a56d3["replace"]("([^\\n]+)", _0x14686e[4]["replace"](/[\\^${}[\]().*+?|]/g, "\\$&"))["replace"]("jsStackTrace", "[^\\n]+"));
    var _0x18b2de = function (_0x486bc8) {
      if (_0x2a0f10) return;
      _0x2a0f10 = !![], _0x19d195 = 1;
      if (typeof ENVIRONMENT_IS_PTHREAD !== "undefined" && ENVIRONMENT_IS_PTHREAD) console["error"]("Pthread aborting at " + (new Error)["stack"]);
      _0x486bc8 !== undefined ? (_0x36449c(_0x486bc8), _0x1835dc(_0x486bc8), _0x486bc8 = _0x486bc8 instanceof Error ? _0x486bc8["toString"]() : JSON["stringify"](_0x486bc8)) : _0x486bc8 = "";
      var _0x35b536 = "abort(" + _0x486bc8 + ") at " + _0x1e747e();
      if (_0xf3cdc["abortHandler"] && _0xf3cdc["abortHandler"](_0x35b536)) return;
      throw _0x35b536;
    };
    _0xf3cdc["SetFullscreen"] = function (_0xa1a2a7) {
      if (typeof _0xafbb4c === "undefined" || !_0xafbb4c) console["log"]("Runtime not initialized yet."); else {
        if (typeof _0x20a8ee === "undefined") console["log"]("Player not loaded yet."); else {
          var _0x42fcbf = _0x20a8ee["canPerformEventHandlerRequests"];
          _0x20a8ee["canPerformEventHandlerRequests"] = function () {
            return 1;
          }, _0xf3cdc["ccall"]("SetFullscreen", null, ["number"], [_0xa1a2a7]), _0x20a8ee["canPerformEventHandlerRequests"] = _0x42fcbf;
        }
      }
    };
    !_0xf3cdc["ENVIRONMENT_IS_PTHREAD"] && _0xf3cdc["preRun"]["push"](function () {
      function _0x145b93() {
        _0x4370ad["queuePersist"] = function (_0x5653d5) {
          function _0x509e4a() {
            if (_0x5653d5["idbPersistState"] === "again") _0x28dffc(); else _0x5653d5["idbPersistState"] = 0;
          }
          function _0x28dffc() {
            _0x5653d5["idbPersistState"] = "idb", _0x4370ad["syncfs"](_0x5653d5, ![], _0x509e4a);
          }
          if (!_0x5653d5["idbPersistState"]) _0x5653d5["idbPersistState"] = setTimeout(_0x28dffc, 0); else _0x5653d5["idbPersistState"] === "idb" && (_0x5653d5["idbPersistState"] = "again");
        }, _0x4370ad["mount"] = function (_0x107401) {
          var _0x5665f1 = _0x5875d5["mount"](_0x107401);
          if (typeof _0x107401 !== "undefined" && _0x107401["opts"] && _0x107401["opts"]["autoPersist"]) {
            _0x5665f1["idbPersistState"] = 0;
            var _0x906a91 = _0x5665f1["node_ops"];
            _0x5665f1["node_ops"] = Object["assign"]({}, _0x5665f1["node_ops"]), _0x5665f1["node_ops"]["mknod"] = function (_0x3332a1, _0x38e01d, _0xfec9ff, _0x318b33) {
              var _0x3dbfa0 = _0x906a91["mknod"](_0x3332a1, _0x38e01d, _0xfec9ff, _0x318b33);
              return _0x3dbfa0["node_ops"] = _0x5665f1["node_ops"], _0x3dbfa0["idbfs_mount"] = _0x5665f1["mount"], _0x3dbfa0["memfs_stream_ops"] = _0x3dbfa0["stream_ops"], _0x3dbfa0["stream_ops"] = Object["assign"]({}, _0x3dbfa0["stream_ops"]), _0x3dbfa0["stream_ops"]["write"] = function (_0x4f03cd, _0x5d9678, _0x3da371, _0x29085e, _0x2ba66b, _0x497ee6) {
                return _0x4f03cd["node"]["isModified"] = !![], _0x3dbfa0["memfs_stream_ops"]["write"](_0x4f03cd, _0x5d9678, _0x3da371, _0x29085e, _0x2ba66b, _0x497ee6);
              }, _0x3dbfa0["stream_ops"]["close"] = function (_0x4af8c6) {
                var _0x5ed1fb = _0x4af8c6["node"];
                _0x5ed1fb["isModified"] && (_0x4370ad["queuePersist"](_0x5ed1fb["idbfs_mount"]), _0x5ed1fb["isModified"] = ![]);
                if (_0x5ed1fb["memfs_stream_ops"]["close"]) return _0x5ed1fb["memfs_stream_ops"]["close"](_0x4af8c6);
              }, _0x3dbfa0;
            }, _0x5665f1["node_ops"]["rmdir"] = function (_0xd30803, _0x189e8b) {
              return _0x4370ad["queuePersist"](_0x5665f1["mount"]), _0x906a91["rmdir"](_0xd30803, _0x189e8b);
            }, _0x5665f1["node_ops"]["unlink"] = function (_0x3f5543, _0x10def) {
              return _0x4370ad["queuePersist"](_0x5665f1["mount"]), _0x906a91["unlink"](_0x3f5543, _0x10def);
            }, _0x5665f1["node_ops"]["mkdir"] = function (_0xfa2a25, _0x55be88) {
              return _0x4370ad["queuePersist"](_0x5665f1["mount"]), _0x906a91["mkdir"](_0xfa2a25, _0x55be88);
            }, _0x5665f1["node_ops"]["symlink"] = function (_0x4c815e, _0x1f7ea9, _0x35a47e) {
              return _0x4370ad["queuePersist"](_0x5665f1["mount"]), _0x906a91["symlink"](_0x4c815e, _0x1f7ea9, _0x35a47e);
            }, _0x5665f1["node_ops"]["rename"] = function (_0x3b3397, _0x1fbd01, _0x51efee) {
              return _0x4370ad["queuePersist"](_0x5665f1["mount"]), _0x906a91["rename"](_0x3b3397, _0x1fbd01, _0x51efee);
            };
          }
          return _0x5665f1;
        };
      }
      _0x145b93();
      var _0x60020b = _0xf3cdc["unityFileSystemInit"] || function () {
        _0x3fac35["mkdir"]("/idbfs"), _0xf3cdc["__unityIdbfsMount"] = _0x3fac35["mount"](_0x4370ad, {autoPersist: !!_0xf3cdc["autoSyncPersistentDataPath"]}, "/idbfs"), _0xf3cdc["addRunDependency"]("JS_FileSystem_Mount"), _0x3fac35["syncfs"](!![], function (_0x135768) {
          if (_0x135768) console["log"]("IndexedDB is not available. Data will not persist in cache and PlayerPrefs will not be saved.");
          _0xf3cdc["removeRunDependency"]("JS_FileSystem_Mount");
        });
      };
      _0x60020b();
    });
    var _0x4c3126 = [], _0x144a45 = ![], _0x5926c5, _0x2f4313 = null;
    function _0x30bb40(_0x174533) {
      var _0x269a67 = Object["keys"](_0x4c3126);
      for (var _0x13e5f4 = 0; _0x13e5f4 < _0x269a67["length"]; ++_0x13e5f4) {
        var _0x4e57ab = _0x4c3126[_0x269a67[_0x13e5f4]];
        if (_0x4e57ab["deviceId"] && _0x4e57ab["deviceId"] == _0x174533["deviceId"]) return _0x4e57ab;
      }
      for (var _0x13e5f4 = 0; _0x13e5f4 < _0x269a67["length"]; ++_0x13e5f4) {
        var _0x4e57ab = _0x4c3126[_0x269a67[_0x13e5f4]];
        if (_0x4e57ab == _0x174533) return _0x4e57ab;
      }
      for (var _0x13e5f4 = 0; _0x13e5f4 < _0x269a67["length"]; ++_0x13e5f4) {
        var _0x4e57ab = _0x4c3126[_0x269a67[_0x13e5f4]];
        if (_0x4e57ab["label"] && _0x4e57ab["label"] == _0x174533["label"]) return _0x4e57ab;
      }
      for (var _0x13e5f4 = 0; _0x13e5f4 < _0x269a67["length"]; ++_0x13e5f4) {
        var _0x4e57ab = _0x4c3126[_0x269a67[_0x13e5f4]];
        if (_0x4e57ab["groupId"] && _0x4e57ab["kind"] && _0x4e57ab["groupId"] == _0x174533["groupId"] && _0x4e57ab["kind"] == _0x174533["kind"]) return _0x4e57ab;
      }
    }
    function _0x2856a6() {
      for (var _0xa729b1 = 0;; ++_0xa729b1) {
        if (!_0x4c3126[_0xa729b1]) return _0xa729b1;
      }
    }
    function _0x1dcbc9(_0x47dd00) {
      _0x5926c5(), _0x4c3126 = [];
      var _0x249b38 = {}, _0x865d41 = [];
      _0x47dd00["forEach"](function (_0x169d56) {
        if (_0x169d56["kind"] === "videoinput") {
          var _0x8eddc6 = _0x30bb40(_0x169d56);
          _0x8eddc6 ? _0x249b38[_0x8eddc6["id"]] = _0x8eddc6 : _0x865d41["push"](_0x169d56);
        }
      }), _0x4c3126 = _0x249b38, _0x865d41["forEach"](function (_0x513132) {
        !_0x513132["id"] && (_0x513132["id"] = _0x2856a6(), _0x513132["name"] = _0x513132["label"] || "Video input #" + (_0x513132["id"] + 1), _0x513132["isFrontFacing"] = _0x513132["name"]["toLowerCase"]()["includes"]("front") || !_0x513132["name"]["toLowerCase"]()["includes"]("front") && !_0x513132["name"]["toLowerCase"]()["includes"]("back"), _0x4c3126[_0x513132["id"]] = _0x513132);
      });
    }
    function _0xa25914() {
      if (!_0x4c3126) return;
      navigator["mediaDevices"]["enumerateDevices"]()["then"](function (_0x2cb559) {
        _0x1dcbc9(_0x2cb559), _0x144a45 = !![];
      })["catch"](function (_0x2cd7c2) {
        console["warn"]("Unable to enumerate media devices: " + _0x2cd7c2 + "\nWebcams will not be available."), _0x26f22a();
      }), /Firefox/["test"](navigator["userAgent"]) && (setTimeout(_0xa25914, 6e4), _0xa52cdc("Applying workaround to Firefox bug https://bugzilla.mozilla.org/show_bug.cgi?id=1397977"));
    }
    function _0x26f22a() {
      navigator["mediaDevices"] && navigator["mediaDevices"]["removeEventListener"] && navigator["mediaDevices"]["removeEventListener"]("devicechange", _0xa25914), _0x4c3126 = null;
    }
    _0xf3cdc["disableAccessToMediaDevices"] = _0x26f22a;
    if (!navigator["mediaDevices"]) console["warn"]("navigator.mediaDevices not supported by this browser. Webcam access will not be available." + (location["protocol"] == "https:" ? "" : " Try hosting the page over HTTPS, because some browsers disable webcam access when insecure HTTP is being used.")), _0x26f22a(); else {
      if (typeof ENVIRONMENT_IS_PTHREAD === "undefined" || !ENVIRONMENT_IS_PTHREAD) setTimeout(function () {
        try {
          _0x1eaaf7("enumerateMediaDevices"), _0x5926c5 = function () {
            if (_0x2f4313 !== null) clearTimeout(_0x2f4313);
            _0x26389e("enumerateMediaDevices");
            if (navigator["mediaDevices"]) console["log"]("navigator.mediaDevices support available");
            _0x5926c5 = function () {};
          }, _0xa25914(), _0x2f4313 = setTimeout(_0x5926c5, 1e3), navigator["mediaDevices"]["addEventListener"]("devicechange", _0xa25914);
        } catch (_0x6b84c) {
          console["warn"]("Unable to enumerate media devices: " + _0x6b84c), _0x26f22a();
        }
      }, 0);
    }
    function _0x23471d(_0x27de7b, _0x1bfa0f, _0x101963) {
      var _0x394462 = _0x3e343a(_0x1bfa0f), _0x56ab91 = _0x3e343a(_0x27de7b), _0x569f39 = 0;
      try {
        if (_0x101963 === undefined) _0x36d100(_0x56ab91, _0x394462); else {
          if (typeof _0x101963 === "string") _0x569f39 = _0x3e343a(_0x101963), _0x2ed4ee(_0x56ab91, _0x394462, _0x569f39); else {
            if (typeof _0x101963 === "number") _0x45af72(_0x56ab91, _0x394462, _0x101963); else throw "" + _0x101963 + " is does not have a type which is supported by SendMessage.";
          }
        }
      } finally {
        _0x54ce38(_0x569f39), _0x54ce38(_0x56ab91), _0x54ce38(_0x394462);
      }
    }
    _0xf3cdc["SendMessage"] = _0x23471d;
    var _0x1bc28a = Object["assign"]({}, _0xf3cdc), _0x4dac99 = [], _0x3a873f = "./this.program", _0x168efa = (_0x1ad528, _0x43fc6f) => {
      throw _0x43fc6f;
    }, _0x256b71 = typeof window == "object", _0x2fdd3d = typeof importScripts == "function", _0x38154b = typeof process == "object" && typeof process["versions"] == "object" && typeof process["versions"]["node"] == "string", _0x208f7a = "";
    function _0x899086(_0x442cba) {
      if (_0xf3cdc["locateFile"]) return _0xf3cdc["locateFile"](_0x442cba, _0x208f7a);
      return _0x208f7a + _0x442cba;
    }
    var _0x33cee7, _0x26773b, _0x45236b, _0x168e58;
    function _0x15e309(_0x5bded3) {
      if (_0x5bded3 instanceof _0x3490fb) return;
      let _0x583e23 = _0x5bded3;
      _0x1835dc("exiting due to exception: " + _0x583e23);
    }
    var _0x4d30a2, _0x2abdde, _0x4f244a;
    if (_0x38154b) _0x2fdd3d ? _0x208f7a = require("path")["dirname"](_0x208f7a) + "/" : _0x208f7a = __dirname + "/", _0x4f244a = () => {
      !_0x2abdde && (_0x4d30a2 = require("fs"), _0x2abdde = require("path"));
    }, _0x33cee7 = function _0x138419(_0x4a86b9, _0x52793f) {
      return _0x4f244a(), _0x4a86b9 = _0x2abdde["normalize"](_0x4a86b9), _0x4d30a2["readFileSync"](_0x4a86b9, _0x52793f ? undefined : "utf8");
    }, _0x45236b = _0x4efb54 => {
      var _0x3f7f89 = _0x33cee7(_0x4efb54, !![]);
      return !_0x3f7f89["buffer"] && (_0x3f7f89 = new Uint8Array(_0x3f7f89)), _0x3f7f89;
    }, _0x26773b = (_0x49de76, _0x2656ad, _0x29ff78) => {
      _0x4f244a(), _0x49de76 = _0x2abdde["normalize"](_0x49de76), _0x4d30a2["readFile"](_0x49de76, function (_0xabb0e, _0x26559a) {
        if (_0xabb0e) _0x29ff78(_0xabb0e); else _0x2656ad(_0x26559a["buffer"]);
      });
    }, process["argv"]["length"] > 1 && (_0x3a873f = process["argv"][1]["replace"](/\\/g, "/")), _0x4dac99 = process["argv"]["slice"](2), process["on"]("uncaughtException", function (_0x3ace9a) {
      if (!(_0x3ace9a instanceof _0x3490fb)) throw _0x3ace9a;
    }), process["on"]("unhandledRejection", function (_0x3e8cdf) {
      throw _0x3e8cdf;
    }), _0x168efa = (_0x522127, _0x11599b) => {
      if (_0x2d1b46()) {
        process["exitCode"] = _0x522127;
        throw _0x11599b;
      }
      _0x15e309(_0x11599b), process["exit"](_0x522127);
    }, _0xf3cdc["inspect"] = function () {
      return "[Emscripten Module object]";
    }; else {
      if (_0x256b71 || _0x2fdd3d) {
        if (_0x2fdd3d) _0x208f7a = self["location"]["href"]; else typeof document != "undefined" && document["currentScript"] && (_0x208f7a = document["currentScript"]["src"]);
        _0x2ed2d1 && (_0x208f7a = _0x2ed2d1);
        _0x208f7a["indexOf"]("blob:") !== 0 ? _0x208f7a = _0x208f7a["substr"](0, _0x208f7a["replace"](/[?#].*/, "")["lastIndexOf"]("/") + 1) : _0x208f7a = "";
        {
          _0x33cee7 = _0x3c62c1 => {
            var _0x5eab78 = new XMLHttpRequest;
            return _0x5eab78["open"]("GET", _0x3c62c1, ![]), _0x5eab78["send"](null), _0x5eab78["responseText"];
          }, _0x2fdd3d && (_0x45236b = _0x4a376d => {
            var _0x382a3c = new XMLHttpRequest;
            return _0x382a3c["open"]("GET", _0x4a376d, ![]), _0x382a3c["responseType"] = "arraybuffer", _0x382a3c["send"](null), new Uint8Array(_0x382a3c["response"]);
          }), _0x26773b = (_0x15a804, _0x151482, _0x4ae7f5) => {
            var _0x28c749 = new XMLHttpRequest;
            _0x28c749["open"]("GET", _0x15a804, !![]), _0x28c749["responseType"] = "arraybuffer", _0x28c749["onload"] = () => {
              if (_0x28c749["status"] == 200 || _0x28c749["status"] == 0 && _0x28c749["response"]) {
                _0x151482(_0x28c749["response"]);
                return;
              }
              _0x4ae7f5();
            }, _0x28c749["onerror"] = _0x4ae7f5, _0x28c749["send"](null);
          };
        }
        _0x168e58 = _0x5791bc => document["title"] = _0x5791bc;
      } else {}
    }
    var _0x36449c = _0xf3cdc["print"] || console["log"]["bind"](console), _0x1835dc = _0xf3cdc["printErr"] || console["warn"]["bind"](console);
    Object["assign"](_0xf3cdc, _0x1bc28a), _0x1bc28a = null;
    if (_0xf3cdc["arguments"]) _0x4dac99 = _0xf3cdc["arguments"];
    if (_0xf3cdc["thisProgram"]) _0x3a873f = _0xf3cdc["thisProgram"];
    if (_0xf3cdc["quit"]) _0x168efa = _0xf3cdc["quit"];
    function _0xa52cdc(_0x211769) {
      if (!_0xa52cdc["shown"]) _0xa52cdc["shown"] = {};
      !_0xa52cdc["shown"][_0x211769] && (_0xa52cdc["shown"][_0x211769] = 1, _0x1835dc(_0x211769));
    }
    var _0x379594 = 0, _0x5584c4 = _0x3e7cfb => {
      _0x379594 = _0x3e7cfb;
    }, _0x4b6a1d = () => _0x379594, _0x3c7f32;
    if (_0xf3cdc["wasmBinary"]) _0x3c7f32 = _0xf3cdc["wasmBinary"];
    var _0x6d6d03 = _0xf3cdc["noExitRuntime"] || !![];
    typeof WebAssembly != "object" && _0x18b2de("no native wasm support detected");
    var _0x629ef5, _0x2a0f10 = ![], _0x19d195;
    function _0x58a8a4(_0x35c577, _0x1e6a82) {
      !_0x35c577 && _0x18b2de(_0x1e6a82);
    }
    function _0x785e82(_0x46c6e2) {
      var _0x2bb43f = _0xf3cdc["_" + _0x46c6e2];
      return _0x2bb43f;
    }
    function _0x3d68c7(_0x435ab9, _0x1e7cc0, _0x141727, _0x216f45, _0x325627) {
      var _0x899c5f = {string: function (_0x4efbe3) {
        var _0xfdafa6 = 0;
        if (_0x4efbe3 !== null && _0x4efbe3 !== undefined && _0x4efbe3 !== 0) {
          var _0x4485b9 = (_0x4efbe3["length"] << 2) + 1;
          _0xfdafa6 = _0x414ed4(_0x4485b9), _0x346537(_0x4efbe3, _0xfdafa6, _0x4485b9);
        }
        return _0xfdafa6;
      }, array: function (_0x3a8abb) {
        var _0x5f4958 = _0x414ed4(_0x3a8abb["length"]);
        return _0x3674c8(_0x3a8abb, _0x5f4958), _0x5f4958;
      }};
      function _0x479e51(_0x54bfe6) {
        if (_0x1e7cc0 === "string") return _0x18a291(_0x54bfe6);
        if (_0x1e7cc0 === "boolean") return Boolean(_0x54bfe6);
        return _0x54bfe6;
      }
      var _0x450a1c = _0x785e82(_0x435ab9), _0x3bf5d0 = [], _0x34d3f5 = 0;
      if (_0x216f45) for (var _0x416f0b = 0; _0x416f0b < _0x216f45["length"]; _0x416f0b++) {
        var _0x21a2dd = _0x899c5f[_0x141727[_0x416f0b]];
        if (_0x21a2dd) {
          if (_0x34d3f5 === 0) _0x34d3f5 = _0x27087e();
          _0x3bf5d0[_0x416f0b] = _0x21a2dd(_0x216f45[_0x416f0b]);
        } else _0x3bf5d0[_0x416f0b] = _0x216f45[_0x416f0b];
      }
      var _0x2cc893 = _0x450a1c["apply"](null, _0x3bf5d0);
      function _0x44d5d9(_0xaf1938) {
        if (_0x34d3f5 !== 0) _0x2f8991(_0x34d3f5);
        return _0x479e51(_0xaf1938);
      }
      return _0x2cc893 = _0x44d5d9(_0x2cc893), _0x2cc893;
    }
    function _0x32df20(_0x3d1a23, _0x29e97f, _0x36f411, _0x8a0374) {
      _0x36f411 = _0x36f411 || [];
      var _0x166936 = _0x36f411["every"](function (_0x1f56c9) {
        return _0x1f56c9 === "number";
      }), _0x35bc07 = _0x29e97f !== "string";
      if (_0x35bc07 && _0x166936 && !_0x8a0374) return _0x785e82(_0x3d1a23);
      return function () {
        return _0x3d68c7(_0x3d1a23, _0x29e97f, _0x36f411, arguments, _0x8a0374);
      };
    }
    var _0x2be6d0 = typeof TextDecoder != "undefined" ? new TextDecoder("utf8") : undefined;
    function _0x34740e(_0x431097, _0x1f92e7, _0x53afcc) {
      var _0xc938d6 = _0x1f92e7 + _0x53afcc, _0x3a14fe = _0x1f92e7;
      while (_0x431097[_0x3a14fe] && !(_0x3a14fe >= _0xc938d6)) ++_0x3a14fe;
      if (_0x3a14fe - _0x1f92e7 > 16 && _0x431097["buffer"] && _0x2be6d0) return _0x2be6d0["decode"](_0x431097["subarray"](_0x1f92e7, _0x3a14fe)); else {
        var _0x429a42 = "";
        while (_0x1f92e7 < _0x3a14fe) {
          var _0x586a51 = _0x431097[_0x1f92e7++];
          if (!(_0x586a51 & 128)) {
            _0x429a42 += String["fromCharCode"](_0x586a51);
            continue;
          }
          var _0x2d8a89 = _0x431097[_0x1f92e7++] & 63;
          if ((_0x586a51 & 224) == 192) {
            _0x429a42 += String["fromCharCode"]((_0x586a51 & 31) << 6 | _0x2d8a89);
            continue;
          }
          var _0x2c5a2b = _0x431097[_0x1f92e7++] & 63;
          (_0x586a51 & 240) == 224 ? _0x586a51 = (_0x586a51 & 15) << 12 | _0x2d8a89 << 6 | _0x2c5a2b : _0x586a51 = (_0x586a51 & 7) << 18 | _0x2d8a89 << 12 | _0x2c5a2b << 6 | _0x431097[_0x1f92e7++] & 63;
          if (_0x586a51 < 65536) _0x429a42 += String["fromCharCode"](_0x586a51); else {
            var _0x35d3d5 = _0x586a51 - 65536;
            _0x429a42 += String["fromCharCode"](55296 | _0x35d3d5 >> 10, 56320 | _0x35d3d5 & 1023);
          }
        }
      }
      return _0x429a42;
    }
    function _0x18a291(_0x3749a3, _0x864daf) {
      return _0x3749a3 ? _0x34740e(_0x3106f7, _0x3749a3, _0x864daf) : "";
    }
    function _0x22f9a7(_0xff17f1, _0x22d6c4, _0x3ac127, _0x52b809) {
      if (!(_0x52b809 > 0)) return 0;
      var _0x4f6a88 = _0x3ac127, _0x4ca4df = _0x3ac127 + _0x52b809 - 1;
      for (var _0x3be90b = 0; _0x3be90b < _0xff17f1["length"]; ++_0x3be90b) {
        var _0x538b94 = _0xff17f1["charCodeAt"](_0x3be90b);
        if (_0x538b94 >= 55296 && _0x538b94 <= 57343) {
          var _0x3465ab = _0xff17f1["charCodeAt"](++_0x3be90b);
          _0x538b94 = 65536 + ((_0x538b94 & 1023) << 10) | _0x3465ab & 1023;
        }
        if (_0x538b94 <= 127) {
          if (_0x3ac127 >= _0x4ca4df) break;
          _0x22d6c4[_0x3ac127++] = _0x538b94;
        } else {
          if (_0x538b94 <= 2047) {
            if (_0x3ac127 + 1 >= _0x4ca4df) break;
            _0x22d6c4[_0x3ac127++] = 192 | _0x538b94 >> 6, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 & 63;
          } else {
            if (_0x538b94 <= 65535) {
              if (_0x3ac127 + 2 >= _0x4ca4df) break;
              _0x22d6c4[_0x3ac127++] = 224 | _0x538b94 >> 12, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 >> 6 & 63, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 & 63;
            } else {
              if (_0x3ac127 + 3 >= _0x4ca4df) break;
              _0x22d6c4[_0x3ac127++] = 240 | _0x538b94 >> 18, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 >> 12 & 63, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 >> 6 & 63, _0x22d6c4[_0x3ac127++] = 128 | _0x538b94 & 63;
            }
          }
        }
      }
      return _0x22d6c4[_0x3ac127] = 0, _0x3ac127 - _0x4f6a88;
    }
    function _0x346537(_0x41eae2, _0x177d64, _0x14352d) {
      return _0x22f9a7(_0x41eae2, _0x3106f7, _0x177d64, _0x14352d);
    }
    function _0x437c42(_0x3c7a05) {
      var _0x2c1596 = 0;
      for (var _0x2857da = 0; _0x2857da < _0x3c7a05["length"]; ++_0x2857da) {
        var _0xe0b037 = _0x3c7a05["charCodeAt"](_0x2857da);
        if (_0xe0b037 >= 55296 && _0xe0b037 <= 57343) _0xe0b037 = 65536 + ((_0xe0b037 & 1023) << 10) | _0x3c7a05["charCodeAt"](++_0x2857da) & 1023;
        if (_0xe0b037 <= 127) ++_0x2c1596; else {
          if (_0xe0b037 <= 2047) _0x2c1596 += 2; else {
            if (_0xe0b037 <= 65535) _0x2c1596 += 3; else _0x2c1596 += 4;
          }
        }
      }
      return _0x2c1596;
    }
    function _0x1f1b71(_0x1fa15e) {
      var _0x35946a = _0x437c42(_0x1fa15e) + 1, _0x388db3 = _0x20b90f(_0x35946a);
      if (_0x388db3) _0x22f9a7(_0x1fa15e, _0x107f71, _0x388db3, _0x35946a);
      return _0x388db3;
    }
    function _0x58d3ca(_0x5e0ad5) {
      var _0x115ebc = _0x437c42(_0x5e0ad5) + 1, _0x5e7104 = _0x414ed4(_0x115ebc);
      return _0x22f9a7(_0x5e0ad5, _0x107f71, _0x5e7104, _0x115ebc), _0x5e7104;
    }
    function _0x3674c8(_0x5471e2, _0x160473) {
      _0x107f71["set"](_0x5471e2, _0x160473);
    }
    function _0x3d9e71(_0x61f210, _0x2f5aa1, _0x343e85) {
      for (var _0x5d7607 = 0; _0x5d7607 < _0x61f210["length"]; ++_0x5d7607) {
        _0x107f71[_0x2f5aa1++ >> 0] = _0x61f210["charCodeAt"](_0x5d7607);
      }
      if (!_0x343e85) _0x107f71[_0x2f5aa1 >> 0] = 0;
    }
    var _0x5e5615, _0x107f71, _0x3106f7, _0x55bab2, _0x2911fb, _0x16bc78, _0x47859c, _0x2a94e1, _0x18aa05;
    function _0x519adb(_0x50f867) {
      _0x5e5615 = _0x50f867, _0xf3cdc["HEAP8"] = _0x107f71 = new Int8Array(_0x50f867), _0xf3cdc["HEAP16"] = _0x55bab2 = new Int16Array(_0x50f867), _0xf3cdc["HEAP32"] = _0x16bc78 = new Int32Array(_0x50f867), _0xf3cdc["HEAPU8"] = _0x3106f7 = new Uint8Array(_0x50f867), _0xf3cdc["HEAPU16"] = _0x2911fb = new Uint16Array(_0x50f867), _0xf3cdc["HEAPU32"] = _0x47859c = new Uint32Array(_0x50f867), _0xf3cdc["HEAPF32"] = _0x2a94e1 = new Float32Array(_0x50f867), _0xf3cdc["HEAPF64"] = _0x18aa05 = new Float64Array(_0x50f867);
    }
    var _0x56cdf7 = _0xf3cdc["INITIAL_MEMORY"] || 33554432, _0x56bd61, _0x424dc3 = [], _0x5de867 = [], _0xe3c36 = [], _0x3bb757 = [], _0x18d538 = [], _0xafbb4c = ![];
    function _0x2d1b46() {
      return _0x6d6d03;
    }
    function _0x136d24() {
      if (_0xf3cdc["preRun"]) {
        if (typeof _0xf3cdc["preRun"] == "function") _0xf3cdc["preRun"] = [_0xf3cdc["preRun"]];
        while (_0xf3cdc["preRun"]["length"]) {
          _0x3f6af3(_0xf3cdc["preRun"]["shift"]());
        }
      }
      _0x46550f(_0x424dc3);
    }
    function _0x6e4ce5() {
      _0xafbb4c = !![];
      if (!_0xf3cdc["noFSInit"] && !_0x3fac35["init"]["initialized"]) _0x3fac35["init"]();
      _0x3fac35["ignorePermissions"] = ![], _0x2db16c["init"](), _0x17c297["root"] = _0x3fac35["mount"](_0x17c297, {}, null), _0x2c49d6["root"] = _0x3fac35["mount"](_0x2c49d6, {}, null), _0x46550f(_0x5de867);
    }
    function _0x311294() {
      _0x46550f(_0xe3c36);
    }
    function _0x449e97() {
      if (_0xf3cdc["postRun"]) {
        if (typeof _0xf3cdc["postRun"] == "function") _0xf3cdc["postRun"] = [_0xf3cdc["postRun"]];
        while (_0xf3cdc["postRun"]["length"]) {
          _0x5f442b(_0xf3cdc["postRun"]["shift"]());
        }
      }
      _0x46550f(_0x18d538);
    }
    function _0x3f6af3(_0x76168a) {
      _0x424dc3["unshift"](_0x76168a);
    }
    function _0x12555e(_0xdc8fda) {
      _0x5de867["unshift"](_0xdc8fda);
    }
    function _0x5f442b(_0x1962eb) {
      _0x18d538["unshift"](_0x1962eb);
    }
    var _0x5056c4 = 0, _0x45664b = null, _0x5f1c0b = null;
    function _0x4f4305(_0x1310d3) {
      return _0x1310d3;
    }
    function _0x1eaaf7(_0x4bd517) {
      _0x5056c4++, _0xf3cdc["monitorRunDependencies"] && _0xf3cdc["monitorRunDependencies"](_0x5056c4);
    }
    function _0x26389e(_0x58e2d4) {
      _0x5056c4--;
      _0xf3cdc["monitorRunDependencies"] && _0xf3cdc["monitorRunDependencies"](_0x5056c4);
      if (_0x5056c4 == 0) {
        _0x45664b !== null && (clearInterval(_0x45664b), _0x45664b = null);
        if (_0x5f1c0b) {
          var _0x397915 = _0x5f1c0b;
          _0x5f1c0b = null, _0x397915();
        }
      }
    }
    _0xf3cdc["preloadedImages"] = {}, _0xf3cdc["preloadedAudios"] = {};
    function _0x18b2de(_0x246b37) {
      {
        _0xf3cdc["onAbort"] && _0xf3cdc["onAbort"](_0x246b37);
      }
      _0x246b37 = "Aborted(" + _0x246b37 + ")", _0x1835dc(_0x246b37), _0x2a0f10 = !![], _0x19d195 = 1, _0x246b37 += ". Build with -s ASSERTIONS=1 for more info.";
      var _0x3fcf73 = new WebAssembly["RuntimeError"](_0x246b37);
      _0x587eca(_0x3fcf73);
      throw _0x3fcf73;
    }
    var _0x4f87cf = "data:application/octet-stream;base64,";
    function _0x3d8c0f(_0xaf40a4) {
      return _0xaf40a4["startsWith"](_0x4f87cf);
    }
    function _0x2fa38b(_0x229638) {
      return _0x229638["startsWith"]("file://");
    }
    var _0x5c4471;
    _0x5c4471 = "build.wasm";
    !_0x3d8c0f(_0x5c4471) && (_0x5c4471 = _0x899086(_0x5c4471));
    function _0x4ef6cf(_0xc69444) {
      try {
        if (_0xc69444 == _0x5c4471 && _0x3c7f32) return new Uint8Array(_0x3c7f32);
        if (_0x45236b) return _0x45236b(_0xc69444); else throw "both async and sync fetching of the wasm failed";
      } catch (_0x26cb1a) {
        _0x18b2de(_0x26cb1a);
      }
    }
    function _0x4bba96() {
      if (!_0x3c7f32 && (_0x256b71 || _0x2fdd3d)) {
        if (typeof fetch == "function" && !_0x2fa38b(_0x5c4471)) return fetch(_0x5c4471, {credentials: "same-origin"})["then"](function (_0x4d8fbe) {
          if (!_0x4d8fbe["ok"]) throw "failed to load wasm binary file at '" + _0x5c4471 + "'";
          return _0x4d8fbe["arrayBuffer"]();
        })["catch"](function () {
          return _0x4ef6cf(_0x5c4471);
        }); else {
          if (_0x26773b) return new Promise(function (_0x29ecb6, _0x5a010f) {
            _0x26773b(_0x5c4471, function (_0x307b75) {
              _0x29ecb6(new Uint8Array(_0x307b75));
            }, _0x5a010f);
          });
        }
      }
      return Promise["resolve"]()["then"](function () {
        return _0x4ef6cf(_0x5c4471);
      });
    }
    function _0x2cebb1() {
      var _0x515740 = {a: _0x108211};
      function _0x3c7ba5(_0xb56b6a, _0x1dacc0) {
        var _0x2646df = _0xb56b6a["exports"];
        _0xf3cdc["asm"] = _0x2646df, _0x629ef5 = _0xf3cdc["asm"]["Mk"], _0x519adb(_0x629ef5["buffer"]), _0x56bd61 = _0xf3cdc["asm"]["il"], _0x12555e(_0xf3cdc["asm"]["Nk"]), _0x26389e("wasm-instantiate");
      }
      _0x1eaaf7("wasm-instantiate");
      function _0x337430(_0x1133f0) {
        _0x3c7ba5(_0x1133f0["instance"]);
      }
      function _0x1610e1(_0x43d210) {
        return _0x4bba96()["then"](function (_0x3a40cf) {
          return WebAssembly["instantiate"](_0x3a40cf, _0x515740);
        })["then"](function (_0x40f736) {
          return _0x40f736;
        })["then"](_0x43d210, function (_0x402888) {
          _0x1835dc("failed to asynchronously prepare wasm: " + _0x402888), _0x18b2de(_0x402888);
        });
      }
      function _0x474771() {
        return !_0x3c7f32 && typeof WebAssembly["instantiateStreaming"] == "function" && !_0x3d8c0f(_0x5c4471) && !_0x2fa38b(_0x5c4471) && typeof fetch == "function" ? fetch(_0x5c4471, {credentials: "same-origin"})["then"](function (_0xcd05d2) {
          var _0x385fad = WebAssembly["instantiateStreaming"](_0xcd05d2, _0x515740);
          return _0x385fad["then"](_0x337430, function (_0x289371) {
            return _0x1835dc("wasm streaming compile failed: " + _0x289371), _0x1835dc("falling back to ArrayBuffer instantiation"), _0x1610e1(_0x337430);
          });
        }) : _0x1610e1(_0x337430);
      }
      if (_0xf3cdc["instantiateWasm"]) try {
        var _0x318162 = _0xf3cdc["instantiateWasm"](_0x515740, _0x3c7ba5);
        return _0x318162;
      } catch (_0x886bc3) {
        return _0x1835dc("Module.instantiateWasm callback failed with error: " + _0x886bc3), ![];
      }
      return _0x474771()["catch"](_0x587eca), {};
    }
    var _0x576311, _0x124a52, _0x3c0a79 = {5253352: function () {
      return _0xf3cdc["webglContextAttributes"]["premultipliedAlpha"];
    }, 5253413: function () {
      return _0xf3cdc["webglContextAttributes"]["preserveDrawingBuffer"];
    }, 5253477: function () {
      return _0xf3cdc["webglContextAttributes"]["powerPreference"];
    }};
    function _0x46550f(_0x23ff25) {
      while (_0x23ff25["length"] > 0) {
        var _0x5d8849 = _0x23ff25["shift"]();
        if (typeof _0x5d8849 == "function") {
          _0x5d8849(_0xf3cdc);
          continue;
        }
        var _0x21606a = _0x5d8849["func"];
        typeof _0x21606a == "number" ? _0x5d8849["arg"] === undefined ? function () {
          _0x158716["call"](null, _0x21606a);
        }() : function (_0x4e8aed) {
          _0x9d0597["apply"](null, [_0x21606a, _0x4e8aed]);
        }(_0x5d8849["arg"]) : _0x21606a(_0x5d8849["arg"] === undefined ? null : _0x5d8849["arg"]);
      }
    }
    function _0x44f6c9(_0x124192) {
      var _0x31d7b4 = _0x27087e(), _0x3e7cf7 = _0x124192();
      return _0x2f8991(_0x31d7b4), _0x3e7cf7;
    }
    function _0x3c240e(_0xe22f2b) {
      return _0xe22f2b;
    }
    function _0x1282c9(_0x1568ae) {
      var _0x1bffec = /\b_Z[\w\d_]+/g;
      return _0x1568ae["replace"](_0x1bffec, function (_0x55a2bc) {
        var _0x172394 = _0x3c240e(_0x55a2bc);
        return _0x55a2bc === _0x172394 ? _0x55a2bc : _0x172394 + " [" + _0x55a2bc + "]";
      });
    }
    function _0x1ba8b9(_0x22f48f, _0x1eec15, _0x1872ed) {
      var _0x59f47f = _0xf3cdc["dynCall_" + _0x22f48f];
      return _0x1872ed && _0x1872ed["length"] ? _0x59f47f["apply"](null, [_0x1eec15]["concat"](_0x1872ed)) : _0x59f47f["call"](null, _0x1eec15);
    }
    function _0x4cdf10(_0x417547, _0x85661, _0x1ec4be) {
      return _0x1ba8b9(_0x417547, _0x85661, _0x1ec4be);
    }
    function _0x39016e(_0x5e6bc3) {
      if (_0x5e6bc3 instanceof _0x3490fb || _0x5e6bc3 == "unwind") return _0x19d195;
      _0x168efa(1, _0x5e6bc3);
    }
    function _0x2460a9() {
      var _0x38df20 = new Error;
      if (!_0x38df20["stack"]) {
        try {
          throw new Error;
        } catch (_0x8e6cf5) {
          _0x38df20 = _0x8e6cf5;
        }
        if (!_0x38df20["stack"]) return "(no stack trace available)";
      }
      return _0x38df20["stack"]["toString"]();
    }
    function _0x1e747e() {
      var _0x19d3d1 = _0x2460a9();
      if (_0xf3cdc["extraStackTrace"]) _0x19d3d1 += "\n" + _0xf3cdc["extraStackTrace"]();
      return _0x1282c9(_0x19d3d1);
    }
    function _0xf67f7c(_0x24d9a3, _0x164742, _0x8dbd14, _0x4c1dd9, _0x282891) {
      var _0x22d943 = _0x18a291(_0x24d9a3), _0x4659f3 = _0x18a291(_0x164742), _0x3d5a28 = _0x18a291(_0x8dbd14), _0x307a61 = _0x18a291(_0x4c1dd9), _0x5db907 = _0x18a291(_0x282891);
      try {
        firebase["firestore"]()["collection"](_0x22d943)["add"](JSON["parse"](_0x4659f3))["then"](function (_0x4b2b0d) {
          window["unityInstance"]["SendMessage"](_0x3d5a28, _0x307a61, "Success: document added in collection " + _0x22d943);
        })["catch"](function (_0x442b2d) {
          window["unityInstance"]["SendMessage"](_0x3d5a28, _0x5db907, JSON["stringify"](_0x442b2d, Object["getOwnPropertyNames"](_0x442b2d)));
        });
      } catch (_0x123d8c) {
        window["unityInstance"]["SendMessage"](_0x3d5a28, _0x5db907, JSON["stringify"](_0x123d8c, Object["getOwnPropertyNames"](_0x123d8c)));
      }
    }
    function _0x2f5062(_0x2e9620, _0x5a14d4, _0x48e7b8, _0x15f9c0, _0x22447c, _0x162527, _0x4d5b5e) {
      var _0x7ca370 = _0x18a291(_0x2e9620), _0x3d43da = _0x18a291(_0x5a14d4), _0x2111c2 = _0x18a291(_0x48e7b8), _0xad624e = _0x18a291(_0x15f9c0), _0x4ff726 = _0x18a291(_0x22447c), _0x2637a1 = _0x18a291(_0x162527), _0x4e3da4 = _0x18a291(_0x4d5b5e);
      try {
        var _0x15f9c0 = {};
        _0x15f9c0[_0x2111c2] = firebase["firestore"]["FieldValue"]["arrayUnion"](JSON["parse"](_0xad624e)), firebase["firestore"]()["collection"](_0x7ca370)["doc"](_0x3d43da)["update"](_0x15f9c0)["then"](function () {
          window["unityInstance"]["SendMessage"](_0x4ff726, _0x2637a1, "Success: element " + _0xad624e + " was added in " + _0x2111c2);
        })["catch"](function (_0x48e26d) {
          window["unityInstance"]["SendMessage"](_0x4ff726, _0x4e3da4, JSON["stringify"](_0x48e26d, Object["getOwnPropertyNames"](_0x48e26d)));
        });
      } catch (_0x358e5c) {
        window["unityInstance"]["SendMessage"](_0x4ff726, _0x4e3da4, JSON["stringify"](_0x358e5c, Object["getOwnPropertyNames"](_0x358e5c)));
      }
    }
    function _0x458655(_0x3fd338) {
      try {
        window["CrazyGames"]["SDK"]["user"]["addScore"](_0x3fd338);
      } catch (_0x5119d5) {
        window["UnitySDK"]["logError"]("Error while calling addScore:", _0x5119d5);
      }
    }
    function _0x3c9ddc(_0xd2c9c5, _0x55e216) {
      try {
        window["CrazyGames"]["SDK"]["analytics"]["trackOrder"](window["unityStringify"](_0xd2c9c5), JSON["parse"](window["unityStringify"](_0x55e216)));
      } catch (_0x5dd146) {
        window["UnitySDK"]["logError"]("Error while calling trackOrder:", _0x5dd146);
      }
    }
    function _0x171aa4() {
      try {
        window["CrazyGames"]["SDK"]["game"]["clearGameContext"]();
      } catch (_0x2397e0) {
        window["UnitySDK"]["logError"]("Error while calling clearGameContext:", _0x2397e0);
      }
    }
    function _0x562c44(_0x4234b6) {
      const _0x548588 = document["createElement"]("textarea");
      _0x548588["value"] = window["unityStringify"](_0x4234b6), document["body"]["appendChild"](_0x548588), _0x548588["select"](), _0x548588["setSelectionRange"](0, 99999), document["execCommand"]("copy"), document["body"]["removeChild"](_0x548588);
    }
    function _0x45ddd6(_0xe90c1a, _0x20f819, _0xb74502, _0x307883, _0x243436) {
      var _0x313af9 = _0x18a291(_0xe90c1a), _0x25f0bc = _0x18a291(_0x20f819), _0x1c15a0 = _0x18a291(_0xb74502), _0x62eb87 = _0x18a291(_0x307883), _0x1442f1 = _0x18a291(_0x243436);
      try {
        firebase["auth"]()["createUserWithEmailAndPassword"](_0x313af9, _0x25f0bc)["then"](function (_0x3dbe0e) {
          window["unityInstance"]["SendMessage"](_0x1c15a0, _0x62eb87, "Success: signed up for " + _0x313af9);
        })["catch"](function (_0x4d9de8) {
          window["unityInstance"]["SendMessage"](_0x1c15a0, _0x1442f1, JSON["stringify"](_0x4d9de8, Object["getOwnPropertyNames"](_0x4d9de8)));
        });
      } catch (_0x1cadd4) {
        window["unityInstance"]["SendMessage"](_0x1c15a0, _0x1442f1, JSON["stringify"](_0x1cadd4, Object["getOwnPropertyNames"](_0x1cadd4)));
      }
    }
    function _0x1119a2() {
      try {
        window["CrazyGames"]["SDK"]["data"]["clear"]();
      } catch (_0x25a9ad) {
        window["UnitySDK"]["logError"]("Error while calling clear:", _0x25a9ad);
      }
    }
    function _0x46dd61(_0x142e13) {
      var _0x1aacc0 = null;
      try {
        _0x1aacc0 = window["CrazyGames"]["SDK"]["data"]["getItem"](window["unityStringify"](_0x142e13));
      } catch (_0x31d3f4) {
        window["UnitySDK"]["logError"]("Error while calling getItem:", _0x31d3f4);
      }
      var _0x296544 = _0x437c42(_0x1aacc0 + "") + 1, _0x1cb708 = _0x20b90f(_0x296544);
      return _0x346537(_0x1aacc0, _0x1cb708, _0x296544), _0x1cb708;
    }
    function _0x424230(_0x2d0b0f) {
      var _0x56facf = null;
      try {
        _0x56facf = window["CrazyGames"]["SDK"]["data"]["getItem"](window["unityStringify"](_0x2d0b0f));
      } catch (_0x54b454) {
        window["UnitySDK"]["logError"]("Error while calling getItem:", _0x54b454);
      }
      return _0x56facf !== null;
    }
    function _0x154bac(_0x39c10f) {
      try {
        window["CrazyGames"]["SDK"]["data"]["removeItem"](window["unityStringify"](_0x39c10f));
      } catch (_0x122d54) {
        window["UnitySDK"]["logError"]("Error while calling removeItem:", _0x122d54);
      }
    }
    function _0x106adb(_0x490d06, _0x2a0cd4) {
      try {
        window["CrazyGames"]["SDK"]["data"]["setItem"](window["unityStringify"](_0x490d06), window["unityStringify"](_0x2a0cd4));
      } catch (_0x1e8e74) {
        window["UnitySDK"]["logError"]("Error while calling setItem:", _0x1e8e74);
      }
    }
    function _0x5ebde4(_0x2c0572, _0x43f158, _0x29dcd5, _0x550e12, _0x18439f) {
      var _0x20c920 = _0x18a291(_0x2c0572), _0x120bb6 = _0x18a291(_0x43f158), _0x16c2bd = _0x18a291(_0x29dcd5), _0x1f7c3b = _0x18a291(_0x550e12), _0x48deaa = _0x18a291(_0x18439f);
      try {
        firebase["firestore"]()["collection"](_0x20c920)["doc"](_0x120bb6)["delete"]()["then"](function () {
          window["unityInstance"]["SendMessage"](_0x16c2bd, _0x1f7c3b, "Success: document " + _0x120bb6 + " was deleted");
        })["catch"](function (_0x5747f5) {
          window["unityInstance"]["SendMessage"](_0x16c2bd, _0x48deaa, JSON["stringify"](_0x5747f5, Object["getOwnPropertyNames"](_0x5747f5)));
        });
      } catch (_0x301e33) {
        window["unityInstance"]["SendMessage"](_0x16c2bd, _0x48deaa, JSON["stringify"](_0x301e33, Object["getOwnPropertyNames"](_0x301e33)));
      }
    }
    function _0x19495f(_0x3e4f06, _0x568d2, _0x48f611, _0x4b8752, _0x1ab816, _0x34f4e3) {
      var _0x52d389 = _0x18a291(_0x3e4f06), _0x53e1a0 = _0x18a291(_0x568d2), _0x241c56 = _0x18a291(_0x48f611), _0x1d6754 = _0x18a291(_0x4b8752), _0x5e324e = _0x18a291(_0x1ab816), _0x255180 = _0x18a291(_0x34f4e3);
      try {
        var _0x31809a = {};
        _0x31809a[_0x241c56] = firebase["firestore"]["FieldValue"]["delete"](), firebase["firestore"]()["collection"](_0x52d389)["doc"](_0x53e1a0)["update"](_0x31809a)["then"](function () {
          window["unityInstance"]["SendMessage"](_0x1d6754, _0x5e324e, "Success: field " + _0x241c56 + " was deleted");
        })["catch"](function (_0xc5e114) {
          window["unityInstance"]["SendMessage"](_0x1d6754, _0x255180, JSON["stringify"](_0xc5e114, Object["getOwnPropertyNames"](_0xc5e114)));
        });
      } catch (_0x39a659) {
        window["unityInstance"]["SendMessage"](_0x1d6754, _0x255180, JSON["stringify"](_0x39a659, Object["getOwnPropertyNames"](_0x39a659)));
      }
    }
    function _0x3eedd0(_0x3672fe, _0xef0ede, _0x3d8c1c, _0x1629ab) {
      var _0x1ef1f0 = _0x18a291(_0x3672fe), _0x1d1a5a = _0x18a291(_0xef0ede), _0x3f390d = _0x18a291(_0x3d8c1c), _0x241a2e = _0x18a291(_0x1629ab);
      try {
        firebase["database"]()["ref"](_0x1ef1f0)["remove"]()["then"](function (_0x359a49) {
          window["unityInstance"]["SendMessage"](_0x1d1a5a, _0x3f390d, "Success: " + _0x1ef1f0 + " was deleted");
        });
      } catch (_0x59388e) {
        window["unityInstance"]["SendMessage"](_0x1d1a5a, _0x241a2e, JSON["stringify"](_0x59388e, Object["getOwnPropertyNames"](_0x59388e)));
      }
    }
    function _0x559bb6(_0x26f38b, _0x26252a, _0x76f9a7, _0x16d923) {
      var _0x3727f2 = _0x18a291(_0x26f38b), _0x8f22bb = _0x18a291(_0x26252a), _0x45a52b = _0x18a291(_0x76f9a7), _0x7e09a7 = _0x18a291(_0x16d923);
      try {
        firebase["storage"]()["ref"](_0x3727f2)["getDownloadURL"]()["then"](function (_0xb1e670) {
          var _0xd3cf91 = new XMLHttpRequest;
          _0xd3cf91["responseType"] = "arraybuffer", _0xd3cf91["onload"] = function (_0x2fdda2) {
            var _0x12e7ea = _0xd3cf91["response"];
            window["unityInstance"]["SendMessage"](_0x8f22bb, _0x45a52b, _0x430620(_0x12e7ea));
          }, _0xd3cf91["open"]("GET", _0xb1e670), _0xd3cf91["send"]();
        })["catch"](function (_0x1efa03) {
          window["unityInstance"]["SendMessage"](_0x8f22bb, _0x7e09a7, JSON["stringify"](_0x1efa03, Object["getOwnPropertyNames"](_0x1efa03)));
        });
      } catch (_0x384148) {
        window["unityInstance"]["SendMessage"](_0x8f22bb, _0x7e09a7, JSON["stringify"](_0x384148, Object["getOwnPropertyNames"](_0x384148)));
      }
      function _0x430620(_0x4e53df) {
        var _0x5dcbe8 = "", _0x9dd052 = new Uint8Array(_0x4e53df), _0x118850 = _0x9dd052["byteLength"];
        for (var _0x463de2 = 0; _0x463de2 < _0x118850; _0x463de2++) {
          _0x5dcbe8 += String["fromCharCode"](_0x9dd052[_0x463de2]);
        }
        return window["btoa"](_0x5dcbe8);
      }
    }
    function _0x5e9159() {
      if (window["GM_URL_DEBUG"] !== undefined) return window["GM_URL_DEBUG"] ? 1 : 0;
      var _0x181277 = 0;
      try {
        _0x181277 = new URLSearchParams(window["location"]["search"])["get"]("d") === "1" ? 1 : 0;
      } catch (_0x4e48b5) {
        try {
          _0x181277 = /[?&]d=1(&|$)/["test"](window["location"]["search"]) ? 1 : 0;
        } catch (_0x36dd77) {
          _0x181277 = 0;
        }
      }
      return window["GM_URL_DEBUG"] = _0x181277 === 1, _0x181277;
    }
    function _0xea8291() {
      var _0x3d0999 = window["wgUnityObjectName"] || "WeeGooAdManager";
      try {
        var _0x10cd8c = window[preroll["config"]["loaderObjectName"]];
        _0x10cd8c["log"]("WGSDK: Getting WeeGoo InGame Ad");
        var _0x3dce60 = _0x10cd8c["refetchAd"]();
        if (_0x3dce60 === ![]) {
          var _0x5c3d5d = "unknown";
          try {
            _0x5c3d5d = (_0x10cd8c["lastOutcome"]() || {})["reason"] || _0x5c3d5d;
          } catch (_0x53b3db) {}
          if (_0x5e9159()) console["log"]("WGSDK: refetchAd refused: " + _0x5c3d5d);
          setTimeout(function () {
            _0x23471d(_0x3d0999, "OnAdFetchFailedMethod");
          }, 0);
        }
      } catch (_0x28dace) {
        if (_0x5e9159()) console["error"]("WGSDK: FetchAd failed: " + _0x28dace);
        setTimeout(function () {
          _0x23471d(_0x3d0999, "OnAdFetchFailedMethod");
        }, 0);
      }
    }
    function _0x5f0b78(_0x2c2549) {
      var _0x2a57d5 = {adStarted: function () {
        _0x23471d("GMSDKAdvertisement", "JSLibCallback_AdStarted");
      }, adFinished: function () {
        _0x23471d("GMSDKAdvertisement", "JSLibCallback_AdFinished");
      }, adError: function (_0xc05681) {
        _0x23471d("GMSDKAdvertisement", "JSLibCallback_AdError", JSON["stringify"](_0xc05681));
      }}, _0x5afeff = {reward: [{image: "https://cdn2.1games.io/file/game/cowboy-safari/cowboy-safari.mp4", url: "https://1games.io/cowboy-safari"}, {image: "https://cdn2.1games.io/file/game/undead-corridor/undead-corridor.mp4", url: "https://1games.io/undead-corridor"}, {image: "https://1games.io/data/file/game/ragdoll-playground/ragdoll-playground.mp4", url: "https://1games.io/ragdoll-playground"}]}, _0x3fc12e = window["GMSOFT_GMADS_INFO"];
      (!_0x3fc12e || !_0x3fc12e["reward"] || !_0x3fc12e["reward"]["length"]) && (console["warn"]("GMRequestAd: window.GMSOFT_GMADS_INFO is missing or empty, using default ads"), _0x3fc12e = _0x5afeff);
      var _0x28f776 = _0x3fc12e["reward"], _0x2243cf = _0x28f776[Math["floor"](Math["random"]() * _0x28f776["length"])];
      try {
        var _0x47046e = document["createElement"]("div");
        _0x47046e["id"] = "gm-ad-overlay", _0x47046e["style"]["cssText"] = "\n          position: fixed;\n          top: 0;\n          left: 0;\n          width: 100%;\n          height: 100%;\n          background: rgba(0, 0, 0, 0.9);\n          z-index: 9999;\n          display: flex;\n          justify-content: center;\n          align-items: center;\n          flex-direction: column;\n        ";
        var _0x50f43a = document["createElement"]("div");
        _0x50f43a["style"]["cssText"] = "\n          position: relative;\n          max-width: 90%;\n          max-height: 80%;\n          background: #000;\n          border-radius: 8px;\n          overflow: hidden;\n        ";
        var _0x2dedfc = document["createElement"]("video");
        _0x2dedfc["src"] = _0x2243cf["image"], _0x2dedfc["style"]["cssText"] = "\n          width: 100%;\n          height: 100%;\n          display: block;\n        ", _0x2dedfc["autoplay"] = !![], _0x2dedfc["muted"] = !![], _0x2dedfc["preload"] = "auto";
        var _0x3179e8 = document["createElement"]("button");
        _0x3179e8["innerHTML"] = "Skip (5)", _0x3179e8["disabled"] = !![], _0x3179e8["style"]["cssText"] = "\n          position: absolute;\n          top: 10px;\n          right: 10px;\n          background: rgba(0, 0, 0, 0.8);\n          color: white;\n          border: 1px solid #666;\n          border-radius: 6px;\n          padding: 10px 16px;\n          cursor: pointer;\n          font-size: 16px;\n          font-weight: bold;\n          z-index: 10001;\n          box-shadow: 0 2px 8px rgba(0,0,0,0.3);\n        ", _0x3179e8["disabled"] = !![], _0x3179e8["style"]["opacity"] = "0.5";
        var _0x20497f = document["createElement"]("div");
        _0x20497f["style"]["cssText"] = "\n          position: absolute;\n          bottom: 0;\n          left: 0;\n          width: 100%;\n          height: 6px;\n          background: rgba(255, 255, 255, 0.3);\n          z-index: 10001;\n        ";
        var _0x419b33 = document["createElement"]("div");
        _0x419b33["style"]["cssText"] = "\n          height: 100%;\n          width: 0%;\n          background: linear-gradient(90deg, #ff6b6b, #4ecdc4);\n          transition: width 0.1s ease;\n        ";
        var _0x299a53 = 5, _0x1c620a = setInterval(function () {
          _0x299a53--, _0x299a53 > 0 ? _0x3179e8["innerHTML"] = "Skip (" + _0x299a53 + ")" : (_0x3179e8["innerHTML"] = "Skip", _0x3179e8["disabled"] = ![], _0x3179e8["style"]["opacity"] = "1", _0x3179e8["style"]["cursor"] = "pointer", clearInterval(_0x1c620a));
        }, 1e3);
        function _0x3219c8() {
          _0x47046e && _0x47046e["parentNode"] && _0x47046e["parentNode"]["removeChild"](_0x47046e), clearInterval(_0x1c620a), _0x2a57d5["adFinished"]();
        }
        function _0x1ced08() {
          window["open"](_0x2243cf["url"], "_blank");
        }
        function _0xe08d78() {
          if (_0x2dedfc["duration"] && _0x2dedfc["currentTime"]) {
            var _0x10a2b0 = _0x2dedfc["currentTime"] / _0x2dedfc["duration"] * 100;
            _0x419b33["style"]["width"] = _0x10a2b0 + "%";
          }
        }
        _0x2dedfc["addEventListener"]("loadstart", function () {
          _0x2a57d5["adStarted"]();
        }), _0x2dedfc["addEventListener"]("timeupdate", function () {
          _0xe08d78();
        }), _0x2dedfc["addEventListener"]("ended", function () {
          _0x3219c8();
        }), _0x2dedfc["addEventListener"]("error", function (_0x558558) {
          var _0x454a6c = {message: "Video load error", code: _0x558558["target"]["error"] ? _0x558558["target"]["error"]["code"] : "unknown"};
          _0x2a57d5["adError"](_0x454a6c), _0x3219c8();
        }), _0x2dedfc["addEventListener"]("click", function () {
          _0x1ced08();
        }), _0x3179e8["addEventListener"]("click", function () {
          !_0x3179e8["disabled"] && _0x3219c8();
        }), _0x2dedfc["addEventListener"]("contextmenu", function (_0x337a7e) {
          _0x337a7e["preventDefault"]();
        }), _0x20497f["appendChild"](_0x419b33), _0x50f43a["appendChild"](_0x2dedfc), _0x50f43a["appendChild"](_0x3179e8), _0x50f43a["appendChild"](_0x20497f), _0x47046e["appendChild"](_0x50f43a), document["body"]["appendChild"](_0x47046e), _0x2dedfc["play"]()["catch"](function (_0x3fa1e9) {
          console["error"]("Video play error:", _0x3fa1e9), _0x2a57d5["adError"]({message: "Cannot play video", details: _0x3fa1e9["message"]}), _0x3219c8();
        });
      } catch (_0x3d453b) {
        console["error"]("Ad overlay creation error:", _0x3d453b), _0x2a57d5["adError"]({message: "Failed to create ad overlay", details: _0x3d453b["message"]});
      }
    }
    function _0x285d31(_0x3fe3e7, _0x279f40, _0x1b696a) {
      var _0x27f74e = _0x18a291(_0x3fe3e7), _0x205a8b = _0x18a291(_0x279f40), _0x26462d = _0x18a291(_0x1b696a);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x26462d, "OnGMSDKResult", JSON["stringify"]({id: _0x205a8b, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMGameSDK"]["authorizeProvider"](_0x27f74e)["then"](function (_0x123696) {
        _0x23471d(_0x26462d, "OnGMSDKResult", JSON["stringify"]({id: _0x205a8b, ok: !![], data: JSON["stringify"](_0x123696)}));
      })["catch"](function (_0x3e1670) {
        _0x23471d(_0x26462d, "OnGMSDKResult", JSON["stringify"]({id: _0x205a8b, ok: ![], error: _0x3e1670["error"] || _0x3e1670["message"] || String(_0x3e1670), code: _0x3e1670["code"] || ""}));
      });
    }
    function _0x128f2d(_0x3e6204, _0xcb618e, _0x52c69f, _0x4234e4, _0xad5214) {
      var _0x501e42 = _0x18a291(_0x3e6204), _0x5ebe61 = _0x18a291(_0xcb618e), _0x4d4725 = _0x18a291(_0x52c69f), _0x1527b8 = _0x18a291(_0x4234e4), _0x6ee560 = _0x18a291(_0xad5214);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x6ee560, "OnGMSDKResult", JSON["stringify"]({id: _0x1527b8, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["onSignInWithProvider"](_0x501e42, _0x5ebe61, _0x4d4725)["then"](function (_0x15b7f0) {
        var _0xa99e5f = _0x15b7f0 && _0x15b7f0["callback"] ? _0x15b7f0["callback"] : _0x15b7f0;
        _0x23471d(_0x6ee560, "OnGMSDKResult", JSON["stringify"]({id: _0x1527b8, ok: !![], data: JSON["stringify"](_0xa99e5f)}));
      })["catch"](function (_0xbaabc1) {
        _0x23471d(_0x6ee560, "OnGMSDKResult", JSON["stringify"]({id: _0x1527b8, ok: ![], error: _0xbaabc1["error"] || _0xbaabc1["message"] || String(_0xbaabc1), code: _0xbaabc1["code"] || ""}));
      });
    }
    function _0x2d7af0() {
      if (!window["GMGameSDK"]) {
        var _0x51a16f = _0x20b90f(1);
        return _0x3106f7[_0x51a16f] = 0, _0x51a16f;
      }
      var _0x4fbddf = window["GMGameSDK"]["consumePreviousIdentity"](), _0x331f13 = _0x4fbddf ? JSON["stringify"](_0x4fbddf) : "", _0x3e9933 = _0x20b90f(_0x331f13["length"] + 1);
      return _0x346537(_0x331f13, _0x3e9933, _0x331f13["length"] + 1), _0x3e9933;
    }
    function _0x3c6bfc(_0x55d471, _0x489041) {
      var _0x634010 = _0x18a291(_0x55d471), _0x567203 = _0x18a291(_0x489041);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x567203, "OnGMSDKResult", JSON["stringify"]({id: _0x634010, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["deleteProgress"]()["then"](function (_0x43a2bd) {
        _0x23471d(_0x567203, "OnGMSDKResult", JSON["stringify"]({id: _0x634010, ok: !![], data: JSON["stringify"](_0x43a2bd)}));
      })["catch"](function (_0x53925c) {
        _0x23471d(_0x567203, "OnGMSDKResult", JSON["stringify"]({id: _0x634010, ok: ![], error: _0x53925c["error"] || _0x53925c["message"] || String(_0x53925c), code: _0x53925c["code"] || ""}));
      });
    }
    function _0x30b85a() {
      var _0x516fcc = "desktop";
      try {
        if (window["GMGameSDK"] && typeof window["GMGameSDK"]["getDeviceType"] === "function") _0x516fcc = window["GMGameSDK"]["getDeviceType"]();
      } catch (_0x27ac00) {}
      var _0x34ca9e = _0x20b90f(_0x516fcc["length"] + 1);
      return _0x346537(_0x516fcc, _0x34ca9e, _0x516fcc["length"] + 1), _0x34ca9e;
    }
    function _0x5c87f8(_0x44ccdc, _0x5e14da) {
      var _0x327967 = _0x18a291(_0x44ccdc), _0x5bf676 = _0x18a291(_0x5e14da);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x5bf676, "OnGMSDKResult", JSON["stringify"]({id: _0x327967, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMGameSDK"]["getMyProfile"]()["then"](function (_0x3eb71f) {
        _0x23471d(_0x5bf676, "OnGMSDKResult", JSON["stringify"]({id: _0x327967, ok: !![], data: JSON["stringify"](_0x3eb71f)}));
      })["catch"](function (_0x496153) {
        _0x23471d(_0x5bf676, "OnGMSDKResult", JSON["stringify"]({id: _0x327967, ok: ![], error: _0x496153["error"] || _0x496153["message"] || String(_0x496153), code: _0x496153["code"] || ""}));
      });
    }
    function _0x5d8b49() {
      if (!window["GMGameSDK"]) {
        var _0x1f3222 = _0x20b90f(1);
        return _0x3106f7[_0x1f3222] = 0, _0x1f3222;
      }
      var _0xc57816 = window["GMGameSDK"]["getPlayerId"]() || "", _0x25f722 = _0x20b90f(_0xc57816["length"] + 1);
      return _0x346537(_0xc57816, _0x25f722, _0xc57816["length"] + 1), _0x25f722;
    }
    function _0x5e94a7() {
      if (!window["GMGameSDK"]) {
        var _0x55e086 = _0x20b90f(1);
        return _0x3106f7[_0x55e086] = 0, _0x55e086;
      }
      var _0xc6c0f2 = window["GMGameSDK"]["getPreviousIdentity"](), _0x34de54 = _0xc6c0f2 ? JSON["stringify"](_0xc6c0f2) : "", _0x2226fd = _0x20b90f(_0x34de54["length"] + 1);
      return _0x346537(_0x34de54, _0x2226fd, _0x34de54["length"] + 1), _0x2226fd;
    }
    function _0x260857(_0x48b7e5, _0x364c84, _0x283c15, _0x3ec683) {
      var _0x1db562 = _0x18a291(_0x48b7e5), _0x4af835 = _0x18a291(_0x283c15), _0x58d851 = _0x18a291(_0x3ec683), _0x2f35a0 = {};
      try {
        _0x2f35a0 = _0x4af835 ? JSON["parse"](_0x4af835) : {};
      } catch (_0x1fbb6c) {}
      window["GMIframe"] && typeof window["GMIframe"]["replyToParent"] === "function" && window["GMIframe"]["replyToParent"](_0x1db562, _0x364c84 !== 0, _0x2f35a0, _0x58d851 || null);
    }
    function _0x227519() {
      if (!window["GMGameSDK"]) return 0;
      return window["GMGameSDK"]["isSignedIn"]() ? 1 : 0;
    }
    function _0x32ea0f() {
      if (!window["GMGameSDK"]) return 0;
      return window["GMGameSDK"]["isTokenExpired"]() ? 1 : 0;
    }
    function _0x504f7d(_0x52e6e2, _0x48059b, _0x1a5795) {
      var _0x8875bc = _0x18a291(_0x52e6e2), _0x5700ce = _0x18a291(_0x48059b), _0x5a814f = _0x18a291(_0x1a5795);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x5a814f, "OnGMSDKResult", JSON["stringify"]({id: _0x5700ce, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x3332f8 = window["GMGameSDK"]["leaderboard"](_0x8875bc);
      _0x3332f8["getBuckets"]()["then"](function (_0x416c61) {
        _0x23471d(_0x5a814f, "OnGMSDKResult", JSON["stringify"]({id: _0x5700ce, ok: !![], data: JSON["stringify"](_0x416c61)}));
      })["catch"](function (_0x4e4ea9) {
        _0x23471d(_0x5a814f, "OnGMSDKResult", JSON["stringify"]({id: _0x5700ce, ok: ![], error: _0x4e4ea9["error"] || _0x4e4ea9["message"] || String(_0x4e4ea9), code: _0x4e4ea9["code"] || ""}));
      });
    }
    function _0x504670(_0x5a0281, _0x17bd8c, _0x17dfc8, _0x4f7551) {
      var _0xd87ff8 = _0x18a291(_0x5a0281), _0x1370ac = _0x18a291(_0x17dfc8), _0x530a89 = _0x18a291(_0x4f7551), _0x49ee94 = _0x18a291(_0x17bd8c);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x530a89, "OnGMSDKResult", JSON["stringify"]({id: _0x1370ac, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x185da5;
      try {
        _0x185da5 = _0x49ee94 ? JSON["parse"](_0x49ee94) : {};
      } catch (_0x1bdacb) {
        _0x23471d(_0x530a89, "OnGMSDKResult", JSON["stringify"]({id: _0x1370ac, ok: ![], error: "invalid json: " + _0x1bdacb["message"]}));
        return;
      }
      var _0x40f1b3 = window["GMGameSDK"]["leaderboard"](_0xd87ff8);
      _0x40f1b3["getMyScore"](_0x185da5)["then"](function (_0x4d67b1) {
        _0x23471d(_0x530a89, "OnGMSDKResult", JSON["stringify"]({id: _0x1370ac, ok: !![], data: JSON["stringify"](_0x4d67b1)}));
      })["catch"](function (_0x43dac3) {
        _0x23471d(_0x530a89, "OnGMSDKResult", JSON["stringify"]({id: _0x1370ac, ok: ![], error: _0x43dac3["error"] || _0x43dac3["message"] || String(_0x43dac3), code: _0x43dac3["code"] || ""}));
      });
    }
    function _0x55d375(_0x168024, _0x22a3b8, _0x592b9e, _0x55be56) {
      var _0x364e9d = _0x18a291(_0x168024), _0x1587c0 = _0x18a291(_0x592b9e), _0x545c28 = _0x18a291(_0x55be56), _0x1d6f9c = _0x18a291(_0x22a3b8);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x545c28, "OnGMSDKResult", JSON["stringify"]({id: _0x1587c0, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x430817;
      try {
        _0x430817 = _0x1d6f9c ? JSON["parse"](_0x1d6f9c) : {};
      } catch (_0x3c0d6d) {
        _0x23471d(_0x545c28, "OnGMSDKResult", JSON["stringify"]({id: _0x1587c0, ok: ![], error: "invalid json: " + _0x3c0d6d["message"]}));
        return;
      }
      var _0x4d9e17 = window["GMGameSDK"]["leaderboard"](_0x364e9d);
      _0x4d9e17["getNeighbors"](_0x430817)["then"](function (_0x273897) {
        _0x23471d(_0x545c28, "OnGMSDKResult", JSON["stringify"]({id: _0x1587c0, ok: !![], data: JSON["stringify"](_0x273897)}));
      })["catch"](function (_0x4fc4de) {
        _0x23471d(_0x545c28, "OnGMSDKResult", JSON["stringify"]({id: _0x1587c0, ok: ![], error: _0x4fc4de["error"] || _0x4fc4de["message"] || String(_0x4fc4de), code: _0x4fc4de["code"] || ""}));
      });
    }
    function _0x4b99c3(_0x4ed537, _0xb823a9, _0x171886, _0x1b03ec) {
      var _0x2fcdad = _0x18a291(_0x4ed537), _0x462a1e = _0x18a291(_0x171886), _0xf4d52d = _0x18a291(_0x1b03ec), _0x1d65c4 = _0x18a291(_0xb823a9);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0xf4d52d, "OnGMSDKResult", JSON["stringify"]({id: _0x462a1e, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x1eb6ec;
      try {
        _0x1eb6ec = _0x1d65c4 ? JSON["parse"](_0x1d65c4) : {};
      } catch (_0x1a6a0b) {
        _0x23471d(_0xf4d52d, "OnGMSDKResult", JSON["stringify"]({id: _0x462a1e, ok: ![], error: "invalid json: " + _0x1a6a0b["message"]}));
        return;
      }
      var _0x511b71 = window["GMGameSDK"]["leaderboard"](_0x2fcdad);
      _0x511b71["getTopScores"](_0x1eb6ec)["then"](function (_0x229a1c) {
        _0x23471d(_0xf4d52d, "OnGMSDKResult", JSON["stringify"]({id: _0x462a1e, ok: !![], data: JSON["stringify"](_0x229a1c)}));
      })["catch"](function (_0x98a777) {
        _0x23471d(_0xf4d52d, "OnGMSDKResult", JSON["stringify"]({id: _0x462a1e, ok: ![], error: _0x98a777["error"] || _0x98a777["message"] || String(_0x98a777), code: _0x98a777["code"] || ""}));
      });
    }
    function _0x4a5287(_0x5e7082, _0x14372c, _0x3a40ee, _0x32e62d, _0x39a6a5) {
      var _0x317a19 = _0x18a291(_0x5e7082), _0x60b2b7 = _0x18a291(_0x32e62d), _0x19e867 = _0x18a291(_0x39a6a5), _0x29ea2e = _0x18a291(_0x3a40ee);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x19e867, "OnGMSDKResult", JSON["stringify"]({id: _0x60b2b7, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x40dea6;
      try {
        _0x40dea6 = _0x29ea2e ? JSON["parse"](_0x29ea2e) : {};
      } catch (_0x6025d7) {
        _0x23471d(_0x19e867, "OnGMSDKResult", JSON["stringify"]({id: _0x60b2b7, ok: ![], error: "invalid json: " + _0x6025d7["message"]}));
        return;
      }
      var _0x4d819b = window["GMGameSDK"]["leaderboard"](_0x317a19);
      _0x4d819b["submitScore"](_0x14372c, _0x40dea6)["then"](function (_0x2c5e3b) {
        _0x23471d(_0x19e867, "OnGMSDKResult", JSON["stringify"]({id: _0x60b2b7, ok: !![], data: JSON["stringify"](_0x2c5e3b)}));
      })["catch"](function (_0x1d3532) {
        _0x23471d(_0x19e867, "OnGMSDKResult", JSON["stringify"]({id: _0x60b2b7, ok: ![], error: _0x1d3532["error"] || _0x1d3532["message"] || String(_0x1d3532), code: _0x1d3532["code"] || ""}));
      });
    }
    function _0xbd085c(_0x459f9a, _0x42fa43) {
      var _0x4c3669 = _0x18a291(_0x459f9a), _0xb8831 = _0x18a291(_0x42fa43);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0xb8831, "OnGMSDKResult", JSON["stringify"]({id: _0x4c3669, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMGameSDK"]["listProviders"]()["then"](function (_0x1e478d) {
        _0x23471d(_0xb8831, "OnGMSDKResult", JSON["stringify"]({id: _0x4c3669, ok: !![], data: JSON["stringify"](_0x1e478d)}));
      })["catch"](function (_0x1d82b6) {
        _0x23471d(_0xb8831, "OnGMSDKResult", JSON["stringify"]({id: _0x4c3669, ok: ![], error: _0x1d82b6["error"] || _0x1d82b6["message"] || String(_0x1d82b6), code: _0x1d82b6["code"] || ""}));
      });
    }
    function _0x399f1f(_0x56f448, _0x163a20) {
      var _0x99768b = _0x18a291(_0x56f448), _0x4c7c19 = _0x18a291(_0x163a20);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x4c7c19, "OnGMSDKResult", JSON["stringify"]({id: _0x99768b, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["loadProgress"]()["then"](function (_0x32dae0) {
        _0x23471d(_0x4c7c19, "OnGMSDKResult", JSON["stringify"]({id: _0x99768b, ok: !![], data: JSON["stringify"](_0x32dae0)}));
      })["catch"](function (_0x2ba52e) {
        _0x23471d(_0x4c7c19, "OnGMSDKResult", JSON["stringify"]({id: _0x99768b, ok: ![], error: _0x2ba52e["error"] || _0x2ba52e["message"] || String(_0x2ba52e), code: _0x2ba52e["code"] || ""}));
      });
    }
    function _0xcce0b2(_0x8c4833) {
      var _0x6eca5e = _0x18a291(_0x8c4833);
      try {
        localStorage["removeItem"](_0x6eca5e);
      } catch (_0x22366c) {}
    }
    function _0x578a58(_0x3d7c25) {
      var _0x1242b8 = _0x18a291(_0x3d7c25);
      try {
        var _0x55f42e = localStorage["getItem"](_0x1242b8) || "";
      } catch (_0x14bb33) {
        _0x55f42e = "";
      }
      var _0x278886 = _0x20b90f(_0x55f42e["length"] + 1);
      return _0x346537(_0x55f42e, _0x278886, _0x55f42e["length"] + 1), _0x278886;
    }
    function _0x55ffb9(_0x41d00a, _0x509027) {
      var _0x56c8e4 = _0x18a291(_0x41d00a), _0x162f52 = _0x18a291(_0x509027);
      try {
        localStorage["setItem"](_0x56c8e4, _0x162f52);
      } catch (_0x36fb47) {}
    }
    function _0x16a4fa(_0x441599, _0x59e55e) {
      var _0x46c456 = _0x18a291(_0x441599), _0x21a56d = _0x18a291(_0x59e55e);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x21a56d, "OnGMSDKResult", JSON["stringify"]({id: _0x46c456, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["onLogout"]()["then"](function (_0x5e5aa9) {
        _0x23471d(_0x21a56d, "OnGMSDKResult", JSON["stringify"]({id: _0x46c456, ok: !![], data: JSON["stringify"](_0x5e5aa9)}));
      })["catch"](function (_0x2538e2) {
        _0x23471d(_0x21a56d, "OnGMSDKResult", JSON["stringify"]({id: _0x46c456, ok: ![], error: _0x2538e2["error"] || _0x2538e2["message"] || String(_0x2538e2), code: _0x2538e2["code"] || ""}));
      });
    }
    function _0x5f169b(_0x28211d, _0x2c9c93, _0x4de110) {
      var _0x5e551c = _0x18a291(_0x2c9c93), _0x11ac9d = _0x18a291(_0x4de110);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x11ac9d, "OnGMSDKResult", JSON["stringify"]({id: _0x5e551c, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x4ebcf9 = _0x18a291(_0x28211d), _0x46ed8d;
      try {
        _0x46ed8d = _0x4ebcf9 ? JSON["parse"](_0x4ebcf9) : {};
      } catch (_0x306b9e) {
        _0x23471d(_0x11ac9d, "OnGMSDKResult", JSON["stringify"]({id: _0x5e551c, ok: ![], error: "invalid json: " + _0x306b9e["message"]}));
        return;
      }
      window["GMGameSDK"]["lookupProfiles"](_0x46ed8d)["then"](function (_0x1d1aea) {
        _0x23471d(_0x11ac9d, "OnGMSDKResult", JSON["stringify"]({id: _0x5e551c, ok: !![], data: JSON["stringify"](_0x1d1aea)}));
      })["catch"](function (_0x5dcf1a) {
        _0x23471d(_0x11ac9d, "OnGMSDKResult", JSON["stringify"]({id: _0x5e551c, ok: ![], error: _0x5dcf1a["error"] || _0x5dcf1a["message"] || String(_0x5dcf1a), code: _0x5dcf1a["code"] || ""}));
      });
    }
    function _0x2d1e45(_0x53f618, _0x214524) {
      var _0x359dd1 = _0x18a291(_0x53f618), _0x248e5e = _0x18a291(_0x214524);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x248e5e, "OnGMSDKResult", JSON["stringify"]({id: _0x359dd1, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["onAppStart"]()["then"](function (_0x23a9e2) {
        _0x23471d(_0x248e5e, "OnGMSDKResult", JSON["stringify"]({id: _0x359dd1, ok: !![], data: _0x23a9e2 == null ? "" : JSON["stringify"](_0x23a9e2)}));
      })["catch"](function (_0x11a2ae) {
        _0x23471d(_0x248e5e, "OnGMSDKResult", JSON["stringify"]({id: _0x359dd1, ok: ![], error: _0x11a2ae["error"] || _0x11a2ae["message"] || String(_0x11a2ae), code: _0x11a2ae["code"] || ""}));
      });
    }
    function _0xe10704(_0x1273e0, _0x33155f, _0x567388) {
      var _0x37c79f = _0x18a291(_0x1273e0), _0x41918e = _0x18a291(_0x33155f), _0x501c3d = _0x18a291(_0x567388), _0x1db0f4 = 500, _0x98aa96 = 600, _0x2c5665 = (screen["width"] - _0x1db0f4) / 2, _0x290cab = (screen["height"] - _0x98aa96) / 2, _0x15967c = window["open"](_0x37c79f, "gm_oauth_popup", "width=" + _0x1db0f4 + ",height=" + _0x98aa96 + ",left=" + _0x2c5665 + ",top=" + _0x290cab);
      if (!_0x15967c) {
        _0x23471d(_0x501c3d, "OnGMSDKResult", JSON["stringify"]({id: _0x41918e, ok: ![], error: "popup blocked by browser"}));
        return;
      }
      var _0x577ad4 = new BroadcastChannel("gm_oauth"), _0xd39613 = ![];
      function _0x119980() {
        if (_0xd39613) return;
        _0xd39613 = !![];
        try {
          _0x577ad4["close"]();
        } catch (_0x1beaf4) {}
        window["removeEventListener"]("focus", _0x20ed5c);
      }
      function _0x20ed5c() {
        setTimeout(function () {
          if (_0xd39613) return;
          _0x119980(), _0x23471d(_0x501c3d, "OnGMSDKResult", JSON["stringify"]({id: _0x41918e, ok: ![], error: "popup closed without completing"}));
        }, 500);
      }
      _0x577ad4["onmessage"] = function (_0x3517fd) {
        if (!_0x3517fd["data"]) return;
        if (_0x3517fd["data"]["type"] === "oauth-callback") _0x119980(), _0x23471d(_0x501c3d, "OnGMSDKResult", JSON["stringify"]({id: _0x41918e, ok: !![], data: JSON["stringify"]({code: _0x3517fd["data"]["code"], state: _0x3517fd["data"]["state"]})})); else _0x3517fd["data"]["type"] === "oauth-error" && (_0x119980(), _0x23471d(_0x501c3d, "OnGMSDKResult", JSON["stringify"]({id: _0x41918e, ok: ![], error: _0x3517fd["data"]["error"] || "oauth error"})));
      }, window["addEventListener"]("focus", _0x20ed5c);
    }
    function _0x2755a0(_0x32fe78, _0x22dcbe, _0x5b41fa) {
      var _0xc05430 = _0x18a291(_0x32fe78), _0x39cc2b = _0x18a291(_0x22dcbe), _0x2e9784 = _0x18a291(_0x5b41fa);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x2e9784, "OnGMSDKResult", JSON["stringify"]({id: _0x39cc2b, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x367050 = _0xc05430 ? JSON["parse"](_0xc05430) : {};
      window["GMGameSDK"]["refreshSession"](_0x367050)["then"](function (_0x8d7c8f) {
        _0x23471d(_0x2e9784, "OnGMSDKResult", JSON["stringify"]({id: _0x39cc2b, ok: !![], data: JSON["stringify"](_0x8d7c8f)}));
      })["catch"](function (_0x1547cf) {
        _0x23471d(_0x2e9784, "OnGMSDKResult", JSON["stringify"]({id: _0x39cc2b, ok: ![], error: _0x1547cf["error"] || _0x1547cf["message"] || String(_0x1547cf), code: _0x1547cf["code"] || ""}));
      });
    }
    function _0x3d7f38(_0x131c54, _0x452695, _0x5285bd) {
      var _0xe5fe78 = _0x18a291(_0x131c54), _0x4a5e26 = _0x18a291(_0x452695), _0x3966bf = _0x18a291(_0x5285bd);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x3966bf, "OnGMSDKResult", JSON["stringify"]({id: _0x4a5e26, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMGameSDK"]["refreshToken"](_0xe5fe78)["then"](function (_0x27d405) {
        _0x23471d(_0x3966bf, "OnGMSDKResult", JSON["stringify"]({id: _0x4a5e26, ok: !![], data: JSON["stringify"](_0x27d405)}));
      })["catch"](function (_0x9a15b6) {
        _0x23471d(_0x3966bf, "OnGMSDKResult", JSON["stringify"]({id: _0x4a5e26, ok: ![], error: _0x9a15b6["error"] || _0x9a15b6["message"] || String(_0x9a15b6), code: _0x9a15b6["code"] || ""}));
      });
    }
    function _0x48acf7(_0x6cf9f9, _0x524547, _0x19296c) {
      var _0x40b561 = _0x18a291(_0x524547), _0x2d09f1 = _0x18a291(_0x19296c);
      if (!window["GMDualSlot"]) {
        _0x23471d(_0x2d09f1, "OnGMSDKResult", JSON["stringify"]({id: _0x40b561, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x1170b1 = _0x18a291(_0x6cf9f9), _0x195242;
      try {
        _0x195242 = _0x1170b1 ? JSON["parse"](_0x1170b1) : {};
      } catch (_0x12146) {
        _0x23471d(_0x2d09f1, "OnGMSDKResult", JSON["stringify"]({id: _0x40b561, ok: ![], error: "invalid json: " + _0x12146["message"]}));
        return;
      }
      window["GMDualSlot"]["saveProgress"](_0x195242)["then"](function (_0x5505e8) {
        _0x23471d(_0x2d09f1, "OnGMSDKResult", JSON["stringify"]({id: _0x40b561, ok: !![], data: JSON["stringify"](_0x5505e8)}));
      })["catch"](function (_0x491b37) {
        _0x23471d(_0x2d09f1, "OnGMSDKResult", JSON["stringify"]({id: _0x40b561, ok: ![], error: _0x491b37["error"] || _0x491b37["message"] || String(_0x491b37), code: _0x491b37["code"] || ""}));
      });
    }
    function _0x4a15ba(_0x3a13cc) {
      var _0x140f37 = _0x18a291(_0x3a13cc), _0xf79b9a = window["GMGameSDK"];
      if (_0xf79b9a && _0x140f37) {
        _0xf79b9a["_playerToken"] = _0x140f37;
        try {
          localStorage["setItem"]("gm_player_token", _0x140f37);
        } catch (_0x11cf6b) {}
      }
    }
    function _0x21498e(_0x2f0976) {
      if (!window["GMGameSDK"]) return;
      window["GMGameSDK"]["setVersion"](_0x18a291(_0x2f0976));
    }
    function _0x87a945(_0xcbab9c, _0x136c46, _0x5ed451) {
      var _0x2e08bf = _0x18a291(_0xcbab9c), _0x2a9b7a = _0x18a291(_0x136c46), _0x52f6f6 = _0x18a291(_0x5ed451);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x52f6f6, "OnGMSDKResult", JSON["stringify"]({id: _0x2a9b7a, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x52dca5 = _0x2e08bf ? JSON["parse"](_0x2e08bf) : {};
      window["GMGameSDK"]["signInAnonymously"](_0x52dca5)["then"](function (_0x32fdf2) {
        _0x23471d(_0x52f6f6, "OnGMSDKResult", JSON["stringify"]({id: _0x2a9b7a, ok: !![], data: JSON["stringify"](_0x32fdf2)}));
      })["catch"](function (_0x2d5cca) {
        _0x23471d(_0x52f6f6, "OnGMSDKResult", JSON["stringify"]({id: _0x2a9b7a, ok: ![], error: _0x2d5cca["error"] || _0x2d5cca["message"] || String(_0x2d5cca), code: _0x2d5cca["code"] || ""}));
      });
    }
    function _0x48dca9() {
      if (!window["GMGameSDK"]) return;
      window["GMGameSDK"]["signOut"]();
    }
    function _0x5d40e7(_0x336cf1) {
      if (!window["GMGameSDK"]) return;
      window["GMGameSDK"]["trackEvent"](_0x18a291(_0x336cf1));
    }
    function _0x42dd82(_0x573dda, _0x32ec7a) {
      if (!window["GMGameSDK"]) return;
      var _0x390961 = _0x18a291(_0x32ec7a), _0x284013;
      try {
        _0x284013 = _0x390961 ? JSON["parse"](_0x390961) : {};
      } catch (_0x552e70) {
        console["warn"]("[GMSDK] TrackEventParams: invalid params json", _0x552e70);
        return;
      }
      window["GMGameSDK"]["trackEventParams"](_0x18a291(_0x573dda), _0x284013);
    }
    function _0xdcf436(_0x2095d6, _0x2b0353, _0x363159) {
      var _0x501c33 = _0x18a291(_0x2b0353), _0x55b2bf = _0x18a291(_0x363159);
      if (!window["GMGameSDK"]) {
        _0x23471d(_0x55b2bf, "OnGMSDKResult", JSON["stringify"]({id: _0x501c33, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x3799bc = _0x18a291(_0x2095d6), _0x448f0d;
      try {
        _0x448f0d = _0x3799bc ? JSON["parse"](_0x3799bc) : {};
      } catch (_0x2391a9) {
        _0x23471d(_0x55b2bf, "OnGMSDKResult", JSON["stringify"]({id: _0x501c33, ok: ![], error: "invalid json: " + _0x2391a9["message"]}));
        return;
      }
      window["GMGameSDK"]["updateMyProfile"](_0x448f0d)["then"](function (_0x159e87) {
        _0x23471d(_0x55b2bf, "OnGMSDKResult", JSON["stringify"]({id: _0x501c33, ok: !![], data: JSON["stringify"](_0x159e87)}));
      })["catch"](function (_0xce5077) {
        _0x23471d(_0x55b2bf, "OnGMSDKResult", JSON["stringify"]({id: _0x501c33, ok: ![], error: _0xce5077["error"] || _0xce5077["message"] || String(_0xce5077), code: _0xce5077["code"] || ""}));
      });
    }
    function _0x38de9b() {
      var _0x1e22fb = window["GMSoftCrazyUser"] || (window["GMSoftCrazyUser"] = {});
      if (!_0x1e22fb["promise"]) _0x1e22fb["promise"] = window["CrazyGames"]["SDK"]["user"]["getUser"](); else _0x5e9159() && console["log"]("[GMSoft] GM_CrazyGetUser: reusing the page's getUser result");
      var _0x2c646b = _0x1e22fb["promise"];
      _0x2c646b["then"](function (_0x2e4eb9) {
        _0x23471d("GmSoft", "OnCrazyUser", _0x2e4eb9 ? JSON["stringify"](_0x2e4eb9) : "null");
      })["catch"](function (_0x40f48a) {
        if (_0x1e22fb["promise"] === _0x2c646b) _0x1e22fb["promise"] = null;
        console["error"]("[GMSoft] CrazyGames getUser failed", _0x40f48a), _0x23471d("GmSoft", "OnCrazyUser", "null");
      });
    }
    function _0x1e1c72() {
      var _0x24b894 = window["adblock"];
      return _0x24b894 === 1 || _0x24b894 === 2 ? _0x24b894 : 0;
    }
    function _0x3fb3e5() {
      var _0x14dfff = ((window["GMSOFT_ADS_INFO"] || {})["gd_game_key"] || window["GMSOFT_GD_KEY"] || "") + "", _0x5eb5f3 = _0x437c42(_0x14dfff) + 1, _0x254a0a = _0x20b90f(_0x5eb5f3);
      return _0x346537(_0x14dfff, _0x254a0a, _0x5eb5f3), _0x254a0a;
    }
    function _0x1de84c() {
      var _0x1d1dce = (window["GMSOFT_SDKTYPE"] || "gm") + "", _0x403e2d = _0x437c42(_0x1d1dce) + 1, _0xfe6b85 = _0x20b90f(_0x403e2d);
      return _0x346537(_0x1d1dce, _0xfe6b85, _0x403e2d), _0xfe6b85;
    }
    function _0x1fad68() {
      var _0x2b2e4d = (window["GMSOFT_SIGNED"] || "") + "", _0x6dfe22 = _0x437c42(_0x2b2e4d) + 1, _0x2a3ba3 = _0x20b90f(_0x6dfe22);
      return _0x346537(_0x2b2e4d, _0x2a3ba3, _0x6dfe22), _0x2a3ba3;
    }
    function _0x24e7cd() {
      let _0x4d6998 = document["location"]["hostname"];
      _0x23471d("GmSoft", "SetUnityHostName", _0x4d6998), _0x23471d("GmSoft", "SetSDKType", window["GMSOFT_SDKTYPE"]);
    }
    function _0xa732d7() {
      if (_0x5e9159()) console["log"]("GM_SDK_StartGame");
      try {
        gmStartGame(function () {
          _0x23471d("GmSoft", "SetGameInfoParam", JSON["stringify"](window["GMSOFT_GAME_INFO"] || {}));
        });
      } catch (_0x52aaef) {
        console["error"]("Error JS 12", _0x52aaef);
      }
      try {
        gmStartAds(function () {
          _0x23471d("GmSoft", "SetAdParam", JSON["stringify"](window["GMSOFT_ADS_INFO"] || {}));
        });
      } catch (_0xb6f0e1) {
        console["error"]("Error JS 20", _0xb6f0e1);
      }
    }
    function _0x21b99e(_0x95c680) {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Sending game event"), window[preroll["config"]["loaderObjectName"]]["GameEvent"](_0x95c680);
      } catch (_0x18b720) {
        if (_0x5e9159()) console["error"]("No WeeGooAFG implementation found!");
      }
    }
    function _0x431019() {
      try {
        window["CrazyGames"]["SDK"]["game"]["gameplayStart"]();
      } catch (_0x310632) {
        window["UnitySDK"]["logError"]("Error while calling gameplayStart:", _0x310632);
      }
    }
    function _0x1f836d() {
      try {
        window["CrazyGames"]["SDK"]["game"]["gameplayStop"]();
      } catch (_0x5d96cd) {
        window["UnitySDK"]["logError"]("Error while calling gameplayStop:", _0x5d96cd);
      }
    }
    function _0x3e5dca() {
      var _0x1ddf53 = firebaseConfig["projectId"], _0xe7145e = _0x437c42(_0x1ddf53) + 1, _0x3360b9 = _0x20b90f(_0xe7145e);
      return _0x346537(_0x1ddf53, _0x3360b9, _0xe7145e), _0x3360b9;
    }
    function _0x14665f(_0xf7a98a, _0x359851, _0x3881d2, _0x56bd7c, _0x4197b7) {
      var _0x38af77 = _0x18a291(_0xf7a98a), _0x1a7208 = _0x18a291(_0x359851), _0x37a6ea = _0x18a291(_0x3881d2), _0x364256 = _0x18a291(_0x56bd7c), _0x2fd3cd = _0x18a291(_0x4197b7);
      try {
        firebase["firestore"]()["collection"](_0x38af77)["doc"](_0x1a7208)["get"]()["then"](function (_0x562465) {
          _0x562465["exists"] ? window["unityInstance"]["SendMessage"](_0x37a6ea, _0x364256, JSON["stringify"](_0x562465["data"]())) : window["unityInstance"]["SendMessage"](_0x37a6ea, _0x364256, "null");
        })["catch"](function (_0x2cfb66) {
          window["unityInstance"]["SendMessage"](_0x37a6ea, _0x2fd3cd, JSON["stringify"](_0x2cfb66, Object["getOwnPropertyNames"](_0x2cfb66)));
        });
      } catch (_0x42f724) {
        window["unityInstance"]["SendMessage"](_0x37a6ea, _0x2fd3cd, JSON["stringify"](_0x42f724, Object["getOwnPropertyNames"](_0x42f724)));
      }
    }
    function _0x186357(_0x51d4b1, _0xc2b81d, _0x50ebb4, _0x34e8b2) {
      var _0x3fc000 = _0x18a291(_0x51d4b1), _0x4b9ae2 = _0x18a291(_0xc2b81d), _0x4b7c4f = _0x18a291(_0x50ebb4), _0x2cadfa = _0x18a291(_0x34e8b2);
      try {
        firebase["firestore"]()["collection"](_0x3fc000)["get"]()["then"](function (_0x427272) {
          var _0x2aad33 = {};
          _0x427272["forEach"](function (_0x4ad0e6) {
            _0x2aad33[_0x4ad0e6["id"]] = _0x4ad0e6["data"]();
          }), window["unityInstance"]["SendMessage"](_0x4b9ae2, _0x4b7c4f, JSON["stringify"](_0x2aad33));
        })["catch"](function (_0x289d48) {
          window["unityInstance"]["SendMessage"](_0x4b9ae2, _0x2cadfa, JSON["stringify"](_0x289d48, Object["getOwnPropertyNames"](_0x289d48)));
        });
      } catch (_0x434356) {
        window["unityInstance"]["SendMessage"](_0x4b9ae2, _0x2cadfa, JSON["stringify"](_0x434356, Object["getOwnPropertyNames"](_0x434356)));
      }
    }
    function _0x5283ab() {
      var _0x18ba67 = window["CrazyGames"]["SDK"]["environment"], _0x1ee2c2 = _0x437c42(_0x18ba67) + 1, _0x456ff6 = _0x20b90f(_0x1ee2c2);
      return _0x346537(_0x18ba67, _0x456ff6, _0x1ee2c2), _0x456ff6;
    }
    function _0x3cd40e() {
      var _0xf41ddf = JSON["stringify"](window["CrazyGames"]["SDK"]["game"]["settings"]), _0x38443d = _0x437c42(_0xf41ddf) + 1, _0x3f674d = _0x20b90f(_0x38443d);
      return _0x346537(_0xf41ddf, _0x3f674d, _0x38443d), _0x3f674d;
    }
    function _0x4cec7d(_0x5b0eda) {
      var _0x4ef18d = new URLSearchParams(window["location"]["search"]), _0x4d27cc = _0x4ef18d["get"](window["unityStringify"](_0x5b0eda));
      _0x4d27cc === null && (_0x4d27cc = "");
      var _0x4e2578 = _0x437c42(_0x4d27cc) + 1, _0x250583 = _0x20b90f(_0x4e2578);
      return _0x346537(_0x4d27cc, _0x250583, _0x4e2578), _0x250583;
    }
    function _0x2e0768() {
      var _0x2afc04 = window["CrazyGames"]["SDK"]["game"]["inviteParams"], _0x386c1e = JSON["stringify"](null);
      if (_0x2afc04 !== null) {
        var _0x1fd8fe = Object["keys"](_0x2afc04)["map"](function (_0x5c6f67) {
          return {key: _0x5c6f67, value: _0x2afc04[_0x5c6f67]};
        });
        _0x386c1e = JSON["stringify"]({entries: _0x1fd8fe});
      }
      var _0x2b4a4f = _0x437c42(_0x386c1e) + 1, _0x2421c7 = _0x20b90f(_0x2b4a4f);
      return _0x346537(_0x386c1e, _0x2421c7, _0x2b4a4f), _0x2421c7;
    }
    function _0x3d0d97(_0x393acf, _0x45eaaf) {
      performance["memory"] ? (_0x18aa05[_0x393acf >> 3] = performance["memory"]["totalJSHeapSize"], _0x18aa05[_0x45eaaf >> 3] = performance["memory"]["usedJSHeapSize"]) : (_0x18aa05[_0x393acf >> 3] = NaN, _0x18aa05[_0x45eaaf >> 3] = NaN);
    }
    function _0x3a6a46(_0x8f1008, _0x1ba583, _0x71a2a9, _0xa32176) {
      var _0x4d655d = _0x18a291(_0x8f1008), _0x35962a = _0x18a291(_0x1ba583), _0x157848 = _0x18a291(_0x71a2a9), _0xdcd197 = _0x18a291(_0xa32176);
      try {
        firebase["database"]()["ref"](_0x4d655d)["once"]("value")["then"](function (_0x42a19e) {
          window["unityInstance"]["SendMessage"](_0x35962a, _0x157848, JSON["stringify"](_0x42a19e["val"]()));
        });
      } catch (_0x77269) {
        window["unityInstance"]["SendMessage"](_0x35962a, _0xdcd197, JSON["stringify"](_0x77269, Object["getOwnPropertyNames"](_0x77269)));
      }
    }
    function _0xf9847b() {
      var _0x4070f = JSON["stringify"](window["CrazyGames"]["SDK"]["user"]["systemInfo"]), _0x2643ce = _0x437c42(_0x4070f) + 1, _0x1376b2 = _0x20b90f(_0x2643ce);
      return _0x346537(_0x4070f, _0x1376b2, _0x2643ce), _0x1376b2;
    }
    function _0x3dfba0() {
      window["CrazyGames"]["SDK"]["user"]["getUser"]()["then"](function (_0x3dd67e) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetUser", JSON["stringify"]({userJson: JSON["stringify"](_0x3dd67e)}));
      })["catch"](function (_0x5c4014) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetUser", JSON["stringify"]({errorJson: JSON["stringify"](_0x5c4014)}));
      });
    }
    function _0x5e1694() {
      window["CrazyGames"]["SDK"]["user"]["getUserToken"]()["then"](function (_0x4bcbe7) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetUserToken", JSON["stringify"]({token: _0x4bcbe7}));
      })["catch"](function (_0x516ecf) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetUserToken", JSON["stringify"]({errorJson: JSON["stringify"](_0x516ecf)}));
      });
    }
    function _0x49ccbd() {
      window["CrazyGames"]["SDK"]["user"]["getXsollaUserToken"]()["then"](function (_0x1872ad) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetXsollaUserToken", JSON["stringify"]({token: _0x1872ad}));
      })["catch"](function (_0x5b1e03) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_GetXsollaUserToken", JSON["stringify"]({errorJson: JSON["stringify"](_0x5b1e03)}));
      });
    }
    function _0x5898e3() {}
    function _0x5af514() {
      var _0x4b4a96 = window["GM_H5_REWARD"];
      if (typeof afg === "undefined" || !afg["ready"]) {
        if (_0x5e9159()) console["log"]("[H5 Ads] preload: AFG is not ready");
        _0x23471d("H5Adverisement", "PreloadRewardedVideoCallback", 0);
        return;
      }
      if (_0x4b4a96["requested"]) {
        if (_0x5e9159()) console["log"]("[H5 Ads] preload: a reward placement is still pending");
        return;
      }
      _0x4b4a96["requested"] = !![], _0x4b4a96["showFn"] = null, _0x4b4a96["showCalled"] = ![], _0x4b4a96["adShown"] = ![], _0x4b4a96["resolved"] = ![];
      if (_0x5e9159()) console["log"]("[H5 Ads] preload: requesting reward placement");
      afg["adBreak"]({type: "reward", name: "reward ads", beforeReward: function (_0x3989ca) {
        window["GM_H5_REWARD"]["showFn"] = _0x3989ca;
        if (_0x5e9159()) console["log"]("[H5 Ads] before reward: ad prepared");
        _0x23471d("H5Adverisement", "PreloadRewardedVideoCallback", 1);
      }, beforeAd: function () {
        window["GM_H5_REWARD"]["adShown"] = !![];
        if (_0x5e9159()) console["log"]("[H5 Ads] before ad: reward ad starts");
        _0x23471d("H5Adverisement", "PauseGameCallback");
      }, adViewed: function () {
        var _0x5a240f = window["GM_H5_REWARD"];
        _0x5a240f["showFn"] = null, _0x5a240f["adShown"] = !![], _0x5a240f["resolved"] = !![];
        if (_0x5e9159()) console["log"]("[H5 Ads] ad viewed");
        _0x23471d("H5Adverisement", "RewardedVideoSuccessCallback");
      }, adDismissed: function () {
        var _0x34d348 = window["GM_H5_REWARD"];
        _0x34d348["showFn"] = null, _0x34d348["resolved"] = !![];
        if (_0x5e9159()) console["log"]("[H5 Ads] ad dismissed");
        _0x23471d("H5Adverisement", "RewardedVideoFailureCallback");
      }, adBreakDone: function (_0x1aa6a5) {
        var _0x5c6e89 = window["GM_H5_REWARD"], _0x2ffda0 = _0x1aa6a5 && _0x1aa6a5["breakStatus"] ? _0x1aa6a5["breakStatus"] : "unknown", _0x4ba088 = _0x5c6e89["adShown"], _0x3a5890 = _0x5c6e89["showCalled"], _0x553805 = _0x5c6e89["resolved"];
        _0x5c6e89["requested"] = ![], _0x5c6e89["showFn"] = null, _0x5c6e89["showCalled"] = ![], _0x5c6e89["adShown"] = ![], _0x5c6e89["resolved"] = ![];
        if (_0x5e9159()) console["log"]("[H5 Ads] reward break done: " + _0x2ffda0);
        _0x23471d("H5Adverisement", "PreloadRewardedVideoCallback", 0);
        if (_0x4ba088) _0x23471d("H5Adverisement", "ResumeGameCallback"); else {
          if (_0x3a5890 && !_0x553805) {
            if (_0x5e9159()) console["log"]("[H5 Ads] reward break done without an ad");
            _0x23471d("H5Adverisement", "RewardedVideoFailureCallback");
          }
        }
      }});
    }
    function _0x42aaae() {
      if (typeof afg === "undefined" || !afg["ready"]) {
        if (_0x5e9159()) console["log"]("[H5 Ads] no interstitial ads: AFG is not ready");
        _0x23471d("H5Adverisement", "ResumeGameCallback");
        return;
      }
      afg["adBreak"]({type: "next", name: "next", beforeAd: function () {
        if (afg["onBeforeAd"]) afg["onBeforeAd"]();
        if (_0x5e9159()) console["log"]("[H5 Ads] Before ad");
        _0x23471d("H5Adverisement", "PauseGameCallback");
      }, adBreakDone: function () {
        if (afg["onAfterAd"]) afg["onAfterAd"]();
        if (_0x5e9159()) console["log"]("[H5 Ads] Ad break done");
        _0x23471d("H5Adverisement", "ResumeGameCallback");
      }});
    }
    function _0x96775d() {
      var _0x56134f = window["GM_H5_REWARD"];
      if (!_0x56134f || !_0x56134f["showFn"]) {
        if (_0x5e9159()) console["log"]("[H5 Ads] show reward: no ad is prepared");
        _0x23471d("H5Adverisement", "PreloadRewardedVideoCallback", 0), _0x23471d("H5Adverisement", "RewardedVideoFailureCallback");
        return;
      }
      var _0x110a5e = _0x56134f["showFn"];
      _0x56134f["showFn"] = null, _0x56134f["showCalled"] = !![], _0x110a5e();
    }
    function _0x65bafb() {
      try {
        window["CrazyGames"]["SDK"]["game"]["happytime"]();
      } catch (_0x3a52e8) {
        window["UnitySDK"]["logError"]("Error while calling happytime:", _0x3a52e8);
      }
    }
    function _0x4f9132() {
      try {
        window["CrazyGames"]["SDK"]["game"]["hideInviteButton"]();
      } catch (_0x58c5e2) {
        window["UnitySDK"]["logError"]("Error while calling hideInviteButton:", _0x58c5e2);
      }
    }
    function _0x32f8de(_0x33718f, _0x20780d, _0x4cdfbe, _0x228b6e, _0x16e52b, _0x2b0c1b, _0x514c51) {
      var _0x54c2c4 = _0x18a291(_0x33718f), _0x5f21d9 = _0x18a291(_0x20780d), _0x4d8ce7 = _0x18a291(_0x4cdfbe), _0x365017 = _0x18a291(_0x16e52b), _0x20d42d = _0x18a291(_0x2b0c1b), _0x4876ed = _0x18a291(_0x514c51);
      try {
        var _0x5b3c49 = {};
        _0x5b3c49[_0x4d8ce7] = firebase["firestore"]["FieldValue"]["increment"](_0x228b6e), firebase["firestore"]()["collection"](_0x54c2c4)["doc"](_0x5f21d9)["update"](_0x5b3c49)["then"](function () {
          window["unityInstance"]["SendMessage"](_0x365017, _0x20d42d, "Success: incremented " + _0x4d8ce7 + " by " + _0x228b6e);
        })["catch"](function (_0xb971f7) {
          window["unityInstance"]["SendMessage"](_0x365017, _0x4876ed, JSON["stringify"](_0xb971f7, Object["getOwnPropertyNames"](_0xb971f7)));
        });
      } catch (_0x1ad989) {
        window["unityInstance"]["SendMessage"](_0x365017, _0x4876ed, JSON["stringify"](_0x1ad989, Object["getOwnPropertyNames"](_0x1ad989)));
      }
    }
    function _0x2af588(_0x42afad) {
      typeof _0x18a291 !== "undefined" ? window["unityStringify"] = _0x18a291 : window["unityStringify"] = _0x49768d;
      window["UnitySDK"] = {version: window["unityStringify"](_0x42afad), enableDebug: window["location"]["href"]["includes"]("sdk_debug=true"), pointerLockElement: undefined, unlockPointer: function () {
        this["pointerLockElement"] = document["pointerLockElement"] || null, this["pointerLockElement"] && document["exitPointerLock"] && (document["exitPointerLock"](), this["enableDebug"] && this["log"]("Pointer lock released from", this["pointerLockElement"]));
      }, lockPointer: function () {
        this["pointerLockElement"] && this["pointerLockElement"]["requestPointerLock"] && (this["pointerLockElement"]["requestPointerLock"](), this["enableDebug"] && this["log"]("Pointer lock requested on", this["pointerLockElement"]));
      }, logError: function () {
        var _0x2af7f1 = Array["prototype"]["slice"]["call"](arguments);
        _0x2af7f1["unshift"]("[JsLib]"), console["error"]["apply"](console, _0x2af7f1);
      }, log: function () {
        var _0x5417c0 = Array["prototype"]["slice"]["call"](arguments);
        _0x5417c0["unshift"]("[JsLib]"), console["log"]["apply"](console, _0x5417c0);
      }, joinRoomListener: function (_0x1b5ebf) {
        var _0xaadf0d = Object["keys"](_0x1b5ebf)["map"](function (_0x4e2e5f) {
          return {key: _0x4e2e5f, value: _0x1b5ebf[_0x4e2e5f]};
        }), _0x373c81 = JSON["stringify"]({entries: _0xaadf0d});
        _0x23471d("CrazySDKSingleton", "JSLibCallback_JoinRoomListener", _0x373c81);
      }};
      var _0x5aaac0 = {wrapper: {engine: "unity", sdkVersion: window["unityStringify"](_0x42afad)}}, _0x18d2a1 = document["createElement"]("script");
      _0x18d2a1["src"] = "https://sdk.crazygames.com/crazygames-sdk-v3.js", document["head"]["appendChild"](_0x18d2a1), _0x18d2a1["addEventListener"]("load", function () {
        window["CrazyGames"]["SDK"]["init"](_0x5aaac0)["then"](function () {
          _0x23471d("CrazySDKSingleton", "JSLibCallback_Init"), window["CrazyGames"]["SDK"]["ad"]["hasAdblock"]()["then"](function (_0xff31b9) {
            _0x23471d("CrazySDKSingleton", "JSLibCallback_AdblockDetectionResult", _0xff31b9 ? 1 : 0);
          })["catch"](function (_0xa1825b) {
            window["UnitySDK"]["logError"]("Error while checking adblock:", _0xa1825b), _0x23471d("CrazySDKSingleton", "JSLibCallback_AdblockDetectionResult", 0);
          }), window["CrazyGames"]["SDK"]["game"]["addSettingsChangeListener"](function (_0xc64459) {
            _0x23471d("CrazySDKSingleton", "JSLibCallback_SettingsChangeListener", JSON["stringify"](_0xc64459));
          }), window["CrazyGames"]["SDK"]["ad"]["addAdblockPopupListener"](function (_0x5e66a0) {
            _0x5e66a0 === "open" && window["UnitySDK"]["unlockPointer"]();
          });
        });
      });
    }
    function _0x139ca5() {
      return window["CrazyGames"]["SDK"]["user"]["isUserAccountAvailable"];
    }
    var _0x35a404 = null, _0x15a9da = 0;
    function _0x507ffe() {
      return _0x35a404 && _0x35a404["activated"] || _0x15a9da != 0;
    }
    var _0x574fcf = 1, _0x3532e0 = {x: 0, y: 0, z: 0};
    function _0x4ee809() {
      _0x3532e0 = {x: _0x35a404["x"] * _0x574fcf, y: _0x35a404["y"] * _0x574fcf, z: _0x35a404["z"] * _0x574fcf};
      if (_0x15a9da != 0) _0x1bc0e9(_0x15a9da, _0x3532e0["x"], _0x3532e0["y"], _0x3532e0["z"]);
    }
    var _0x5db16d = 0, _0x4b2fdc = 0, _0x5492fb = 0, _0x26ec10 = 0, _0x33598d = 0;
    function _0x14286c(_0x4d1993, _0x523379) {
      var _0x286d7d = {x: _0x4d1993["x"] - _0x523379["x"], y: _0x4d1993["y"] - _0x523379["y"], z: _0x4d1993["z"] - _0x523379["z"]}, _0x36fd8a = _0x286d7d["x"] * _0x286d7d["x"] + _0x286d7d["y"] * _0x286d7d["y"] + _0x286d7d["z"] * _0x286d7d["z"], _0x947f2d = {x: _0x4d1993["x"] + _0x523379["x"], y: _0x4d1993["y"] + _0x523379["y"], z: _0x4d1993["z"] + _0x523379["z"]}, _0x1573ec = _0x947f2d["x"] * _0x947f2d["x"] + _0x947f2d["y"] * _0x947f2d["y"] + _0x947f2d["z"] * _0x947f2d["z"];
      return _0x36fd8a <= _0x1573ec ? _0x286d7d : _0x947f2d;
    }
    function _0x29304f(_0x5ef545) {
      var _0x1ebec0 = {x: _0x5ef545["accelerationIncludingGravity"]["x"] * _0x574fcf, y: _0x5ef545["accelerationIncludingGravity"]["y"] * _0x574fcf, z: _0x5ef545["accelerationIncludingGravity"]["z"] * _0x574fcf};
      if (_0x15a9da != 0) _0x1bc0e9(_0x15a9da, _0x1ebec0["x"], _0x1ebec0["y"], _0x1ebec0["z"]);
      var _0x387221 = {x: _0x5ef545["acceleration"]["x"] * _0x574fcf, y: _0x5ef545["acceleration"]["y"] * _0x574fcf, z: _0x5ef545["acceleration"]["z"] * _0x574fcf};
      if (_0x5492fb != 0) _0x1bc0e9(_0x5492fb, _0x387221["x"], _0x387221["y"], _0x387221["z"]);
      if (_0x26ec10 != 0) {
        var _0x1ea956 = _0x14286c(_0x1ebec0, _0x387221);
        _0x1bc0e9(_0x26ec10, _0x1ea956["x"], _0x1ea956["y"], _0x1ea956["z"]);
      }
      if (_0x33598d != 0) {
        var _0x3f85b5 = Math["PI"] / 180;
        _0x1bc0e9(_0x33598d, _0x5ef545["rotationRate"]["alpha"] * _0x3f85b5, _0x5ef545["rotationRate"]["beta"] * _0x3f85b5, _0x5ef545["rotationRate"]["gamma"] * _0x3f85b5);
      }
    }
    var _0x4ec74b = 0;
    function _0x54dae8(_0x1a233a) {
      _0x1a233a & 1 && (typeof DeviceOrientationEvent["requestPermission"] === "function" && DeviceOrientationEvent["requestPermission"]()["then"](function (_0x585e8b) {
        _0x585e8b === "granted" ? _0x4ec74b &= ~1 : _0xa52cdc("DeviceOrientationEvent permission not granted");
      })["catch"](function (_0x2df34c) {
        _0xa52cdc(_0x2df34c), _0x4ec74b |= 1;
      })), _0x1a233a & 2 && (typeof DeviceMotionEvent["requestPermission"] === "function" && DeviceMotionEvent["requestPermission"]()["then"](function (_0x387cff) {
        _0x387cff === "granted" ? _0x4ec74b &= ~2 : _0xa52cdc("DeviceMotionEvent permission not granted");
      })["catch"](function (_0x4bd6c2) {
        _0xa52cdc(_0x4bd6c2), _0x4ec74b |= 2;
      }));
    }
    function _0x327e3e() {
      _0x15a9da == 0 && _0x5492fb == 0 && _0x26ec10 == 0 && _0x33598d == 0 && (_0x54dae8(2), window["addEventListener"]("devicemotion", _0x29304f));
    }
    function _0x2019cf() {
      var _0x446acb = 9.80665;
      _0x574fcf = /(iPhone|iPad|Macintosh)/i["test"](navigator["userAgent"]) ? 1 / _0x446acb : -1 / _0x446acb;
    }
    function _0x10ac7b(_0x2d2361, _0x2284ee) {
      _0x2019cf();
      if (typeof Accelerometer === "undefined") {
        _0x327e3e();
        if (_0x2d2361 != 0) _0x15a9da = _0x2d2361;
        return;
      }
      if (_0x2d2361 != 0) _0x15a9da = _0x2d2361;
      function _0x5eb09a(_0x1c7a89) {
        _0x35a404 = new Accelerometer({frequency: _0x1c7a89, referenceFrame: "device"}), _0x35a404["addEventListener"]("reading", _0x4ee809), _0x35a404["addEventListener"]("error", function (_0x2cf15d) {
          _0xa52cdc(_0x2cf15d["error"] ? _0x2cf15d["error"] : _0x2cf15d);
        }), _0x35a404["start"](), _0x4b2fdc = _0x1c7a89;
      }
      if (_0x35a404) _0x4b2fdc != _0x2284ee && (_0x35a404["stop"](), _0x35a404["removeEventListener"]("reading", _0x4ee809), _0x5eb09a(_0x2284ee)); else _0x5db16d != 0 ? _0x5db16d = _0x2284ee : (_0x5db16d = _0x2284ee, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x1fda92) {
        _0x1fda92["state"] === "granted" ? _0x5eb09a(_0x5db16d) : _0xa52cdc("No permission to use Accelerometer."), _0x5db16d = 0;
      }));
    }
    function _0x4ad9b5() {
      _0x15a9da == 0 && _0x5492fb == 0 && _0x26ec10 == 0 && _0x33598d == 0 && window["removeEventListener"]("devicemotion", _0x546ff3);
    }
    function _0x189d99() {
      if (_0x35a404) (typeof GravitySensor !== "undefined" || _0x26ec10 == 0) && (_0x35a404["stop"](), _0x35a404["removeEventListener"]("reading", _0x4ee809), _0x35a404 = null), _0x15a9da = 0, _0x4b2fdc = 0; else _0x15a9da != 0 && (_0x15a9da = 0, _0x4ad9b5());
    }
    var _0x2d8a17 = 0;
    function _0x40adcd(_0x477968) {
      if (!_0x2d8a17) try {
        (function () {
          _0x158716["call"](null, _0x477968);
        }());
      } catch (_0x48b150) {
        _0x2d8a17 = 1, console["error"]("Uncaught exception from main loop:"), console["error"](_0x48b150), console["error"]("Halting program.");
        if (_0xf3cdc["errorHandler"]) _0xf3cdc["errorHandler"](_0x48b150);
        throw _0x48b150;
      }
    }
    function _0x2ebf93(_0x3e03a2, _0x1ef860) {
      var _0x1e1c35 = "";
      for (var _0x1225ad = 0; _0x1225ad < _0x1ef860; _0x1225ad++) _0x1e1c35 += String["fromCharCode"](_0x3106f7[_0x3e03a2 + _0x1225ad]);
      _0xf3cdc["canvas"]["style"]["cursor"] = "url(data:image/cur;base64," + btoa(_0x1e1c35) + "),default";
    }
    function _0x54e822(_0x7773fb) {
      _0xf3cdc["canvas"]["style"]["cursor"] = _0x7773fb ? "default" : "none";
    }
    function _0x4f89da(_0x22e789) {
      if (typeof window["CSS"] !== "undefined" && typeof window["CSS"]["escape"] !== "undefined") return window["CSS"]["escape"](_0x22e789);
      return _0x22e789["replace"](/(#|\.|\+|\[|\]|\(|\)|\{|\})/g, "\\$1");
    }
    function _0x1b6a65() {
      var _0x5f593e = _0xf3cdc["canvas"] ? _0xf3cdc["canvas"]["id"] : "unity-canvas";
      return "#" + _0x4f89da(_0x5f593e);
    }
    function _0x10b89d(_0x45747d, _0x4f7c7f, _0x53806f, _0x5cb9d3) {
      var _0x1ddc9d = document["querySelector"](_0x1b6a65()), _0x3afce4 = _0x1ddc9d && _0x1ddc9d["getBoundingClientRect"]();
      _0x47859c[_0x53806f >> 2] = _0x45747d - (_0x3afce4 ? _0x3afce4["left"] : 0), _0x47859c[_0x5cb9d3 >> 2] = _0x4f7c7f - (_0x3afce4 ? _0x3afce4["top"] : 0);
    }
    function _0x3e343a(_0x9e821f) {
      var _0x37960f = _0x437c42(_0x9e821f) + 1, _0x15c8fc = _0x20b90f(_0x37960f);
      return _0x346537(_0x9e821f, _0x15c8fc, _0x37960f), _0x15c8fc;
    }
    function _0x41f31c() {
      var _0xe68344 = _0x1b6a65();
      return _0x41f31c["selector"] != _0xe68344 && (_0x54ce38(_0x41f31c["ptr"]), _0x41f31c["ptr"] = _0x3e343a(_0xe68344), _0x41f31c["selector"] = _0xe68344), _0x41f31c["ptr"];
    }
    function _0x144a41(_0x33687e) {
      var _0x47405c = _0x18a291(_0x33687e);
      try {
        eval(_0x47405c);
      } catch (_0x2118a1) {
        console["error"](_0x2118a1);
      }
    }
    function _0x1dfae7(_0x248c1a) {
      var _0xaafd2 = _0x18a291(_0x248c1a);
      window["open"](_0xaafd2, "_blank", "");
    }
    function _0x5c979d() {}
    function _0x19318b() {
      _0x4370ad["queuePersist"](_0xf3cdc["__unityIdbfsMount"]["mount"]), !window["warnedAboutManualFilesystemSyncGettingDeprecated"] && (window["warnedAboutManualFilesystemSyncGettingDeprecated"] = !![], !_0xf3cdc["autoSyncPersistentDataPath"] && console["warn"]("Manual synchronization of Unity Application.persistentDataPath via JS_FileSystem_Sync() is deprecated and will be later removed in a future Unity version. The persistent data directory will be automatically synchronized instead on file modification. Pass config.autoSyncPersistentDataPath = true; to configuration in createUnityInstance() to opt in to the new behavior."));
    }
    var _0x1ace04 = null;
    function _0x3e49ae() {
      return typeof GravitySensor !== "undefined" ? _0x1ace04 && _0x1ace04["activated"] : _0x26ec10 != 0;
    }
    function _0x5eeb2a() {
      if (_0x26ec10 != 0) _0x1bc0e9(_0x26ec10, _0x1ace04["x"] * _0x574fcf, _0x1ace04["y"] * _0x574fcf, _0x1ace04["z"] * _0x574fcf);
    }
    var _0x46539b = 0, _0x5f52cd = null;
    function _0x724ad1() {
      var _0x9e90d0 = {x: _0x5f52cd["x"] * _0x574fcf, y: _0x5f52cd["y"] * _0x574fcf, z: _0x5f52cd["z"] * _0x574fcf};
      if (_0x5492fb != 0) _0x1bc0e9(_0x5492fb, _0x9e90d0["x"], _0x9e90d0["y"], _0x9e90d0["z"]);
      if (_0x26ec10 != 0 && typeof GravitySensor === "undefined") {
        var _0x1b9b6b = _0x14286c(_0x3532e0, _0x9e90d0);
        _0x1bc0e9(_0x26ec10, _0x1b9b6b["x"], _0x1b9b6b["y"], _0x1b9b6b["z"]);
      }
    }
    var _0x51b1ad = 0, _0x349e29 = 0;
    function _0x356f59(_0x4edea4, _0x58d8db) {
      _0x2019cf();
      if (typeof LinearAccelerationSensor === "undefined") {
        _0x327e3e();
        if (_0x4edea4 != 0) _0x5492fb = _0x4edea4;
        return;
      }
      if (_0x4edea4 != 0) _0x5492fb = _0x4edea4;
      function _0x5c5dd3(_0x2ab259) {
        _0x5f52cd = new LinearAccelerationSensor({frequency: _0x2ab259, referenceFrame: "device"}), _0x5f52cd["addEventListener"]("reading", _0x724ad1), _0x5f52cd["addEventListener"]("error", function (_0x394d15) {
          _0xa52cdc(_0x394d15["error"] ? _0x394d15["error"] : _0x394d15);
        }), _0x5f52cd["start"](), _0x349e29 = _0x2ab259;
      }
      if (_0x5f52cd) _0x349e29 != _0x58d8db && (_0x5f52cd["stop"](), _0x5f52cd["removeEventListener"]("reading", _0x724ad1), _0x5c5dd3(_0x58d8db)); else _0x51b1ad != 0 ? _0x51b1ad = _0x58d8db : (_0x51b1ad = _0x58d8db, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x10e52c) {
        _0x10e52c["state"] === "granted" ? _0x5c5dd3(_0x51b1ad) : _0xa52cdc("No permission to use LinearAccelerationSensor."), _0x51b1ad = 0;
      }));
    }
    function _0x350f8e(_0x44932b, _0x12f148) {
      if (typeof GravitySensor === "undefined") {
        _0x10ac7b(0, Math["max"](_0x12f148, _0x4b2fdc)), _0x356f59(0, Math["max"](_0x12f148, _0x349e29)), _0x26ec10 = _0x44932b;
        return;
      }
      _0x2019cf(), _0x26ec10 = _0x44932b;
      function _0x4433a4(_0x39c05d) {
        _0x1ace04 = new GravitySensor({frequency: _0x39c05d, referenceFrame: "device"}), _0x1ace04["addEventListener"]("reading", _0x5eeb2a), _0x1ace04["addEventListener"]("error", function (_0x6d8118) {
          _0xa52cdc(_0x6d8118["error"] ? _0x6d8118["error"] : _0x6d8118);
        }), _0x1ace04["start"]();
      }
      if (_0x1ace04) _0x1ace04["stop"](), _0x1ace04["removeEventListener"]("reading", _0x5eeb2a), _0x4433a4(_0x12f148); else _0x46539b != 0 ? _0x46539b = _0x12f148 : (_0x46539b = _0x12f148, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x2ae25e) {
        _0x2ae25e["state"] === "granted" ? _0x4433a4(_0x46539b) : _0xa52cdc("No permission to use GravitySensor."), _0x46539b = 0;
      }));
    }
    function _0x53ba07() {
      if (_0x5f52cd) (typeof GravitySensor !== "undefined" || _0x26ec10 == 0) && (_0x5f52cd["stop"](), _0x5f52cd["removeEventListener"]("reading", _0x724ad1), _0x5f52cd = null), _0x5492fb = 0, _0x349e29 = 0; else _0x5492fb != 0 && (_0x5492fb = 0, _0x4ad9b5());
    }
    function _0xd01514() {
      _0x26ec10 = 0;
      if (typeof GravitySensor === "undefined") {
        if (_0x15a9da == 0) _0x189d99();
        if (_0x5492fb == 0) _0x53ba07();
        return;
      }
      _0x1ace04 && (_0x1ace04["stop"](), _0x1ace04["removeEventListener"]("reading", _0x5eeb2a), _0x1ace04 = null);
    }
    function _0x220e5f(_0x37c94d) {
      try {
        (function () {
          _0x158716["call"](null, _0x37c94d);
        }());
      } catch (_0x57c8cf) {
        console["warn"](_0x57c8cf);
      }
    }
    var _0x12c1d4 = null;
    function _0x2b8428() {
      return _0x12c1d4 && _0x12c1d4["activated"] || _0x33598d != 0;
    }
    function _0x3ebdbf() {
      if (_0x33598d != 0) _0x1bc0e9(_0x33598d, _0x12c1d4["x"], _0x12c1d4["y"], _0x12c1d4["z"]);
    }
    var _0x25680e = 0;
    function _0x22a353(_0xde74d8, _0x3a4b1d) {
      if (typeof Gyroscope === "undefined") {
        _0x327e3e(), _0x33598d = _0xde74d8;
        return;
      }
      _0x33598d = _0xde74d8;
      function _0x3953dd(_0x18b891) {
        _0x12c1d4 = new Gyroscope({frequency: _0x18b891, referenceFrame: "device"}), _0x12c1d4["addEventListener"]("reading", _0x3ebdbf), _0x12c1d4["addEventListener"]("error", function (_0x5282e7) {
          _0xa52cdc(_0x5282e7["error"] ? _0x5282e7["error"] : _0x5282e7);
        }), _0x12c1d4["start"]();
      }
      if (_0x12c1d4) _0x12c1d4["stop"](), _0x12c1d4["removeEventListener"]("reading", _0x3ebdbf), _0x3953dd(_0x3a4b1d); else _0x25680e != 0 ? _0x25680e = _0x3a4b1d : (_0x25680e = _0x3a4b1d, navigator["permissions"]["query"]({name: "gyroscope"})["then"](function (_0x3dd818) {
        _0x3dd818["state"] === "granted" ? _0x3953dd(_0x25680e) : _0xa52cdc("No permission to use Gyroscope."), _0x25680e = 0;
      }));
    }
    function _0x174046() {
      if (_0x12c1d4) _0x12c1d4["stop"](), _0x12c1d4["removeEventListener"]("reading", _0x3ebdbf), _0x12c1d4 = null, _0x33598d = 0; else _0x33598d != 0 && (_0x33598d = 0, _0x4ad9b5());
    }
    function _0x23c6ce() {
      const _0x382bda = function (_0xc040) {
        if (_0xc040["target"]["localName"] !== "canvas") _0x208bcd();
      };
      document["addEventListener"]("contextmenu", _0x382bda), _0xf3cdc["deinitializers"]["push"](function () {
        document["removeEventListener"]("contextmenu", _0x382bda);
      });
    }
    function _0x260f2e() {
      return _0x5f52cd && _0x5f52cd["activated"] || _0x5492fb != 0;
    }
    function _0x18fa9b(_0x2dd66b, _0x27cdaf) {
      var _0x248fa5 = _0x18a291(_0x2dd66b);
      if (typeof dump == "function") dump(_0x248fa5);
      switch (_0x27cdaf) {
        case 0:
        case 1:
        case 4:
          console["error"](_0x248fa5);
          return;
        case 2:
          console["warn"](_0x248fa5);
          return;
        case 3:
        case 5:
          console["log"](_0x248fa5);
          return;
        default:
          console["error"]("Unknown console message type!"), console["error"](_0x248fa5);
      }
    }
    function _0x3d0cf0(_0x4cfe65, _0x2fd2e9) {
      var _0x44e70f = _0x1e747e();
      if (_0x4cfe65) _0x346537(_0x44e70f, _0x4cfe65, _0x2fd2e9);
      return _0x437c42(_0x44e70f);
    }
    var _0x89ce64 = null, _0x64c72b = null, _0x3203cb = null, _0x13529c = ![];
    function _0x400e2a() {
      return _0x13529c;
    }
    function _0xa10b9b() {
      var _0xf94b7f = 0, _0x33f2dc = 1;
      if (!_0x3203cb) return _0x33f2dc;
      return _0xf94b7f;
    }
    function _0x3882b6(_0x164973, _0x514f9a) {
      var _0x3cdfb0 = _0x3203cb && _0x3203cb["input"] ? _0x3203cb["input"]["value"] : _0x64c72b ? _0x64c72b : "";
      if (_0x164973) _0x346537(_0x3cdfb0, _0x164973, _0x514f9a);
      return _0x437c42(_0x3cdfb0);
    }
    function _0x20e8c7(_0x36fee0, _0x4b3403) {
      if (!_0x3203cb) {
        _0x16bc78[_0x36fee0 >> 2] = 0, _0x16bc78[_0x4b3403 >> 2] = 0;
        return;
      }
      _0x16bc78[_0x36fee0 >> 2] = _0x3203cb["input"]["selectionStart"], _0x16bc78[_0x4b3403 >> 2] = _0x3203cb["input"]["selectionEnd"] - _0x3203cb["input"]["selectionStart"];
    }
    function _0x33fdd3(_0x472ec0) {
      if (_0x89ce64) return;
      _0x13529c = !![];
      function _0x42e117() {
        _0x3203cb && _0x3203cb["input"] && (_0x64c72b = _0x3203cb["input"]["value"], _0x3203cb["input"] = null, _0x3203cb["parentNode"] && _0x3203cb["parentNode"] && _0x3203cb["parentNode"]["removeChild"](_0x3203cb)), _0x3203cb = null, _0x89ce64 = null, setTimeout(function () {
          _0x13529c = ![];
        }, 100);
      }
      if (_0x472ec0) {
        var _0x517fe3 = 200;
        _0x89ce64 = setTimeout(_0x42e117, _0x517fe3);
      } else _0x42e117();
    }
    function _0x34554e(_0x18e553) {
      if (!_0x3203cb) return;
      _0x3203cb["input"]["maxLength"] = _0x18e553;
    }
    function _0x7a5c6f(_0x200665) {
      if (!_0x3203cb) return;
      _0x200665 = _0x18a291(_0x200665), _0x3203cb["input"]["value"] = _0x200665;
    }
    function _0x10df5a(_0x2027dd, _0x544ca4) {
      if (!_0x3203cb) return;
      _0x3203cb["input"]["type"] === "number" ? (_0x3203cb["input"]["type"] = "text", _0x3203cb["input"]["setSelectionRange"](_0x2027dd, _0x2027dd + _0x544ca4), _0x3203cb["input"]["type"] = "number") : _0x3203cb["input"]["setSelectionRange"](_0x2027dd, _0x2027dd + _0x544ca4);
    }
    function _0xa0f344(_0x1f659a, _0x100c53, _0x15db47, _0x47bfdf, _0x29003d, _0x221620, _0x193d13, _0x297743) {
      _0x89ce64 && (clearTimeout(_0x89ce64), _0x89ce64 = null);
      _0x1f659a = _0x18a291(_0x1f659a), _0x64c72b = _0x1f659a, _0x193d13 = _0x18a291(_0x193d13);
      var _0x1dac98 = document["body"], _0x1976e8 = !!_0x3203cb, _0x3b3463, _0x2f7449 = 2, _0x5b6c5b = 3, _0x58095f = 4, _0x234e53 = 5, _0x3b3b7 = 7;
      if (!_0x29003d) switch (_0x100c53) {
        case _0x3b3b7:
          _0x3b3463 = "email";
          break;
        case _0x5b6c5b:
          _0x3b3463 = "url";
          break;
        case _0x2f7449:
        case _0x58095f:
        case _0x234e53:
          _0x3b3463 = "number";
          break;
        default:
          _0x3b3463 = "text";
          break;
      } else _0x3b3463 = "password";
      if (_0x1976e8) {
        if (_0x3203cb["multiline"] != _0x47bfdf) {
          _0x33fdd3(![]);
          return;
        }
      }
      var _0x298084 = _0x3203cb || document["createElement"]("div");
      !_0x1976e8 && (_0x298084["style"] = "width:100%; position:fixed; bottom:0px; margin:0px; padding:0px; left:0px; border: 1px solid #000; border-radius: 5px; background-color:#fff; font-size:14pt;", _0x1dac98["appendChild"](_0x298084), _0x3203cb = _0x298084);
      var _0x36412d = _0x1976e8 ? _0x3203cb["input"] : document["createElement"](_0x47bfdf ? "textarea" : "input");
      _0x3203cb["multiline"] = _0x47bfdf, _0x3203cb["secure"] = _0x29003d, _0x3203cb["keyboardType"] = _0x100c53, _0x3203cb["inputType"] = _0x3b3463, _0x36412d["type"] = _0x3b3463, _0x36412d["style"] = "width:calc(100% - 85px); " + (_0x47bfdf ? "height:100px;" : "") + "vertical-align:top; border-radius: 5px; outline:none; cursor:default; resize:none; border:0px; padding:10px 0px 10px 10px;", _0x36412d["spellcheck"] = _0x15db47 ? !![] : ![], _0x36412d["maxLength"] = _0x297743 > 0 ? _0x297743 : 524288, _0x36412d["value"] = _0x1f659a, _0x36412d["placeholder"] = _0x193d13;
      !_0x1976e8 && (_0x298084["appendChild"](_0x36412d), _0x298084["input"] = _0x36412d);
      if (!_0x1976e8) {
        var _0x3dd9f5 = document["createElement"]("button");
        _0x3dd9f5["innerText"] = "OK", _0x3dd9f5["style"] = "border:0; position:absolute; left:calc(100% - 75px); top:0px; width:75px; height:100%; margin:0; padding:0; border-radius: 5px; background-color:#fff", _0x3dd9f5["addEventListener"]("touchend", function () {
          _0x33fdd3(!![]);
        }), _0x298084["appendChild"](_0x3dd9f5), _0x298084["okButton"] = _0x3dd9f5, _0x36412d["addEventListener"]("keyup", function (_0x3c9986) {
          if (_0x36412d["parentNode"]["multiline"]) return;
          (_0x3c9986["code"] == "Enter" || _0x3c9986["which"] == 13 || _0x3c9986["keyCode"] == 13) && _0x33fdd3(!![]);
        }), _0x36412d["addEventListener"]("blur", function (_0x4a716c) {
          _0x33fdd3(!![]), _0x4a716c["stopPropagation"](), _0x4a716c["preventDefault"]();
        }), _0x36412d["select"](), _0x36412d["focus"]();
      } else _0x36412d["select"]();
    }
    var _0x595569 = null, _0x1b877a = 0;
    function _0xbd2069() {
      return _0x595569 && _0x595569["activated"] || _0x1b877a != 0;
    }
    function _0x4649e6() {
      if (_0x1b877a != 0) _0x579466(_0x1b877a, _0x595569["quaternion"][0], _0x595569["quaternion"][1], _0x595569["quaternion"][2], _0x595569["quaternion"][3]);
    }
    var _0x484040 = 0;
    function _0x546ff3(_0x37e755) {
      if (_0x1b877a) {
        var _0x2f8a2c = Math["PI"] / 180, _0x1a71e3 = _0x37e755["beta"] * _0x2f8a2c, _0x1fc65d = _0x37e755["gamma"] * _0x2f8a2c, _0x318172 = _0x37e755["alpha"] * _0x2f8a2c, _0x520853 = Math["cos"](_0x1a71e3 / 2), _0x162631 = Math["sin"](_0x1a71e3 / 2), _0xf83a91 = Math["cos"](_0x1fc65d / 2), _0x120b76 = Math["sin"](_0x1fc65d / 2), _0x21714a = Math["cos"](_0x318172 / 2), _0x382e96 = Math["sin"](_0x318172 / 2), _0x1d0b36 = _0x162631 * _0xf83a91 * _0x21714a - _0x520853 * _0x120b76 * _0x382e96, _0x5caf99 = _0x520853 * _0x120b76 * _0x21714a + _0x162631 * _0xf83a91 * _0x382e96, _0x16027e = _0x520853 * _0xf83a91 * _0x382e96 + _0x162631 * _0x120b76 * _0x21714a, _0x5f0dba = _0x520853 * _0xf83a91 * _0x21714a - _0x162631 * _0x120b76 * _0x382e96;
        _0x579466(_0x1b877a, _0x1d0b36, _0x5caf99, _0x16027e, _0x5f0dba);
      }
    }
    function _0x4b3a26(_0x148b9d, _0x7c06d7) {
      if (typeof RelativeOrientationSensor === "undefined") {
        _0x1b877a == 0 && (_0x1b877a = _0x148b9d, _0x54dae8(1), window["addEventListener"]("deviceorientation", _0x546ff3));
        return;
      }
      _0x1b877a = _0x148b9d;
      function _0x3f1238(_0x493c0d) {
        _0x595569 = new RelativeOrientationSensor({frequency: _0x493c0d, referenceFrame: "device"}), _0x595569["addEventListener"]("reading", _0x4649e6), _0x595569["addEventListener"]("error", function (_0x281c13) {
          _0xa52cdc(_0x281c13["error"] ? _0x281c13["error"] : _0x281c13);
        }), _0x595569["start"]();
      }
      if (_0x595569) _0x595569["stop"](), _0x595569["removeEventListener"]("reading", _0x4649e6), _0x3f1238(_0x7c06d7); else _0x484040 != 0 ? _0x484040 = _0x7c06d7 : (_0x484040 = _0x7c06d7, Promise["all"]([navigator["permissions"]["query"]({name: "accelerometer"}), navigator["permissions"]["query"]({name: "gyroscope"})])["then"](function (_0x39e10b) {
        _0x39e10b["every"](function (_0x3a5812) {
          return _0x3a5812["state"] === "granted";
        }) ? _0x3f1238(_0x484040) : _0xa52cdc("No permissions to use RelativeOrientationSensor."), _0x484040 = 0;
      }));
    }
    function _0x47acbe() {
      if (_0x595569) _0x595569["stop"](), _0x595569["removeEventListener"]("reading", _0x4649e6), _0x595569 = null; else _0x1b877a != 0 && window["removeEventListener"]("deviceorientation", _0x546ff3);
      _0x1b877a = 0;
    }
    function _0x4322b5() {
      if (_0x4ec74b == 0) return;
      _0x54dae8(_0x4ec74b);
    }
    function _0x1674c1() {
      _0xf3cdc["QuitCleanup"]();
    }
    var _0x474cbd = 0;
    function _0x53cafd() {
      if (_0x474cbd) _0x37bd67(_0x474cbd, window["innerWidth"], window["innerHeight"], screen["orientation"] ? screen["orientation"]["angle"] : window["orientation"]);
    }
    function _0x2e66e4() {
      _0x474cbd = 0, window["removeEventListener"]("resize", _0x53cafd), screen["orientation"] && screen["orientation"]["removeEventListener"]("change", _0x53cafd);
    }
    function _0x316d2d(_0x12523b) {
      !_0x474cbd && (screen["orientation"] && screen["orientation"]["addEventListener"]("change", _0x53cafd), window["addEventListener"]("resize", _0x53cafd), _0x474cbd = _0x12523b, setTimeout(_0x53cafd, 0));
    }
    var _0x551def = -1, _0x4299d1 = -1, _0x537214 = -1;
    function _0x14a256(_0x3c6289) {
      if (!screen["orientation"] || !screen["orientation"]["lock"]) return;
      function _0x454e1e() {
        _0x4299d1 = _0x551def;
        var _0x404e30 = ["any", 0, "landscape", "portrait", "portrait-primary", "portrait-secondary", "landscape-primary", "landscape-secondary"], _0x4b30b6 = _0x404e30[_0x4299d1];
        screen["orientation"]["lock"](_0x4b30b6)["then"](function () {
          _0x551def != _0x4299d1 ? _0x537214 = setTimeout(_0x454e1e, 0) : _0x537214 = -1;
        })["catch"](function (_0x252cbf) {
          _0xa52cdc(_0x252cbf), _0x537214 = -1;
        });
      }
      _0x551def = _0x3c6289, _0x537214 == -1 && _0x3c6289 != _0x4299d1 && (_0x537214 = setTimeout(_0x454e1e, 0));
    }
    var _0x3e3fdb = {audioInstanceIdCounter: 0, audioInstances: {}, audioContext: null, audioWebEnabled: 0, audioCache: [], pendingAudioSources: {}, FAKEMOD_SAMPLERATE: 44100, audioContextSuspendedTime: 0, audioContextResumeOffset: 0, contextIsRunning: ![], soundsPendingContextResume: []};
    function _0x2677de(_0x6b89e) {
      _0x6b89e["estimatePlaybackPosition"] = function () {
        var _0x464e38 = (_0x3e3fdb["audioContext"]["currentTime"] - _0x6b89e["playbackStartTime"]) * _0x6b89e["playbackRate"]["value"];
        return _0x6b89e["loop"] && _0x464e38 >= _0x6b89e["loopStart"] && (_0x464e38 = (_0x464e38 - _0x6b89e["loopStart"]) % (_0x6b89e["loopEnd"] - _0x6b89e["loopStart"]) + _0x6b89e["loopStart"]), _0x464e38;
      }, _0x6b89e["setPitch"] = function (_0x5f180c) {
        var _0x2bb646 = _0x6b89e["estimatePlaybackPosition"]();
        _0x2bb646 >= 0 && (_0x6b89e["playbackStartTime"] = _0x3e3fdb["audioContext"]["currentTime"] - _0x2bb646 / _0x5f180c);
        if (_0x6b89e["playbackRate"]["value"] !== _0x5f180c) _0x6b89e["playbackRate"]["value"] = _0x5f180c;
      };
    }
    function _0x1b94de(_0x18b639, _0x4fba62) {
      var _0x333ddf = {buffer: _0x18b639, error: _0x4fba62};
      return _0x333ddf["release"] = function () {}, _0x333ddf["getLength"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get length of sound which is not loaded yet."), 0;
        return this["buffer"]["length"];
      }, _0x333ddf["getData"] = function (_0x1ec191, _0x4a1aae) {
        if (!this["buffer"]) return console["log"]("Trying to get data of sound which is not loaded."), 0;
        var _0x1c2b0e = _0x1ec191 >> 2, _0x5d5f10 = _0x2a94e1["subarray"](_0x1c2b0e, _0x1c2b0e + (_0x4a1aae >> 2)), _0x1a8b97 = Math["floor"]((_0x4a1aae >> 2) / this["buffer"]["numberOfChannels"]), _0x1eaa12 = Math["min"](this["buffer"]["length"], _0x1a8b97);
        for (var _0x2c0790 = 0; _0x2c0790 < this["buffer"]["numberOfChannels"]; _0x2c0790++) {
          var _0x40bc82 = this["buffer"]["getChannelData"](_0x2c0790)["subarray"](0, _0x1eaa12);
          _0x5d5f10["set"](_0x40bc82, _0x2c0790 * _0x1eaa12);
        }
        return _0x1eaa12 * this["buffer"]["numberOfChannels"] * 4;
      }, _0x333ddf["getNumberOfChannels"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get metadata of sound which is not loaded."), 0;
        return this["buffer"]["numberOfChannels"];
      }, _0x333ddf["getFrequency"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get metadata of sound which is not loaded."), 0;
        return this["buffer"]["sampleRate"];
      }, _0x333ddf["createSourceNode"] = function () {
        !this["buffer"] && console["log"]("Trying to play sound which is not loaded.");
        var _0x234bd4 = _0x3e3fdb["audioContext"]["createBufferSource"]();
        return _0x234bd4["buffer"] = this["buffer"], _0x2677de(_0x234bd4), _0x234bd4;
      }, _0x333ddf;
    }
    function _0x37fcb0(_0x35a52b, _0xd399d9) {
      var _0x4d2d38 = {callback: _0x35a52b, userData: _0xd399d9, source: null, gain: _0x3e3fdb["audioContext"]["createGain"](), panner: _0x3e3fdb["audioContext"]["createPanner"](), spatialBlendDryGain: _0x3e3fdb["audioContext"]["createGain"](), spatialBlendWetGain: _0x3e3fdb["audioContext"]["createGain"](), spatialBlendLevel: 0, loop: ![], loopStart: 0, loopEnd: 0, pitch: 1};
      return _0x4d2d38["panner"]["rolloffFactor"] = 0, _0x4d2d38["release"] = function () {
        this["disconnectSource"](), this["gain"]["disconnect"](), this["panner"]["disconnect"]();
      }, _0x4d2d38["playSoundClip"] = function (_0xdcdc7e, _0x1f9c3b, _0x93b3c) {
        try {
          var _0x2cfd96 = this;
          this["source"] = _0xdcdc7e["createSourceNode"](), this["configurePanningNodes"](), this["setSpatialBlendLevel"](this["spatialBlendLevel"]), this["source"]["onended"] = function () {
            _0x2cfd96["source"]["isStopped"] = !![], _0x2cfd96["disconnectSource"](), _0x2cfd96["callback"] && _0x4cdf10("vi", _0x2cfd96["callback"], [_0x2cfd96["userData"]]);
          }, this["source"]["loop"] = this["loop"], this["source"]["loopStart"] = this["loopStart"], this["source"]["loopEnd"] = this["loopEnd"], this["source"]["start"](_0x1f9c3b, _0x93b3c), this["source"]["playbackStartTime"] = _0x1f9c3b - _0x93b3c / this["source"]["playbackRate"]["value"], this["source"]["setPitch"](this["pitch"]);
        } catch (_0x145b68) {
          console["error"]("Channel.playSoundClip error. Exception: " + _0x145b68);
        }
      }, _0x4d2d38["stop"] = function (_0x5ba7a4) {
        if (!this["source"]) return;
        try {
          _0x4d2d38["source"]["stop"](_0x3e3fdb["audioContext"]["currentTime"] + _0x5ba7a4);
        } catch (_0x4ba04e) {}
        _0x5ba7a4 == 0 && this["disconnectSource"]();
      }, _0x4d2d38["isPaused"] = function () {
        if (!this["source"]) return !![];
        if (this["source"]["isPausedMockNode"]) return !![];
        if (this["source"]["mediaElement"]) return this["source"]["mediaElement"]["paused"] || this["source"]["pauseRequested"];
        return ![];
      }, _0x4d2d38["pause"] = function () {
        if (!this["source"] || this["source"]["isPausedMockNode"]) return;
        if (this["source"]["mediaElement"]) {
          this["source"]["_pauseMediaElement"]();
          return;
        }
        var _0x45adfa = {isPausedMockNode: !![], buffer: this["source"]["buffer"], loop: this["source"]["loop"], loopStart: this["source"]["loopStart"], loopEnd: this["source"]["loopEnd"], playbackRate: this["source"]["playbackRate"]["value"], scheduledStopTime: undefined, playbackPausedAtPosition: this["source"]["estimatePlaybackPosition"](), setPitch: function (_0x8b6f7b) {
          this["playbackRate"] = _0x8b6f7b;
        }, stop: function (_0x1b4ea3) {
          this["scheduledStopTime"] = _0x1b4ea3;
        }};
        this["stop"](0), this["disconnectSource"](), this["source"] = _0x45adfa;
      }, _0x4d2d38["resume"] = function (_0x11451e = 0) {
        if (this["source"] && this["source"]["mediaElement"]) {
          this["source"]["start"](undefined, this["source"]["currentTime"]);
          return;
        }
        if (!this["source"] || !this["source"]["isPausedMockNode"]) return;
        var _0x5d8a21 = this["source"], _0x146f59 = _0x3e3fdb["audioContext"]["currentTime"];
        if (_0x5d8a21["playbackPausedAtPosition"] < 0) _0x146f59 -= _0x5d8a21["playbackPausedAtPosition"];
        var _0xae17a7 = _0x1b94de(_0x5d8a21["buffer"], ![]);
        this["playSoundClip"](_0xae17a7, _0x146f59, Math["max"](0, _0x5d8a21["playbackPausedAtPosition"]) + _0x11451e), this["source"]["loop"] = _0x5d8a21["loop"], this["source"]["loopStart"] = _0x5d8a21["loopStart"], this["source"]["loopEnd"] = _0x5d8a21["loopEnd"], this["source"]["setPitch"](_0x5d8a21["playbackRate"]);
        if (typeof _0x5d8a21["scheduledStopTime"] !== "undefined") {
          var _0x174622 = Math["max"](_0x5d8a21["scheduledStopTime"] - _0x3e3fdb["audioContext"]["currentTime"], 0);
          this["stop"](_0x174622);
        }
      }, _0x4d2d38["setLoop"] = function (_0x21bf67) {
        this["loop"] = _0x21bf67;
        if (!this["source"] || this["source"]["loop"] == _0x21bf67) return;
        this["source"]["loop"] = _0x21bf67;
      }, _0x4d2d38["setLoopPoints"] = function (_0x4e419f, _0x550efb) {
        this["loopStart"] = _0x4e419f, this["loopEnd"] = _0x550efb;
        if (!this["source"]) return;
        this["source"]["loopStart"] !== _0x4e419f && (this["source"]["loopStart"] = _0x4e419f), this["source"]["loopEnd"] !== _0x550efb && (this["source"]["loopEnd"] = _0x550efb);
      }, _0x4d2d38["set3D"] = function (_0x5c10cd) {
        this["spatialBlendLevel"] != _0x5c10cd && this["setSpatialBlendLevel"](_0x5c10cd);
      }, _0x4d2d38["setPitch"] = function (_0x5010c2) {
        this["pitch"] = _0x5010c2;
        if (!this["source"]) return;
        this["source"]["setPitch"](_0x5010c2);
      }, _0x4d2d38["setVolume"] = function (_0x3cf0ea) {
        if (this["gain"]["gain"]["value"] == _0x3cf0ea) return;
        this["gain"]["gain"]["value"] = _0x3cf0ea;
      }, _0x4d2d38["setPosition"] = function (_0x3f5819, _0x205bd2, _0x2055ae) {
        var _0x44545b = this["panner"];
        if (_0x44545b["positionX"]) {
          if (_0x44545b["positionX"]["value"] !== _0x3f5819) _0x44545b["positionX"]["value"] = _0x3f5819;
          if (_0x44545b["positionY"]["value"] !== _0x205bd2) _0x44545b["positionY"]["value"] = _0x205bd2;
          if (_0x44545b["positionZ"]["value"] !== _0x2055ae) _0x44545b["positionZ"]["value"] = _0x2055ae;
        } else (_0x44545b["_x"] !== _0x3f5819 || _0x44545b["_y"] !== _0x205bd2 || _0x44545b["_z"] !== _0x2055ae) && (_0x44545b["setPosition"](_0x3f5819, _0x205bd2, _0x2055ae), _0x44545b["_x"] = _0x3f5819, _0x44545b["_y"] = _0x205bd2, _0x44545b["_z"] = _0x2055ae);
      }, _0x4d2d38["disconnectSource"] = function () {
        if (!this["source"] || this["source"]["isPausedMockNode"]) return;
        this["source"]["mediaElement"] && this["source"]["_pauseMediaElement"](), this["source"]["onended"] = null, this["source"]["disconnect"](), delete this["source"];
      }, _0x4d2d38["setSpatialBlendLevel"] = function (_0x45efcd) {
        var _0x414009 = this["source"] && !this["source"]["isPausedMockNode"], _0x30edae = this["spatialBlendLevel"] > 0 && _0x45efcd == 0 || this["spatialBlendLevel"] == 0 && _0x45efcd > 0, _0x1ea9cf = _0x414009 && _0x30edae;
        this["spatialBlendWetGain"]["gain"]["value"] = _0x45efcd, this["spatialBlendDryGain"]["gain"]["value"] = 1 - _0x45efcd, this["spatialBlendLevel"] = _0x45efcd;
        if (_0x1ea9cf) this["configurePanningNodes"]();
      }, _0x4d2d38["configurePanningNodes"] = function () {
        if (!this["source"]) return;
        this["source"]["disconnect"](), this["spatialBlendDryGain"]["disconnect"](), this["spatialBlendWetGain"]["disconnect"](), this["panner"]["disconnect"](), this["gain"]["disconnect"](), this["spatialBlendLevel"] > 0 ? (this["source"]["connect"](this["spatialBlendDryGain"]), this["spatialBlendDryGain"]["connect"](this["gain"]), this["source"]["connect"](this["spatialBlendWetGain"]), this["spatialBlendWetGain"]["connect"](this["panner"]), this["panner"]["connect"](this["gain"])) : this["source"]["connect"](this["gain"]), this["gain"]["connect"](_0x3e3fdb["audioContext"]["destination"]);
      }, _0x4d2d38["isStopped"] = function () {
        if (!this["source"]) return !![];
        if (this["source"]["mediaElement"]) return this["source"]["isStopped"];
        return ![];
      }, _0x4d2d38;
    }
    function _0x1adb8b(_0x1cd7c6, _0x48c523) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      return _0x3e3fdb["audioInstances"][++_0x3e3fdb["audioInstanceIdCounter"]] = _0x37fcb0(_0x1cd7c6, _0x48c523), _0x3e3fdb["audioInstanceIdCounter"];
    }
    function _0x5a8f58(_0x161640) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return _0x3e3fdb["FAKEMOD_SAMPLERATE"];
      var _0x4d44fa = _0x3e3fdb["audioInstances"][_0x161640];
      if (!_0x4d44fa) return _0x3e3fdb["FAKEMOD_SAMPLERATE"];
      var _0x52a9a8 = _0x4d44fa["buffer"] ? _0x4d44fa["buffer"] : _0x4d44fa["source"] ? _0x4d44fa["source"]["buffer"] : 0;
      if (!_0x52a9a8) return _0x3e3fdb["FAKEMOD_SAMPLERATE"];
      return _0x52a9a8["sampleRate"];
    }
    function _0x2b3d26() {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return _0x3e3fdb["FAKEMOD_SAMPLERATE"];
      return _0x3e3fdb["audioContext"]["sampleRate"];
    }
    function _0x2552bf(_0x5ef579) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return 0;
      var _0x563434 = _0x3e3fdb["audioInstances"][_0x5ef579];
      if (!_0x563434) return 0;
      return _0x563434["getLength"]();
    }
    function _0x179700(_0x2690d5) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return 2;
      var _0x259707 = _0x3e3fdb["audioInstances"][_0x2690d5];
      if (_0x259707["error"]) return 2;
      if (_0x259707["buffer"] || _0x259707["url"]) return 0;
      return 1;
    }
    function _0x36ea6d() {
      try {
        window["AudioContext"] = window["AudioContext"] || window["webkitAudioContext"], _0x3e3fdb["audioContext"] = new AudioContext, _0x3e3fdb["audioContextSuspendedTime"] = _0x5520e6(), _0x3e3fdb["audioContextResumeOffset"] = 0, _0x3e3fdb["audioContext"]["onstatechange"] = () => {
          var _0x82ea61 = _0x3e3fdb["audioContext"]["state"];
          if (_0x82ea61 === "running") {
            _0x3e3fdb["contextIsRunning"] = !![];
            var _0x397633 = _0x5520e6();
            _0x3e3fdb["audioContextResumeOffset"] = _0x397633 - _0x3e3fdb["audioContextSuspendedTime"], console["log"]("Audio context resumed after " + _0x3e3fdb["audioContextResumeOffset"]["toFixed"](3) + " seconds.");
            var _0x2b6c7b = _0x3e3fdb["soundsPendingContextResume"]["pop"]();
            while (_0x2b6c7b !== undefined) {
              if (_0x2b6c7b["channel"]["source"]) _0x2b6c7b["channel"]["resume"](_0x2b6c7b["offset"] + _0x3e3fdb["audioContextResumeOffset"]); else {
                var _0x4a1ed2 = 0;
                if (_0x397633 > _0x2b6c7b["startTime"]) _0x4a1ed2 = _0x397633 - _0x2b6c7b["startTime"];
                _0x2b6c7b["channel"]["playSoundClip"](_0x2b6c7b["clip"], _0x2b6c7b["startTime"], _0x2b6c7b["offset"] + _0x4a1ed2);
              }
              _0x2b6c7b = _0x3e3fdb["soundsPendingContextResume"]["pop"]();
            }
          } else _0x3e3fdb["contextIsRunning"] = ![], console["log"]("Audio context suspended."), _0x3e3fdb["audioContextSuspendedTime"] = _0x5520e6(), Object["values"](_0x3e3fdb["audioInstances"])["forEach"](_0x3b9477 => {
            _0x3b9477["source"] != null && (!_0x3b9477["isPaused"]() && (_0x3b9477["pause"](), _0x3e3fdb["soundsPendingContextResume"]["push"]({channel: _0x3b9477, clip: null, startTime: null, offset: _0x3b9477["source"]["playbackPausedAtPosition"]})));
          });
        };
        var _0x52f26d = function () {
          if (_0x3e3fdb["audioContext"]["state"] === "suspended") _0x3e3fdb["audioContext"]["resume"]()["catch"](function (_0x35be20) {
            console["warn"]("Could not resume audio context. Exception: " + _0x35be20);
          }); else _0xf3cdc["clearInterval"](_0xe226d2);
        }, _0xe226d2 = _0xf3cdc["setInterval"](_0x52f26d, 400);
        _0x3e3fdb["audioWebEnabled"] = 1;
        var _0x5a7327 = function () {
          try {
            _0x3e3fdb["audioContext"]["state"] !== "running" && _0x3e3fdb["audioContext"]["state"] !== "closed" && _0x3e3fdb["audioContext"]["resume"]()["catch"](function (_0x984558) {
              console["warn"]("Could not resume audio context. Exception: " + _0x984558);
            });
            var _0x2e7a0f = 20;
            while (_0x3e3fdb["audioCache"]["length"] < _0x2e7a0f) {
              var _0x51f353 = new Audio;
              _0x51f353["autoplay"] = ![], _0x3e3fdb["audioCache"]["push"](_0x51f353);
            }
          } catch (_0x3a00c0) {}
        };
        window["addEventListener"]("mousedown", _0x5a7327), window["addEventListener"]("touchstart", _0x5a7327), _0xf3cdc["deinitializers"]["push"](function () {
          window["removeEventListener"]("mousedown", _0x5a7327), window["removeEventListener"]("touchstart", _0x5a7327);
        });
      } catch (_0x2f903c) {
        alert("Web Audio API is not supported in this browser");
      }
    }
    function _0x58c17f(_0xcfed19) {
      var _0x32e677 = _0x1b94de(null, ![]);
      return _0x3e3fdb["audioContext"]["decodeAudioData"](_0xcfed19, function (_0x334015) {
        _0x32e677["buffer"] = _0x334015;
      }, function (_0x12acea) {
        _0x32e677["error"] = !![], console["log"]("Decode error: " + _0x12acea);
      }), _0x32e677;
    }
    function _0x38de13(_0x73c4f6) {
      switch (_0x73c4f6) {
        case 13:
          return "audio/mpeg";
        case 20:
          return "audio/wav";
        default:
          return "audio/mp4";
      }
    }
    function _0x1169dd(_0x35899f, _0x2eb5a9) {
      var _0x4003a5 = _0x38de13(_0x2eb5a9), _0x18f3cb = new Blob([_0x35899f], {type: _0x4003a5}), _0x4a7a2a = {url: URL["createObjectURL"](_0x18f3cb), error: ![], mediaElement: new Audio};
      return _0x4a7a2a["mediaElement"]["preload"] = "metadata", _0x4a7a2a["mediaElement"]["src"] = _0x4a7a2a["url"], _0x4a7a2a["release"] = function () {
        if (!this["mediaElement"]) return;
        this["mediaElement"]["src"] = "", URL["revokeObjectURL"](this["url"]), delete this["mediaElement"], delete this["url"];
      }, _0x4a7a2a["getLength"] = function () {
        return this["mediaElement"]["duration"] * 44100;
      }, _0x4a7a2a["getData"] = function (_0x433c14, _0x1ab76d) {
        return console["warn"]("getData() is not supported for compressed sound."), 0;
      }, _0x4a7a2a["getNumberOfChannels"] = function () {
        return console["warn"]("getNumberOfChannels() is not supported for compressed sound."), 0;
      }, _0x4a7a2a["getFrequency"] = function () {
        return console["warn"]("getFrequency() is not supported for compressed sound."), 0;
      }, _0x4a7a2a["createSourceNode"] = function () {
        var _0x5c3fe0 = this, _0x25f6e7 = _0x3e3fdb["audioCache"]["length"] ? _0x3e3fdb["audioCache"]["pop"]() : new Audio;
        _0x25f6e7["preload"] = "metadata", _0x25f6e7["src"] = this["url"];
        var _0x3f7dc8 = _0x3e3fdb["audioContext"]["createMediaElementSource"](_0x25f6e7);
        return Object["defineProperty"](_0x3f7dc8, "loop", {get: function () {
          return _0x3f7dc8["mediaElement"]["loop"];
        }, set: function (_0x187f24) {
          if (_0x3f7dc8["mediaElement"]["loop"] !== _0x187f24) _0x3f7dc8["mediaElement"]["loop"] = _0x187f24;
        }}), _0x3f7dc8["playbackRate"] = {}, Object["defineProperty"](_0x3f7dc8["playbackRate"], "value", {get: function () {
          return _0x3f7dc8["mediaElement"]["playbackRate"];
        }, set: function (_0x352513) {
          if (_0x3f7dc8["mediaElement"]["playbackRate"] !== _0x352513) _0x3f7dc8["mediaElement"]["playbackRate"] = _0x352513;
        }}), Object["defineProperty"](_0x3f7dc8, "currentTime", {get: function () {
          return _0x3f7dc8["mediaElement"]["currentTime"];
        }, set: function (_0x2fb06) {
          if (_0x3f7dc8["mediaElement"]["currentTime"] !== _0x2fb06) _0x3f7dc8["mediaElement"]["currentTime"] = _0x2fb06;
        }}), Object["defineProperty"](_0x3f7dc8, "mute", {get: function () {
          return _0x3f7dc8["mediaElement"]["mute"];
        }, set: function (_0x3de3a9) {
          if (_0x3f7dc8["mediaElement"]["mute"] !== _0x3de3a9) _0x3f7dc8["mediaElement"]["mute"] = _0x3de3a9;
        }}), Object["defineProperty"](_0x3f7dc8, "onended", {get: function () {
          return _0x3f7dc8["mediaElement"]["onended"];
        }, set: function (_0x291f88) {
          _0x3f7dc8["mediaElement"]["onended"] = _0x291f88;
        }}), _0x3f7dc8["playPromise"] = null, _0x3f7dc8["playTimeout"] = null, _0x3f7dc8["pauseRequested"] = ![], _0x3f7dc8["isStopped"] = ![], _0x3f7dc8["_pauseMediaElement"] = function () {
          _0x3f7dc8["playPromise"] || _0x3f7dc8["playTimeout"] ? _0x3f7dc8["pauseRequested"] = !![] : _0x3f7dc8["mediaElement"]["pause"]();
        }, _0x3f7dc8["_startPlayback"] = function (_0x94553d) {
          if (_0x3f7dc8["playPromise"] || _0x3f7dc8["playTimeout"]) {
            _0x3f7dc8["mediaElement"]["currentTime"] = _0x94553d, _0x3f7dc8["pauseRequested"] = ![];
            return;
          }
          _0x3f7dc8["mediaElement"]["currentTime"] = _0x94553d, _0x3f7dc8["playPromise"] = _0x3f7dc8["mediaElement"]["play"](), _0x3f7dc8["playPromise"] && _0x3f7dc8["playPromise"]["then"](function () {
            _0x3f7dc8["pauseRequested"] && (_0x3f7dc8["mediaElement"]["pause"](), _0x3f7dc8["pauseRequested"] = ![]), _0x3f7dc8["playPromise"] = null;
          })["catch"](function (_0x5f3b92) {
            _0x3f7dc8["playPromise"] = null;
            if (_0x5f3b92["name"] !== "NotAllowedError") throw _0x5f3b92;
          });
        }, _0x3f7dc8["start"] = function (_0x2ce826, _0x208caa) {
          typeof _0x2ce826 === "undefined" && (_0x2ce826 = _0x3e3fdb["audioContext"]["currentTime"]);
          typeof _0x208caa === "undefined" && (_0x208caa = 0);
          var _0x11b2c2 = 4, _0x304319 = (_0x2ce826 - _0x3e3fdb["audioContext"]["currentTime"]) * 1e3;
          _0x304319 > _0x11b2c2 ? _0x3f7dc8["playTimeout"] = setTimeout(function () {
            _0x3f7dc8["playTimeout"] = null, _0x3f7dc8["_startPlayback"](_0x208caa);
          }, _0x304319) : _0x3f7dc8["_startPlayback"](_0x208caa);
        }, _0x3f7dc8["stop"] = function (_0x277505) {
          typeof _0x277505 === "undefined" && (_0x277505 = _0x3e3fdb["audioContext"]["currentTime"]);
          var _0x470e0d = 4, _0x59fc1f = (_0x277505 - _0x3e3fdb["audioContext"]["currentTime"]) * 1e3;
          _0x59fc1f > _0x470e0d ? setTimeout(function () {
            _0x3f7dc8["_pauseMediaElement"](), _0x3f7dc8["isStopped"] = !![];
          }, _0x59fc1f) : (_0x3f7dc8["_pauseMediaElement"](), _0x3f7dc8["isStopped"] = !![]);
        }, _0x2677de(_0x3f7dc8), _0x3f7dc8;
      }, _0x4a7a2a;
    }
    function _0x504e90(_0x1c7c4c, _0x486f5a, _0x46cb3b, _0x16a38b) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return 0;
      var _0x51b4e4 = _0x3106f7["buffer"]["slice"](_0x1c7c4c, _0x1c7c4c + _0x486f5a);
      if (_0x486f5a < 131072) _0x46cb3b = 1;
      var _0xb63508;
      return _0x46cb3b ? _0xb63508 = _0x58c17f(_0x51b4e4) : _0xb63508 = _0x1169dd(_0x51b4e4, _0x16a38b), _0x3e3fdb["audioInstances"][++_0x3e3fdb["audioInstanceIdCounter"]] = _0xb63508, _0x3e3fdb["audioInstanceIdCounter"];
    }
    function _0x5e27ad(_0x2ec13e, _0x2d7110, _0xe97f1f, _0x49dd96) {
      var _0x531d2f = _0x3e3fdb["audioContext"]["createBuffer"](_0x2ec13e, _0x2d7110, _0xe97f1f);
      for (var _0x1c296d = 0; _0x1c296d < _0x2ec13e; _0x1c296d++) {
        var _0x311095 = (_0x49dd96 >> 2) + _0x2d7110 * _0x1c296d, _0x1d6a7e = _0x531d2f["copyToChannel"] || function (_0x3d1391, _0x585a49, _0x482596) {
          var _0x4481b1 = _0x3d1391["subarray"](0, Math["min"](_0x3d1391["length"], this["length"] - (_0x482596 | 0)));
          this["getChannelData"](_0x585a49 | 0)["set"](_0x4481b1, _0x482596 | 0);
        };
        _0x1d6a7e["apply"](_0x531d2f, [_0x2a94e1["subarray"](_0x311095, _0x311095 + _0x2d7110), _0x1c296d, 0]);
      }
      return _0x1b94de(_0x531d2f, ![]);
    }
    function _0x479105(_0x14d207, _0x31c633, _0x26228f, _0x56b494) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return 0;
      var _0x282e34 = _0x5e27ad(_0x14d207, _0x31c633, _0x26228f, _0x56b494);
      return _0x3e3fdb["audioInstances"][++_0x3e3fdb["audioInstanceIdCounter"]] = _0x282e34, _0x3e3fdb["audioInstanceIdCounter"];
    }
    function _0x471277(_0x5a9d6a, _0x334866, _0x4b74e5, _0x3e2e20) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      _0x53be8d(_0x334866, 0);
      var _0x36ab29 = _0x3e3fdb["audioInstances"][_0x5a9d6a], _0x3da467 = _0x3e3fdb["audioInstances"][_0x334866];
      if (!_0x36ab29) {
        console["log"]("Trying to play sound which is not loaded.");
        return;
      }
      try {
        _0x3e3fdb["contextIsRunning"] ? _0x3da467["playSoundClip"](_0x36ab29, _0x3e3fdb["audioContext"]["currentTime"] + _0x3e2e20, _0x4b74e5) : _0x3e3fdb["soundsPendingContextResume"]["push"]({channel: _0x3da467, clip: _0x36ab29, startTime: _0x3e3fdb["audioContext"]["currentTime"] + _0x3e2e20, offset: _0x4b74e5});
      } catch (_0x543628) {
        console["error"]("playSoundClip error. Exception: " + _0x543628);
      }
    }
    function _0x644989(_0xe4e632) {
      var _0x5928a3 = _0x3e3fdb["audioInstances"][_0xe4e632];
      _0x5928a3 && _0x5928a3["release"](), delete _0x3e3fdb["audioInstances"][_0xe4e632];
    }
    function _0x5a8677() {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      if (_0x3e3fdb["audioContext"]["state"] === "suspended") _0x3e3fdb["audioContext"]["resume"]()["catch"](function (_0x2ee86c) {
        console["warn"]("Could not resume audio context. Exception: " + _0x2ee86c);
      });
    }
    function _0xcd3291(_0x3f0199, _0x4a77d8) {
      var _0x3b6a23 = _0x3e3fdb["audioInstances"][_0x3f0199];
      _0x3b6a23["set3D"](_0x4a77d8);
    }
    function _0x52b805(_0x2aeac9, _0x389735, _0x586cd2, _0x33a6ef, _0x13a7eb, _0xbe2e15) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      _0x2aeac9 = -_0x2aeac9, _0x389735 = -_0x389735, _0x586cd2 = -_0x586cd2;
      var _0x3728fe = _0x3e3fdb["audioContext"]["listener"];
      if (_0x3728fe["forwardX"]) {
        if (_0x3728fe["forwardX"]["value"] !== _0x2aeac9) _0x3728fe["forwardX"]["value"] = _0x2aeac9;
        if (_0x3728fe["forwardY"]["value"] !== _0x389735) _0x3728fe["forwardY"]["value"] = _0x389735;
        if (_0x3728fe["forwardZ"]["value"] !== _0x586cd2) _0x3728fe["forwardZ"]["value"] = _0x586cd2;
        if (_0x3728fe["upX"]["value"] !== _0x33a6ef) _0x3728fe["upX"]["value"] = _0x33a6ef;
        if (_0x3728fe["upY"]["value"] !== _0x13a7eb) _0x3728fe["upY"]["value"] = _0x13a7eb;
        if (_0x3728fe["upZ"]["value"] !== _0xbe2e15) _0x3728fe["upZ"]["value"] = _0xbe2e15;
      } else (_0x3728fe["_forwardX"] !== _0x2aeac9 || _0x3728fe["_forwardY"] !== _0x389735 || _0x3728fe["_forwardZ"] !== _0x586cd2 || _0x3728fe["_upX"] !== _0x33a6ef || _0x3728fe["_upY"] !== _0x13a7eb || _0x3728fe["_upZ"] !== _0xbe2e15) && (_0x3728fe["setOrientation"](_0x2aeac9, _0x389735, _0x586cd2, _0x33a6ef, _0x13a7eb, _0xbe2e15), _0x3728fe["_forwardX"] = _0x2aeac9, _0x3728fe["_forwardY"] = _0x389735, _0x3728fe["_forwardZ"] = _0x586cd2, _0x3728fe["_upX"] = _0x33a6ef, _0x3728fe["_upY"] = _0x13a7eb, _0x3728fe["_upZ"] = _0xbe2e15);
    }
    function _0x213197(_0x51133d, _0x38499d, _0x2a31c9) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x2bbf09 = _0x3e3fdb["audioContext"]["listener"];
      if (_0x2bbf09["positionX"]) {
        if (_0x2bbf09["positionX"]["value"] !== _0x51133d) _0x2bbf09["positionX"]["value"] = _0x51133d;
        if (_0x2bbf09["positionY"]["value"] !== _0x38499d) _0x2bbf09["positionY"]["value"] = _0x38499d;
        if (_0x2bbf09["positionZ"]["value"] !== _0x2a31c9) _0x2bbf09["positionZ"]["value"] = _0x2a31c9;
      } else (_0x2bbf09["_positionX"] !== _0x51133d || _0x2bbf09["_positionY"] !== _0x38499d || _0x2bbf09["_positionZ"] !== _0x2a31c9) && (_0x2bbf09["setPosition"](_0x51133d, _0x38499d, _0x2a31c9), _0x2bbf09["_positionX"] = _0x51133d, _0x2bbf09["_positionY"] = _0x38499d, _0x2bbf09["_positionZ"] = _0x2a31c9);
    }
    function _0x25adf9(_0x29863e, _0x117a53) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x3f4790 = _0x3e3fdb["audioInstances"][_0x29863e];
      _0x3f4790["setLoop"](_0x117a53);
    }
    function _0x166d26(_0x3316c1, _0xb0ebb8, _0x15f9ee) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x184632 = _0x3e3fdb["audioInstances"][_0x3316c1];
      _0x184632["setLoopPoints"](_0xb0ebb8, _0x15f9ee);
    }
    function _0x561377(_0x5605b1, _0x4a4b41) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x381490 = _0x3e3fdb["audioInstances"][_0x5605b1];
      if (_0x4a4b41 != _0x381490["isPaused"]()) {
        if (_0x4a4b41) _0x381490["pause"](); else _0x381490["resume"]();
      }
    }
    function _0x145665(_0x29b619, _0x3c3b16) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      try {
        var _0x2d23bc = _0x3e3fdb["audioInstances"][_0x29b619];
        _0x2d23bc["setPitch"](_0x3c3b16);
      } catch (_0x2b50e8) {
        console["error"]("JS_Sound_SetPitch(channel=" + _0x29b619 + ", pitch=" + _0x3c3b16 + ") threw an exception: " + _0x2b50e8);
      }
    }
    function _0x13d980(_0x34e079, _0x4ed79e, _0x54a7ab, _0x2f8d60) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x4957af = _0x3e3fdb["audioInstances"][_0x34e079];
      _0x4957af["setPosition"](_0x4ed79e, _0x54a7ab, _0x2f8d60);
    }
    function _0x7f09f4(_0x19394f, _0x3fe4ba) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      try {
        var _0x45124e = _0x3e3fdb["audioInstances"][_0x19394f];
        _0x45124e["setVolume"](_0x3fe4ba);
      } catch (_0x3d56d1) {
        console["error"]("JS_Sound_SetVolume(channel=" + _0x19394f + ", volume=" + _0x3fe4ba + ") threw an exception: " + _0x3d56d1);
      }
    }
    function _0x53be8d(_0x3f1948, _0x1ad49b) {
      if (_0x3e3fdb["audioWebEnabled"] == 0) return;
      var _0x29a477 = _0x3e3fdb["audioInstances"][_0x3f1948];
      _0x29a477["stop"](_0x1ad49b);
    }
    function _0x5de589(_0x4536cf, _0xdb1a6a) {
      var _0x5621dc = _0xf3cdc["SystemInfo"]["browser"];
      if (_0x4536cf) _0x346537(_0x5621dc, _0x4536cf, _0xdb1a6a);
      return _0x437c42(_0x5621dc);
    }
    function _0x2fc77a(_0x438154, _0x5cdbea) {
      var _0x129944 = _0xf3cdc["SystemInfo"]["browserVersion"];
      if (_0x438154) _0x346537(_0x129944, _0x438154, _0x5cdbea);
      return _0x437c42(_0x129944);
    }
    function _0x5a8008(_0x305a1e, _0x15cc19, _0x34ed26) {
      var _0x3bbfa7 = _0x18a291(_0x305a1e), _0x1e97e4 = _0x3bbfa7 == "#canvas" ? _0xf3cdc["canvas"] : document["querySelector"](_0x3bbfa7), _0x1c3ea2 = 0, _0x506937 = 0;
      if (_0x1e97e4) {
        var _0xaa7d5a = _0x1e97e4["getBoundingClientRect"]();
        _0x1c3ea2 = _0xaa7d5a["width"], _0x506937 = _0xaa7d5a["height"];
      }
      _0x18aa05[_0x15cc19 >> 3] = _0x1c3ea2, _0x18aa05[_0x34ed26 >> 3] = _0x506937;
    }
    function _0x14763b(_0x620894, _0x367fea) {
      if (_0x620894) _0x346537("https://mad-trails.1games.io", _0x620894, _0x367fea);
      return _0x437c42("https://mad-trails.1games.io");
    }
    function _0x179489(_0x493d3d, _0x2f956c) {
      var _0x4b8401 = _0xf3cdc["SystemInfo"]["gpu"];
      if (_0x493d3d) _0x346537(_0x4b8401, _0x493d3d, _0x2f956c);
      return _0x437c42(_0x4b8401);
    }
    function _0x2bc570(_0x45c248, _0x5ac897) {
      var _0x57e865 = _0xf3cdc["SystemInfo"]["language"];
      if (_0x45c248) _0x346537(_0x57e865, _0x45c248, _0x5ac897);
      return _0x437c42(_0x57e865);
    }
    function _0x616811() {
      return _0xf3cdc["matchWebGLToCanvasSize"] || _0xf3cdc["matchWebGLToCanvasSize"] === undefined;
    }
    function _0x21f8bd() {
      return _0x3106f7["length"] / (1024 * 1024);
    }
    function _0x238199(_0x5059ad, _0x3fac15) {
      var _0x5928c9 = _0xf3cdc["SystemInfo"]["os"] + " " + _0xf3cdc["SystemInfo"]["osVersion"];
      if (_0x5059ad) _0x346537(_0x5928c9, _0x5059ad, _0x3fac15);
      return _0x437c42(_0x5928c9);
    }
    function _0x1dc80e() {
      return _0xf3cdc["matchWebGLToCanvasSize"] == ![] ? 1 : _0xf3cdc["devicePixelRatio"] || window["devicePixelRatio"] || 1;
    }
    function _0x3b0dee(_0x33b5f2, _0x31184d) {
      _0x18aa05[_0x33b5f2 >> 3] = _0xf3cdc["SystemInfo"]["width"], _0x18aa05[_0x31184d >> 3] = _0xf3cdc["SystemInfo"]["height"];
    }
    function _0x121712(_0x31b06b, _0x2d6101) {
      if (_0x31b06b) _0x346537(_0xf3cdc["streamingAssetsUrl"], _0x31b06b, _0x2d6101);
      return _0x437c42(_0xf3cdc["streamingAssetsUrl"]);
    }
    function _0x42d39c() {
      var _0x4f8ef1 = _0x1fbe67["getExtension"]("WEBGL_compressed_texture_astc");
      if (_0x4f8ef1 && _0x4f8ef1["getSupportedProfiles"]) return _0x4f8ef1["getSupportedProfiles"]()["includes"]("hdr");
      return ![];
    }
    function _0x5289a4() {
      return _0xf3cdc["SystemInfo"]["hasCursorLock"];
    }
    function _0x1bf341() {
      return _0xf3cdc["SystemInfo"]["hasFullscreen"];
    }
    function _0x3c2594() {
      return _0xf3cdc["SystemInfo"]["hasWebGL"];
    }
    function _0x37de6f() {
      return !!_0xf3cdc["shouldQuit"];
    }
    var _0x68e012 = {requests: {}, responses: {}, abortControllers: {}, timer: {}, nextRequestId: 1};
    function _0x48aeb8(_0x3bd661) {
      var _0x9e6533 = _0x68e012["abortControllers"][_0x3bd661];
      if (!_0x9e6533 || _0x9e6533["signal"]["aborted"]) return;
      _0x9e6533["abort"]();
    }
    function _0x42edec(_0x31b203, _0x15424d) {
      var _0x3d18c9 = _0x18a291(_0x31b203), _0x26b8db = _0x18a291(_0x15424d), _0x502ab1 = new AbortController, _0x5ceb6c = {url: _0x3d18c9, init: {method: _0x26b8db, signal: _0x502ab1["signal"], headers: {}, enableStreamingDownload: !![]}, tempBuffer: null, tempBufferSize: 0};
      return _0x68e012["abortControllers"][_0x68e012["nextRequestId"]] = _0x502ab1, _0x68e012["requests"][_0x68e012["nextRequestId"]] = _0x5ceb6c, _0x68e012["nextRequestId"]++;
    }
    function _0x235b2b(_0xcd326e) {
      var _0x53de43 = _0x68e012["responses"][_0xcd326e];
      if (!_0x53de43) return "";
      if (_0x53de43["headerString"]) return _0x53de43["headerString"];
      var _0x1bc49d = "", _0x3ecbaf = _0x53de43["headers"]["entries"]();
      for (var _0x53c02e = _0x3ecbaf["next"](); !_0x53c02e["done"]; _0x53c02e = _0x3ecbaf["next"]()) {
        _0x1bc49d += _0x53c02e["value"][0] + ": " + _0x53c02e["value"][1] + "\r\n";
      }
      return _0x53de43["headerString"] = _0x1bc49d, _0x1bc49d;
    }
    function _0x3f02bf(_0x249662, _0x15e2ca, _0x2a0cbf, _0x29351d, _0x3fb477) {
      var _0x4c9409 = _0x68e012["responses"][_0x249662];
      if (!_0x4c9409) {
        _0x346537("", _0x15e2ca, _0x2a0cbf), _0x346537("", _0x29351d, _0x3fb477);
        return;
      }
      if (_0x15e2ca) {
        var _0x4ee5ac = _0x235b2b(_0x249662);
        _0x346537(_0x4ee5ac, _0x15e2ca, _0x2a0cbf);
      }
      _0x29351d && _0x346537(_0x4c9409["url"], _0x29351d, _0x3fb477);
    }
    function _0x53bfa2(_0x22dca2, _0x3bcdfe) {
      var _0x499e0a = _0x68e012["responses"][_0x22dca2];
      if (!_0x499e0a) {
        _0x47859c[_0x3bcdfe >> 2] = 0, _0x47859c[(_0x3bcdfe >> 2) + 1] = 0;
        return;
      }
      var _0x490c43 = _0x235b2b(_0x22dca2);
      _0x47859c[_0x3bcdfe >> 2] = _0x437c42(_0x490c43), _0x47859c[(_0x3bcdfe >> 2) + 1] = _0x437c42(_0x499e0a["url"]);
    }
    function _0x279e06(_0x835187) {
      _0x68e012["timer"][_0x835187] && clearTimeout(_0x68e012["timer"][_0x835187]), delete _0x68e012["requests"][_0x835187], delete _0x68e012["responses"][_0x835187], delete _0x68e012["abortControllers"][_0x835187], delete _0x68e012["timer"][_0x835187];
    }
    function _0x5f36b5(_0x4f9588, _0x4bff4e, _0xaa1658, _0x431537, _0xdb636, _0x41cb69) {
      var _0x4aa5ea = _0x68e012["requests"][_0x4f9588], _0x23be47 = _0x68e012["abortControllers"][_0x4f9588];
      function _0x207be7(_0x3e3ca2) {
        if (!_0x4aa5ea["tempBuffer"]) {
          const _0x33e93d = Math["max"](_0x3e3ca2, 1024);
          _0x4aa5ea["tempBuffer"] = _0x20b90f(_0x33e93d), _0x4aa5ea["tempBufferSize"] = _0x33e93d;
        }
        return _0x4aa5ea["tempBufferSize"] < _0x3e3ca2 && (_0x54ce38(_0x4aa5ea["tempBuffer"]), _0x4aa5ea["tempBuffer"] = _0x20b90f(_0x3e3ca2), _0x4aa5ea["tempBufferSize"] = _0x3e3ca2), _0x4aa5ea["tempBuffer"];
      }
      function _0x89a4ce() {
        _0x68e012["timer"][_0x4f9588] && (clearTimeout(_0x68e012["timer"][_0x4f9588]), delete _0x68e012["timer"][_0x4f9588]);
      }
      function _0x40ba72(_0x41c74b, _0x3e2097) {
        _0x89a4ce();
        if (!_0xdb636) return;
        var _0x326ae4 = 0;
        if (_0x4aa5ea["init"]["enableStreamingDownload"]) _0x4cdf10("viiiiii", _0xdb636, [_0x431537, _0x41c74b["status"], 0, _0x3e2097["length"], 0, _0x326ae4]); else {
          if (_0x3e2097["length"] != 0) {
            var _0x189888 = _0x20b90f(_0x3e2097["length"]);
            _0x3106f7["set"](_0x3e2097, _0x189888), _0x4cdf10("viiiiii", _0xdb636, [_0x431537, _0x41c74b["status"], _0x189888, _0x3e2097["length"], 0, _0x326ae4]);
          } else _0x4cdf10("viiiiii", _0xdb636, [_0x431537, _0x41c74b["status"], 0, 0, 0, _0x326ae4]);
        }
        _0x4aa5ea["tempBuffer"] && _0x54ce38(_0x4aa5ea["tempBuffer"]);
      }
      function _0xda400c(_0x2892c6, _0x5b18c1) {
        _0x89a4ce();
        if (!_0xdb636) return;
        var _0x40a107 = _0x437c42(_0x2892c6) + 1, _0x4bd769 = _0x20b90f(_0x40a107);
        _0x346537(_0x2892c6, _0x4bd769, _0x40a107), _0x4cdf10("viiiiii", _0xdb636, [_0x431537, 500, 0, 0, _0x4bd769, _0x5b18c1]), _0x54ce38(_0x4bd769), _0x4aa5ea["tempBuffer"] && _0x54ce38(_0x4aa5ea["tempBuffer"]);
      }
      function _0x12c167(_0x3a8b92) {
        if (!_0x41cb69 || !_0x3a8b92["lengthComputable"]) return;
        var _0x3a49dd = _0x3a8b92["response"];
        _0x68e012["responses"][_0x4f9588] = _0x3a49dd;
        if (_0x3a8b92["chunk"]) {
          var _0x38592e = _0x207be7(_0x3a8b92["chunk"]["length"]);
          _0x3106f7["set"](_0x3a8b92["chunk"], _0x38592e), _0x4cdf10("viiiiii", _0x41cb69, [_0x431537, _0x3a49dd["status"], _0x3a8b92["loaded"], _0x3a8b92["total"], _0x38592e, _0x3a8b92["chunk"]["length"]]);
        } else _0x4cdf10("viiiiii", _0x41cb69, [_0x431537, _0x3a49dd["status"], _0x3a8b92["loaded"], _0x3a8b92["total"], 0, 0]);
      }
      try {
        if (_0xaa1658 > 0) {
          var _0x5387ce = _0x3106f7["subarray"](_0x4bff4e, _0x4bff4e + _0xaa1658);
          _0x4aa5ea["init"]["body"] = new Blob([_0x5387ce]);
        }
        _0x4aa5ea["timeout"] && (_0x68e012["timer"][_0x4f9588] = setTimeout(function () {
          _0x4aa5ea["isTimedOut"] = !![], _0x23be47["abort"]();
        }, _0x4aa5ea["timeout"]));
        var _0x76d824 = _0xf3cdc["fetchWithProgress"];
        _0x4aa5ea["init"]["onProgress"] = _0x12c167, _0xf3cdc["companyName"] && _0xf3cdc["productName"] && _0xf3cdc["cachedFetch"] && (_0x76d824 = _0xf3cdc["cachedFetch"], _0x4aa5ea["init"]["companyName"] = _0xf3cdc["companyName"], _0x4aa5ea["init"]["productName"] = _0xf3cdc["productName"], _0x4aa5ea["init"]["productVersion"] = _0xf3cdc["productVersion"], _0x4aa5ea["init"]["control"] = _0xf3cdc["cacheControl"](_0x4aa5ea["url"])), _0x76d824(_0x4aa5ea["url"], _0x4aa5ea["init"])["then"](function (_0x317924) {
          _0x68e012["responses"][_0x4f9588] = _0x317924, _0x40ba72(_0x317924, _0x317924["parsedBody"]);
        })["catch"](function (_0x64ace) {
          var _0x31a634 = 2, _0x457301 = 17, _0x2e3bd8 = 14;
          if (_0x4aa5ea["isTimedOut"]) _0xda400c("Connection timed out.", _0x2e3bd8); else _0x23be47["signal"]["aborted"] ? _0xda400c("Aborted.", _0x457301) : _0xda400c(_0x64ace["message"], _0x31a634);
        });
      } catch (_0x947f90) {
        var _0x1ca950 = 2;
        _0xda400c(_0x947f90["message"], _0x1ca950);
      }
    }
    function _0x57be27(_0xd90b3d, _0x2a50d1) {
      var _0x2201c7 = _0x68e012["requests"][_0xd90b3d];
      if (!_0x2201c7) return;
      _0x2201c7["init"]["redirect"] = _0x2a50d1 === 0 ? "error" : "follow";
    }
    function _0x271436(_0x11e386, _0x70a861, _0x22e3d4) {
      var _0x2c283b = _0x68e012["requests"][_0x11e386];
      if (!_0x2c283b) return;
      var _0xed50d4 = _0x18a291(_0x70a861), _0x5ac798 = _0x18a291(_0x22e3d4);
      _0x2c283b["init"]["headers"][_0xed50d4] = _0x5ac798;
    }
    function _0x403c79(_0x396977, _0x3aef4a) {
      var _0x2568bb = _0x68e012["requests"][_0x396977];
      if (!_0x2568bb) return;
      _0x2568bb["timeout"] = _0x3aef4a;
    }
    function _0x2a008f() {
      try {
        window["CrazyGames"]["SDK"]["game"]["leftRoom"]();
      } catch (_0x1a5cc1) {
        window["UnitySDK"]["logError"]("Error while calling leftRoom:", _0x1a5cc1);
      }
    }
    function _0x591a8a(_0x289072, _0x476c4d) {
      _0x289072 = parseInt(_0x289072), _0x476c4d = parseInt(_0x476c4d), window["CrazyGames"]["SDK"]["user"]["listFriends"]({page: _0x289072, size: _0x476c4d})["then"](function (_0x1223f3) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ListFriends", JSON["stringify"]({friendsPageJson: JSON["stringify"](_0x1223f3)}));
      })["catch"](function (_0x4cbd64) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ListFriends", JSON["stringify"]({errorJson: JSON["stringify"](_0x4cbd64)}));
      });
    }
    function _0x59291c(_0x3918f9, _0xeefb18, _0x1a4536, _0x3fa195) {
      var _0x30e303 = _0x18a291(_0x3918f9), _0x3733bb = _0x18a291(_0xeefb18), _0x58f0ad = _0x18a291(_0x1a4536), _0x420b26 = _0x18a291(_0x3fa195);
      try {
        firebase["database"]()["ref"](_0x30e303)["on"]("child_added", function (_0x1e5ef0) {
          window["unityInstance"]["SendMessage"](_0x3733bb, _0x58f0ad, JSON["stringify"](_0x1e5ef0["val"]()));
        });
      } catch (_0x2f29ea) {
        window["unityInstance"]["SendMessage"](_0x3733bb, _0x420b26, JSON["stringify"](_0x2f29ea, Object["getOwnPropertyNames"](_0x2f29ea)));
      }
    }
    function _0xe65fe3(_0x17072a, _0x585b8f, _0x1e54a6, _0x468dd0) {
      var _0x3b08b1 = _0x18a291(_0x17072a), _0x1e26ca = _0x18a291(_0x585b8f), _0x4d3cff = _0x18a291(_0x1e54a6), _0x334754 = _0x18a291(_0x468dd0);
      try {
        firebase["database"]()["ref"](_0x3b08b1)["on"]("child_changed", function (_0x2e7eef) {
          window["unityInstance"]["SendMessage"](_0x1e26ca, _0x4d3cff, JSON["stringify"](_0x2e7eef["val"]()));
        });
      } catch (_0x5a740c) {
        window["unityInstance"]["SendMessage"](_0x1e26ca, _0x334754, JSON["stringify"](_0x5a740c, Object["getOwnPropertyNames"](_0x5a740c)));
      }
    }
    function _0x92b8d6(_0x4d969d, _0xe0d561, _0x29040e, _0xe027b6) {
      var _0x4421ef = _0x18a291(_0x4d969d), _0xb04747 = _0x18a291(_0xe0d561), _0x4dfbfb = _0x18a291(_0x29040e), _0x3db88a = _0x18a291(_0xe027b6);
      try {
        firebase["database"]()["ref"](_0x4421ef)["on"]("child_removed", function (_0x525e75) {
          window["unityInstance"]["SendMessage"](_0xb04747, _0x4dfbfb, JSON["stringify"](_0x525e75["val"]()));
        });
      } catch (_0x29dcf5) {
        window["unityInstance"]["SendMessage"](_0xb04747, _0x3db88a, JSON["stringify"](_0x29dcf5, Object["getOwnPropertyNames"](_0x29dcf5)));
      }
    }
    function _0x2ebecb(_0x5b70b9, _0x41f7df, _0x51fb4f, _0x5119ea, _0x4900a9) {
      var _0x2c8a0a = _0x18a291(_0x5b70b9), _0x416f0f = _0x18a291(_0x51fb4f), _0x57fc53 = _0x18a291(_0x5119ea), _0x49c9ee = _0x18a291(_0x4900a9);
      try {
        if (typeof firestorelisteners === "undefined") firestorelisteners = {};
        this["firestorelisteners"][_0x2c8a0a + "/collection/"] = firebase["firestore"]()["collection"](_0x2c8a0a)["onSnapshot"]({includeMetadataChanges: _0x41f7df == 1}, function (_0x119872) {
          var _0x1b9fa7 = {};
          _0x119872["forEach"](function (_0x5044e8) {
            _0x1b9fa7[_0x5044e8["id"]] = _0x5044e8["data"]();
          }), window["unityInstance"]["SendMessage"](_0x416f0f, _0x57fc53, JSON["stringify"](_0x1b9fa7));
        }, function (_0x27444e) {
          window["unityInstance"]["SendMessage"](_0x416f0f, _0x49c9ee, JSON["stringify"](_0x27444e, Object["getOwnPropertyNames"](_0x27444e)));
        });
      } catch (_0x410781) {
        window["unityInstance"]["SendMessage"](_0x416f0f, _0x49c9ee, JSON["stringify"](_0x410781, Object["getOwnPropertyNames"](_0x410781)));
      }
    }
    function _0x40c2e6(_0x2894ed, _0x4ccbb6, _0x1a44cd, _0x181847, _0x3278c6, _0x4c14ae) {
      var _0x10b381 = _0x18a291(_0x2894ed), _0x267537 = _0x18a291(_0x4ccbb6), _0x4f8c35 = _0x18a291(_0x181847), _0x5403e8 = _0x18a291(_0x3278c6), _0x410e02 = _0x18a291(_0x4c14ae);
      try {
        if (typeof firestorelisteners === "undefined") firestorelisteners = {};
        this["firestorelisteners"][_0x10b381 + "/" + _0x267537] = firebase["firestore"]()["collection"](_0x10b381)["doc"](_0x267537)["onSnapshot"]({includeMetadataChanges: _0x1a44cd == 1}, function (_0x5f1a84) {
          window["unityInstance"]["SendMessage"](_0x4f8c35, _0x5403e8, JSON["stringify"](_0x5f1a84["data"]()));
        }, function (_0x5d62e3) {
          window["unityInstance"]["SendMessage"](_0x4f8c35, _0x410e02, JSON["stringify"](_0x5d62e3, Object["getOwnPropertyNames"](_0x5d62e3)));
        });
      } catch (_0x1bd4a3) {
        window["unityInstance"]["SendMessage"](_0x4f8c35, _0x410e02, JSON["stringify"](_0x1bd4a3, Object["getOwnPropertyNames"](_0x1bd4a3)));
      }
    }
    function _0x2e88bb(_0x47d2d0, _0xe10242, _0x20e6b1, _0x563818) {
      var _0x352665 = _0x18a291(_0x47d2d0), _0x127ccd = _0x18a291(_0xe10242), _0x2242e1 = _0x18a291(_0x20e6b1), _0x3006db = _0x18a291(_0x563818);
      try {
        firebase["database"]()["ref"](_0x352665)["on"]("value", function (_0xb9cd9c) {
          window["unityInstance"]["SendMessage"](_0x127ccd, _0x2242e1, JSON["stringify"](_0xb9cd9c["val"]()));
        });
      } catch (_0xe308b6) {
        window["unityInstance"]["SendMessage"](_0x127ccd, _0x3006db, JSON["stringify"](_0xe308b6, Object["getOwnPropertyNames"](_0xe308b6)));
      }
    }
    function _0x307af9(_0x3fed8b) {
      var _0x9a1243 = _0x18a291(_0x3fed8b);
      firebaseLogEvent(_0x9a1243);
    }
    function _0x47cbb4(_0x1ba0ae, _0x5be19e) {
      var _0x3312d4 = _0x18a291(_0x1ba0ae), _0x4f8266 = JSON["parse"](_0x18a291(_0x5be19e));
      firebaseLogEventParameter(_0x3312d4, _0x4f8266);
    }
    function _0x4f8379(_0x482193, _0x9d075f, _0x567d23, _0x582da6, _0xb02909) {
      var _0x295752 = _0x18a291(_0x482193), _0xdd4c1f = _0x18a291(_0x567d23), _0x7c97d7 = _0x18a291(_0x582da6), _0x523bdb = _0x18a291(_0xb02909);
      try {
        firebase["database"]()["ref"](_0x295752)["transaction"](function (_0x1c3c94) {
          return !isNaN(_0x1c3c94) ? _0x1c3c94 + _0x9d075f : _0x9d075f;
        })["then"](function (_0x68b85b) {
          window["unityInstance"]["SendMessage"](_0xdd4c1f, _0x7c97d7, "Success: transaction run in " + _0x295752);
        });
      } catch (_0x341d5f) {
        window["unityInstance"]["SendMessage"](_0xdd4c1f, _0x523bdb, JSON["stringify"](_0x341d5f, Object["getOwnPropertyNames"](_0x341d5f)));
      }
    }
    function _0x4c45a8(_0x4d53dd, _0xd1aab1, _0x461166) {
      var _0x565d43 = _0x18a291(_0x4d53dd), _0x412689 = _0x18a291(_0xd1aab1), _0x46357f = _0x18a291(_0x461166);
      firebase["auth"]()["onAuthStateChanged"](function (_0x109971) {
        _0x109971 ? window["unityInstance"]["SendMessage"](_0x565d43, _0x412689, JSON["stringify"](_0x109971)) : window["unityInstance"]["SendMessage"](_0x565d43, _0x46357f, "User signed out");
      });
    }
    function _0x2c13b7(_0x2e8473) {
      window["wgUnityInstance"] = _0xf3cdc, window["wgUnityObjectName"] = _0x2e8473;
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: WeeGoo InGame Ad, pinging."), window[preroll["config"]["loaderObjectName"]]["ping"](_0x2e8473);
      } catch (_0x2abb07) {
        if (window["GMSOFT_ADS_INFO"]["ads_debug"] == "yes") {
          if (_0x5e9159()) console["log"]("WGSDK: No production WGSDK resources found, loading development resources.");
          var _0x24328a = document["createElement"]("script");
          _0x24328a["addEventListener"]("load", function (_0x3aa034) {
            var _0xab1b8d = document["createElement"]("script");
            _0xab1b8d["addEventListener"]("load", function (_0x5a2943) {
              if (_0x5e9159()) console["log"]("WGSDK: Development resources loaded.");
              _0xf9e080(_0x2e8473, !![]);
            }["bind"](this)), document["getElementsByTagName"]("head")[0]["appendChild"](_0xab1b8d), _0xab1b8d["src"] = window["GMSOFT_ADS_INFO"]["wgLibrary"] || "https://afg.wgplayer.com/wgplayer.com/js/RkQDh8KWt62VoH09FPNYqA/2357995679/wgAds.js";
          }["bind"](this)), document["getElementsByTagName"]("head")[0]["appendChild"](_0x24328a), _0x24328a["src"] = window["GMSOFT_ADS_INFO"]["wgConf"] || "https://afg.wgplayer.com/wgplayer.com/wgAds.iframe.conf.js";
        }
      }
    }
    function _0xf9e080(_0x228dc8, _0x2da669) {
      var _0x178881;
      _0x2da669 === !![] ? _0x178881 = _0x228dc8 : _0x178881 = _0x18a291(_0x228dc8), setTimeout(function () {
        _0x2c13b7(_0x178881);
      }, 250);
    }
    function _0x8eecd5(_0x168c19, _0x536d85, _0x57f222, _0x56aa79, _0x501c12) {
      var _0x1e8c5e = _0x18a291(_0x168c19), _0x4730a1 = _0x18a291(_0x536d85), _0x502f06 = _0x18a291(_0x57f222), _0x16c38d = _0x18a291(_0x56aa79), _0x3773d4 = _0x18a291(_0x501c12);
      try {
        firebase["database"]()["ref"](_0x1e8c5e)["set"](JSON["parse"](_0x4730a1))["then"](function (_0x3971c1) {
          window["unityInstance"]["SendMessage"](_0x502f06, _0x16c38d, "Success: " + _0x4730a1 + " was posted to " + _0x1e8c5e);
        });
      } catch (_0x41ff13) {
        window["unityInstance"]["SendMessage"](_0x502f06, _0x3773d4, JSON["stringify"](_0x41ff13, Object["getOwnPropertyNames"](_0x41ff13)));
      }
    }
    function _0xf76daa(_0x5e740d) {
      var _0x1d3e1b = window["unityStringify"](_0x5e740d);
      try {
        window["CrazyGames"]["SDK"]["ad"]["prefetchAd"](_0x1d3e1b);
      } catch (_0x553c05) {
        window["UnitySDK"]["logError"]("Error while prefetching ad:", _0x553c05);
      }
    }
    function _0x5b0e47(_0x4b79ba, _0x5e61f1, _0x35b4f2, _0x5a7c8d, _0x12c5ce) {
      var _0x54066a = _0x18a291(_0x4b79ba), _0x438085 = _0x18a291(_0x5e61f1), _0x2d709f = _0x18a291(_0x35b4f2), _0x327422 = _0x18a291(_0x5a7c8d), _0xd5011d = _0x18a291(_0x12c5ce);
      try {
        firebase["database"]()["ref"](_0x54066a)["push"]()["set"](JSON["parse"](_0x438085))["then"](function (_0x6deaf9) {
          window["unityInstance"]["SendMessage"](_0x2d709f, _0x327422, "Success: " + _0x438085 + " was pushed to " + _0x54066a);
        });
      } catch (_0x2a252e) {
        window["unityInstance"]["SendMessage"](_0x2d709f, _0xd5011d, JSON["stringify"](_0x2a252e, Object["getOwnPropertyNames"](_0x2a252e)));
      }
    }
    function _0x489a6a() {
      try {
        var _0x5b834c = window[preroll["config"]["loaderObjectName"]];
        _0x5b834c["log"]("WGSDK: Requesting a new reward ad.");
        var _0x33ab73 = _0x5b834c["requestReward"]();
        if (_0x33ab73 && _0x33ab73["started"] === ![]) {
          if (_0x5e9159()) console["log"]("WGSDK: requestReward refused: " + _0x33ab73["reason"] + (_0x33ab73["waitSeconds"] != null ? " (retry in " + _0x33ab73["waitSeconds"] + "s)" : ""));
        }
      } catch (_0x4c3801) {
        if (_0x5e9159()) console["error"]("WGSDK: RefetchReward failed: " + _0x4c3801);
      }
    }
    function _0x1f4f2f() {
      window["CrazyGames"]["SDK"]["user"]["addAuthListener"](function (_0x5912e8) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_AuthListener", JSON["stringify"]({userJson: JSON["stringify"](_0x5912e8)}));
      });
    }
    function _0x5d3be0() {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Game controls registered."), window[window["preroll"]["config"]["loaderObjectName"]]["registerGameControls"](_0xf3cdc);
      } catch (_0x222a15) {
        if (_0x5e9159()) console["error"]("WGSDK: Can not register game controls.");
        setTimeout(function () {
          _0x5d3be0();
        }, 250);
      }
    }
    function _0x234cf0() {
      window["CrazyGames"]["SDK"]["game"]["addJoinRoomListener"](window["UnitySDK"]["joinRoomListener"]);
    }
    function _0xb69154() {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Reward callbacks registered."), window[window["preroll"]["config"]["loaderObjectName"]]["registerRewardCallbacks"]({onReady: "OnReadyMethod", onSuccess: "OnSuccessMethod", onFail: "OnFailMethod", onClose: "OnCloseMethod"});
      } catch (_0x4811e4) {
        if (_0x5e9159()) console["error"]("WGSDK: Can not register reward ad callbacks.");
        _0x16815b();
      }
    }
    function _0x16815b() {
      setTimeout(function () {
        _0xb69154();
      }, 250);
    }
    function _0x36b418(_0x285fbd, _0x53a4bb, _0x19ee06, _0x547e5f, _0x553ca4, _0x7780c3, _0x47689d) {
      var _0x5d3ea4 = _0x18a291(_0x285fbd), _0x370846 = _0x18a291(_0x53a4bb), _0x49ce08 = _0x18a291(_0x19ee06), _0x5c75de = _0x18a291(_0x547e5f), _0x4be7f9 = _0x18a291(_0x553ca4), _0x1fa79d = _0x18a291(_0x7780c3), _0x580bb8 = _0x18a291(_0x47689d);
      try {
        var _0x547e5f = {};
        _0x547e5f[_0x49ce08] = firebase["firestore"]["FieldValue"]["arrayRemove"](JSON["parse"](_0x5c75de)), firebase["firestore"]()["collection"](_0x5d3ea4)["doc"](_0x370846)["update"](_0x547e5f)["then"](function () {
          window["unityInstance"]["SendMessage"](_0x4be7f9, _0x1fa79d, "Success: element " + _0x5c75de + " was removed in " + _0x49ce08);
        })["catch"](function (_0x274afc) {
          window["unityInstance"]["SendMessage"](_0x4be7f9, _0x580bb8, JSON["stringify"](_0x274afc, Object["getOwnPropertyNames"](_0x274afc)));
        });
      } catch (_0x232443) {
        window["unityInstance"]["SendMessage"](_0x4be7f9, _0x580bb8, JSON["stringify"](_0x232443, Object["getOwnPropertyNames"](_0x232443)));
      }
    }
    function _0x532844() {
      window["CrazyGames"]["SDK"]["game"]["removeJoinRoomListener"](window["UnitySDK"]["joinRoomListener"]);
    }
    function _0x53832c(_0x4281a2) {
      var _0x1273b1 = window["unityStringify"](_0x4281a2), _0x18afc0 = {adStarted: function () {
        window["UnitySDK"]["unlockPointer"](), _0x23471d("CrazySDKSingleton", "JSLibCallback_AdStarted");
      }, adFinished: function () {
        window["UnitySDK"]["lockPointer"](), _0x23471d("CrazySDKSingleton", "JSLibCallback_AdFinished");
      }, adError: function (_0xd17f51) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_AdError", JSON["stringify"](_0xd17f51)), _0xd17f51 && _0xd17f51["code"] === "adblock" && window["UnitySDK"]["lockPointer"]();
      }};
      window["CrazyGames"]["SDK"]["ad"]["requestAd"](_0x1273b1, _0x18afc0)["catch"](function (_0x31c064) {
        window["UnitySDK"]["logError"]("Error while requesting ad:", _0x31c064), _0x23471d("CrazySDKSingleton", "JSLibCallback_AdError", JSON["stringify"]({code: "unknown", message: _0x31c064["message"] || "Unknown error"}));
      });
    }
    function _0x2ff0d4(_0x79d2b1) {
      var _0x1a1d88 = JSON["parse"](window["unityStringify"](_0x79d2b1));
      try {
        window["CrazyGames"]["SDK"]["banner"]["requestOverlayBanners"](_0x1a1d88, function (_0x46eebb, _0xf749be, _0x2d115a) {});
      } catch (_0x2b8995) {
        window["UnitySDK"]["logError"]("Error while requesting banners:", _0x2b8995);
      }
    }
    function _0x4b36d8(_0x1d0f6d) {
      var _0x2f9e14 = JSON["parse"](window["unityStringify"](_0x1d0f6d)), _0x1a5d39 = "";
      try {
        _0x1a5d39 = window["CrazyGames"]["SDK"]["game"]["inviteLink"](_0x2f9e14);
      } catch (_0x5ca038) {
        window["UnitySDK"]["logError"]("Error while requesting invite url:", _0x5ca038);
      }
      var _0xc5bba6 = _0x437c42(_0x1a5d39) + 1, _0x525da8 = _0x20b90f(_0xc5bba6);
      return _0x346537(_0x1a5d39, _0x525da8, _0xc5bba6), _0x525da8;
    }
    function _0x486446(_0x5d0c91) {
      _0x5d0c91 = _0x18a291(_0x5d0c91), window["GD_OPTIONS"] = {debug: ![], gameId: _0x5d0c91, onEvent: function (_0xc3e5e4) {
        switch (_0xc3e5e4["name"]) {
          case "SDK_GAME_START":
            _0x23471d("GameDistribution", "ResumeGameCallback");
            break;
          case "SDK_GAME_PAUSE":
            _0x23471d("GameDistribution", "PauseGameCallback");
            break;
          case "SDK_REWARDED_WATCH_COMPLETE":
            _0x23471d("GameDistribution", "RewardedCompleteCallback");
            break;
          case "SDK_ERROR":
            if (_0x5e9159()) console["error"]("GD: SDK_ERROR " + (_0xc3e5e4["message"] || ""));
            _0x23471d("GameDistribution", "ResumeGameCallback");
            break;
          default:
            _0x23471d("GameDistribution", "EventCallback", _0xc3e5e4["name"]);
        }
      }}, function (_0x469465, _0x119ac7, _0x39fa4c) {
        var _0x102204, _0x23b7b1 = _0x469465["getElementsByTagName"](_0x119ac7)[0];
        if (_0x469465["getElementById"](_0x39fa4c)) return;
        _0x102204 = _0x469465["createElement"](_0x119ac7), _0x102204["id"] = _0x39fa4c, _0x102204["src"] = "//html5.api.gamedistribution.com/main.min.js", _0x23b7b1["parentNode"]["insertBefore"](_0x102204, _0x23b7b1);
      }(document, "script", "gamedistribution-jssdk");
    }
    function _0x1ccc4e() {
      typeof gdsdk !== "undefined" && typeof gdsdk["preloadAd"] !== "undefined" && gdsdk["preloadAd"](gdsdk["AdType"]["Rewarded"])["then"](function (_0x5da83e) {
        _0x23471d("GameDistribution", "PreloadRewardedVideoCallback", 1);
      })["catch"](function (_0x4648b1) {
        _0x23471d("GameDistribution", "PreloadRewardedVideoCallback", 0);
      });
    }
    function _0x450d29(_0x4d8cff) {
      _0x4d8cff = _0x18a291(_0x4d8cff), typeof gdsdk !== "undefined" && typeof gdsdk["sendEvent"] !== "undefined" && typeof _0x4d8cff !== "undefined" && gdsdk["sendEvent"](_0x4d8cff)["then"](function (_0x1d741e) {
        if (_0x5e9159()) console["log"]("Game event post message sent Succesfully...");
      })["catch"](function (_0x35b6a4) {
        if (_0x5e9159()) console["error"](_0x35b6a4["message"]);
      });
    }
    function _0x33d29c(_0x25c2dc) {
      if (typeof gdsdk !== "undefined" && typeof gdsdk["showAd"] !== "undefined") _0x25c2dc = _0x18a291(_0x25c2dc) || gdsdk["AdType"]["Interstitial"], gdsdk["showAd"](_0x25c2dc)["then"](function (_0x4fecf9) {
        if (_0x25c2dc !== gdsdk["AdType"]["Rewarded"]) return;
        var _0x371615 = _0x4fecf9 && _0x4fecf9["args"] && _0x4fecf9["args"]["success"] === ![];
        if (_0x371615) {
          if (_0x5e9159()) console["error"]("GD: rewarded ad did not play, no reward granted.");
        }
        _0x23471d("GameDistribution", _0x371615 ? "RewardedVideoFailureCallback" : "RewardedVideoSuccessCallback");
      })["catch"](function (_0x41d419) {
        _0x25c2dc === gdsdk["AdType"]["Rewarded"] && _0x23471d("GameDistribution", "RewardedVideoFailureCallback");
      }); else {
        var _0x24b912 = _0x18a291(_0x25c2dc);
        if (_0x5e9159()) console["error"]("GD: SDK missing, no ad served. Releasing the game.");
        _0x24b912 === "rewarded" ? _0x23471d("GameDistribution", "RewardedVideoFailureCallback") : _0x23471d("GameDistribution", "ResumeGameCallback");
      }
    }
    function _0x4a3785(_0x4c7e38, _0x32d523, _0x1872c8, _0x18c8b3, _0x487a40, _0x399f90) {
      var _0x34b436 = _0x18a291(_0x4c7e38), _0x1b34a1 = _0x18a291(_0x32d523), _0x599f47 = _0x18a291(_0x1872c8), _0x210c32 = _0x18a291(_0x18c8b3), _0x52685a = _0x18a291(_0x487a40), _0x374c4f = _0x18a291(_0x399f90);
      try {
        firebase["firestore"]()["collection"](_0x34b436)["doc"](_0x1b34a1)["set"](JSON["parse"](_0x599f47))["then"](function () {
          window["unityInstance"]["SendMessage"](_0x210c32, _0x52685a, "Success: document " + _0x1b34a1 + " was set");
        })["catch"](function (_0x3c424b) {
          window["unityInstance"]["SendMessage"](_0x210c32, _0x374c4f, JSON["stringify"](_0x3c424b, Object["getOwnPropertyNames"](_0x3c424b)));
        });
      } catch (_0x130253) {
        window["unityInstance"]["SendMessage"](_0x210c32, _0x374c4f, JSON["stringify"](_0x130253, Object["getOwnPropertyNames"](_0x130253)));
      }
    }
    function _0x28bce0(_0x223cae) {
      var _0x5e93a5 = JSON["parse"](window["unityStringify"](_0x223cae));
      try {
        window["CrazyGames"]["SDK"]["game"]["setGameContext"](_0x5e93a5);
      } catch (_0x5ccea9) {
        window["UnitySDK"]["logError"]("Error while calling setGameContext:", _0x5ccea9);
      }
    }
    function _0x36b351(_0x2a31a9) {
      var _0x5e3575 = JSON["parse"](_0x18a291(_0x2a31a9));
      firebaseSetUserProperties(_0x5e3575);
    }
    function _0x4ef57a() {
      window["CrazyGames"]["SDK"]["user"]["showAccountLinkPrompt"]()["then"](function (_0xc06da3) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ShowAccountLinkPrompt", JSON["stringify"]({linkAccountResponseStr: JSON["stringify"](_0xc06da3)}));
      })["catch"](function (_0x30a651) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ShowAccountLinkPrompt", JSON["stringify"]({errorJson: JSON["stringify"](_0x30a651)}));
      });
    }
    function _0x46168a() {
      window["CrazyGames"]["SDK"]["user"]["showAuthPrompt"]()["then"](function (_0x5d89d2) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ShowAuthPrompt", JSON["stringify"]({userJson: JSON["stringify"](_0x5d89d2)}));
      })["catch"](function (_0xdff6e0) {
        _0x23471d("CrazySDKSingleton", "JSLibCallback_ShowAuthPrompt", JSON["stringify"]({errorJson: JSON["stringify"](_0xdff6e0)}));
      });
    }
    function _0x58c564(_0x17130a) {
      var _0x49bc1e = JSON["parse"](window["unityStringify"](_0x17130a)), _0xff9b30 = "";
      try {
        _0xff9b30 = window["CrazyGames"]["SDK"]["game"]["showInviteButton"](_0x49bc1e);
      } catch (_0x10c740) {
        window["UnitySDK"]["logError"]("Error while showing invite button:", _0x10c740);
      }
      var _0x429049 = _0x437c42(_0xff9b30) + 1, _0x3e7856 = _0x20b90f(_0x429049);
      return _0x346537(_0xff9b30, _0x3e7856, _0x429049), _0x3e7856;
    }
    function _0x441052() {
      try {
        window[preroll["config"]["loaderObjectName"]]["showRewardAd"]();
      } catch (_0x163e27) {
        if (_0x5e9159()) console["error"]("WGSDK: ShowRewardAdCallback failed: " + _0x163e27);
        var _0x947db6 = window["wgUnityObjectName"] || "WeeGooAdManager";
        setTimeout(function () {
          _0x23471d(_0x947db6, "OnFailMethod");
        }, 0);
      }
    }
    function _0x27c3e0(_0x73820, _0x38fad3, _0x16c457) {
      var _0x4339ae = _0x18a291(_0x73820), _0x4eaf64 = _0x18a291(_0x38fad3), _0x5228c1 = _0x18a291(_0x16c457);
      try {
        firebase["auth"]()["signInAnonymously"]()["then"](function (_0x12d324) {
          window["unityInstance"]["SendMessage"](_0x4339ae, _0x4eaf64, "Success: signed up for " + _0x12d324);
        })["catch"](function (_0x2136cc) {
          window["unityInstance"]["SendMessage"](_0x4339ae, _0x5228c1, JSON["stringify"](_0x2136cc, Object["getOwnPropertyNames"](_0x2136cc)));
        });
      } catch (_0x1718bb) {
        window["unityInstance"]["SendMessage"](_0x4339ae, _0x5228c1, JSON["stringify"](_0x1718bb, Object["getOwnPropertyNames"](_0x1718bb)));
      }
    }
    function _0x11414f(_0x591b6a, _0x3ef42b, _0x37403a, _0x3dbca0, _0x4297cf) {
      var _0x556e00 = _0x18a291(_0x591b6a), _0x10753b = _0x18a291(_0x3ef42b), _0x1ea839 = _0x18a291(_0x37403a), _0xd5725b = _0x18a291(_0x3dbca0), _0x34e55d = _0x18a291(_0x4297cf);
      try {
        firebase["auth"]()["signInWithEmailAndPassword"](_0x556e00, _0x10753b)["then"](function (_0x1a291d) {
          window["unityInstance"]["SendMessage"](_0x1ea839, _0xd5725b, "Success: signed in for " + _0x556e00);
        })["catch"](function (_0x3eb258) {
          window["unityInstance"]["SendMessage"](_0x1ea839, _0x34e55d, JSON["stringify"](_0x3eb258, Object["getOwnPropertyNames"](_0x3eb258)));
        });
      } catch (_0x46e7b7) {
        window["unityInstance"]["SendMessage"](_0x1ea839, _0x34e55d, JSON["stringify"](_0x46e7b7, Object["getOwnPropertyNames"](_0x46e7b7)));
      }
    }
    function _0x46618f(_0x5c20ff, _0xa1ceea, _0x18a29e) {
      var _0x34b492 = _0x18a291(_0x5c20ff), _0x934d2d = _0x18a291(_0xa1ceea), _0xb20533 = _0x18a291(_0x18a29e);
      try {
        var _0x30b538 = new firebase["auth"]["FacebookAuthProvider"];
        firebase["auth"]()["signInWithRedirect"](_0x30b538)["then"](function (_0x1446b0) {
          window["unityInstance"]["SendMessage"](_0x34b492, _0x934d2d, "Success: signed in with Facebook!");
        })["catch"](function (_0x5cb343) {
          window["unityInstance"]["SendMessage"](_0x34b492, _0xb20533, JSON["stringify"](_0x5cb343, Object["getOwnPropertyNames"](_0x5cb343)));
        });
      } catch (_0x2c9657) {
        window["unityInstance"]["SendMessage"](_0x34b492, _0xb20533, JSON["stringify"](_0x2c9657, Object["getOwnPropertyNames"](_0x2c9657)));
      }
    }
    function _0x57c3cc(_0x37b173, _0x17c423, _0x1b9a14) {
      var _0x1d68e9 = _0x18a291(_0x37b173), _0x53f129 = _0x18a291(_0x17c423), _0x5d03e3 = _0x18a291(_0x1b9a14);
      try {
        var _0x4abd72 = new firebase["auth"]["GoogleAuthProvider"];
        firebase["auth"]()["signInWithRedirect"](_0x4abd72)["then"](function (_0x4c1180) {
          window["unityInstance"]["SendMessage"](_0x1d68e9, _0x53f129, "Success: signed in with Google!");
        })["catch"](function (_0x4dad88) {
          window["unityInstance"]["SendMessage"](_0x1d68e9, _0x5d03e3, JSON["stringify"](_0x4dad88, Object["getOwnPropertyNames"](_0x4dad88)));
        });
      } catch (_0x302b63) {
        window["unityInstance"]["SendMessage"](_0x1d68e9, _0x5d03e3, JSON["stringify"](_0x302b63, Object["getOwnPropertyNames"](_0x302b63)));
      }
    }
    function _0x266a31(_0x2b857d, _0x1e49a5, _0x20f341, _0x463e27) {
      var _0x392a9a = _0x18a291(_0x2b857d), _0x557bf2 = _0x18a291(_0x1e49a5), _0x190b5e = _0x18a291(_0x20f341), _0x2864b7 = _0x18a291(_0x463e27);
      try {
        firebase["database"]()["ref"](_0x392a9a)["off"]("child_added"), window["unityInstance"]["SendMessage"](_0x557bf2, _0x190b5e, "Success: listener removed");
      } catch (_0x4bc588) {
        window["unityInstance"]["SendMessage"](_0x557bf2, _0x2864b7, JSON["stringify"](_0x4bc588, Object["getOwnPropertyNames"](_0x4bc588)));
      }
    }
    function _0x3ba0ad(_0x1c2096, _0x3f3635, _0x45664f, _0xac683c) {
      var _0x33b02f = _0x18a291(_0x1c2096), _0xf80295 = _0x18a291(_0x3f3635), _0x429f86 = _0x18a291(_0x45664f), _0x172396 = _0x18a291(_0xac683c);
      try {
        firebase["database"]()["ref"](_0x33b02f)["off"]("child_changed"), window["unityInstance"]["SendMessage"](_0xf80295, _0x429f86, "Success: listener removed");
      } catch (_0x6a5213) {
        window["unityInstance"]["SendMessage"](_0xf80295, _0x172396, JSON["stringify"](_0x6a5213, Object["getOwnPropertyNames"](_0x6a5213)));
      }
    }
    function _0x4e5ed7(_0x7cf21c, _0xf519a0, _0x44eaf4, _0x29d7ad) {
      var _0x160e0f = _0x18a291(_0x7cf21c), _0x5ab9e8 = _0x18a291(_0xf519a0), _0x2aa2c5 = _0x18a291(_0x44eaf4), _0x48bac2 = _0x18a291(_0x29d7ad);
      try {
        firebase["database"]()["ref"](_0x160e0f)["off"]("child_removed"), window["unityInstance"]["SendMessage"](_0x5ab9e8, _0x2aa2c5, "Success: listener removed");
      } catch (_0x2f7f62) {
        window["unityInstance"]["SendMessage"](_0x5ab9e8, _0x48bac2, JSON["stringify"](_0x2f7f62, Object["getOwnPropertyNames"](_0x2f7f62)));
      }
    }
    function _0x2f681e(_0x4534ba, _0x449585, _0x1660d6, _0x9cca9) {
      var _0x35ca83 = _0x18a291(_0x4534ba), _0x1762aa = _0x18a291(_0x449585), _0x5578b9 = _0x18a291(_0x1660d6), _0x51ba06 = _0x18a291(_0x9cca9);
      try {
        if (typeof firestorelisteners === "undefined") firestorelisteners = {};
        this["firestorelisteners"][_0x35ca83 + "/collection/"](), window["unityInstance"]["SendMessage"](_0x1762aa, _0x5578b9, "Success: listener was removed");
      } catch (_0x1a201f) {
        window["unityInstance"]["SendMessage"](_0x1762aa, _0x51ba06, JSON["stringify"](_0x1a201f, Object["getOwnPropertyNames"](_0x1a201f)));
      }
    }
    function _0x403fa4(_0x58eebc, _0x555986, _0x3724e8, _0x4458da, _0x1a9d01) {
      var _0xc8f0a = _0x18a291(_0x58eebc), _0x27e482 = _0x18a291(_0x555986), _0x1f90d1 = _0x18a291(_0x3724e8), _0x473f41 = _0x18a291(_0x4458da), _0x3413b7 = _0x18a291(_0x1a9d01);
      try {
        if (typeof firestorelisteners === "undefined") firestorelisteners = {};
        this["firestorelisteners"][_0xc8f0a + "/" + _0x27e482](), window["unityInstance"]["SendMessage"](_0x1f90d1, _0x473f41, "Success: listener was removed");
      } catch (_0x56762d) {
        window["unityInstance"]["SendMessage"](_0x1f90d1, _0x3413b7, JSON["stringify"](_0x56762d, Object["getOwnPropertyNames"](_0x56762d)));
      }
    }
    function _0x87476b(_0x2573a3, _0x5e9b91, _0xb976b6, _0xa8976e) {
      var _0x34c532 = _0x18a291(_0x2573a3), _0x4b9f14 = _0x18a291(_0x5e9b91), _0x369beb = _0x18a291(_0xb976b6), _0x12cb59 = _0x18a291(_0xa8976e);
      try {
        firebase["database"]()["ref"](_0x34c532)["off"]("value"), window["unityInstance"]["SendMessage"](_0x4b9f14, _0x369beb, "Success: listener removed");
      } catch (_0xbaf43b) {
        window["unityInstance"]["SendMessage"](_0x4b9f14, _0x12cb59, JSON["stringify"](_0xbaf43b, Object["getOwnPropertyNames"](_0xbaf43b)));
      }
    }
    function _0x1ac9d7(_0x2522f6) {
      try {
        window["CrazyGames"]["SDK"]["store"]["buyItem"](window["unityStringify"](_0x2522f6))["then"](function (_0x2c5e81) {
          _0x23471d("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({purchaseResultJson: JSON["stringify"](_0x2c5e81)}));
        })["catch"](function (_0x5cb807) {
          _0x23471d("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({errorJson: JSON["stringify"](_0x5cb807)}));
        });
      } catch (_0x328c67) {
        window["UnitySDK"]["logError"]("Error while calling buyItem:", _0x328c67);
        var _0x293402 = {code: "unexpectedError", message: _0x328c67["message"] || "Unknown error"};
        _0x23471d("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({errorJson: JSON["stringify"](_0x293402)}));
      }
    }
    function _0x5a5c22(_0x7ce7dd) {
      try {
        window["CrazyGames"]["SDK"]["store"]["setSandbox"](_0x7ce7dd === 1);
      } catch (_0x4fcbe8) {
        window["UnitySDK"]["logError"]("Error while calling setSandbox:", _0x4fcbe8);
      }
    }
    function _0x5cc73f(_0x1e9c60) {
      try {
        var _0x408bed = {encryptedScore: window["unityStringify"](_0x1e9c60)};
        window["CrazyGames"]["SDK"]["user"]["submitScore"](_0x408bed);
      } catch (_0x1b677d) {
        window["UnitySDK"]["logError"]("Error while calling submitScore:", _0x1b677d);
      }
    }
    function _0x276d5f(_0xa96d30, _0x44991d) {
      try {
        var _0x2329c3 = {encryptedScore: window["unityStringify"](_0xa96d30), score: _0x44991d};
        window["CrazyGames"]["SDK"]["user"]["submitScore"](_0x2329c3);
      } catch (_0x4212de) {
        window["UnitySDK"]["logError"]("Error while calling submitScore:", _0x4212de);
      }
    }
    function _0x5ee00f() {
      try {
        window["CrazyGames"]["SDK"]["data"]["syncUnityGameData"]();
      } catch (_0x1822a7) {
        window["UnitySDK"]["logError"]("Error while calling syncUnityGameData:", _0x1822a7);
      }
    }
    function _0x16911c(_0x3a8659, _0x453a60, _0x68578f, _0x21e406) {
      var _0x5ca7d2 = _0x18a291(_0x3a8659), _0x37e1c0 = _0x18a291(_0x453a60), _0x1cd3aa = _0x18a291(_0x68578f), _0x366853 = _0x18a291(_0x21e406);
      try {
        firebase["database"]()["ref"](_0x5ca7d2)["transaction"](function (_0x4fbb83) {
          return typeof _0x4fbb83 === "boolean" ? !_0x4fbb83 : !![];
        })["then"](function (_0x59ca4c) {
          window["unityInstance"]["SendMessage"](_0x37e1c0, _0x1cd3aa, "Success: transaction run in " + _0x5ca7d2);
        });
      } catch (_0x48bee5) {
        window["unityInstance"]["SendMessage"](_0x37e1c0, _0x366853, JSON["stringify"](_0x48bee5, Object["getOwnPropertyNames"](_0x48bee5)));
      }
    }
    function _0x3e55de(_0x2db41b, _0x29c605, _0x2e110c, _0x21d393, _0x249485, _0x836c77) {
      var _0x2a7fd1 = _0x18a291(_0x2db41b), _0x42101b = _0x18a291(_0x29c605), _0x161c3f = _0x18a291(_0x2e110c), _0x35d960 = _0x18a291(_0x21d393), _0x1a8909 = _0x18a291(_0x249485), _0x487efc = _0x18a291(_0x836c77);
      try {
        firebase["firestore"]()["collection"](_0x2a7fd1)["doc"](_0x42101b)["update"](JSON["parse"](_0x161c3f))["then"](function () {
          window["unityInstance"]["SendMessage"](_0x35d960, _0x1a8909, "Success: document " + _0x42101b + " was updated");
        })["catch"](function (_0x4d6638) {
          window["unityInstance"]["SendMessage"](_0x35d960, _0x487efc, JSON["stringify"](_0x4d6638, Object["getOwnPropertyNames"](_0x4d6638)));
        });
      } catch (_0x539903) {
        window["unityInstance"]["SendMessage"](_0x35d960, _0x487efc, JSON["stringify"](_0x539903, Object["getOwnPropertyNames"](_0x539903)));
      }
    }
    function _0x27cfff(_0x4e336c, _0x19f3d7, _0xfd2f61, _0x2dd402, _0x494456) {
      var _0x88822f = _0x18a291(_0x4e336c), _0xfa271 = _0x18a291(_0x19f3d7), _0x55259e = _0x18a291(_0xfd2f61), _0x3f80b4 = _0x18a291(_0x2dd402), _0x50c2ab = _0x18a291(_0x494456);
      try {
        firebase["database"]()["ref"](_0x88822f)["update"](JSON["parse"](_0xfa271))["then"](function (_0x19bea1) {
          window["unityInstance"]["SendMessage"](_0x55259e, _0x3f80b4, "Success: " + _0xfa271 + " was updated in " + _0x88822f);
        });
      } catch (_0x592dbf) {
        window["unityInstance"]["SendMessage"](_0x55259e, _0x50c2ab, JSON["stringify"](_0x592dbf, Object["getOwnPropertyNames"](_0x592dbf)));
      }
    }
    function _0xa4be77(_0x5cd531) {
      var _0x5702e9 = JSON["parse"](window["unityStringify"](_0x5cd531));
      try {
        window["CrazyGames"]["SDK"]["game"]["updateRoom"](_0x5702e9);
      } catch (_0x46c8e8) {
        window["UnitySDK"]["logError"]("Error while updating room:", _0x46c8e8);
      }
    }
    function _0x318f6b(_0x3e1dd8, _0x49d990, _0x1c34f0, _0x4d0f28, _0x24090b) {
      var _0x215e4e = _0x18a291(_0x3e1dd8), _0x713c6d = _0x18a291(_0x49d990), _0x2b46f6 = _0x18a291(_0x1c34f0), _0x3d997f = _0x18a291(_0x4d0f28), _0x401205 = _0x18a291(_0x24090b);
      try {
        firebase["storage"]()["ref"](_0x215e4e)["put"](_0x1e53d1(_0x713c6d))["then"](function (_0x4150c8) {
          window["unityInstance"]["SendMessage"](_0x2b46f6, _0x3d997f, "Success: data was posted to " + _0x215e4e);
        });
      } catch (_0xa505cc) {
        window["unityInstance"]["SendMessage"](_0x2b46f6, _0x401205, JSON["stringify"](_0xa505cc, Object["getOwnPropertyNames"](_0xa505cc)));
      }
      function _0x1e53d1(_0x1c1dcf) {
        var _0x27afce = window["atob"](_0x1c1dcf), _0x31c689 = _0x27afce["length"], _0x56db14 = new Uint8Array(_0x31c689);
        for (var _0x2a239d = 0; _0x2a239d < _0x31c689; _0x2a239d++) {
          _0x56db14[_0x2a239d] = _0x27afce["charCodeAt"](_0x2a239d);
        }
        return _0x56db14["buffer"];
      }
    }
    var _0x57a250 = {requestInstances: {}, nextRequestId: 1, loglevel: 2, SendTextToCSharpSide: function (_0x3f0c67, _0x340187, _0x20d079) {
      const _0x270cdf = new TextEncoder, _0x3ba308 = _0x270cdf["encode"](_0x20d079), _0x5eff05 = function (_0x531171, _0x568879) {
        return _0x186353["apply"](null, [_0x57a250["onallocbuffer"], _0x531171, _0x568879]);
      }(_0x3f0c67, _0x3ba308["length"]);
      _0x3106f7["set"](_0x3ba308, _0x5eff05), function (_0x49dcf5, _0x137e2a, _0x225dd6) {
        _0x37bd67["apply"](null, [_0x340187, _0x49dcf5, _0x137e2a, _0x225dd6]);
      }(_0x3f0c67, _0x5eff05, _0x3ba308["length"]);
    }, GetResponseHeaders: function (_0x15e373, _0x58fa87) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("GetResponseHeaders(" + _0x15e373 + ")");
      var _0x3784dc = "";
      if (document && document["cookie"]) {
        var _0x2daa4b = document["cookie"]["split"](";");
        for (var _0x58667d = 0; _0x58667d < _0x2daa4b["length"]; ++_0x58667d) {
          const _0x2f89cb = _0x2daa4b[_0x58667d]["trim"]();
          if (_0x2f89cb["length"] > 0) _0x3784dc += "Set-Cookie:" + _0x2f89cb + "\n";
        }
      }
      const _0x3a6604 = _0x57a250["requestInstances"][_0x15e373]["getAllResponseHeaders"]()["trim"]()["split"](/[\r\n]+/);
      _0x3a6604["forEach"](_0xc23d45 => {
        const _0x321952 = _0xc23d45["split"](": "), _0x55ce4b = _0x321952["shift"](), _0x34bd87 = _0x321952["join"](": ");
        if (_0x55ce4b !== "content-length") _0x3784dc += _0x55ce4b + ":" + _0x34bd87 + "\n";
      }), _0x57a250["SendTextToCSharpSide"](_0x15e373, _0x58fa87, _0x3784dc);
    }};
    function _0x375a49(_0x354cdc) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_Abort(" + _0x354cdc + ")");
      _0x57a250["requestInstances"][_0x354cdc]["abort"]();
    }
    function _0xa9285d(_0x4c6907, _0x1ac2ef, _0x92aee9, _0x55eba1, _0x315c53) {
      var _0x1545d7 = new URL(_0x18a291(_0x1ac2ef)), _0x3c4294 = _0x18a291(_0x4c6907);
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_Create (" + _0x57a250["nextRequestId"] + ", " + _0x3c4294 + ", " + _0x1545d7["toString"]() + ", " + _0x315c53 + ")");
      var _0x356d7f = new XMLHttpRequest;
      if (_0x92aee9 && _0x55eba1) {
        var _0x569768 = _0x18a291(_0x92aee9), _0x35f557 = _0x18a291(_0x55eba1);
        _0x356d7f["withCredentials"] = !![], _0x356d7f["open"](_0x3c4294, _0x1545d7["toString"](), !![], _0x569768, _0x35f557);
      } else _0x356d7f["withCredentials"] = _0x315c53, _0x356d7f["open"](_0x3c4294, _0x1545d7["toString"](), !![]);
      return _0x356d7f["responseType"] = "arraybuffer", _0x57a250["requestInstances"][_0x57a250["nextRequestId"]] = _0x356d7f, _0x57a250["nextRequestId"]++;
    }
    function _0x286ed5(_0x5780f2) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_Release(" + _0x5780f2 + ")");
      delete _0x57a250["requestInstances"][_0x5780f2];
    }
    function _0xc61f06(_0x16d710, _0x425c4b, _0x4f23a5) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_Send(" + _0x16d710 + ", " + _0x425c4b + ", " + _0x4f23a5 + ")");
      var _0x17faff = _0x57a250["requestInstances"][_0x16d710];
      try {
        if (_0x4f23a5 > 0) _0x17faff["send"](_0x3106f7["subarray"](_0x425c4b, _0x425c4b + _0x4f23a5)); else _0x17faff["send"]();
      } catch (_0x1ea677) {
        if (_0x57a250["loglevel"] <= 4) console["error"]("XHR_Send(" + _0x16d710 + "): " + _0x1ea677["name"] + " : " + _0x1ea677["message"]);
      }
    }
    function _0x3ec444(_0x97e5a) {
      _0x57a250["loglevel"] = _0x97e5a;
    }
    function _0x2349d7(_0x186fb5, _0x3ddd79, _0xce36c1) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetProgressHandler(" + _0x186fb5 + ")");
      var _0x9d4290 = _0x57a250["requestInstances"][_0x186fb5];
      if (_0x9d4290) {
        if (_0x3ddd79) _0x9d4290["onprogress"] = function _0x1d1ff5(_0x2f2296) {
          if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetProgressHandler download(" + _0x186fb5 + ", " + _0x2f2296["loaded"] + ", " + _0x2f2296["total"] + ")");
          _0x2f2296["lengthComputable"] && function (_0xac512a, _0x285031, _0x1c78fa) {
            _0x37bd67["apply"](null, [_0x3ddd79, _0xac512a, _0x285031, _0x1c78fa]);
          }(_0x186fb5, _0x2f2296["loaded"], _0x2f2296["total"]);
        };
        if (_0xce36c1) _0x9d4290["upload"]["addEventListener"]("progress", function _0x30abaa(_0x47c34a) {
          if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetProgressHandler upload(" + _0x186fb5 + ", " + _0x47c34a["loaded"] + ", " + _0x47c34a["total"] + ")");
          _0x47c34a["lengthComputable"] && function (_0x325991, _0x1adb5d, _0x4a901a) {
            _0x37bd67["apply"](null, [_0xce36c1, _0x325991, _0x1adb5d, _0x4a901a]);
          }(_0x186fb5, _0x47c34a["loaded"], _0x47c34a["total"]);
        }, !![]);
      }
    }
    function _0x48e44c(_0x468716, _0x54fba7, _0x292128) {
      var _0x14c627 = _0x18a291(_0x54fba7), _0x41b55b = _0x18a291(_0x292128);
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetRequestHeader(" + _0x14c627 + ", " + _0x41b55b + ")");
      if (_0x14c627 != "Cookie") _0x57a250["requestInstances"][_0x468716]["setRequestHeader"](_0x14c627, _0x41b55b); else {
        var _0x203944 = _0x41b55b["split"](";");
        for (var _0x1a4686 = 0; _0x1a4686 < _0x203944["length"]; _0x1a4686++) {
          document["cookie"] = _0x203944[_0x1a4686];
        }
      }
    }
    function _0x5f18a1(_0x418195, _0x22aeac, _0x5402d2, _0x515bd9, _0x286f8c, _0x186b66, _0x9a4b9f) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetResponseHandler(" + _0x418195 + ")");
      _0x57a250["onallocbuffer"] = _0x9a4b9f;
      var _0x4ffb50 = _0x57a250["requestInstances"][_0x418195];
      _0x4ffb50["onreadystatechange"] = _0x11582f => {
        if (_0x57a250["loglevel"] <= 1) console["log"](_0x418195 + " onreadystatechange(" + _0x4ffb50["readyState"] + ")");
        switch (_0x4ffb50["readyState"]) {
          case XMLHttpRequest["UNSENT"]:
            break;
          case XMLHttpRequest["OPENED"]:
            break;
          case XMLHttpRequest["HEADERS_RECEIVED"]:
            {
              _0x57a250["SendTextToCSharpSide"](_0x418195, _0x186b66, "HTTP/1.1 " + _0x4ffb50["status"] + " " + _0x4ffb50["statusText"] + "\n"), _0x57a250["GetResponseHeaders"](_0x418195, _0x186b66);
              break;
            }
          case XMLHttpRequest["LOADING"]:
            break;
          case XMLHttpRequest["DONE"]:
            break;
        }
      }, _0x4ffb50["onloadstart"] = _0x5eef47 => {
        if (_0x57a250["loglevel"] <= 1) console["log"](_0x418195 + " onloadstart: " + _0x5eef47);
      }, _0x4ffb50["onload"] = function _0xaa18ca(_0x416486) {
        if (_0x57a250["loglevel"] <= 1) console["log"](_0x418195 + " onload(" + _0x4ffb50["status"] + ", " + _0x4ffb50["statusText"] + ")");
        if (_0x22aeac) {
          var _0x1f5267 = 0, _0x3174b5 = 0;
          if (!!_0x4ffb50["response"]) {
            var _0x280f67 = _0x4ffb50["response"];
            _0x1f5267 = _0x280f67["byteLength"], _0x57a250["SendTextToCSharpSide"](_0x418195, _0x186b66, "content-length:" + _0x1f5267 + "\n\n"), _0x3174b5 = function (_0x1dd07c, _0x41d2aa) {
              return _0x186353["apply"](null, [_0x9a4b9f, _0x1dd07c, _0x41d2aa]);
            }(_0x418195, _0x1f5267);
            var _0x13538d = new Uint8Array(_0x280f67), _0x3be5ca = _0x3106f7["subarray"](_0x3174b5, _0x3174b5 + _0x1f5267);
            _0x3be5ca["set"](_0x13538d);
          } else _0x57a250["SendTextToCSharpSide"](_0x418195, _0x186b66, "content-length:0\n\n");
          (function (_0x4cae7e, _0x452e70, _0x1b3d64) {
            _0x37bd67["apply"](null, [_0x22aeac, _0x4cae7e, _0x452e70, _0x1b3d64]);
          }(_0x418195, _0x3174b5, _0x1f5267));
        }
      };
      _0x5402d2 && (_0x4ffb50["onerror"] = function _0x12d049(_0x54d628) {
        function _0x1b2255(_0x61d09b) {
          var _0x1b635e = _0x437c42(_0x61d09b) + 1, _0x4e14fc = _0x20b90f(_0x1b635e);
          _0x22f9a7(_0x61d09b, _0x3106f7, _0x4e14fc, _0x1b635e), function (_0x1b9b99, _0x28589a) {
            _0x5ec192["apply"](null, [_0x5402d2, _0x1b9b99, _0x28589a]);
          }(_0x418195, _0x4e14fc), _0x54ce38(_0x4e14fc);
        }
        if (_0x54d628["error"]) _0x1b2255(_0x54d628["error"]); else _0x1b2255("Unknown Error! Maybe a CORS porblem?");
      });
      if (_0x515bd9) _0x4ffb50["ontimeout"] = function _0xd255da(_0x2ce6c5) {
        (function (_0x2bb38a) {
          _0x9d0597["apply"](null, [_0x515bd9, _0x2bb38a]);
        }(_0x418195));
      };
      if (_0x286f8c) _0x4ffb50["onabort"] = function _0x5ba14f(_0x5c8283) {
        (function (_0x318016) {
          _0x9d0597["apply"](null, [_0x286f8c, _0x318016]);
        }(_0x418195));
      };
    }
    function _0x1f9165(_0x20c057, _0x412625) {
      if (_0x57a250["loglevel"] <= 1) console["log"]("XHR_SetTimeout(" + _0x20c057 + ", " + _0x412625 + ")");
      _0x57a250["requestInstances"][_0x20c057]["timeout"] = _0x412625;
    }
    function _0x13250c(_0x337b7a) {
      return _0x20b90f(_0x337b7a + 16) + 16;
    }
    function _0x36cf0f(_0x2e2ed9) {
      this["excPtr"] = _0x2e2ed9, this["ptr"] = _0x2e2ed9 - 16, this["set_type"] = function (_0x3df93c) {
        _0x16bc78[this["ptr"] + 4 >> 2] = _0x3df93c;
      }, this["get_type"] = function () {
        return _0x16bc78[this["ptr"] + 4 >> 2];
      }, this["set_destructor"] = function (_0x28564e) {
        _0x16bc78[this["ptr"] + 8 >> 2] = _0x28564e;
      }, this["get_destructor"] = function () {
        return _0x16bc78[this["ptr"] + 8 >> 2];
      }, this["set_refcount"] = function (_0x47b852) {
        _0x16bc78[this["ptr"] >> 2] = _0x47b852;
      }, this["set_caught"] = function (_0xa7af4d) {
        _0xa7af4d = _0xa7af4d ? 1 : 0, _0x107f71[this["ptr"] + 12 >> 0] = _0xa7af4d;
      }, this["get_caught"] = function () {
        return _0x107f71[this["ptr"] + 12 >> 0] != 0;
      }, this["set_rethrown"] = function (_0x6902c8) {
        _0x6902c8 = _0x6902c8 ? 1 : 0, _0x107f71[this["ptr"] + 13 >> 0] = _0x6902c8;
      }, this["get_rethrown"] = function () {
        return _0x107f71[this["ptr"] + 13 >> 0] != 0;
      }, this["init"] = function (_0x4e73c7, _0x3a260a) {
        this["set_type"](_0x4e73c7), this["set_destructor"](_0x3a260a), this["set_refcount"](0), this["set_caught"](![]), this["set_rethrown"](![]);
      }, this["add_ref"] = function () {
        var _0x28e802 = _0x16bc78[this["ptr"] >> 2];
        _0x16bc78[this["ptr"] >> 2] = _0x28e802 + 1;
      }, this["release_ref"] = function () {
        var _0x2e7ed8 = _0x16bc78[this["ptr"] >> 2];
        return _0x16bc78[this["ptr"] >> 2] = _0x2e7ed8 - 1, _0x2e7ed8 === 1;
      };
    }
    function _0x45722b(_0x2630de) {
      this["free"] = function () {
        _0x54ce38(this["ptr"]), this["ptr"] = 0;
      }, this["set_base_ptr"] = function (_0x2dbaf0) {
        _0x16bc78[this["ptr"] >> 2] = _0x2dbaf0;
      }, this["get_base_ptr"] = function () {
        return _0x16bc78[this["ptr"] >> 2];
      }, this["set_adjusted_ptr"] = function (_0x59cc80) {
        _0x16bc78[this["ptr"] + 4 >> 2] = _0x59cc80;
      }, this["get_adjusted_ptr_addr"] = function () {
        return this["ptr"] + 4;
      }, this["get_adjusted_ptr"] = function () {
        return _0x16bc78[this["ptr"] + 4 >> 2];
      }, this["get_exception_ptr"] = function () {
        var _0x453e44 = _0x42c1e2(this["get_exception_info"]()["get_type"]());
        if (_0x453e44) return _0x16bc78[this["get_base_ptr"]() >> 2];
        var _0x25bf2a = this["get_adjusted_ptr"]();
        if (_0x25bf2a !== 0) return _0x25bf2a;
        return this["get_base_ptr"]();
      }, this["get_exception_info"] = function () {
        return new _0x36cf0f(this["get_base_ptr"]());
      }, _0x2630de === undefined ? (this["ptr"] = _0x20b90f(8), this["set_adjusted_ptr"](0)) : this["ptr"] = _0x2630de;
    }
    var _0x4cd7ed = [];
    function _0x121579(_0x984938) {
      _0x984938["add_ref"]();
    }
    var _0x1b04a6 = 0;
    function _0x9b3168(_0x3a3c3d) {
      var _0x237edd = new _0x45722b(_0x3a3c3d), _0x384285 = _0x237edd["get_exception_info"]();
      return !_0x384285["get_caught"]() && (_0x384285["set_caught"](!![]), _0x1b04a6--), _0x384285["set_rethrown"](![]), _0x4cd7ed["push"](_0x237edd), _0x121579(_0x384285), _0x237edd["get_exception_ptr"]();
    }
    var _0x4121ea = 0;
    function _0x26a26e(_0x2f23d0) {
      return _0x54ce38(new _0x36cf0f(_0x2f23d0)["ptr"]);
    }
    function _0x39eeee(_0x30ac30) {
      if (_0x30ac30["release_ref"]() && !_0x30ac30["get_rethrown"]()) {
        var _0x2b31d2 = _0x30ac30["get_destructor"]();
        _0x2b31d2 && function (_0x258c1b) {
          return _0x12e9fc["apply"](null, [_0x2b31d2, _0x258c1b]);
        }(_0x30ac30["excPtr"]), _0x26a26e(_0x30ac30["excPtr"]);
      }
    }
    function _0x243560() {
      _0x28ae7e(0);
      var _0x594026 = _0x4cd7ed["pop"]();
      _0x39eeee(_0x594026["get_exception_info"]()), _0x594026["free"](), _0x4121ea = 0;
    }
    function _0x1a2147(_0x950716) {
      var _0x3689a9 = new _0x45722b(_0x950716), _0x561861 = _0x3689a9["get_base_ptr"]();
      !_0x4121ea && (_0x4121ea = _0x561861);
      _0x3689a9["free"]();
      throw _0x561861;
    }
    function _0x200644() {
      var _0x21eb9c = _0x4121ea;
      if (!_0x21eb9c) return _0x5584c4(0), 0 | 0;
      var _0xad0b83 = new _0x36cf0f(_0x21eb9c), _0x5e0b1d = _0xad0b83["get_type"](), _0x54b504 = new _0x45722b;
      _0x54b504["set_base_ptr"](_0x21eb9c), _0x54b504["set_adjusted_ptr"](_0x21eb9c);
      if (!_0x5e0b1d) return _0x5584c4(0), _0x54b504["ptr"] | 0;
      var _0x3784f5 = Array["prototype"]["slice"]["call"](arguments);
      for (var _0xff2451 = 0; _0xff2451 < _0x3784f5["length"]; _0xff2451++) {
        var _0x5a518f = _0x3784f5[_0xff2451];
        if (_0x5a518f === 0 || _0x5a518f === _0x5e0b1d) break;
        if (_0x3f9422(_0x5a518f, _0x5e0b1d, _0x54b504["get_adjusted_ptr_addr"]())) return _0x5584c4(_0x5a518f), _0x54b504["ptr"] | 0;
      }
      return _0x5584c4(_0x5e0b1d), _0x54b504["ptr"] | 0;
    }
    function _0x278085() {
      var _0x3c7834 = _0x4121ea;
      if (!_0x3c7834) return _0x5584c4(0), 0 | 0;
      var _0x512ce9 = new _0x36cf0f(_0x3c7834), _0x4ba71a = _0x512ce9["get_type"](), _0x2b3e57 = new _0x45722b;
      _0x2b3e57["set_base_ptr"](_0x3c7834), _0x2b3e57["set_adjusted_ptr"](_0x3c7834);
      if (!_0x4ba71a) return _0x5584c4(0), _0x2b3e57["ptr"] | 0;
      var _0x655bd1 = Array["prototype"]["slice"]["call"](arguments);
      for (var _0x4235d4 = 0; _0x4235d4 < _0x655bd1["length"]; _0x4235d4++) {
        var _0x500ee3 = _0x655bd1[_0x4235d4];
        if (_0x500ee3 === 0 || _0x500ee3 === _0x4ba71a) break;
        if (_0x3f9422(_0x500ee3, _0x4ba71a, _0x2b3e57["get_adjusted_ptr_addr"]())) return _0x5584c4(_0x500ee3), _0x2b3e57["ptr"] | 0;
      }
      return _0x5584c4(_0x4ba71a), _0x2b3e57["ptr"] | 0;
    }
    function _0x2794f8() {
      var _0x5e2977 = _0x4121ea;
      if (!_0x5e2977) return _0x5584c4(0), 0 | 0;
      var _0x4cad29 = new _0x36cf0f(_0x5e2977), _0x2a3ceb = _0x4cad29["get_type"](), _0xc45f48 = new _0x45722b;
      _0xc45f48["set_base_ptr"](_0x5e2977), _0xc45f48["set_adjusted_ptr"](_0x5e2977);
      if (!_0x2a3ceb) return _0x5584c4(0), _0xc45f48["ptr"] | 0;
      var _0x5ca9b6 = Array["prototype"]["slice"]["call"](arguments);
      for (var _0x25e1f4 = 0; _0x25e1f4 < _0x5ca9b6["length"]; _0x25e1f4++) {
        var _0x3acba8 = _0x5ca9b6[_0x25e1f4];
        if (_0x3acba8 === 0 || _0x3acba8 === _0x2a3ceb) break;
        if (_0x3f9422(_0x3acba8, _0x2a3ceb, _0xc45f48["get_adjusted_ptr_addr"]())) return _0x5584c4(_0x3acba8), _0xc45f48["ptr"] | 0;
      }
      return _0x5584c4(_0x2a3ceb), _0xc45f48["ptr"] | 0;
    }
    function _0x522374() {
      var _0x5055ea = _0x4cd7ed["pop"]();
      !_0x5055ea && _0x18b2de("no exception to throw");
      var _0x194c88 = _0x5055ea["get_exception_info"](), _0x777f51 = _0x5055ea["get_base_ptr"]();
      !_0x194c88["get_rethrown"]() ? (_0x4cd7ed["push"](_0x5055ea), _0x194c88["set_rethrown"](!![]), _0x194c88["set_caught"](![]), _0x1b04a6++) : _0x5055ea["free"]();
      _0x4121ea = _0x777f51;
      throw _0x777f51;
    }
    function _0x184e83(_0xefac84, _0x4c394e, _0x58e792) {
      var _0x2ffd88 = new _0x36cf0f(_0xefac84);
      _0x2ffd88["init"](_0x4c394e, _0x58e792), _0x4121ea = _0xefac84, _0x1b04a6++;
      throw _0xefac84;
    }
    var _0x443222 = {splitPath: function (_0x221f15) {
      var _0x3b624f = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
      return _0x3b624f["exec"](_0x221f15)["slice"](1);
    }, normalizeArray: function (_0x469482, _0x3be29e) {
      var _0x3c2974 = 0;
      for (var _0x50b033 = _0x469482["length"] - 1; _0x50b033 >= 0; _0x50b033--) {
        var _0x568069 = _0x469482[_0x50b033];
        if (_0x568069 === ".") _0x469482["splice"](_0x50b033, 1); else {
          if (_0x568069 === "..") _0x469482["splice"](_0x50b033, 1), _0x3c2974++; else _0x3c2974 && (_0x469482["splice"](_0x50b033, 1), _0x3c2974--);
        }
      }
      if (_0x3be29e) for (; _0x3c2974; _0x3c2974--) {
        _0x469482["unshift"]("..");
      }
      return _0x469482;
    }, normalize: function (_0x51d785) {
      var _0x139aa9 = _0x51d785["charAt"](0) === "/", _0x101423 = _0x51d785["substr"](-1) === "/";
      return _0x51d785 = _0x443222["normalizeArray"](_0x51d785["split"]("/")["filter"](function (_0x4f03c1) {
        return !!_0x4f03c1;
      }), !_0x139aa9)["join"]("/"), !_0x51d785 && !_0x139aa9 && (_0x51d785 = "."), _0x51d785 && _0x101423 && (_0x51d785 += "/"), (_0x139aa9 ? "/" : "") + _0x51d785;
    }, dirname: function (_0x15acb9) {
      var _0x4170fa = _0x443222["splitPath"](_0x15acb9), _0x466a4f = _0x4170fa[0], _0x2e057f = _0x4170fa[1];
      if (!_0x466a4f && !_0x2e057f) return ".";
      return _0x2e057f && (_0x2e057f = _0x2e057f["substr"](0, _0x2e057f["length"] - 1)), _0x466a4f + _0x2e057f;
    }, basename: function (_0x2f9364) {
      if (_0x2f9364 === "/") return "/";
      _0x2f9364 = _0x443222["normalize"](_0x2f9364), _0x2f9364 = _0x2f9364["replace"](/\/$/, "");
      var _0xfe15b = _0x2f9364["lastIndexOf"]("/");
      if (_0xfe15b === -1) return _0x2f9364;
      return _0x2f9364["substr"](_0xfe15b + 1);
    }, extname: function (_0x26c2a6) {
      return _0x443222["splitPath"](_0x26c2a6)[3];
    }, join: function () {
      var _0x33f0c2 = Array["prototype"]["slice"]["call"](arguments, 0);
      return _0x443222["normalize"](_0x33f0c2["join"]("/"));
    }, join2: function (_0x47f358, _0xdffb3f) {
      return _0x443222["normalize"](_0x47f358 + "/" + _0xdffb3f);
    }};
    function _0x4d1a9c() {
      if (typeof crypto == "object" && typeof crypto["getRandomValues"] == "function") {
        var _0x3854b8 = new Uint8Array(1);
        return function () {
          return crypto["getRandomValues"](_0x3854b8), _0x3854b8[0];
        };
      } else {
        if (_0x38154b) try {
          var _0x57053e = require("crypto");
          return function () {
            return _0x57053e["randomBytes"](1)[0];
          };
        } catch (_0x497642) {}
      }
      return function () {
        _0x18b2de("randomDevice");
      };
    }
    var _0x1ce26b = {resolve: function () {
      var _0x56b058 = "", _0x5e2407 = ![];
      for (var _0x188251 = arguments["length"] - 1; _0x188251 >= -1 && !_0x5e2407; _0x188251--) {
        var _0x201566 = _0x188251 >= 0 ? arguments[_0x188251] : _0x3fac35["cwd"]();
        if (typeof _0x201566 != "string") throw new TypeError("Arguments to path.resolve must be strings"); else {
          if (!_0x201566) return "";
        }
        _0x56b058 = _0x201566 + "/" + _0x56b058, _0x5e2407 = _0x201566["charAt"](0) === "/";
      }
      return _0x56b058 = _0x443222["normalizeArray"](_0x56b058["split"]("/")["filter"](function (_0x20c793) {
        return !!_0x20c793;
      }), !_0x5e2407)["join"]("/"), (_0x5e2407 ? "/" : "") + _0x56b058 || ".";
    }, relative: function (_0x3ee91c, _0x2fcee2) {
      _0x3ee91c = _0x1ce26b["resolve"](_0x3ee91c)["substr"](1), _0x2fcee2 = _0x1ce26b["resolve"](_0x2fcee2)["substr"](1);
      function _0x51db32(_0x1f1d14) {
        var _0x2e7c39 = 0;
        for (; _0x2e7c39 < _0x1f1d14["length"]; _0x2e7c39++) {
          if (_0x1f1d14[_0x2e7c39] !== "") break;
        }
        var _0x1ba17f = _0x1f1d14["length"] - 1;
        for (; _0x1ba17f >= 0; _0x1ba17f--) {
          if (_0x1f1d14[_0x1ba17f] !== "") break;
        }
        if (_0x2e7c39 > _0x1ba17f) return [];
        return _0x1f1d14["slice"](_0x2e7c39, _0x1ba17f - _0x2e7c39 + 1);
      }
      var _0x5f2d16 = _0x51db32(_0x3ee91c["split"]("/")), _0x3c8105 = _0x51db32(_0x2fcee2["split"]("/")), _0x38202a = Math["min"](_0x5f2d16["length"], _0x3c8105["length"]), _0x121aa2 = _0x38202a;
      for (var _0x20dd32 = 0; _0x20dd32 < _0x38202a; _0x20dd32++) {
        if (_0x5f2d16[_0x20dd32] !== _0x3c8105[_0x20dd32]) {
          _0x121aa2 = _0x20dd32;
          break;
        }
      }
      var _0x5e7870 = [];
      for (var _0x20dd32 = _0x121aa2; _0x20dd32 < _0x5f2d16["length"]; _0x20dd32++) {
        _0x5e7870["push"]("..");
      }
      return _0x5e7870 = _0x5e7870["concat"](_0x3c8105["slice"](_0x121aa2)), _0x5e7870["join"]("/");
    }}, _0x2db16c = {ttys: [], init: function () {}, shutdown: function () {}, register: function (_0x55c849, _0x30112e) {
      _0x2db16c["ttys"][_0x55c849] = {input: [], output: [], ops: _0x30112e}, _0x3fac35["registerDevice"](_0x55c849, _0x2db16c["stream_ops"]);
    }, stream_ops: {open: function (_0x595759) {
      var _0x483013 = _0x2db16c["ttys"][_0x595759["node"]["rdev"]];
      if (!_0x483013) throw new _0x3fac35["ErrnoError"](43);
      _0x595759["tty"] = _0x483013, _0x595759["seekable"] = ![];
    }, close: function (_0x2571fe) {
      _0x2571fe["tty"]["ops"]["flush"](_0x2571fe["tty"]);
    }, flush: function (_0x15db67) {
      _0x15db67["tty"]["ops"]["flush"](_0x15db67["tty"]);
    }, read: function (_0x3201da, _0x18070f, _0x1986a8, _0x23bc95, _0x4a82a1) {
      if (!_0x3201da["tty"] || !_0x3201da["tty"]["ops"]["get_char"]) throw new _0x3fac35["ErrnoError"](60);
      var _0x3e799a = 0;
      for (var _0x237f46 = 0; _0x237f46 < _0x23bc95; _0x237f46++) {
        var _0x15793c;
        try {
          _0x15793c = _0x3201da["tty"]["ops"]["get_char"](_0x3201da["tty"]);
        } catch (_0x35ab2a) {
          throw new _0x3fac35["ErrnoError"](29);
        }
        if (_0x15793c === undefined && _0x3e799a === 0) throw new _0x3fac35["ErrnoError"](6);
        if (_0x15793c === null || _0x15793c === undefined) break;
        _0x3e799a++, _0x18070f[_0x1986a8 + _0x237f46] = _0x15793c;
      }
      return _0x3e799a && (_0x3201da["node"]["timestamp"] = Date["now"]()), _0x3e799a;
    }, write: function (_0x8a6a48, _0xd2e008, _0x542796, _0x2b427f, _0x945fed) {
      if (!_0x8a6a48["tty"] || !_0x8a6a48["tty"]["ops"]["put_char"]) throw new _0x3fac35["ErrnoError"](60);
      try {
        for (var _0x25ce16 = 0; _0x25ce16 < _0x2b427f; _0x25ce16++) {
          _0x8a6a48["tty"]["ops"]["put_char"](_0x8a6a48["tty"], _0xd2e008[_0x542796 + _0x25ce16]);
        }
      } catch (_0x5f4305) {
        throw new _0x3fac35["ErrnoError"](29);
      }
      return _0x2b427f && (_0x8a6a48["node"]["timestamp"] = Date["now"]()), _0x25ce16;
    }}, default_tty_ops: {get_char: function (_0x51ded2) {
      if (!_0x51ded2["input"]["length"]) {
        var _0x10a619 = null;
        if (_0x38154b) {
          var _0xa7ef5c = 256, _0x449079 = Buffer["alloc"](_0xa7ef5c), _0x36cfa0 = 0;
          try {
            _0x36cfa0 = _0x4d30a2["readSync"](process["stdin"]["fd"], _0x449079, 0, _0xa7ef5c, -1);
          } catch (_0x15ed43) {
            if (_0x15ed43["toString"]()["includes"]("EOF")) _0x36cfa0 = 0; else throw _0x15ed43;
          }
          _0x36cfa0 > 0 ? _0x10a619 = _0x449079["slice"](0, _0x36cfa0)["toString"]("utf-8") : _0x10a619 = null;
        } else {
          if (typeof window != "undefined" && typeof window["prompt"] == "function") _0x10a619 = window["prompt"]("Input: "), _0x10a619 !== null && (_0x10a619 += "\n"); else typeof readline == "function" && (_0x10a619 = readline(), _0x10a619 !== null && (_0x10a619 += "\n"));
        }
        if (!_0x10a619) return null;
        _0x51ded2["input"] = _0x9911f7(_0x10a619, !![]);
      }
      return _0x51ded2["input"]["shift"]();
    }, put_char: function (_0x10a996, _0x522768) {
      if (_0x522768 === null || _0x522768 === 10) _0x36449c(_0x34740e(_0x10a996["output"], 0)), _0x10a996["output"] = []; else {
        if (_0x522768 != 0) _0x10a996["output"]["push"](_0x522768);
      }
    }, flush: function (_0x69f95e) {
      _0x69f95e["output"] && _0x69f95e["output"]["length"] > 0 && (_0x36449c(_0x34740e(_0x69f95e["output"], 0)), _0x69f95e["output"] = []);
    }}, default_tty1_ops: {put_char: function (_0x39c32a, _0x149b8c) {
      if (_0x149b8c === null || _0x149b8c === 10) _0x1835dc(_0x34740e(_0x39c32a["output"], 0)), _0x39c32a["output"] = []; else {
        if (_0x149b8c != 0) _0x39c32a["output"]["push"](_0x149b8c);
      }
    }, flush: function (_0xc963fc) {
      _0xc963fc["output"] && _0xc963fc["output"]["length"] > 0 && (_0x1835dc(_0x34740e(_0xc963fc["output"], 0)), _0xc963fc["output"] = []);
    }}};
    function _0x1c4b5f(_0x1e05a4, _0x38d333) {
      _0x3106f7["fill"](0, _0x1e05a4, _0x1e05a4 + _0x38d333);
    }
    function _0x155b39(_0x4c2a81, _0x2b40e5) {
      return Math["ceil"](_0x4c2a81 / _0x2b40e5) * _0x2b40e5;
    }
    function _0x8c650a(_0xdcb1f9) {
      _0xdcb1f9 = _0x155b39(_0xdcb1f9, 65536);
      var _0x17d116 = _0x306905(65536, _0xdcb1f9);
      if (!_0x17d116) return 0;
      return _0x1c4b5f(_0x17d116, _0xdcb1f9), _0x17d116;
    }
    var _0x5875d5 = {ops_table: null, mount: function (_0x30122e) {
      return _0x5875d5["createNode"](null, "/", 16384 | 511, 0);
    }, createNode: function (_0x57637c, _0x34ba07, _0x2a8aac, _0x51723b) {
      if (_0x3fac35["isBlkdev"](_0x2a8aac) || _0x3fac35["isFIFO"](_0x2a8aac)) throw new _0x3fac35["ErrnoError"](63);
      !_0x5875d5["ops_table"] && (_0x5875d5["ops_table"] = {dir: {node: {getattr: _0x5875d5["node_ops"]["getattr"], setattr: _0x5875d5["node_ops"]["setattr"], lookup: _0x5875d5["node_ops"]["lookup"], mknod: _0x5875d5["node_ops"]["mknod"], rename: _0x5875d5["node_ops"]["rename"], unlink: _0x5875d5["node_ops"]["unlink"], rmdir: _0x5875d5["node_ops"]["rmdir"], readdir: _0x5875d5["node_ops"]["readdir"], symlink: _0x5875d5["node_ops"]["symlink"]}, stream: {llseek: _0x5875d5["stream_ops"]["llseek"]}}, file: {node: {getattr: _0x5875d5["node_ops"]["getattr"], setattr: _0x5875d5["node_ops"]["setattr"]}, stream: {llseek: _0x5875d5["stream_ops"]["llseek"], read: _0x5875d5["stream_ops"]["read"], write: _0x5875d5["stream_ops"]["write"], allocate: _0x5875d5["stream_ops"]["allocate"], mmap: _0x5875d5["stream_ops"]["mmap"], msync: _0x5875d5["stream_ops"]["msync"]}}, link: {node: {getattr: _0x5875d5["node_ops"]["getattr"], setattr: _0x5875d5["node_ops"]["setattr"], readlink: _0x5875d5["node_ops"]["readlink"]}, stream: {}}, chrdev: {node: {getattr: _0x5875d5["node_ops"]["getattr"], setattr: _0x5875d5["node_ops"]["setattr"]}, stream: _0x3fac35["chrdev_stream_ops"]}});
      var _0x11965a = _0x3fac35["createNode"](_0x57637c, _0x34ba07, _0x2a8aac, _0x51723b);
      if (_0x3fac35["isDir"](_0x11965a["mode"])) _0x11965a["node_ops"] = _0x5875d5["ops_table"]["dir"]["node"], _0x11965a["stream_ops"] = _0x5875d5["ops_table"]["dir"]["stream"], _0x11965a["contents"] = {}; else {
        if (_0x3fac35["isFile"](_0x11965a["mode"])) _0x11965a["node_ops"] = _0x5875d5["ops_table"]["file"]["node"], _0x11965a["stream_ops"] = _0x5875d5["ops_table"]["file"]["stream"], _0x11965a["usedBytes"] = 0, _0x11965a["contents"] = null; else {
          if (_0x3fac35["isLink"](_0x11965a["mode"])) _0x11965a["node_ops"] = _0x5875d5["ops_table"]["link"]["node"], _0x11965a["stream_ops"] = _0x5875d5["ops_table"]["link"]["stream"]; else _0x3fac35["isChrdev"](_0x11965a["mode"]) && (_0x11965a["node_ops"] = _0x5875d5["ops_table"]["chrdev"]["node"], _0x11965a["stream_ops"] = _0x5875d5["ops_table"]["chrdev"]["stream"]);
        }
      }
      return _0x11965a["timestamp"] = Date["now"](), _0x57637c && (_0x57637c["contents"][_0x34ba07] = _0x11965a, _0x57637c["timestamp"] = _0x11965a["timestamp"]), _0x11965a;
    }, getFileDataAsTypedArray: function (_0x1ada8d) {
      if (!_0x1ada8d["contents"]) return new Uint8Array(0);
      if (_0x1ada8d["contents"]["subarray"]) return _0x1ada8d["contents"]["subarray"](0, _0x1ada8d["usedBytes"]);
      return new Uint8Array(_0x1ada8d["contents"]);
    }, expandFileStorage: function (_0x2ddf15, _0x46ef3b) {
      var _0x54cfe1 = _0x2ddf15["contents"] ? _0x2ddf15["contents"]["length"] : 0;
      if (_0x54cfe1 >= _0x46ef3b) return;
      var _0x402479 = 1024 * 1024;
      _0x46ef3b = Math["max"](_0x46ef3b, _0x54cfe1 * (_0x54cfe1 < _0x402479 ? 2 : 1.125) >>> 0);
      if (_0x54cfe1 != 0) _0x46ef3b = Math["max"](_0x46ef3b, 256);
      var _0x15768f = _0x2ddf15["contents"];
      _0x2ddf15["contents"] = new Uint8Array(_0x46ef3b);
      if (_0x2ddf15["usedBytes"] > 0) _0x2ddf15["contents"]["set"](_0x15768f["subarray"](0, _0x2ddf15["usedBytes"]), 0);
    }, resizeFileStorage: function (_0x5ed95a, _0x1fbf74) {
      if (_0x5ed95a["usedBytes"] == _0x1fbf74) return;
      if (_0x1fbf74 == 0) _0x5ed95a["contents"] = null, _0x5ed95a["usedBytes"] = 0; else {
        var _0x512b68 = _0x5ed95a["contents"];
        _0x5ed95a["contents"] = new Uint8Array(_0x1fbf74), _0x512b68 && _0x5ed95a["contents"]["set"](_0x512b68["subarray"](0, Math["min"](_0x1fbf74, _0x5ed95a["usedBytes"]))), _0x5ed95a["usedBytes"] = _0x1fbf74;
      }
    }, node_ops: {getattr: function (_0x492f28) {
      var _0x7e4bf2 = {};
      _0x7e4bf2["dev"] = _0x3fac35["isChrdev"](_0x492f28["mode"]) ? _0x492f28["id"] : 1, _0x7e4bf2["ino"] = _0x492f28["id"], _0x7e4bf2["mode"] = _0x492f28["mode"], _0x7e4bf2["nlink"] = 1, _0x7e4bf2["uid"] = 0, _0x7e4bf2["gid"] = 0, _0x7e4bf2["rdev"] = _0x492f28["rdev"];
      if (_0x3fac35["isDir"](_0x492f28["mode"])) _0x7e4bf2["size"] = 4096; else {
        if (_0x3fac35["isFile"](_0x492f28["mode"])) _0x7e4bf2["size"] = _0x492f28["usedBytes"]; else _0x3fac35["isLink"](_0x492f28["mode"]) ? _0x7e4bf2["size"] = _0x492f28["link"]["length"] : _0x7e4bf2["size"] = 0;
      }
      return _0x7e4bf2["atime"] = new Date(_0x492f28["timestamp"]), _0x7e4bf2["mtime"] = new Date(_0x492f28["timestamp"]), _0x7e4bf2["ctime"] = new Date(_0x492f28["timestamp"]), _0x7e4bf2["blksize"] = 4096, _0x7e4bf2["blocks"] = Math["ceil"](_0x7e4bf2["size"] / _0x7e4bf2["blksize"]), _0x7e4bf2;
    }, setattr: function (_0x579b00, _0x225307) {
      _0x225307["mode"] !== undefined && (_0x579b00["mode"] = _0x225307["mode"]), _0x225307["timestamp"] !== undefined && (_0x579b00["timestamp"] = _0x225307["timestamp"]), _0x225307["size"] !== undefined && _0x5875d5["resizeFileStorage"](_0x579b00, _0x225307["size"]);
    }, lookup: function (_0x423c76, _0x1a3fa2) {
      throw _0x3fac35["genericErrors"][44];
    }, mknod: function (_0x1e0552, _0x49149c, _0x39eb59, _0x3a84fe) {
      return _0x5875d5["createNode"](_0x1e0552, _0x49149c, _0x39eb59, _0x3a84fe);
    }, rename: function (_0x1bfe90, _0x210ca2, _0x562325) {
      if (_0x3fac35["isDir"](_0x1bfe90["mode"])) {
        var _0x2b1dc3;
        try {
          _0x2b1dc3 = _0x3fac35["lookupNode"](_0x210ca2, _0x562325);
        } catch (_0xf382cf) {}
        if (_0x2b1dc3) for (var _0xe13466 in _0x2b1dc3["contents"]) {
          throw new _0x3fac35["ErrnoError"](55);
        }
      }
      delete _0x1bfe90["parent"]["contents"][_0x1bfe90["name"]], _0x1bfe90["parent"]["timestamp"] = Date["now"](), _0x1bfe90["name"] = _0x562325, _0x210ca2["contents"][_0x562325] = _0x1bfe90, _0x210ca2["timestamp"] = _0x1bfe90["parent"]["timestamp"], _0x1bfe90["parent"] = _0x210ca2;
    }, unlink: function (_0x4fc942, _0x1dd74c) {
      delete _0x4fc942["contents"][_0x1dd74c], _0x4fc942["timestamp"] = Date["now"]();
    }, rmdir: function (_0x27def8, _0x4c2824) {
      var _0x3d8e2f = _0x3fac35["lookupNode"](_0x27def8, _0x4c2824);
      for (var _0x3f0110 in _0x3d8e2f["contents"]) {
        throw new _0x3fac35["ErrnoError"](55);
      }
      delete _0x27def8["contents"][_0x4c2824], _0x27def8["timestamp"] = Date["now"]();
    }, readdir: function (_0x48f4d2) {
      var _0x4590c9 = [".", ".."];
      for (var _0x5790b4 in _0x48f4d2["contents"]) {
        if (!_0x48f4d2["contents"]["hasOwnProperty"](_0x5790b4)) continue;
        _0x4590c9["push"](_0x5790b4);
      }
      return _0x4590c9;
    }, symlink: function (_0x4425b7, _0x2685f7, _0x18bc29) {
      var _0x4e179b = _0x5875d5["createNode"](_0x4425b7, _0x2685f7, 511 | 40960, 0);
      return _0x4e179b["link"] = _0x18bc29, _0x4e179b;
    }, readlink: function (_0x166334) {
      if (!_0x3fac35["isLink"](_0x166334["mode"])) throw new _0x3fac35["ErrnoError"](28);
      return _0x166334["link"];
    }}, stream_ops: {read: function (_0x4224bc, _0x3e03fb, _0x177e9f, _0xecf37c, _0x5994cf) {
      var _0x58ca80 = _0x4224bc["node"]["contents"];
      if (_0x5994cf >= _0x4224bc["node"]["usedBytes"]) return 0;
      var _0x5bbcf0 = Math["min"](_0x4224bc["node"]["usedBytes"] - _0x5994cf, _0xecf37c);
      if (_0x5bbcf0 > 8 && _0x58ca80["subarray"]) _0x3e03fb["set"](_0x58ca80["subarray"](_0x5994cf, _0x5994cf + _0x5bbcf0), _0x177e9f); else {
        for (var _0x3028a7 = 0; _0x3028a7 < _0x5bbcf0; _0x3028a7++) _0x3e03fb[_0x177e9f + _0x3028a7] = _0x58ca80[_0x5994cf + _0x3028a7];
      }
      return _0x5bbcf0;
    }, write: function (_0x2522dc, _0x4a8599, _0x58701c, _0x4787b1, _0x421f2f, _0x333160) {
      _0x4a8599["buffer"] === _0x107f71["buffer"] && (_0x333160 = ![]);
      if (!_0x4787b1) return 0;
      var _0x1660d5 = _0x2522dc["node"];
      _0x1660d5["timestamp"] = Date["now"]();
      if (_0x4a8599["subarray"] && (!_0x1660d5["contents"] || _0x1660d5["contents"]["subarray"])) {
        if (_0x333160) return _0x1660d5["contents"] = _0x4a8599["subarray"](_0x58701c, _0x58701c + _0x4787b1), _0x1660d5["usedBytes"] = _0x4787b1, _0x4787b1; else {
          if (_0x1660d5["usedBytes"] === 0 && _0x421f2f === 0) return _0x1660d5["contents"] = _0x4a8599["slice"](_0x58701c, _0x58701c + _0x4787b1), _0x1660d5["usedBytes"] = _0x4787b1, _0x4787b1; else {
            if (_0x421f2f + _0x4787b1 <= _0x1660d5["usedBytes"]) return _0x1660d5["contents"]["set"](_0x4a8599["subarray"](_0x58701c, _0x58701c + _0x4787b1), _0x421f2f), _0x4787b1;
          }
        }
      }
      _0x5875d5["expandFileStorage"](_0x1660d5, _0x421f2f + _0x4787b1);
      if (_0x1660d5["contents"]["subarray"] && _0x4a8599["subarray"]) _0x1660d5["contents"]["set"](_0x4a8599["subarray"](_0x58701c, _0x58701c + _0x4787b1), _0x421f2f); else for (var _0x5de9db = 0; _0x5de9db < _0x4787b1; _0x5de9db++) {
        _0x1660d5["contents"][_0x421f2f + _0x5de9db] = _0x4a8599[_0x58701c + _0x5de9db];
      }
      return _0x1660d5["usedBytes"] = Math["max"](_0x1660d5["usedBytes"], _0x421f2f + _0x4787b1), _0x4787b1;
    }, llseek: function (_0x196306, _0x4fc185, _0xaa2efb) {
      var _0x1c0686 = _0x4fc185;
      if (_0xaa2efb === 1) _0x1c0686 += _0x196306["position"]; else _0xaa2efb === 2 && (_0x3fac35["isFile"](_0x196306["node"]["mode"]) && (_0x1c0686 += _0x196306["node"]["usedBytes"]));
      if (_0x1c0686 < 0) throw new _0x3fac35["ErrnoError"](28);
      return _0x1c0686;
    }, allocate: function (_0x1d25b4, _0x47774e, _0x265ad9) {
      _0x5875d5["expandFileStorage"](_0x1d25b4["node"], _0x47774e + _0x265ad9), _0x1d25b4["node"]["usedBytes"] = Math["max"](_0x1d25b4["node"]["usedBytes"], _0x47774e + _0x265ad9);
    }, mmap: function (_0x28c3c3, _0x51885f, _0x42d0d8, _0x44a0f1, _0x28baf3, _0x4cb2db) {
      if (_0x51885f !== 0) throw new _0x3fac35["ErrnoError"](28);
      if (!_0x3fac35["isFile"](_0x28c3c3["node"]["mode"])) throw new _0x3fac35["ErrnoError"](43);
      var _0x58576a, _0x3a0cf2, _0x32d106 = _0x28c3c3["node"]["contents"];
      if (!(_0x4cb2db & 2) && _0x32d106["buffer"] === _0x5e5615) _0x3a0cf2 = ![], _0x58576a = _0x32d106["byteOffset"]; else {
        (_0x44a0f1 > 0 || _0x44a0f1 + _0x42d0d8 < _0x32d106["length"]) && (_0x32d106["subarray"] ? _0x32d106 = _0x32d106["subarray"](_0x44a0f1, _0x44a0f1 + _0x42d0d8) : _0x32d106 = Array["prototype"]["slice"]["call"](_0x32d106, _0x44a0f1, _0x44a0f1 + _0x42d0d8));
        _0x3a0cf2 = !![], _0x58576a = _0x8c650a(_0x42d0d8);
        if (!_0x58576a) throw new _0x3fac35["ErrnoError"](48);
        _0x107f71["set"](_0x32d106, _0x58576a);
      }
      return {ptr: _0x58576a, allocated: _0x3a0cf2};
    }, msync: function (_0xccf915, _0x323145, _0x152d4c, _0x19258e, _0x2e5b94) {
      if (!_0x3fac35["isFile"](_0xccf915["node"]["mode"])) throw new _0x3fac35["ErrnoError"](43);
      if (_0x2e5b94 & 2) return 0;
      var _0x543ddd = _0x5875d5["stream_ops"]["write"](_0xccf915, _0x323145, 0, _0x19258e, _0x152d4c, ![]);
      return 0;
    }}};
    function _0x14a411(_0x59be86, _0x3b63ff, _0x3682bc, _0x48e605) {
      var _0x43aa8e = !_0x48e605 ? _0x4f4305("al " + _0x59be86) : "";
      _0x26773b(_0x59be86, function (_0x123bfa) {
        _0x58a8a4(_0x123bfa, 'Loading data file "' + _0x59be86 + '" failed (no arrayBuffer).'), _0x3b63ff(new Uint8Array(_0x123bfa));
        if (_0x43aa8e) _0x26389e(_0x43aa8e);
      }, function (_0x42c37b) {
        if (_0x3682bc) _0x3682bc(); else throw 'Loading data file "' + _0x59be86 + '" failed.';
      });
      if (_0x43aa8e) _0x1eaaf7(_0x43aa8e);
    }
    var _0x4370ad = {dbs: {}, indexedDB: () => {
      if (typeof indexedDB != "undefined") return indexedDB;
      var _0x8dd318 = null;
      if (typeof window == "object") _0x8dd318 = window["indexedDB"] || window["mozIndexedDB"] || window["webkitIndexedDB"] || window["msIndexedDB"];
      return _0x58a8a4(_0x8dd318, "IDBFS used, but indexedDB not supported"), _0x8dd318;
    }, DB_VERSION: 21, DB_STORE_NAME: "FILE_DATA", mount: function (_0x4ce621) {
      return _0x5875d5["mount"]["apply"](null, arguments);
    }, syncfs: (_0x3671f0, _0x143013, _0x3d3a9e) => {
      _0x4370ad["getLocalSet"](_0x3671f0, (_0x1ae08d, _0x2f5c27) => {
        if (_0x1ae08d) return _0x3d3a9e(_0x1ae08d);
        _0x4370ad["getRemoteSet"](_0x3671f0, (_0x22887e, _0x2a30a8) => {
          if (_0x22887e) return _0x3d3a9e(_0x22887e);
          var _0x368157 = _0x143013 ? _0x2a30a8 : _0x2f5c27, _0x42132a = _0x143013 ? _0x2f5c27 : _0x2a30a8;
          _0x4370ad["reconcile"](_0x368157, _0x42132a, _0x3d3a9e);
        });
      });
    }, getDB: (_0x239a8b, _0x2baf95) => {
      var _0x57ce39 = _0x4370ad["dbs"][_0x239a8b];
      if (_0x57ce39) return _0x2baf95(null, _0x57ce39);
      var _0x214142;
      try {
        _0x214142 = _0x4370ad["indexedDB"]()["open"](_0x239a8b, _0x4370ad["DB_VERSION"]);
      } catch (_0x4f2533) {
        return _0x2baf95(_0x4f2533);
      }
      if (!_0x214142) return _0x2baf95("Unable to connect to IndexedDB");
      _0x214142["onupgradeneeded"] = _0x4605e9 => {
        var _0x5a5051 = _0x4605e9["target"]["result"], _0x208bf7 = _0x4605e9["target"]["transaction"], _0x425d3a;
        _0x5a5051["objectStoreNames"]["contains"](_0x4370ad["DB_STORE_NAME"]) ? _0x425d3a = _0x208bf7["objectStore"](_0x4370ad["DB_STORE_NAME"]) : _0x425d3a = _0x5a5051["createObjectStore"](_0x4370ad["DB_STORE_NAME"]), !_0x425d3a["indexNames"]["contains"]("timestamp") && _0x425d3a["createIndex"]("timestamp", "timestamp", {unique: ![]});
      }, _0x214142["onsuccess"] = () => {
        _0x57ce39 = _0x214142["result"], _0x4370ad["dbs"][_0x239a8b] = _0x57ce39, _0x2baf95(null, _0x57ce39);
      }, _0x214142["onerror"] = _0x2189c7 => {
        _0x2baf95(this["error"]), _0x2189c7["preventDefault"]();
      };
    }, getLocalSet: (_0x460c44, _0x3da22d) => {
      var _0x44905c = {};
      function _0xd535b2(_0x56a3c4) {
        return _0x56a3c4 !== "." && _0x56a3c4 !== "..";
      }
      function _0x59fa5a(_0x86b40c) {
        return _0x464dfc => {
          return _0x443222["join2"](_0x86b40c, _0x464dfc);
        };
      }
      var _0x56625d = _0x3fac35["readdir"](_0x460c44["mountpoint"])["filter"](_0xd535b2)["map"](_0x59fa5a(_0x460c44["mountpoint"]));
      while (_0x56625d["length"]) {
        var _0x1ebd28 = _0x56625d["pop"](), _0x47603c;
        try {
          _0x47603c = _0x3fac35["stat"](_0x1ebd28);
        } catch (_0x52bb81) {
          return _0x3da22d(_0x52bb81);
        }
        _0x3fac35["isDir"](_0x47603c["mode"]) && _0x56625d["push"]["apply"](_0x56625d, _0x3fac35["readdir"](_0x1ebd28)["filter"](_0xd535b2)["map"](_0x59fa5a(_0x1ebd28))), _0x44905c[_0x1ebd28] = {timestamp: _0x47603c["mtime"]};
      }
      return _0x3da22d(null, {type: "local", entries: _0x44905c});
    }, getRemoteSet: (_0x1c99b9, _0x18159e) => {
      var _0x30300d = {};
      _0x4370ad["getDB"](_0x1c99b9["mountpoint"], (_0x326ea8, _0x1b2242) => {
        if (_0x326ea8) return _0x18159e(_0x326ea8);
        try {
          var _0x53583f = _0x1b2242["transaction"]([_0x4370ad["DB_STORE_NAME"]], "readonly");
          _0x53583f["onerror"] = _0x33729a => {
            _0x18159e(this["error"]), _0x33729a["preventDefault"]();
          };
          var _0x2763a9 = _0x53583f["objectStore"](_0x4370ad["DB_STORE_NAME"]), _0x49fb3c = _0x2763a9["index"]("timestamp");
          _0x49fb3c["openKeyCursor"]()["onsuccess"] = _0x4b3e7a => {
            var _0xe9fab1 = _0x4b3e7a["target"]["result"];
            if (!_0xe9fab1) return _0x18159e(null, {type: "remote", db: _0x1b2242, entries: _0x30300d});
            _0x30300d[_0xe9fab1["primaryKey"]] = {timestamp: _0xe9fab1["key"]}, _0xe9fab1["continue"]();
          };
        } catch (_0x1ec421) {
          return _0x18159e(_0x1ec421);
        }
      });
    }, loadLocalEntry: (_0x43c536, _0x17291c) => {
      var _0x2cc5fb, _0x1bf569;
      try {
        var _0x5832ca = _0x3fac35["lookupPath"](_0x43c536);
        _0x1bf569 = _0x5832ca["node"], _0x2cc5fb = _0x3fac35["stat"](_0x43c536);
      } catch (_0x254204) {
        return _0x17291c(_0x254204);
      }
      if (_0x3fac35["isDir"](_0x2cc5fb["mode"])) return _0x17291c(null, {timestamp: _0x2cc5fb["mtime"], mode: _0x2cc5fb["mode"]}); else return _0x3fac35["isFile"](_0x2cc5fb["mode"]) ? (_0x1bf569["contents"] = _0x5875d5["getFileDataAsTypedArray"](_0x1bf569), _0x17291c(null, {timestamp: _0x2cc5fb["mtime"], mode: _0x2cc5fb["mode"], contents: _0x1bf569["contents"]})) : _0x17291c(new Error("node type not supported"));
    }, storeLocalEntry: (_0x3aaf8a, _0x5c7494, _0xd9b9f1) => {
      try {
        if (_0x3fac35["isDir"](_0x5c7494["mode"])) _0x3fac35["mkdirTree"](_0x3aaf8a, _0x5c7494["mode"]); else {
          if (_0x3fac35["isFile"](_0x5c7494["mode"])) _0x3fac35["writeFile"](_0x3aaf8a, _0x5c7494["contents"], {canOwn: !![]}); else return _0xd9b9f1(new Error("node type not supported"));
        }
        _0x3fac35["chmod"](_0x3aaf8a, _0x5c7494["mode"]), _0x3fac35["utime"](_0x3aaf8a, _0x5c7494["timestamp"], _0x5c7494["timestamp"]);
      } catch (_0x5485a4) {
        return _0xd9b9f1(_0x5485a4);
      }
      _0xd9b9f1(null);
    }, removeLocalEntry: (_0x125cd2, _0x2a92d1) => {
      try {
        var _0x2ef07e = _0x3fac35["lookupPath"](_0x125cd2), _0x1365f = _0x3fac35["stat"](_0x125cd2);
        if (_0x3fac35["isDir"](_0x1365f["mode"])) _0x3fac35["rmdir"](_0x125cd2); else _0x3fac35["isFile"](_0x1365f["mode"]) && _0x3fac35["unlink"](_0x125cd2);
      } catch (_0x3a7344) {
        return _0x2a92d1(_0x3a7344);
      }
      _0x2a92d1(null);
    }, loadRemoteEntry: (_0x506c9c, _0x38f61d, _0x59f1a3) => {
      var _0x27b93c = _0x506c9c["get"](_0x38f61d);
      _0x27b93c["onsuccess"] = _0x4ac5ed => {
        _0x59f1a3(null, _0x4ac5ed["target"]["result"]);
      }, _0x27b93c["onerror"] = _0x35b5de => {
        _0x59f1a3(this["error"]), _0x35b5de["preventDefault"]();
      };
    }, storeRemoteEntry: (_0x58e77d, _0xcf4568, _0x495e1d, _0x4b65e2) => {
      try {
        var _0x41dca3 = _0x58e77d["put"](_0x495e1d, _0xcf4568);
      } catch (_0x44d061) {
        _0x4b65e2(_0x44d061);
        return;
      }
      _0x41dca3["onsuccess"] = () => {
        _0x4b65e2(null);
      }, _0x41dca3["onerror"] = _0x61de0d => {
        _0x4b65e2(this["error"]), _0x61de0d["preventDefault"]();
      };
    }, removeRemoteEntry: (_0x1c3fcc, _0x97e6bc, _0x4f44b5) => {
      var _0x7b6be9 = _0x1c3fcc["delete"](_0x97e6bc);
      _0x7b6be9["onsuccess"] = () => {
        _0x4f44b5(null);
      }, _0x7b6be9["onerror"] = _0xc6989f => {
        _0x4f44b5(this["error"]), _0xc6989f["preventDefault"]();
      };
    }, reconcile: (_0x1b0f74, _0x50aa4c, _0x13a2b3) => {
      var _0x6e8e25 = 0, _0x3ab236 = [];
      Object["keys"](_0x1b0f74["entries"])["forEach"](function (_0x21bc6f) {
        var _0x524530 = _0x1b0f74["entries"][_0x21bc6f], _0x26c850 = _0x50aa4c["entries"][_0x21bc6f];
        (!_0x26c850 || _0x524530["timestamp"]["getTime"]() != _0x26c850["timestamp"]["getTime"]()) && (_0x3ab236["push"](_0x21bc6f), _0x6e8e25++);
      });
      var _0x4a881a = [];
      Object["keys"](_0x50aa4c["entries"])["forEach"](function (_0xbe8745) {
        !_0x1b0f74["entries"][_0xbe8745] && (_0x4a881a["push"](_0xbe8745), _0x6e8e25++);
      });
      if (!_0x6e8e25) return _0x13a2b3(null);
      var _0x447c0c = ![], _0x277c95 = _0x1b0f74["type"] === "remote" ? _0x1b0f74["db"] : _0x50aa4c["db"], _0x148206 = _0x277c95["transaction"]([_0x4370ad["DB_STORE_NAME"]], "readwrite"), _0x443461 = _0x148206["objectStore"](_0x4370ad["DB_STORE_NAME"]);
      function _0x4a0350(_0x3ca85b) {
        if (_0x3ca85b && !_0x447c0c) return _0x447c0c = !![], _0x13a2b3(_0x3ca85b);
      }
      _0x148206["onerror"] = _0x43923b => {
        _0x4a0350(this["error"]), _0x43923b["preventDefault"]();
      }, _0x148206["oncomplete"] = _0x146b02 => {
        !_0x447c0c && _0x13a2b3(null);
      }, _0x3ab236["sort"]()["forEach"](_0x42ffb3 => {
        _0x50aa4c["type"] === "local" ? _0x4370ad["loadRemoteEntry"](_0x443461, _0x42ffb3, (_0x28591f, _0x4c1b3e) => {
          if (_0x28591f) return _0x4a0350(_0x28591f);
          _0x4370ad["storeLocalEntry"](_0x42ffb3, _0x4c1b3e, _0x4a0350);
        }) : _0x4370ad["loadLocalEntry"](_0x42ffb3, (_0x490658, _0x1d5019) => {
          if (_0x490658) return _0x4a0350(_0x490658);
          _0x4370ad["storeRemoteEntry"](_0x443461, _0x42ffb3, _0x1d5019, _0x4a0350);
        });
      }), _0x4a881a["sort"]()["reverse"]()["forEach"](_0x2363a2 => {
        _0x50aa4c["type"] === "local" ? _0x4370ad["removeLocalEntry"](_0x2363a2, _0x4a0350) : _0x4370ad["removeRemoteEntry"](_0x443461, _0x2363a2, _0x4a0350);
      });
    }}, _0x3fac35 = {root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: null, currentPath: "/", initialized: ![], ignorePermissions: !![], ErrnoError: null, genericErrors: {}, filesystems: null, syncFSRequests: 0, lookupPath: (_0x145d32, _0x40ed5f = {}) => {
      _0x145d32 = _0x1ce26b["resolve"](_0x3fac35["cwd"](), _0x145d32);
      if (!_0x145d32) return {path: "", node: null};
      var _0x160833 = {follow_mount: !![], recurse_count: 0};
      _0x40ed5f = Object["assign"](_0x160833, _0x40ed5f);
      if (_0x40ed5f["recurse_count"] > 8) throw new _0x3fac35["ErrnoError"](32);
      var _0x4dcda6 = _0x443222["normalizeArray"](_0x145d32["split"]("/")["filter"](_0x2f10f0 => !!_0x2f10f0), ![]), _0x41e800 = _0x3fac35["root"], _0xf38151 = "/";
      for (var _0x17ea5f = 0; _0x17ea5f < _0x4dcda6["length"]; _0x17ea5f++) {
        var _0x126aca = _0x17ea5f === _0x4dcda6["length"] - 1;
        if (_0x126aca && _0x40ed5f["parent"]) break;
        _0x41e800 = _0x3fac35["lookupNode"](_0x41e800, _0x4dcda6[_0x17ea5f]), _0xf38151 = _0x443222["join2"](_0xf38151, _0x4dcda6[_0x17ea5f]);
        _0x3fac35["isMountpoint"](_0x41e800) && ((!_0x126aca || _0x126aca && _0x40ed5f["follow_mount"]) && (_0x41e800 = _0x41e800["mounted"]["root"]));
        if (!_0x126aca || _0x40ed5f["follow"]) {
          var _0x492b5 = 0;
          while (_0x3fac35["isLink"](_0x41e800["mode"])) {
            var _0x783cbd = _0x3fac35["readlink"](_0xf38151);
            _0xf38151 = _0x1ce26b["resolve"](_0x443222["dirname"](_0xf38151), _0x783cbd);
            var _0x32f356 = _0x3fac35["lookupPath"](_0xf38151, {recurse_count: _0x40ed5f["recurse_count"] + 1});
            _0x41e800 = _0x32f356["node"];
            if (_0x492b5++ > 40) throw new _0x3fac35["ErrnoError"](32);
          }
        }
      }
      return {path: _0xf38151, node: _0x41e800};
    }, getPath: _0x16dff2 => {
      var _0x1df7d0;
      while (!![]) {
        if (_0x3fac35["isRoot"](_0x16dff2)) {
          var _0x13bd0b = _0x16dff2["mount"]["mountpoint"];
          if (!_0x1df7d0) return _0x13bd0b;
          return _0x13bd0b[_0x13bd0b["length"] - 1] !== "/" ? _0x13bd0b + "/" + _0x1df7d0 : _0x13bd0b + _0x1df7d0;
        }
        _0x1df7d0 = _0x1df7d0 ? _0x16dff2["name"] + "/" + _0x1df7d0 : _0x16dff2["name"], _0x16dff2 = _0x16dff2["parent"];
      }
    }, hashName: (_0x334c5a, _0x105845) => {
      var _0xa96695 = 0;
      for (var _0x10e90f = 0; _0x10e90f < _0x105845["length"]; _0x10e90f++) {
        _0xa96695 = (_0xa96695 << 5) - _0xa96695 + _0x105845["charCodeAt"](_0x10e90f) | 0;
      }
      return (_0x334c5a + _0xa96695 >>> 0) % _0x3fac35["nameTable"]["length"];
    }, hashAddNode: _0x42449f => {
      var _0x1c550d = _0x3fac35["hashName"](_0x42449f["parent"]["id"], _0x42449f["name"]);
      _0x42449f["name_next"] = _0x3fac35["nameTable"][_0x1c550d], _0x3fac35["nameTable"][_0x1c550d] = _0x42449f;
    }, hashRemoveNode: _0x3ab010 => {
      var _0x5725c1 = _0x3fac35["hashName"](_0x3ab010["parent"]["id"], _0x3ab010["name"]);
      if (_0x3fac35["nameTable"][_0x5725c1] === _0x3ab010) _0x3fac35["nameTable"][_0x5725c1] = _0x3ab010["name_next"]; else {
        var _0x54a92e = _0x3fac35["nameTable"][_0x5725c1];
        while (_0x54a92e) {
          if (_0x54a92e["name_next"] === _0x3ab010) {
            _0x54a92e["name_next"] = _0x3ab010["name_next"];
            break;
          }
          _0x54a92e = _0x54a92e["name_next"];
        }
      }
    }, lookupNode: (_0x23ec3f, _0x3ad4af) => {
      var _0x483882 = _0x3fac35["mayLookup"](_0x23ec3f);
      if (_0x483882) throw new _0x3fac35["ErrnoError"](_0x483882, _0x23ec3f);
      var _0x2945a4 = _0x3fac35["hashName"](_0x23ec3f["id"], _0x3ad4af);
      for (var _0x89ca07 = _0x3fac35["nameTable"][_0x2945a4]; _0x89ca07; _0x89ca07 = _0x89ca07["name_next"]) {
        var _0x566ec5 = _0x89ca07["name"];
        if (_0x89ca07["parent"]["id"] === _0x23ec3f["id"] && _0x566ec5 === _0x3ad4af) return _0x89ca07;
      }
      return _0x3fac35["lookup"](_0x23ec3f, _0x3ad4af);
    }, createNode: (_0x4e0103, _0x19a4f0, _0x2bacbf, _0x4aa986) => {
      var _0x26457a = new _0x3fac35["FSNode"](_0x4e0103, _0x19a4f0, _0x2bacbf, _0x4aa986);
      return _0x3fac35["hashAddNode"](_0x26457a), _0x26457a;
    }, destroyNode: _0x2a81df => {
      _0x3fac35["hashRemoveNode"](_0x2a81df);
    }, isRoot: _0x145b14 => {
      return _0x145b14 === _0x145b14["parent"];
    }, isMountpoint: _0x3d1b0f => {
      return !!_0x3d1b0f["mounted"];
    }, isFile: _0x17fdc6 => {
      return (_0x17fdc6 & 61440) === 32768;
    }, isDir: _0xdc8552 => {
      return (_0xdc8552 & 61440) === 16384;
    }, isLink: _0x42983f => {
      return (_0x42983f & 61440) === 40960;
    }, isChrdev: _0x173ec9 => {
      return (_0x173ec9 & 61440) === 8192;
    }, isBlkdev: _0x4aba20 => {
      return (_0x4aba20 & 61440) === 24576;
    }, isFIFO: _0x394159 => {
      return (_0x394159 & 61440) === 4096;
    }, isSocket: _0x39030b => {
      return (_0x39030b & 49152) === 49152;
    }, flagModes: {r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090}, modeStringToFlags: _0x15f7ad => {
      var _0x20b2a7 = _0x3fac35["flagModes"][_0x15f7ad];
      if (typeof _0x20b2a7 == "undefined") throw new Error("Unknown file open mode: " + _0x15f7ad);
      return _0x20b2a7;
    }, flagsToPermissionString: _0xbb341f => {
      var _0x3cded9 = ["r", "w", "rw"][_0xbb341f & 3];
      return _0xbb341f & 512 && (_0x3cded9 += "w"), _0x3cded9;
    }, nodePermissions: (_0x14bf24, _0x509ca0) => {
      if (_0x3fac35["ignorePermissions"]) return 0;
      if (_0x509ca0["includes"]("r") && !(_0x14bf24["mode"] & 292)) return 2; else {
        if (_0x509ca0["includes"]("w") && !(_0x14bf24["mode"] & 146)) return 2; else {
          if (_0x509ca0["includes"]("x") && !(_0x14bf24["mode"] & 73)) return 2;
        }
      }
      return 0;
    }, mayLookup: _0xb0e8d8 => {
      var _0xf02857 = _0x3fac35["nodePermissions"](_0xb0e8d8, "x");
      if (_0xf02857) return _0xf02857;
      if (!_0xb0e8d8["node_ops"]["lookup"]) return 2;
      return 0;
    }, mayCreate: (_0x5c68df, _0xb54d86) => {
      try {
        var _0x331640 = _0x3fac35["lookupNode"](_0x5c68df, _0xb54d86);
        return 20;
      } catch (_0x5b1aa7) {}
      return _0x3fac35["nodePermissions"](_0x5c68df, "wx");
    }, mayDelete: (_0x18b0e8, _0x55e74b, _0xf86e21) => {
      var _0x263af0;
      try {
        _0x263af0 = _0x3fac35["lookupNode"](_0x18b0e8, _0x55e74b);
      } catch (_0x2343c9) {
        return _0x2343c9["errno"];
      }
      var _0x3b1e83 = _0x3fac35["nodePermissions"](_0x18b0e8, "wx");
      if (_0x3b1e83) return _0x3b1e83;
      if (_0xf86e21) {
        if (!_0x3fac35["isDir"](_0x263af0["mode"])) return 54;
        if (_0x3fac35["isRoot"](_0x263af0) || _0x3fac35["getPath"](_0x263af0) === _0x3fac35["cwd"]()) return 10;
      } else {
        if (_0x3fac35["isDir"](_0x263af0["mode"])) return 31;
      }
      return 0;
    }, mayOpen: (_0x58a465, _0x4552cb) => {
      if (!_0x58a465) return 44;
      if (_0x3fac35["isLink"](_0x58a465["mode"])) return 32; else {
        if (_0x3fac35["isDir"](_0x58a465["mode"])) {
          if (_0x3fac35["flagsToPermissionString"](_0x4552cb) !== "r" || _0x4552cb & 512) return 31;
        }
      }
      return _0x3fac35["nodePermissions"](_0x58a465, _0x3fac35["flagsToPermissionString"](_0x4552cb));
    }, MAX_OPEN_FDS: 4096, nextfd: (_0x269f61 = 0, _0x385cff = _0x3fac35["MAX_OPEN_FDS"]) => {
      for (var _0x3d74e7 = _0x269f61; _0x3d74e7 <= _0x385cff; _0x3d74e7++) {
        if (!_0x3fac35["streams"][_0x3d74e7]) return _0x3d74e7;
      }
      throw new _0x3fac35["ErrnoError"](33);
    }, getStream: _0x18cbec => _0x3fac35["streams"][_0x18cbec], createStream: (_0x261932, _0x4736d2, _0x5ed9d9) => {
      !_0x3fac35["FSStream"] && (_0x3fac35["FSStream"] = function () {}, _0x3fac35["FSStream"]["prototype"] = {object: {get: function () {
        return this["node"];
      }, set: function (_0x21b8fd) {
        this["node"] = _0x21b8fd;
      }}, isRead: {get: function () {
        return (this["flags"] & 2097155) !== 1;
      }}, isWrite: {get: function () {
        return (this["flags"] & 2097155) !== 0;
      }}, isAppend: {get: function () {
        return this["flags"] & 1024;
      }}});
      _0x261932 = Object["assign"](new _0x3fac35["FSStream"], _0x261932);
      var _0x1f6bd9 = _0x3fac35["nextfd"](_0x4736d2, _0x5ed9d9);
      return _0x261932["fd"] = _0x1f6bd9, _0x3fac35["streams"][_0x1f6bd9] = _0x261932, _0x261932;
    }, closeStream: _0x1a1768 => {
      _0x3fac35["streams"][_0x1a1768] = null;
    }, chrdev_stream_ops: {open: _0x6dbe51 => {
      var _0xc29a6e = _0x3fac35["getDevice"](_0x6dbe51["node"]["rdev"]);
      _0x6dbe51["stream_ops"] = _0xc29a6e["stream_ops"], _0x6dbe51["stream_ops"]["open"] && _0x6dbe51["stream_ops"]["open"](_0x6dbe51);
    }, llseek: () => {
      throw new _0x3fac35["ErrnoError"](70);
    }}, major: _0x309336 => _0x309336 >> 8, minor: _0x5ebdb7 => _0x5ebdb7 & 255, makedev: (_0x6d483b, _0x560492) => _0x6d483b << 8 | _0x560492, registerDevice: (_0x271fbc, _0x1181d5) => {
      _0x3fac35["devices"][_0x271fbc] = {stream_ops: _0x1181d5};
    }, getDevice: _0x340df7 => _0x3fac35["devices"][_0x340df7], getMounts: _0x1f6bdd => {
      var _0x12715e = [], _0x4b57ee = [_0x1f6bdd];
      while (_0x4b57ee["length"]) {
        var _0xf17895 = _0x4b57ee["pop"]();
        _0x12715e["push"](_0xf17895), _0x4b57ee["push"]["apply"](_0x4b57ee, _0xf17895["mounts"]);
      }
      return _0x12715e;
    }, syncfs: (_0x4c29fc, _0x31f0c7) => {
      typeof _0x4c29fc == "function" && (_0x31f0c7 = _0x4c29fc, _0x4c29fc = ![]);
      _0x3fac35["syncFSRequests"]++;
      _0x3fac35["syncFSRequests"] > 1 && _0x1835dc("warning: " + _0x3fac35["syncFSRequests"] + " FS.syncfs operations in flight at once, probably just doing extra work");
      var _0x32eef1 = _0x3fac35["getMounts"](_0x3fac35["root"]["mount"]), _0x303de8 = 0;
      function _0x459556(_0x273c9c) {
        return _0x3fac35["syncFSRequests"]--, _0x31f0c7(_0x273c9c);
      }
      function _0x20c2d6(_0x1fd2f9) {
        if (_0x1fd2f9) {
          if (!_0x20c2d6["errored"]) return _0x20c2d6["errored"] = !![], _0x459556(_0x1fd2f9);
          return;
        }
        ++_0x303de8 >= _0x32eef1["length"] && _0x459556(null);
      }
      _0x32eef1["forEach"](_0x2f5ef2 => {
        if (!_0x2f5ef2["type"]["syncfs"]) return _0x20c2d6(null);
        _0x2f5ef2["type"]["syncfs"](_0x2f5ef2, _0x4c29fc, _0x20c2d6);
      });
    }, mount: (_0x300c38, _0x11fb5f, _0x44c704) => {
      var _0x5bf23e = _0x44c704 === "/", _0x5aeb55 = !_0x44c704, _0x9fe531;
      if (_0x5bf23e && _0x3fac35["root"]) throw new _0x3fac35["ErrnoError"](10); else {
        if (!_0x5bf23e && !_0x5aeb55) {
          var _0x3ac7f9 = _0x3fac35["lookupPath"](_0x44c704, {follow_mount: ![]});
          _0x44c704 = _0x3ac7f9["path"], _0x9fe531 = _0x3ac7f9["node"];
          if (_0x3fac35["isMountpoint"](_0x9fe531)) throw new _0x3fac35["ErrnoError"](10);
          if (!_0x3fac35["isDir"](_0x9fe531["mode"])) throw new _0x3fac35["ErrnoError"](54);
        }
      }
      var _0x5044cf = {type: _0x300c38, opts: _0x11fb5f, mountpoint: _0x44c704, mounts: []}, _0xf9a8ce = _0x300c38["mount"](_0x5044cf);
      _0xf9a8ce["mount"] = _0x5044cf, _0x5044cf["root"] = _0xf9a8ce;
      if (_0x5bf23e) _0x3fac35["root"] = _0xf9a8ce; else _0x9fe531 && (_0x9fe531["mounted"] = _0x5044cf, _0x9fe531["mount"] && _0x9fe531["mount"]["mounts"]["push"](_0x5044cf));
      return _0xf9a8ce;
    }, unmount: _0x4f0c62 => {
      var _0x1d6ca8 = _0x3fac35["lookupPath"](_0x4f0c62, {follow_mount: ![]});
      if (!_0x3fac35["isMountpoint"](_0x1d6ca8["node"])) throw new _0x3fac35["ErrnoError"](28);
      var _0x184589 = _0x1d6ca8["node"], _0x5b3e4e = _0x184589["mounted"], _0x371e97 = _0x3fac35["getMounts"](_0x5b3e4e);
      Object["keys"](_0x3fac35["nameTable"])["forEach"](_0x385d0a => {
        var _0x4f1efd = _0x3fac35["nameTable"][_0x385d0a];
        while (_0x4f1efd) {
          var _0x388be9 = _0x4f1efd["name_next"];
          _0x371e97["includes"](_0x4f1efd["mount"]) && _0x3fac35["destroyNode"](_0x4f1efd), _0x4f1efd = _0x388be9;
        }
      }), _0x184589["mounted"] = null;
      var _0x409247 = _0x184589["mount"]["mounts"]["indexOf"](_0x5b3e4e);
      _0x184589["mount"]["mounts"]["splice"](_0x409247, 1);
    }, lookup: (_0x5b2c18, _0x23bebb) => {
      return _0x5b2c18["node_ops"]["lookup"](_0x5b2c18, _0x23bebb);
    }, mknod: (_0x638e24, _0x374c8c, _0x1c805d) => {
      var _0x23c4b4 = _0x3fac35["lookupPath"](_0x638e24, {parent: !![]}), _0x3770e4 = _0x23c4b4["node"], _0x3ce660 = _0x443222["basename"](_0x638e24);
      if (!_0x3ce660 || _0x3ce660 === "." || _0x3ce660 === "..") throw new _0x3fac35["ErrnoError"](28);
      var _0x474962 = _0x3fac35["mayCreate"](_0x3770e4, _0x3ce660);
      if (_0x474962) throw new _0x3fac35["ErrnoError"](_0x474962);
      if (!_0x3770e4["node_ops"]["mknod"]) throw new _0x3fac35["ErrnoError"](63);
      return _0x3770e4["node_ops"]["mknod"](_0x3770e4, _0x3ce660, _0x374c8c, _0x1c805d);
    }, create: (_0x35e8c6, _0x3ecf0b) => {
      return _0x3ecf0b = _0x3ecf0b !== undefined ? _0x3ecf0b : 438, _0x3ecf0b &= 4095, _0x3ecf0b |= 32768, _0x3fac35["mknod"](_0x35e8c6, _0x3ecf0b, 0);
    }, mkdir: (_0x1b07f4, _0x4408d7) => {
      return _0x4408d7 = _0x4408d7 !== undefined ? _0x4408d7 : 511, _0x4408d7 &= 511 | 512, _0x4408d7 |= 16384, _0x3fac35["mknod"](_0x1b07f4, _0x4408d7, 0);
    }, mkdirTree: (_0x1db00d, _0x2a8d62) => {
      var _0x25dcab = _0x1db00d["split"]("/"), _0x1fdef1 = "";
      for (var _0x215d74 = 0; _0x215d74 < _0x25dcab["length"]; ++_0x215d74) {
        if (!_0x25dcab[_0x215d74]) continue;
        _0x1fdef1 += "/" + _0x25dcab[_0x215d74];
        try {
          _0x3fac35["mkdir"](_0x1fdef1, _0x2a8d62);
        } catch (_0x161cde) {
          if (_0x161cde["errno"] != 20) throw _0x161cde;
        }
      }
    }, mkdev: (_0x23cc14, _0x368944, _0x56308e) => {
      return typeof _0x56308e == "undefined" && (_0x56308e = _0x368944, _0x368944 = 438), _0x368944 |= 8192, _0x3fac35["mknod"](_0x23cc14, _0x368944, _0x56308e);
    }, symlink: (_0x31eb06, _0x2ab03d) => {
      if (!_0x1ce26b["resolve"](_0x31eb06)) throw new _0x3fac35["ErrnoError"](44);
      var _0x75e3f4 = _0x3fac35["lookupPath"](_0x2ab03d, {parent: !![]}), _0x1aadf8 = _0x75e3f4["node"];
      if (!_0x1aadf8) throw new _0x3fac35["ErrnoError"](44);
      var _0x515b1b = _0x443222["basename"](_0x2ab03d), _0x461826 = _0x3fac35["mayCreate"](_0x1aadf8, _0x515b1b);
      if (_0x461826) throw new _0x3fac35["ErrnoError"](_0x461826);
      if (!_0x1aadf8["node_ops"]["symlink"]) throw new _0x3fac35["ErrnoError"](63);
      return _0x1aadf8["node_ops"]["symlink"](_0x1aadf8, _0x515b1b, _0x31eb06);
    }, rename: (_0x3e9840, _0x2dc1bc) => {
      var _0x3fe031 = _0x443222["dirname"](_0x3e9840), _0x12127e = _0x443222["dirname"](_0x2dc1bc), _0x187488 = _0x443222["basename"](_0x3e9840), _0x2b1c28 = _0x443222["basename"](_0x2dc1bc), _0x189bb4, _0x5423b5, _0x52e283;
      _0x189bb4 = _0x3fac35["lookupPath"](_0x3e9840, {parent: !![]}), _0x5423b5 = _0x189bb4["node"], _0x189bb4 = _0x3fac35["lookupPath"](_0x2dc1bc, {parent: !![]}), _0x52e283 = _0x189bb4["node"];
      if (!_0x5423b5 || !_0x52e283) throw new _0x3fac35["ErrnoError"](44);
      if (_0x5423b5["mount"] !== _0x52e283["mount"]) throw new _0x3fac35["ErrnoError"](75);
      var _0x246514 = _0x3fac35["lookupNode"](_0x5423b5, _0x187488), _0x363981 = _0x1ce26b["relative"](_0x3e9840, _0x12127e);
      if (_0x363981["charAt"](0) !== ".") throw new _0x3fac35["ErrnoError"](28);
      _0x363981 = _0x1ce26b["relative"](_0x2dc1bc, _0x3fe031);
      if (_0x363981["charAt"](0) !== ".") throw new _0x3fac35["ErrnoError"](55);
      var _0x34fea8;
      try {
        _0x34fea8 = _0x3fac35["lookupNode"](_0x52e283, _0x2b1c28);
      } catch (_0xa5792c) {}
      if (_0x246514 === _0x34fea8) return;
      var _0x15d4ee = _0x3fac35["isDir"](_0x246514["mode"]), _0x3eb40c = _0x3fac35["mayDelete"](_0x5423b5, _0x187488, _0x15d4ee);
      if (_0x3eb40c) throw new _0x3fac35["ErrnoError"](_0x3eb40c);
      _0x3eb40c = _0x34fea8 ? _0x3fac35["mayDelete"](_0x52e283, _0x2b1c28, _0x15d4ee) : _0x3fac35["mayCreate"](_0x52e283, _0x2b1c28);
      if (_0x3eb40c) throw new _0x3fac35["ErrnoError"](_0x3eb40c);
      if (!_0x5423b5["node_ops"]["rename"]) throw new _0x3fac35["ErrnoError"](63);
      if (_0x3fac35["isMountpoint"](_0x246514) || _0x34fea8 && _0x3fac35["isMountpoint"](_0x34fea8)) throw new _0x3fac35["ErrnoError"](10);
      if (_0x52e283 !== _0x5423b5) {
        _0x3eb40c = _0x3fac35["nodePermissions"](_0x5423b5, "w");
        if (_0x3eb40c) throw new _0x3fac35["ErrnoError"](_0x3eb40c);
      }
      _0x3fac35["hashRemoveNode"](_0x246514);
      try {
        _0x5423b5["node_ops"]["rename"](_0x246514, _0x52e283, _0x2b1c28);
      } catch (_0x3961f9) {
        throw _0x3961f9;
      } finally {
        _0x3fac35["hashAddNode"](_0x246514);
      }
    }, rmdir: _0x5a8dd6 => {
      var _0x45994c = _0x3fac35["lookupPath"](_0x5a8dd6, {parent: !![]}), _0x1b7905 = _0x45994c["node"], _0x5a9ea4 = _0x443222["basename"](_0x5a8dd6), _0x56007c = _0x3fac35["lookupNode"](_0x1b7905, _0x5a9ea4), _0x4d50f8 = _0x3fac35["mayDelete"](_0x1b7905, _0x5a9ea4, !![]);
      if (_0x4d50f8) throw new _0x3fac35["ErrnoError"](_0x4d50f8);
      if (!_0x1b7905["node_ops"]["rmdir"]) throw new _0x3fac35["ErrnoError"](63);
      if (_0x3fac35["isMountpoint"](_0x56007c)) throw new _0x3fac35["ErrnoError"](10);
      _0x1b7905["node_ops"]["rmdir"](_0x1b7905, _0x5a9ea4), _0x3fac35["destroyNode"](_0x56007c);
    }, readdir: _0x43dbee => {
      var _0xc0a1e6 = _0x3fac35["lookupPath"](_0x43dbee, {follow: !![]}), _0x427ade = _0xc0a1e6["node"];
      if (!_0x427ade["node_ops"]["readdir"]) throw new _0x3fac35["ErrnoError"](54);
      return _0x427ade["node_ops"]["readdir"](_0x427ade);
    }, unlink: _0x20166f => {
      var _0x1cb722 = _0x3fac35["lookupPath"](_0x20166f, {parent: !![]}), _0x13bca4 = _0x1cb722["node"];
      if (!_0x13bca4) throw new _0x3fac35["ErrnoError"](44);
      var _0x195486 = _0x443222["basename"](_0x20166f), _0x4cc17d = _0x3fac35["lookupNode"](_0x13bca4, _0x195486), _0x229177 = _0x3fac35["mayDelete"](_0x13bca4, _0x195486, ![]);
      if (_0x229177) throw new _0x3fac35["ErrnoError"](_0x229177);
      if (!_0x13bca4["node_ops"]["unlink"]) throw new _0x3fac35["ErrnoError"](63);
      if (_0x3fac35["isMountpoint"](_0x4cc17d)) throw new _0x3fac35["ErrnoError"](10);
      _0x13bca4["node_ops"]["unlink"](_0x13bca4, _0x195486), _0x3fac35["destroyNode"](_0x4cc17d);
    }, readlink: _0x1ccc49 => {
      var _0x409e79 = _0x3fac35["lookupPath"](_0x1ccc49), _0x2b622d = _0x409e79["node"];
      if (!_0x2b622d) throw new _0x3fac35["ErrnoError"](44);
      if (!_0x2b622d["node_ops"]["readlink"]) throw new _0x3fac35["ErrnoError"](28);
      return _0x1ce26b["resolve"](_0x3fac35["getPath"](_0x2b622d["parent"]), _0x2b622d["node_ops"]["readlink"](_0x2b622d));
    }, stat: (_0x2aca32, _0x1913dc) => {
      var _0x3a69fa = _0x3fac35["lookupPath"](_0x2aca32, {follow: !_0x1913dc}), _0x4f711e = _0x3a69fa["node"];
      if (!_0x4f711e) throw new _0x3fac35["ErrnoError"](44);
      if (!_0x4f711e["node_ops"]["getattr"]) throw new _0x3fac35["ErrnoError"](63);
      return _0x4f711e["node_ops"]["getattr"](_0x4f711e);
    }, lstat: _0x4c0c55 => {
      return _0x3fac35["stat"](_0x4c0c55, !![]);
    }, chmod: (_0x130df2, _0x58a4b7, _0xd9c8fa) => {
      var _0x55d1d9;
      if (typeof _0x130df2 == "string") {
        var _0x37017f = _0x3fac35["lookupPath"](_0x130df2, {follow: !_0xd9c8fa});
        _0x55d1d9 = _0x37017f["node"];
      } else _0x55d1d9 = _0x130df2;
      if (!_0x55d1d9["node_ops"]["setattr"]) throw new _0x3fac35["ErrnoError"](63);
      _0x55d1d9["node_ops"]["setattr"](_0x55d1d9, {mode: _0x58a4b7 & 4095 | _0x55d1d9["mode"] & ~4095, timestamp: Date["now"]()});
    }, lchmod: (_0xb196, _0x5fe0bf) => {
      _0x3fac35["chmod"](_0xb196, _0x5fe0bf, !![]);
    }, fchmod: (_0x4fdacc, _0x3c8b81) => {
      var _0x2222fb = _0x3fac35["getStream"](_0x4fdacc);
      if (!_0x2222fb) throw new _0x3fac35["ErrnoError"](8);
      _0x3fac35["chmod"](_0x2222fb["node"], _0x3c8b81);
    }, chown: (_0x2151b0, _0x219781, _0x33b0c6, _0x3d499d) => {
      var _0x105d5a;
      if (typeof _0x2151b0 == "string") {
        var _0x1cdf01 = _0x3fac35["lookupPath"](_0x2151b0, {follow: !_0x3d499d});
        _0x105d5a = _0x1cdf01["node"];
      } else _0x105d5a = _0x2151b0;
      if (!_0x105d5a["node_ops"]["setattr"]) throw new _0x3fac35["ErrnoError"](63);
      _0x105d5a["node_ops"]["setattr"](_0x105d5a, {timestamp: Date["now"]()});
    }, lchown: (_0x2d4a0a, _0x48d3f8, _0x3a4950) => {
      _0x3fac35["chown"](_0x2d4a0a, _0x48d3f8, _0x3a4950, !![]);
    }, fchown: (_0x45dbd5, _0x39cf36, _0x4e92c9) => {
      var _0x48b625 = _0x3fac35["getStream"](_0x45dbd5);
      if (!_0x48b625) throw new _0x3fac35["ErrnoError"](8);
      _0x3fac35["chown"](_0x48b625["node"], _0x39cf36, _0x4e92c9);
    }, truncate: (_0x1fdab0, _0x5b71b9) => {
      if (_0x5b71b9 < 0) throw new _0x3fac35["ErrnoError"](28);
      var _0x2f6a4c;
      if (typeof _0x1fdab0 == "string") {
        var _0x118a05 = _0x3fac35["lookupPath"](_0x1fdab0, {follow: !![]});
        _0x2f6a4c = _0x118a05["node"];
      } else _0x2f6a4c = _0x1fdab0;
      if (!_0x2f6a4c["node_ops"]["setattr"]) throw new _0x3fac35["ErrnoError"](63);
      if (_0x3fac35["isDir"](_0x2f6a4c["mode"])) throw new _0x3fac35["ErrnoError"](31);
      if (!_0x3fac35["isFile"](_0x2f6a4c["mode"])) throw new _0x3fac35["ErrnoError"](28);
      var _0x544e6e = _0x3fac35["nodePermissions"](_0x2f6a4c, "w");
      if (_0x544e6e) throw new _0x3fac35["ErrnoError"](_0x544e6e);
      _0x2f6a4c["node_ops"]["setattr"](_0x2f6a4c, {size: _0x5b71b9, timestamp: Date["now"]()});
    }, ftruncate: (_0x2d1a09, _0x99f44c) => {
      var _0x58fc48 = _0x3fac35["getStream"](_0x2d1a09);
      if (!_0x58fc48) throw new _0x3fac35["ErrnoError"](8);
      if ((_0x58fc48["flags"] & 2097155) === 0) throw new _0x3fac35["ErrnoError"](28);
      _0x3fac35["truncate"](_0x58fc48["node"], _0x99f44c);
    }, utime: (_0x1a884c, _0x5dffc0, _0x2c876b) => {
      var _0x2e420b = _0x3fac35["lookupPath"](_0x1a884c, {follow: !![]}), _0x227c88 = _0x2e420b["node"];
      _0x227c88["node_ops"]["setattr"](_0x227c88, {timestamp: Math["max"](_0x5dffc0, _0x2c876b)});
    }, open: (_0x213b9e, _0x3e3bde, _0x113665, _0x5736cd, _0x463292) => {
      if (_0x213b9e === "") throw new _0x3fac35["ErrnoError"](44);
      _0x3e3bde = typeof _0x3e3bde == "string" ? _0x3fac35["modeStringToFlags"](_0x3e3bde) : _0x3e3bde, _0x113665 = typeof _0x113665 == "undefined" ? 438 : _0x113665;
      _0x3e3bde & 64 ? _0x113665 = _0x113665 & 4095 | 32768 : _0x113665 = 0;
      var _0x2faedb;
      if (typeof _0x213b9e == "object") _0x2faedb = _0x213b9e; else {
        _0x213b9e = _0x443222["normalize"](_0x213b9e);
        try {
          var _0x2ba543 = _0x3fac35["lookupPath"](_0x213b9e, {follow: !(_0x3e3bde & 131072)});
          _0x2faedb = _0x2ba543["node"];
        } catch (_0x2d0e6e) {}
      }
      var _0x54f742 = ![];
      if (_0x3e3bde & 64) {
        if (_0x2faedb) {
          if (_0x3e3bde & 128) throw new _0x3fac35["ErrnoError"](20);
        } else _0x2faedb = _0x3fac35["mknod"](_0x213b9e, _0x113665, 0), _0x54f742 = !![];
      }
      if (!_0x2faedb) throw new _0x3fac35["ErrnoError"](44);
      _0x3fac35["isChrdev"](_0x2faedb["mode"]) && (_0x3e3bde &= ~512);
      if (_0x3e3bde & 65536 && !_0x3fac35["isDir"](_0x2faedb["mode"])) throw new _0x3fac35["ErrnoError"](54);
      if (!_0x54f742) {
        var _0x3658c9 = _0x3fac35["mayOpen"](_0x2faedb, _0x3e3bde);
        if (_0x3658c9) throw new _0x3fac35["ErrnoError"](_0x3658c9);
      }
      _0x3e3bde & 512 && _0x3fac35["truncate"](_0x2faedb, 0);
      _0x3e3bde &= ~(128 | 512 | 131072);
      var _0x2abfc8 = _0x3fac35["createStream"]({node: _0x2faedb, path: _0x3fac35["getPath"](_0x2faedb), flags: _0x3e3bde, seekable: !![], position: 0, stream_ops: _0x2faedb["stream_ops"], ungotten: [], error: ![]}, _0x5736cd, _0x463292);
      _0x2abfc8["stream_ops"]["open"] && _0x2abfc8["stream_ops"]["open"](_0x2abfc8);
      if (_0xf3cdc["logReadFiles"] && !(_0x3e3bde & 1)) {
        if (!_0x3fac35["readFiles"]) _0x3fac35["readFiles"] = {};
        !(_0x213b9e in _0x3fac35["readFiles"]) && (_0x3fac35["readFiles"][_0x213b9e] = 1);
      }
      return _0x2abfc8;
    }, close: _0xd92e0a => {
      if (_0x3fac35["isClosed"](_0xd92e0a)) throw new _0x3fac35["ErrnoError"](8);
      if (_0xd92e0a["getdents"]) _0xd92e0a["getdents"] = null;
      try {
        _0xd92e0a["stream_ops"]["close"] && _0xd92e0a["stream_ops"]["close"](_0xd92e0a);
      } catch (_0x386ae6) {
        throw _0x386ae6;
      } finally {
        _0x3fac35["closeStream"](_0xd92e0a["fd"]);
      }
      _0xd92e0a["fd"] = null;
    }, isClosed: _0x5ab403 => {
      return _0x5ab403["fd"] === null;
    }, llseek: (_0x5ea863, _0x58ce34, _0x517b6e) => {
      if (_0x3fac35["isClosed"](_0x5ea863)) throw new _0x3fac35["ErrnoError"](8);
      if (!_0x5ea863["seekable"] || !_0x5ea863["stream_ops"]["llseek"]) throw new _0x3fac35["ErrnoError"](70);
      if (_0x517b6e != 0 && _0x517b6e != 1 && _0x517b6e != 2) throw new _0x3fac35["ErrnoError"](28);
      return _0x5ea863["position"] = _0x5ea863["stream_ops"]["llseek"](_0x5ea863, _0x58ce34, _0x517b6e), _0x5ea863["ungotten"] = [], _0x5ea863["position"];
    }, read: (_0x102e36, _0x556f2b, _0x1f0ed3, _0x30779d, _0x554517) => {
      if (_0x30779d < 0 || _0x554517 < 0) throw new _0x3fac35["ErrnoError"](28);
      if (_0x3fac35["isClosed"](_0x102e36)) throw new _0x3fac35["ErrnoError"](8);
      if ((_0x102e36["flags"] & 2097155) === 1) throw new _0x3fac35["ErrnoError"](8);
      if (_0x3fac35["isDir"](_0x102e36["node"]["mode"])) throw new _0x3fac35["ErrnoError"](31);
      if (!_0x102e36["stream_ops"]["read"]) throw new _0x3fac35["ErrnoError"](28);
      var _0x2d3771 = typeof _0x554517 != "undefined";
      if (!_0x2d3771) _0x554517 = _0x102e36["position"]; else {
        if (!_0x102e36["seekable"]) throw new _0x3fac35["ErrnoError"](70);
      }
      var _0x125735 = _0x102e36["stream_ops"]["read"](_0x102e36, _0x556f2b, _0x1f0ed3, _0x30779d, _0x554517);
      if (!_0x2d3771) _0x102e36["position"] += _0x125735;
      return _0x125735;
    }, write: (_0x104ea7, _0x5d4712, _0xc980ec, _0x2812b0, _0x2e6b73, _0xb3486a) => {
      if (_0x2812b0 < 0 || _0x2e6b73 < 0) throw new _0x3fac35["ErrnoError"](28);
      if (_0x3fac35["isClosed"](_0x104ea7)) throw new _0x3fac35["ErrnoError"](8);
      if ((_0x104ea7["flags"] & 2097155) === 0) throw new _0x3fac35["ErrnoError"](8);
      if (_0x3fac35["isDir"](_0x104ea7["node"]["mode"])) throw new _0x3fac35["ErrnoError"](31);
      if (!_0x104ea7["stream_ops"]["write"]) throw new _0x3fac35["ErrnoError"](28);
      _0x104ea7["seekable"] && _0x104ea7["flags"] & 1024 && _0x3fac35["llseek"](_0x104ea7, 0, 2);
      var _0x3f3b72 = typeof _0x2e6b73 != "undefined";
      if (!_0x3f3b72) _0x2e6b73 = _0x104ea7["position"]; else {
        if (!_0x104ea7["seekable"]) throw new _0x3fac35["ErrnoError"](70);
      }
      var _0x1a4e28 = _0x104ea7["stream_ops"]["write"](_0x104ea7, _0x5d4712, _0xc980ec, _0x2812b0, _0x2e6b73, _0xb3486a);
      if (!_0x3f3b72) _0x104ea7["position"] += _0x1a4e28;
      return _0x1a4e28;
    }, allocate: (_0x46d615, _0x51b15d, _0x296d82) => {
      if (_0x3fac35["isClosed"](_0x46d615)) throw new _0x3fac35["ErrnoError"](8);
      if (_0x51b15d < 0 || _0x296d82 <= 0) throw new _0x3fac35["ErrnoError"](28);
      if ((_0x46d615["flags"] & 2097155) === 0) throw new _0x3fac35["ErrnoError"](8);
      if (!_0x3fac35["isFile"](_0x46d615["node"]["mode"]) && !_0x3fac35["isDir"](_0x46d615["node"]["mode"])) throw new _0x3fac35["ErrnoError"](43);
      if (!_0x46d615["stream_ops"]["allocate"]) throw new _0x3fac35["ErrnoError"](138);
      _0x46d615["stream_ops"]["allocate"](_0x46d615, _0x51b15d, _0x296d82);
    }, mmap: (_0x5d2a10, _0x24bbcd, _0x5dff46, _0x303c64, _0x15510a, _0x533a9d) => {
      if ((_0x15510a & 2) !== 0 && (_0x533a9d & 2) === 0 && (_0x5d2a10["flags"] & 2097155) !== 2) throw new _0x3fac35["ErrnoError"](2);
      if ((_0x5d2a10["flags"] & 2097155) === 1) throw new _0x3fac35["ErrnoError"](2);
      if (!_0x5d2a10["stream_ops"]["mmap"]) throw new _0x3fac35["ErrnoError"](43);
      return _0x5d2a10["stream_ops"]["mmap"](_0x5d2a10, _0x24bbcd, _0x5dff46, _0x303c64, _0x15510a, _0x533a9d);
    }, msync: (_0x2c6f0c, _0x66569b, _0x2e2b0b, _0x5928b5, _0x5f1395) => {
      if (!_0x2c6f0c || !_0x2c6f0c["stream_ops"]["msync"]) return 0;
      return _0x2c6f0c["stream_ops"]["msync"](_0x2c6f0c, _0x66569b, _0x2e2b0b, _0x5928b5, _0x5f1395);
    }, munmap: _0x289d1d => 0, ioctl: (_0xfa03ba, _0x297f65, _0x5976bc) => {
      if (!_0xfa03ba["stream_ops"]["ioctl"]) throw new _0x3fac35["ErrnoError"](59);
      return _0xfa03ba["stream_ops"]["ioctl"](_0xfa03ba, _0x297f65, _0x5976bc);
    }, readFile: (_0x147d8a, _0x262d18 = {}) => {
      _0x262d18["flags"] = _0x262d18["flags"] || 0, _0x262d18["encoding"] = _0x262d18["encoding"] || "binary";
      if (_0x262d18["encoding"] !== "utf8" && _0x262d18["encoding"] !== "binary") throw new Error('Invalid encoding type "' + _0x262d18["encoding"] + '"');
      var _0x4f4c22, _0x2b2b81 = _0x3fac35["open"](_0x147d8a, _0x262d18["flags"]), _0x12f7ba = _0x3fac35["stat"](_0x147d8a), _0x17ba14 = _0x12f7ba["size"], _0x4d7639 = new Uint8Array(_0x17ba14);
      _0x3fac35["read"](_0x2b2b81, _0x4d7639, 0, _0x17ba14, 0);
      if (_0x262d18["encoding"] === "utf8") _0x4f4c22 = _0x34740e(_0x4d7639, 0); else _0x262d18["encoding"] === "binary" && (_0x4f4c22 = _0x4d7639);
      return _0x3fac35["close"](_0x2b2b81), _0x4f4c22;
    }, writeFile: (_0x42ea67, _0x341475, _0x2b2d5e = {}) => {
      _0x2b2d5e["flags"] = _0x2b2d5e["flags"] || 577;
      var _0x1bb2ee = _0x3fac35["open"](_0x42ea67, _0x2b2d5e["flags"], _0x2b2d5e["mode"]);
      if (typeof _0x341475 == "string") {
        var _0x253b04 = new Uint8Array(_0x437c42(_0x341475) + 1), _0x477013 = _0x22f9a7(_0x341475, _0x253b04, 0, _0x253b04["length"]);
        _0x3fac35["write"](_0x1bb2ee, _0x253b04, 0, _0x477013, undefined, _0x2b2d5e["canOwn"]);
      } else {
        if (ArrayBuffer["isView"](_0x341475)) _0x3fac35["write"](_0x1bb2ee, _0x341475, 0, _0x341475["byteLength"], undefined, _0x2b2d5e["canOwn"]); else throw new Error("Unsupported data type");
      }
      _0x3fac35["close"](_0x1bb2ee);
    }, cwd: () => _0x3fac35["currentPath"], chdir: _0x3f283b => {
      var _0x55311e = _0x3fac35["lookupPath"](_0x3f283b, {follow: !![]});
      if (_0x55311e["node"] === null) throw new _0x3fac35["ErrnoError"](44);
      if (!_0x3fac35["isDir"](_0x55311e["node"]["mode"])) throw new _0x3fac35["ErrnoError"](54);
      var _0x1bd6da = _0x3fac35["nodePermissions"](_0x55311e["node"], "x");
      if (_0x1bd6da) throw new _0x3fac35["ErrnoError"](_0x1bd6da);
      _0x3fac35["currentPath"] = _0x55311e["path"];
    }, createDefaultDirectories: () => {
      _0x3fac35["mkdir"]("/tmp"), _0x3fac35["mkdir"]("/home"), _0x3fac35["mkdir"]("/home/web_user");
    }, createDefaultDevices: () => {
      _0x3fac35["mkdir"]("/dev"), _0x3fac35["registerDevice"](_0x3fac35["makedev"](1, 3), {read: () => 0, write: (_0x303757, _0x11071b, _0x3e08e5, _0x3df57f, _0xbea540) => _0x3df57f}), _0x3fac35["mkdev"]("/dev/null", _0x3fac35["makedev"](1, 3)), _0x2db16c["register"](_0x3fac35["makedev"](5, 0), _0x2db16c["default_tty_ops"]), _0x2db16c["register"](_0x3fac35["makedev"](6, 0), _0x2db16c["default_tty1_ops"]), _0x3fac35["mkdev"]("/dev/tty", _0x3fac35["makedev"](5, 0)), _0x3fac35["mkdev"]("/dev/tty1", _0x3fac35["makedev"](6, 0));
      var _0x111bac = _0x4d1a9c();
      _0x3fac35["createDevice"]("/dev", "random", _0x111bac), _0x3fac35["createDevice"]("/dev", "urandom", _0x111bac), _0x3fac35["mkdir"]("/dev/shm"), _0x3fac35["mkdir"]("/dev/shm/tmp");
    }, createSpecialDirectories: () => {
      _0x3fac35["mkdir"]("/proc");
      var _0x485d15 = _0x3fac35["mkdir"]("/proc/self");
      _0x3fac35["mkdir"]("/proc/self/fd"), _0x3fac35["mount"]({mount: () => {
        var _0x435477 = _0x3fac35["createNode"](_0x485d15, "fd", 16384 | 511, 73);
        return _0x435477["node_ops"] = {lookup: (_0x905ffe, _0x303404) => {
          var _0xa36775 = +_0x303404, _0x15d169 = _0x3fac35["getStream"](_0xa36775);
          if (!_0x15d169) throw new _0x3fac35["ErrnoError"](8);
          var _0x31a936 = {parent: null, mount: {mountpoint: "fake"}, node_ops: {readlink: () => _0x15d169["path"]}};
          return _0x31a936["parent"] = _0x31a936, _0x31a936;
        }}, _0x435477;
      }}, {}, "/proc/self/fd");
    }, createStandardStreams: () => {
      _0xf3cdc["stdin"] ? _0x3fac35["createDevice"]("/dev", "stdin", _0xf3cdc["stdin"]) : _0x3fac35["symlink"]("/dev/tty", "/dev/stdin");
      _0xf3cdc["stdout"] ? _0x3fac35["createDevice"]("/dev", "stdout", null, _0xf3cdc["stdout"]) : _0x3fac35["symlink"]("/dev/tty", "/dev/stdout");
      _0xf3cdc["stderr"] ? _0x3fac35["createDevice"]("/dev", "stderr", null, _0xf3cdc["stderr"]) : _0x3fac35["symlink"]("/dev/tty1", "/dev/stderr");
      var _0x5adc65 = _0x3fac35["open"]("/dev/stdin", 0), _0x4bc5bd = _0x3fac35["open"]("/dev/stdout", 1), _0x5ae7cd = _0x3fac35["open"]("/dev/stderr", 1);
    }, ensureErrnoError: () => {
      if (_0x3fac35["ErrnoError"]) return;
      _0x3fac35["ErrnoError"] = function _0x105282(_0x194a82, _0x1aecd0) {
        this["node"] = _0x1aecd0, this["setErrno"] = function (_0x29a74e) {
          this["errno"] = _0x29a74e;
        }, this["setErrno"](_0x194a82), this["message"] = "FS error";
      }, _0x3fac35["ErrnoError"]["prototype"] = new Error, _0x3fac35["ErrnoError"]["prototype"]["constructor"] = _0x3fac35["ErrnoError"], [44]["forEach"](_0x2d676e => {
        _0x3fac35["genericErrors"][_0x2d676e] = new _0x3fac35["ErrnoError"](_0x2d676e), _0x3fac35["genericErrors"][_0x2d676e]["stack"] = "<generic error, no stack>";
      });
    }, staticInit: () => {
      _0x3fac35["ensureErrnoError"](), _0x3fac35["nameTable"] = new Array(4096), _0x3fac35["mount"](_0x5875d5, {}, "/"), _0x3fac35["createDefaultDirectories"](), _0x3fac35["createDefaultDevices"](), _0x3fac35["createSpecialDirectories"](), _0x3fac35["filesystems"] = {MEMFS: _0x5875d5, IDBFS: _0x4370ad};
    }, init: (_0x11fde6, _0x51581c, _0x47010a) => {
      _0x3fac35["init"]["initialized"] = !![], _0x3fac35["ensureErrnoError"](), _0xf3cdc["stdin"] = _0x11fde6 || _0xf3cdc["stdin"], _0xf3cdc["stdout"] = _0x51581c || _0xf3cdc["stdout"], _0xf3cdc["stderr"] = _0x47010a || _0xf3cdc["stderr"], _0x3fac35["createStandardStreams"]();
    }, quit: () => {
      _0x3fac35["init"]["initialized"] = ![];
      for (var _0x2a2a76 = 0; _0x2a2a76 < _0x3fac35["streams"]["length"]; _0x2a2a76++) {
        var _0xe214d9 = _0x3fac35["streams"][_0x2a2a76];
        if (!_0xe214d9) continue;
        _0x3fac35["close"](_0xe214d9);
      }
    }, getMode: (_0x2e9258, _0x40949e) => {
      var _0x4751fe = 0;
      if (_0x2e9258) _0x4751fe |= 292 | 73;
      if (_0x40949e) _0x4751fe |= 146;
      return _0x4751fe;
    }, findObject: (_0x28aedf, _0x3c4684) => {
      var _0xccd063 = _0x3fac35["analyzePath"](_0x28aedf, _0x3c4684);
      return _0xccd063["exists"] ? _0xccd063["object"] : null;
    }, analyzePath: (_0x5de0bc, _0x3fdc35) => {
      try {
        var _0x325f61 = _0x3fac35["lookupPath"](_0x5de0bc, {follow: !_0x3fdc35});
        _0x5de0bc = _0x325f61["path"];
      } catch (_0x300a02) {}
      var _0x523728 = {isRoot: ![], exists: ![], error: 0, name: null, path: null, object: null, parentExists: ![], parentPath: null, parentObject: null};
      try {
        var _0x325f61 = _0x3fac35["lookupPath"](_0x5de0bc, {parent: !![]});
        _0x523728["parentExists"] = !![], _0x523728["parentPath"] = _0x325f61["path"], _0x523728["parentObject"] = _0x325f61["node"], _0x523728["name"] = _0x443222["basename"](_0x5de0bc), _0x325f61 = _0x3fac35["lookupPath"](_0x5de0bc, {follow: !_0x3fdc35}), _0x523728["exists"] = !![], _0x523728["path"] = _0x325f61["path"], _0x523728["object"] = _0x325f61["node"], _0x523728["name"] = _0x325f61["node"]["name"], _0x523728["isRoot"] = _0x325f61["path"] === "/";
      } catch (_0x209c22) {
        _0x523728["error"] = _0x209c22["errno"];
      }
      return _0x523728;
    }, createPath: (_0x29a128, _0x153374, _0x3422a5, _0xab458a) => {
      _0x29a128 = typeof _0x29a128 == "string" ? _0x29a128 : _0x3fac35["getPath"](_0x29a128);
      var _0x569d7d = _0x153374["split"]("/")["reverse"]();
      while (_0x569d7d["length"]) {
        var _0x4144bf = _0x569d7d["pop"]();
        if (!_0x4144bf) continue;
        var _0x165d68 = _0x443222["join2"](_0x29a128, _0x4144bf);
        try {
          _0x3fac35["mkdir"](_0x165d68);
        } catch (_0x39d269) {}
        _0x29a128 = _0x165d68;
      }
      return _0x165d68;
    }, createFile: (_0x3a14ed, _0x1be719, _0x287263, _0x252f28, _0x5ac62e) => {
      var _0x21ea25 = _0x443222["join2"](typeof _0x3a14ed == "string" ? _0x3a14ed : _0x3fac35["getPath"](_0x3a14ed), _0x1be719), _0x435ed8 = _0x3fac35["getMode"](_0x252f28, _0x5ac62e);
      return _0x3fac35["create"](_0x21ea25, _0x435ed8);
    }, createDataFile: (_0x302d5b, _0x38ddf2, _0x2436fb, _0xd8999c, _0x2a3b8f, _0x45a21c) => {
      var _0x187626 = _0x38ddf2;
      _0x302d5b && (_0x302d5b = typeof _0x302d5b == "string" ? _0x302d5b : _0x3fac35["getPath"](_0x302d5b), _0x187626 = _0x38ddf2 ? _0x443222["join2"](_0x302d5b, _0x38ddf2) : _0x302d5b);
      var _0x25f441 = _0x3fac35["getMode"](_0xd8999c, _0x2a3b8f), _0x314f89 = _0x3fac35["create"](_0x187626, _0x25f441);
      if (_0x2436fb) {
        if (typeof _0x2436fb == "string") {
          var _0x5ca0ee = new Array(_0x2436fb["length"]);
          for (var _0x2fbd15 = 0, _0x2bff45 = _0x2436fb["length"]; _0x2fbd15 < _0x2bff45; ++_0x2fbd15) _0x5ca0ee[_0x2fbd15] = _0x2436fb["charCodeAt"](_0x2fbd15);
          _0x2436fb = _0x5ca0ee;
        }
        _0x3fac35["chmod"](_0x314f89, _0x25f441 | 146);
        var _0x1a570f = _0x3fac35["open"](_0x314f89, 577);
        _0x3fac35["write"](_0x1a570f, _0x2436fb, 0, _0x2436fb["length"], 0, _0x45a21c), _0x3fac35["close"](_0x1a570f), _0x3fac35["chmod"](_0x314f89, _0x25f441);
      }
      return _0x314f89;
    }, createDevice: (_0x28cb38, _0x183450, _0x365603, _0x263b81) => {
      var _0x37664c = _0x443222["join2"](typeof _0x28cb38 == "string" ? _0x28cb38 : _0x3fac35["getPath"](_0x28cb38), _0x183450), _0x38cb05 = _0x3fac35["getMode"](!!_0x365603, !!_0x263b81);
      if (!_0x3fac35["createDevice"]["major"]) _0x3fac35["createDevice"]["major"] = 64;
      var _0x9c7f79 = _0x3fac35["makedev"](_0x3fac35["createDevice"]["major"]++, 0);
      return _0x3fac35["registerDevice"](_0x9c7f79, {open: _0x2c992d => {
        _0x2c992d["seekable"] = ![];
      }, close: _0x3f6614 => {
        _0x263b81 && _0x263b81["buffer"] && _0x263b81["buffer"]["length"] && _0x263b81(10);
      }, read: (_0x9658eb, _0x313823, _0x4ac12a, _0x479582, _0x3c98ce) => {
        var _0x2ec97a = 0;
        for (var _0x1e1fd9 = 0; _0x1e1fd9 < _0x479582; _0x1e1fd9++) {
          var _0x586bc0;
          try {
            _0x586bc0 = _0x365603();
          } catch (_0x3c395f) {
            throw new _0x3fac35["ErrnoError"](29);
          }
          if (_0x586bc0 === undefined && _0x2ec97a === 0) throw new _0x3fac35["ErrnoError"](6);
          if (_0x586bc0 === null || _0x586bc0 === undefined) break;
          _0x2ec97a++, _0x313823[_0x4ac12a + _0x1e1fd9] = _0x586bc0;
        }
        return _0x2ec97a && (_0x9658eb["node"]["timestamp"] = Date["now"]()), _0x2ec97a;
      }, write: (_0x4da9c2, _0x471f0a, _0x5ab8be, _0x1c008e, _0x2b7f56) => {
        for (var _0x2617dd = 0; _0x2617dd < _0x1c008e; _0x2617dd++) {
          try {
            _0x263b81(_0x471f0a[_0x5ab8be + _0x2617dd]);
          } catch (_0x361df0) {
            throw new _0x3fac35["ErrnoError"](29);
          }
        }
        return _0x1c008e && (_0x4da9c2["node"]["timestamp"] = Date["now"]()), _0x2617dd;
      }}), _0x3fac35["mkdev"](_0x37664c, _0x38cb05, _0x9c7f79);
    }, forceLoadFile: _0x5b91a3 => {
      if (_0x5b91a3["isDevice"] || _0x5b91a3["isFolder"] || _0x5b91a3["link"] || _0x5b91a3["contents"]) return !![];
      if (typeof XMLHttpRequest != "undefined") throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread."); else {
        if (_0x33cee7) try {
          _0x5b91a3["contents"] = _0x9911f7(_0x33cee7(_0x5b91a3["url"]), !![]), _0x5b91a3["usedBytes"] = _0x5b91a3["contents"]["length"];
        } catch (_0x34c584) {
          throw new _0x3fac35["ErrnoError"](29);
        } else throw new Error("Cannot load without read() or XMLHttpRequest.");
      }
    }, createLazyFile: (_0x3cba34, _0x241dbd, _0x36dbb2, _0x76e569, _0x189409) => {
      function _0x37c118() {
        this["lengthKnown"] = ![], this["chunks"] = [];
      }
      _0x37c118["prototype"]["get"] = function _0x5dcb3a(_0x27fac1) {
        if (_0x27fac1 > this["length"] - 1 || _0x27fac1 < 0) return undefined;
        var _0x4e1563 = _0x27fac1 % this["chunkSize"], _0x3b6c33 = _0x27fac1 / this["chunkSize"] | 0;
        return this["getter"](_0x3b6c33)[_0x4e1563];
      }, _0x37c118["prototype"]["setDataGetter"] = function _0x182137(_0x39f6f3) {
        this["getter"] = _0x39f6f3;
      }, _0x37c118["prototype"]["cacheLength"] = function _0x544b5f() {
        var _0x5cfa41 = new XMLHttpRequest;
        _0x5cfa41["open"]("HEAD", _0x36dbb2, ![]), _0x5cfa41["send"](null);
        if (!(_0x5cfa41["status"] >= 200 && _0x5cfa41["status"] < 300 || _0x5cfa41["status"] === 304)) throw new Error("Couldn't load " + _0x36dbb2 + ". Status: " + _0x5cfa41["status"]);
        var _0x23ccf8 = Number(_0x5cfa41["getResponseHeader"]("Content-length")), _0x38b0d8, _0x43946b = (_0x38b0d8 = _0x5cfa41["getResponseHeader"]("Accept-Ranges")) && _0x38b0d8 === "bytes", _0x202d77 = (_0x38b0d8 = _0x5cfa41["getResponseHeader"]("Content-Encoding")) && _0x38b0d8 === "gzip", _0x3625dc = 1024 * 1024;
        if (!_0x43946b) _0x3625dc = _0x23ccf8;
        var _0x53e2fe = (_0x150c4a, _0x36f302) => {
          if (_0x150c4a > _0x36f302) throw new Error("invalid range (" + _0x150c4a + ", " + _0x36f302 + ") or no bytes requested!");
          if (_0x36f302 > _0x23ccf8 - 1) throw new Error("only " + _0x23ccf8 + " bytes available! programmer error!");
          var _0x3004d9 = new XMLHttpRequest;
          _0x3004d9["open"]("GET", _0x36dbb2, ![]);
          if (_0x23ccf8 !== _0x3625dc) _0x3004d9["setRequestHeader"]("Range", "bytes=" + _0x150c4a + "-" + _0x36f302);
          _0x3004d9["responseType"] = "arraybuffer";
          _0x3004d9["overrideMimeType"] && _0x3004d9["overrideMimeType"]("text/plain; charset=x-user-defined");
          _0x3004d9["send"](null);
          if (!(_0x3004d9["status"] >= 200 && _0x3004d9["status"] < 300 || _0x3004d9["status"] === 304)) throw new Error("Couldn't load " + _0x36dbb2 + ". Status: " + _0x3004d9["status"]);
          return _0x3004d9["response"] !== undefined ? new Uint8Array(_0x3004d9["response"] || []) : _0x9911f7(_0x3004d9["responseText"] || "", !![]);
        }, _0x1df3d1 = this;
        _0x1df3d1["setDataGetter"](_0x56eb9a => {
          var _0x4d25df = _0x56eb9a * _0x3625dc, _0x3398ff = (_0x56eb9a + 1) * _0x3625dc - 1;
          _0x3398ff = Math["min"](_0x3398ff, _0x23ccf8 - 1);
          typeof _0x1df3d1["chunks"][_0x56eb9a] == "undefined" && (_0x1df3d1["chunks"][_0x56eb9a] = _0x53e2fe(_0x4d25df, _0x3398ff));
          if (typeof _0x1df3d1["chunks"][_0x56eb9a] == "undefined") throw new Error("doXHR failed!");
          return _0x1df3d1["chunks"][_0x56eb9a];
        }), (_0x202d77 || !_0x23ccf8) && (_0x3625dc = _0x23ccf8 = 1, _0x23ccf8 = this["getter"](0)["length"], _0x3625dc = _0x23ccf8, _0x36449c("LazyFiles on gzip forces download of the whole file when length is accessed")), this["_length"] = _0x23ccf8, this["_chunkSize"] = _0x3625dc, this["lengthKnown"] = !![];
      };
      if (typeof XMLHttpRequest != "undefined") {
        if (!_0x2fdd3d) throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
        var _0x3bd9b7 = new _0x37c118;
        Object["defineProperties"](_0x3bd9b7, {length: {get: function () {
          return !this["lengthKnown"] && this["cacheLength"](), this["_length"];
        }}, chunkSize: {get: function () {
          return !this["lengthKnown"] && this["cacheLength"](), this["_chunkSize"];
        }}});
        var _0x495678 = {isDevice: ![], contents: _0x3bd9b7};
      } else var _0x495678 = {isDevice: ![], url: _0x36dbb2};
      var _0x4a29c9 = _0x3fac35["createFile"](_0x3cba34, _0x241dbd, _0x495678, _0x76e569, _0x189409);
      if (_0x495678["contents"]) _0x4a29c9["contents"] = _0x495678["contents"]; else _0x495678["url"] && (_0x4a29c9["contents"] = null, _0x4a29c9["url"] = _0x495678["url"]);
      Object["defineProperties"](_0x4a29c9, {usedBytes: {get: function () {
        return this["contents"]["length"];
      }}});
      var _0x2a0ed5 = {}, _0x104dd7 = Object["keys"](_0x4a29c9["stream_ops"]);
      return _0x104dd7["forEach"](_0x2de7cc => {
        var _0x29043d = _0x4a29c9["stream_ops"][_0x2de7cc];
        _0x2a0ed5[_0x2de7cc] = function _0x1a48c1() {
          return _0x3fac35["forceLoadFile"](_0x4a29c9), _0x29043d["apply"](null, arguments);
        };
      }), _0x2a0ed5["read"] = (_0xaa4ad5, _0x4c0e3b, _0x3909fe, _0x1f3b8f, _0x33971f) => {
        _0x3fac35["forceLoadFile"](_0x4a29c9);
        var _0x44ccd5 = _0xaa4ad5["node"]["contents"];
        if (_0x33971f >= _0x44ccd5["length"]) return 0;
        var _0xaa3557 = Math["min"](_0x44ccd5["length"] - _0x33971f, _0x1f3b8f);
        if (_0x44ccd5["slice"]) for (var _0x16a17e = 0; _0x16a17e < _0xaa3557; _0x16a17e++) {
          _0x4c0e3b[_0x3909fe + _0x16a17e] = _0x44ccd5[_0x33971f + _0x16a17e];
        } else for (var _0x16a17e = 0; _0x16a17e < _0xaa3557; _0x16a17e++) {
          _0x4c0e3b[_0x3909fe + _0x16a17e] = _0x44ccd5["get"](_0x33971f + _0x16a17e);
        }
        return _0xaa3557;
      }, _0x4a29c9["stream_ops"] = _0x2a0ed5, _0x4a29c9;
    }, createPreloadedFile: (_0x19447e, _0x4c1e58, _0x55d156, _0x1e48ec, _0x283c3b, _0x44f7c0, _0x233057, _0x543912, _0x2d6769, _0xb3d400) => {
      var _0x1f4476 = _0x4c1e58 ? _0x1ce26b["resolve"](_0x443222["join2"](_0x19447e, _0x4c1e58)) : _0x19447e, _0x4d9e6b = _0x4f4305("cp " + _0x1f4476);
      function _0x3a5650(_0x163f06) {
        function _0x192062(_0x1fd10d) {
          if (_0xb3d400) _0xb3d400();
          !_0x543912 && _0x3fac35["createDataFile"](_0x19447e, _0x4c1e58, _0x1fd10d, _0x1e48ec, _0x283c3b, _0x2d6769);
          if (_0x44f7c0) _0x44f7c0();
          _0x26389e(_0x4d9e6b);
        }
        if (_0x42875e["handledByPreloadPlugin"](_0x163f06, _0x1f4476, _0x192062, () => {
          if (_0x233057) _0x233057();
          _0x26389e(_0x4d9e6b);
        })) return;
        _0x192062(_0x163f06);
      }
      _0x1eaaf7(_0x4d9e6b), typeof _0x55d156 == "string" ? _0x14a411(_0x55d156, _0x2ecdf4 => _0x3a5650(_0x2ecdf4), _0x233057) : _0x3a5650(_0x55d156);
    }, indexedDB: () => {
      return window["indexedDB"] || window["mozIndexedDB"] || window["webkitIndexedDB"] || window["msIndexedDB"];
    }, DB_NAME: () => {
      return "EM_FS_" + window["location"]["pathname"];
    }, DB_VERSION: 20, DB_STORE_NAME: "FILE_DATA", saveFilesToDB: (_0x4ca7e8, _0x308434, _0x2233d7) => {
      _0x308434 = _0x308434 || (() => {}), _0x2233d7 = _0x2233d7 || (() => {});
      var _0x99a8a0 = _0x3fac35["indexedDB"]();
      try {
        var _0x1f12c4 = _0x99a8a0["open"](_0x3fac35["DB_NAME"](), _0x3fac35["DB_VERSION"]);
      } catch (_0x452c1c) {
        return _0x2233d7(_0x452c1c);
      }
      _0x1f12c4["onupgradeneeded"] = () => {
        _0x36449c("creating db");
        var _0xc965e6 = _0x1f12c4["result"];
        _0xc965e6["createObjectStore"](_0x3fac35["DB_STORE_NAME"]);
      }, _0x1f12c4["onsuccess"] = () => {
        var _0x5d92be = _0x1f12c4["result"], _0x5dc2b6 = _0x5d92be["transaction"]([_0x3fac35["DB_STORE_NAME"]], "readwrite"), _0x3e9f4d = _0x5dc2b6["objectStore"](_0x3fac35["DB_STORE_NAME"]), _0x47c5bf = 0, _0x38a94d = 0, _0x17f231 = _0x4ca7e8["length"];
        function _0x5c1420() {
          if (_0x38a94d == 0) _0x308434(); else _0x2233d7();
        }
        _0x4ca7e8["forEach"](_0x43f66a => {
          var _0x340357 = _0x3e9f4d["put"](_0x3fac35["analyzePath"](_0x43f66a)["object"]["contents"], _0x43f66a);
          _0x340357["onsuccess"] = () => {
            _0x47c5bf++;
            if (_0x47c5bf + _0x38a94d == _0x17f231) _0x5c1420();
          }, _0x340357["onerror"] = () => {
            _0x38a94d++;
            if (_0x47c5bf + _0x38a94d == _0x17f231) _0x5c1420();
          };
        }), _0x5dc2b6["onerror"] = _0x2233d7;
      }, _0x1f12c4["onerror"] = _0x2233d7;
    }, loadFilesFromDB: (_0x502c6f, _0x386f03, _0x29aa1e) => {
      _0x386f03 = _0x386f03 || (() => {}), _0x29aa1e = _0x29aa1e || (() => {});
      var _0xe21dd5 = _0x3fac35["indexedDB"]();
      try {
        var _0x3a7263 = _0xe21dd5["open"](_0x3fac35["DB_NAME"](), _0x3fac35["DB_VERSION"]);
      } catch (_0x5f0129) {
        return _0x29aa1e(_0x5f0129);
      }
      _0x3a7263["onupgradeneeded"] = _0x29aa1e, _0x3a7263["onsuccess"] = () => {
        var _0x3089c5 = _0x3a7263["result"];
        try {
          var _0x59d9ae = _0x3089c5["transaction"]([_0x3fac35["DB_STORE_NAME"]], "readonly");
        } catch (_0x3339ab) {
          _0x29aa1e(_0x3339ab);
          return;
        }
        var _0x6bec9 = _0x59d9ae["objectStore"](_0x3fac35["DB_STORE_NAME"]), _0x3ee410 = 0, _0x3da036 = 0, _0x4fffdb = _0x502c6f["length"];
        function _0x4da1bb() {
          if (_0x3da036 == 0) _0x386f03(); else _0x29aa1e();
        }
        _0x502c6f["forEach"](_0x169a6c => {
          var _0x23b55b = _0x6bec9["get"](_0x169a6c);
          _0x23b55b["onsuccess"] = () => {
            _0x3fac35["analyzePath"](_0x169a6c)["exists"] && _0x3fac35["unlink"](_0x169a6c);
            _0x3fac35["createDataFile"](_0x443222["dirname"](_0x169a6c), _0x443222["basename"](_0x169a6c), _0x23b55b["result"], !![], !![], !![]), _0x3ee410++;
            if (_0x3ee410 + _0x3da036 == _0x4fffdb) _0x4da1bb();
          }, _0x23b55b["onerror"] = () => {
            _0x3da036++;
            if (_0x3ee410 + _0x3da036 == _0x4fffdb) _0x4da1bb();
          };
        }), _0x59d9ae["onerror"] = _0x29aa1e;
      }, _0x3a7263["onerror"] = _0x29aa1e;
    }}, _0x127714 = {DEFAULT_POLLMASK: 5, calculateAt: function (_0x167379, _0x225cc2, _0x4567e3) {
      if (_0x225cc2[0] === "/") return _0x225cc2;
      var _0x387f51;
      if (_0x167379 === -100) _0x387f51 = _0x3fac35["cwd"](); else {
        var _0x59b695 = _0x3fac35["getStream"](_0x167379);
        if (!_0x59b695) throw new _0x3fac35["ErrnoError"](8);
        _0x387f51 = _0x59b695["path"];
      }
      if (_0x225cc2["length"] == 0) {
        if (!_0x4567e3) throw new _0x3fac35["ErrnoError"](44);
        return _0x387f51;
      }
      return _0x443222["join2"](_0x387f51, _0x225cc2);
    }, doStat: function (_0x39f559, _0x2a7968, _0x3d533e) {
      try {
        var _0x525afd = _0x39f559(_0x2a7968);
      } catch (_0xca559c) {
        if (_0xca559c && _0xca559c["node"] && _0x443222["normalize"](_0x2a7968) !== _0x443222["normalize"](_0x3fac35["getPath"](_0xca559c["node"]))) return -54;
        throw _0xca559c;
      }
      return _0x16bc78[_0x3d533e >> 2] = _0x525afd["dev"], _0x16bc78[_0x3d533e + 4 >> 2] = 0, _0x16bc78[_0x3d533e + 8 >> 2] = _0x525afd["ino"], _0x16bc78[_0x3d533e + 12 >> 2] = _0x525afd["mode"], _0x16bc78[_0x3d533e + 16 >> 2] = _0x525afd["nlink"], _0x16bc78[_0x3d533e + 20 >> 2] = _0x525afd["uid"], _0x16bc78[_0x3d533e + 24 >> 2] = _0x525afd["gid"], _0x16bc78[_0x3d533e + 28 >> 2] = _0x525afd["rdev"], _0x16bc78[_0x3d533e + 32 >> 2] = 0, (_0x124a52 = [_0x525afd["size"] >>> 0, (_0x576311 = _0x525afd["size"], +Math["abs"](_0x576311) >= 1 ? _0x576311 > 0 ? (Math["min"](+Math["floor"](_0x576311 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x576311 - +(~~_0x576311 >>> 0)) / 4294967296) >>> 0 : 0)], _0x16bc78[_0x3d533e + 40 >> 2] = _0x124a52[0], _0x16bc78[_0x3d533e + 44 >> 2] = _0x124a52[1]), _0x16bc78[_0x3d533e + 48 >> 2] = 4096, _0x16bc78[_0x3d533e + 52 >> 2] = _0x525afd["blocks"], _0x16bc78[_0x3d533e + 56 >> 2] = _0x525afd["atime"]["getTime"]() / 1e3 | 0, _0x16bc78[_0x3d533e + 60 >> 2] = 0, _0x16bc78[_0x3d533e + 64 >> 2] = _0x525afd["mtime"]["getTime"]() / 1e3 | 0, _0x16bc78[_0x3d533e + 68 >> 2] = 0, _0x16bc78[_0x3d533e + 72 >> 2] = _0x525afd["ctime"]["getTime"]() / 1e3 | 0, _0x16bc78[_0x3d533e + 76 >> 2] = 0, (_0x124a52 = [_0x525afd["ino"] >>> 0, (_0x576311 = _0x525afd["ino"], +Math["abs"](_0x576311) >= 1 ? _0x576311 > 0 ? (Math["min"](+Math["floor"](_0x576311 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x576311 - +(~~_0x576311 >>> 0)) / 4294967296) >>> 0 : 0)], _0x16bc78[_0x3d533e + 80 >> 2] = _0x124a52[0], _0x16bc78[_0x3d533e + 84 >> 2] = _0x124a52[1]), 0;
    }, doMsync: function (_0x1ee9ef, _0x3c9f60, _0x49aba5, _0x3f44ad, _0x221943) {
      var _0x3bd672 = _0x3106f7["slice"](_0x1ee9ef, _0x1ee9ef + _0x49aba5);
      _0x3fac35["msync"](_0x3c9f60, _0x3bd672, _0x221943, _0x49aba5, _0x3f44ad);
    }, doMkdir: function (_0x256cdf, _0x1727b7) {
      _0x256cdf = _0x443222["normalize"](_0x256cdf);
      if (_0x256cdf[_0x256cdf["length"] - 1] === "/") _0x256cdf = _0x256cdf["substr"](0, _0x256cdf["length"] - 1);
      return _0x3fac35["mkdir"](_0x256cdf, _0x1727b7, 0), 0;
    }, doMknod: function (_0x5e032e, _0x2e0917, _0x4a1a42) {
      switch (_0x2e0917 & 61440) {
        case 32768:
        case 8192:
        case 24576:
        case 4096:
        case 49152:
          break;
        default:
          return -28;
      }
      return _0x3fac35["mknod"](_0x5e032e, _0x2e0917, _0x4a1a42), 0;
    }, doReadlink: function (_0x49af48, _0x73205b, _0x116240) {
      if (_0x116240 <= 0) return -28;
      var _0x44fa1a = _0x3fac35["readlink"](_0x49af48), _0x2ea22b = Math["min"](_0x116240, _0x437c42(_0x44fa1a)), _0x52ffb8 = _0x107f71[_0x73205b + _0x2ea22b];
      return _0x346537(_0x44fa1a, _0x73205b, _0x116240 + 1), _0x107f71[_0x73205b + _0x2ea22b] = _0x52ffb8, _0x2ea22b;
    }, doAccess: function (_0x374c18, _0x5ef678) {
      if (_0x5ef678 & ~7) return -28;
      var _0x47c515 = _0x3fac35["lookupPath"](_0x374c18, {follow: !![]}), _0xf02a9e = _0x47c515["node"];
      if (!_0xf02a9e) return -44;
      var _0x5c344b = "";
      if (_0x5ef678 & 4) _0x5c344b += "r";
      if (_0x5ef678 & 2) _0x5c344b += "w";
      if (_0x5ef678 & 1) _0x5c344b += "x";
      if (_0x5c344b && _0x3fac35["nodePermissions"](_0xf02a9e, _0x5c344b)) return -2;
      return 0;
    }, doReadv: function (_0x2e4cc4, _0x4e59af, _0x37d821, _0x3f7b4d) {
      var _0x5841aa = 0;
      for (var _0x24087f = 0; _0x24087f < _0x37d821; _0x24087f++) {
        var _0x397717 = _0x16bc78[_0x4e59af + _0x24087f * 8 >> 2], _0x11f543 = _0x16bc78[_0x4e59af + (_0x24087f * 8 + 4) >> 2], _0x26b6b3 = _0x3fac35["read"](_0x2e4cc4, _0x107f71, _0x397717, _0x11f543, _0x3f7b4d);
        if (_0x26b6b3 < 0) return -1;
        _0x5841aa += _0x26b6b3;
        if (_0x26b6b3 < _0x11f543) break;
      }
      return _0x5841aa;
    }, doWritev: function (_0x49b58f, _0x1786bc, _0x233973, _0x28561f) {
      var _0x38b080 = 0;
      for (var _0x4bd4bf = 0; _0x4bd4bf < _0x233973; _0x4bd4bf++) {
        var _0x2f6081 = _0x16bc78[_0x1786bc + _0x4bd4bf * 8 >> 2], _0x324555 = _0x16bc78[_0x1786bc + (_0x4bd4bf * 8 + 4) >> 2], _0x1e51f1 = _0x3fac35["write"](_0x49b58f, _0x107f71, _0x2f6081, _0x324555, _0x28561f);
        if (_0x1e51f1 < 0) return -1;
        _0x38b080 += _0x1e51f1;
      }
      return _0x38b080;
    }, varargs: undefined, get: function () {
      _0x127714["varargs"] += 4;
      var _0x509544 = _0x16bc78[_0x127714["varargs"] - 4 >> 2];
      return _0x509544;
    }, getStr: function (_0x2da84d) {
      var _0x4091fc = _0x18a291(_0x2da84d);
      return _0x4091fc;
    }, getStreamFromFD: function (_0x56718d) {
      var _0x355827 = _0x3fac35["getStream"](_0x56718d);
      if (!_0x355827) throw new _0x3fac35["ErrnoError"](8);
      return _0x355827;
    }, get64: function (_0x47311c, _0xa778a3) {
      return _0x47311c;
    }};
    function _0x50f3a2(_0x236d8d, _0x411646, _0x3e9e21, _0x39951f, _0x57a33a) {
      try {
        var _0xef9025 = 0, _0x30b52a = _0x411646 ? _0x16bc78[_0x411646 >> 2] : 0, _0x2b4225 = _0x411646 ? _0x16bc78[_0x411646 + 4 >> 2] : 0, _0x575861 = _0x3e9e21 ? _0x16bc78[_0x3e9e21 >> 2] : 0, _0x5b6d1e = _0x3e9e21 ? _0x16bc78[_0x3e9e21 + 4 >> 2] : 0, _0x5367b3 = _0x39951f ? _0x16bc78[_0x39951f >> 2] : 0, _0x25d2b7 = _0x39951f ? _0x16bc78[_0x39951f + 4 >> 2] : 0, _0x33a80f = 0, _0x302a0f = 0, _0x260dc0 = 0, _0x518017 = 0, _0xc0d25 = 0, _0x5963eb = 0, _0x424e6c = (_0x411646 ? _0x16bc78[_0x411646 >> 2] : 0) | (_0x3e9e21 ? _0x16bc78[_0x3e9e21 >> 2] : 0) | (_0x39951f ? _0x16bc78[_0x39951f >> 2] : 0), _0x418091 = (_0x411646 ? _0x16bc78[_0x411646 + 4 >> 2] : 0) | (_0x3e9e21 ? _0x16bc78[_0x3e9e21 + 4 >> 2] : 0) | (_0x39951f ? _0x16bc78[_0x39951f + 4 >> 2] : 0), _0x3fa005 = function (_0x4bddaf, _0xc1fefc, _0x4c6489, _0x30e736) {
          return _0x4bddaf < 32 ? _0xc1fefc & _0x30e736 : _0x4c6489 & _0x30e736;
        };
        for (var _0x5c6b94 = 0; _0x5c6b94 < _0x236d8d; _0x5c6b94++) {
          var _0x1a0960 = 1 << _0x5c6b94 % 32;
          if (!_0x3fa005(_0x5c6b94, _0x424e6c, _0x418091, _0x1a0960)) continue;
          var _0x5c96ae = _0x3fac35["getStream"](_0x5c6b94);
          if (!_0x5c96ae) throw new _0x3fac35["ErrnoError"](8);
          var _0x29ce11 = _0x127714["DEFAULT_POLLMASK"];
          _0x5c96ae["stream_ops"]["poll"] && (_0x29ce11 = _0x5c96ae["stream_ops"]["poll"](_0x5c96ae)), _0x29ce11 & 1 && _0x3fa005(_0x5c6b94, _0x30b52a, _0x2b4225, _0x1a0960) && (_0x5c6b94 < 32 ? _0x33a80f = _0x33a80f | _0x1a0960 : _0x302a0f = _0x302a0f | _0x1a0960, _0xef9025++), _0x29ce11 & 4 && _0x3fa005(_0x5c6b94, _0x575861, _0x5b6d1e, _0x1a0960) && (_0x5c6b94 < 32 ? _0x260dc0 = _0x260dc0 | _0x1a0960 : _0x518017 = _0x518017 | _0x1a0960, _0xef9025++), _0x29ce11 & 2 && _0x3fa005(_0x5c6b94, _0x5367b3, _0x25d2b7, _0x1a0960) && (_0x5c6b94 < 32 ? _0xc0d25 = _0xc0d25 | _0x1a0960 : _0x5963eb = _0x5963eb | _0x1a0960, _0xef9025++);
        }
        return _0x411646 && (_0x16bc78[_0x411646 >> 2] = _0x33a80f, _0x16bc78[_0x411646 + 4 >> 2] = _0x302a0f), _0x3e9e21 && (_0x16bc78[_0x3e9e21 >> 2] = _0x260dc0, _0x16bc78[_0x3e9e21 + 4 >> 2] = _0x518017), _0x39951f && (_0x16bc78[_0x39951f >> 2] = _0xc0d25, _0x16bc78[_0x39951f + 4 >> 2] = _0x5963eb), _0xef9025;
      } catch (_0x2a00fb) {
        if (typeof _0x3fac35 == "undefined" || !(_0x2a00fb instanceof _0x3fac35["ErrnoError"])) throw _0x2a00fb;
        return -_0x2a00fb["errno"];
      }
    }
    var _0x17c297 = {mount: function (_0x49b2d) {
      return _0xf3cdc["websocket"] = _0xf3cdc["websocket"] && "object" === typeof _0xf3cdc["websocket"] ? _0xf3cdc["websocket"] : {}, _0xf3cdc["websocket"]["_callbacks"] = {}, _0xf3cdc["websocket"]["on"] = function (_0x2eee1e, _0x2909d1) {
        return "function" === typeof _0x2909d1 && (this["_callbacks"][_0x2eee1e] = _0x2909d1), this;
      }, _0xf3cdc["websocket"]["emit"] = function (_0xf4069e, _0x25a2bd) {
        "function" === typeof this["_callbacks"][_0xf4069e] && this["_callbacks"][_0xf4069e]["call"](this, _0x25a2bd);
      }, _0x3fac35["createNode"](null, "/", 16384 | 511, 0);
    }, createSocket: function (_0x7222bd, _0x447f48, _0x26145f) {
      _0x447f48 &= ~526336;
      var _0x51edf5 = _0x447f48 == 1;
      if (_0x51edf5 && _0x26145f && _0x26145f != 6) throw new _0x3fac35["ErrnoError"](66);
      var _0x40e871 = {family: _0x7222bd, type: _0x447f48, protocol: _0x26145f, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: _0x17c297["websocket_sock_ops"]}, _0xbf58 = _0x17c297["nextname"](), _0xeeb9b5 = _0x3fac35["createNode"](_0x17c297["root"], _0xbf58, 49152, 0);
      _0xeeb9b5["sock"] = _0x40e871;
      var _0x248f9e = _0x3fac35["createStream"]({path: _0xbf58, node: _0xeeb9b5, flags: 2, seekable: ![], stream_ops: _0x17c297["stream_ops"]});
      return _0x40e871["stream"] = _0x248f9e, _0x40e871;
    }, getSocket: function (_0x1d9cb7) {
      var _0x3de90d = _0x3fac35["getStream"](_0x1d9cb7);
      if (!_0x3de90d || !_0x3fac35["isSocket"](_0x3de90d["node"]["mode"])) return null;
      return _0x3de90d["node"]["sock"];
    }, stream_ops: {poll: function (_0x2eee98) {
      var _0x5542e2 = _0x2eee98["node"]["sock"];
      return _0x5542e2["sock_ops"]["poll"](_0x5542e2);
    }, ioctl: function (_0x3cb550, _0x2cf93a, _0x400ada) {
      var _0x475701 = _0x3cb550["node"]["sock"];
      return _0x475701["sock_ops"]["ioctl"](_0x475701, _0x2cf93a, _0x400ada);
    }, read: function (_0x551939, _0x21acc8, _0x202359, _0x337b4b, _0x22c0e4) {
      var _0x170b30 = _0x551939["node"]["sock"], _0x5e9dd1 = _0x170b30["sock_ops"]["recvmsg"](_0x170b30, _0x337b4b);
      if (!_0x5e9dd1) return 0;
      return _0x21acc8["set"](_0x5e9dd1["buffer"], _0x202359), _0x5e9dd1["buffer"]["length"];
    }, write: function (_0x3f01d8, _0x13bf73, _0x11c120, _0x27b1d0, _0x529e95) {
      var _0x49b40a = _0x3f01d8["node"]["sock"];
      return _0x49b40a["sock_ops"]["sendmsg"](_0x49b40a, _0x13bf73, _0x11c120, _0x27b1d0);
    }, close: function (_0x4aea95) {
      var _0x1f8aa9 = _0x4aea95["node"]["sock"];
      _0x1f8aa9["sock_ops"]["close"](_0x1f8aa9);
    }}, nextname: function () {
      return !_0x17c297["nextname"]["current"] && (_0x17c297["nextname"]["current"] = 0), "socket[" + _0x17c297["nextname"]["current"]++ + "]";
    }, websocket_sock_ops: {createPeer: function (_0xae60bf, _0xc2c147, _0xd57c77) {
      var _0x144daa;
      typeof _0xc2c147 == "object" && (_0x144daa = _0xc2c147, _0xc2c147 = null, _0xd57c77 = null);
      if (_0x144daa) {
        if (_0x144daa["_socket"]) _0xc2c147 = _0x144daa["_socket"]["remoteAddress"], _0xd57c77 = _0x144daa["_socket"]["remotePort"]; else {
          var _0x2bd846 = /ws[s]?:\/\/([^:]+):(\d+)/["exec"](_0x144daa["url"]);
          if (!_0x2bd846) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
          _0xc2c147 = _0x2bd846[1], _0xd57c77 = parseInt(_0x2bd846[2], 10);
        }
      } else try {
        var _0x17377e = _0xf3cdc["websocket"] && "object" === typeof _0xf3cdc["websocket"], _0x435da3 = "ws:#"["replace"]("#", "//");
        _0x17377e && ("string" === typeof _0xf3cdc["websocket"]["url"] && (_0x435da3 = _0xf3cdc["websocket"]["url"]));
        if (_0x435da3 === "ws://" || _0x435da3 === "wss://") {
          var _0x5cf5e8 = _0xc2c147["split"]("/");
          _0x435da3 = _0x435da3 + _0x5cf5e8[0] + ":" + _0xd57c77 + "/" + _0x5cf5e8["slice"](1)["join"]("/");
        }
        var _0x583da9 = "binary";
        _0x17377e && ("string" === typeof _0xf3cdc["websocket"]["subprotocol"] && (_0x583da9 = _0xf3cdc["websocket"]["subprotocol"]));
        var _0x3c9c54 = undefined;
        _0x583da9 !== "null" && (_0x583da9 = _0x583da9["replace"](/^ +| +$/g, "")["split"](/ *, */), _0x3c9c54 = _0x38154b ? {protocol: _0x583da9["toString"]()} : _0x583da9);
        _0x17377e && null === _0xf3cdc["websocket"]["subprotocol"] && (_0x583da9 = "null", _0x3c9c54 = undefined);
        var _0x28ec74;
        _0x38154b ? _0x28ec74 = require("ws") : _0x28ec74 = WebSocket, _0x144daa = new _0x28ec74(_0x435da3, _0x3c9c54), _0x144daa["binaryType"] = "arraybuffer";
      } catch (_0x2cd82d) {
        throw new _0x3fac35["ErrnoError"](23);
      }
      var _0x1cffb0 = {addr: _0xc2c147, port: _0xd57c77, socket: _0x144daa, dgram_send_queue: []};
      return _0x17c297["websocket_sock_ops"]["addPeer"](_0xae60bf, _0x1cffb0), _0x17c297["websocket_sock_ops"]["handlePeerEvents"](_0xae60bf, _0x1cffb0), _0xae60bf["type"] === 2 && typeof _0xae60bf["sport"] != "undefined" && _0x1cffb0["dgram_send_queue"]["push"](new Uint8Array([255, 255, 255, 255, "p"["charCodeAt"](0), "o"["charCodeAt"](0), "r"["charCodeAt"](0), "t"["charCodeAt"](0), (_0xae60bf["sport"] & 65280) >> 8, _0xae60bf["sport"] & 255])), _0x1cffb0;
    }, getPeer: function (_0x5f1dea, _0x35923c, _0x24237a) {
      return _0x5f1dea["peers"][_0x35923c + ":" + _0x24237a];
    }, addPeer: function (_0x2084cd, _0xba1216) {
      _0x2084cd["peers"][_0xba1216["addr"] + ":" + _0xba1216["port"]] = _0xba1216;
    }, removePeer: function (_0x7cc2df, _0x1d0617) {
      delete _0x7cc2df["peers"][_0x1d0617["addr"] + ":" + _0x1d0617["port"]];
    }, handlePeerEvents: function (_0x5eb6d7, _0x323ce5) {
      var _0x3de7bc = !![], _0x1cc2ba = function () {
        _0xf3cdc["websocket"]["emit"]("open", _0x5eb6d7["stream"]["fd"]);
        try {
          var _0xb4c635 = _0x323ce5["dgram_send_queue"]["shift"]();
          while (_0xb4c635) {
            _0x323ce5["socket"]["send"](_0xb4c635), _0xb4c635 = _0x323ce5["dgram_send_queue"]["shift"]();
          }
        } catch (_0x3a6e6e) {
          _0x323ce5["socket"]["close"]();
        }
      };
      function _0x1a80ea(_0x1e6a2b) {
        if (typeof _0x1e6a2b == "string") {
          var _0x88a858 = new TextEncoder;
          _0x1e6a2b = _0x88a858["encode"](_0x1e6a2b);
        } else {
          _0x58a8a4(_0x1e6a2b["byteLength"] !== undefined);
          if (_0x1e6a2b["byteLength"] == 0) return; else _0x1e6a2b = new Uint8Array(_0x1e6a2b);
        }
        var _0xa07932 = _0x3de7bc;
        _0x3de7bc = ![];
        if (_0xa07932 && _0x1e6a2b["length"] === 10 && _0x1e6a2b[0] === 255 && _0x1e6a2b[1] === 255 && _0x1e6a2b[2] === 255 && _0x1e6a2b[3] === 255 && _0x1e6a2b[4] === "p"["charCodeAt"](0) && _0x1e6a2b[5] === "o"["charCodeAt"](0) && _0x1e6a2b[6] === "r"["charCodeAt"](0) && _0x1e6a2b[7] === "t"["charCodeAt"](0)) {
          var _0x5acd76 = _0x1e6a2b[8] << 8 | _0x1e6a2b[9];
          _0x17c297["websocket_sock_ops"]["removePeer"](_0x5eb6d7, _0x323ce5), _0x323ce5["port"] = _0x5acd76, _0x17c297["websocket_sock_ops"]["addPeer"](_0x5eb6d7, _0x323ce5);
          return;
        }
        _0x5eb6d7["recv_queue"]["push"]({addr: _0x323ce5["addr"], port: _0x323ce5["port"], data: _0x1e6a2b}), _0xf3cdc["websocket"]["emit"]("message", _0x5eb6d7["stream"]["fd"]);
      }
      _0x38154b ? (_0x323ce5["socket"]["on"]("open", _0x1cc2ba), _0x323ce5["socket"]["on"]("message", function (_0xf74a3c, _0xd31903) {
        if (!_0xd31903["binary"]) return;
        _0x1a80ea(new Uint8Array(_0xf74a3c)["buffer"]);
      }), _0x323ce5["socket"]["on"]("close", function () {
        _0xf3cdc["websocket"]["emit"]("close", _0x5eb6d7["stream"]["fd"]);
      }), _0x323ce5["socket"]["on"]("error", function (_0xf27e6e) {
        _0x5eb6d7["error"] = 14, _0xf3cdc["websocket"]["emit"]("error", [_0x5eb6d7["stream"]["fd"], _0x5eb6d7["error"], "ECONNREFUSED: Connection refused"]);
      })) : (_0x323ce5["socket"]["onopen"] = _0x1cc2ba, _0x323ce5["socket"]["onclose"] = function () {
        _0xf3cdc["websocket"]["emit"]("close", _0x5eb6d7["stream"]["fd"]);
      }, _0x323ce5["socket"]["onmessage"] = function _0x3dc78d(_0x4102ab) {
        _0x1a80ea(_0x4102ab["data"]);
      }, _0x323ce5["socket"]["onerror"] = function (_0x277b1f) {
        _0x5eb6d7["error"] = 14, _0xf3cdc["websocket"]["emit"]("error", [_0x5eb6d7["stream"]["fd"], _0x5eb6d7["error"], "ECONNREFUSED: Connection refused"]);
      });
    }, poll: function (_0x5c0371) {
      if (_0x5c0371["type"] === 1 && _0x5c0371["server"]) return _0x5c0371["pending"]["length"] ? 64 | 1 : 0;
      var _0x271154 = 0, _0x26a782 = _0x5c0371["type"] === 1 ? _0x17c297["websocket_sock_ops"]["getPeer"](_0x5c0371, _0x5c0371["daddr"], _0x5c0371["dport"]) : null;
      return (_0x5c0371["recv_queue"]["length"] || !_0x26a782 || _0x26a782 && _0x26a782["socket"]["readyState"] === _0x26a782["socket"]["CLOSING"] || _0x26a782 && _0x26a782["socket"]["readyState"] === _0x26a782["socket"]["CLOSED"]) && (_0x271154 |= 64 | 1), (!_0x26a782 || _0x26a782 && _0x26a782["socket"]["readyState"] === _0x26a782["socket"]["OPEN"]) && (_0x271154 |= 4), (_0x26a782 && _0x26a782["socket"]["readyState"] === _0x26a782["socket"]["CLOSING"] || _0x26a782 && _0x26a782["socket"]["readyState"] === _0x26a782["socket"]["CLOSED"]) && (_0x271154 |= 16), _0x271154;
    }, ioctl: function (_0x1c1849, _0x4b02ef, _0x395378) {
      switch (_0x4b02ef) {
        case 21531:
          var _0xbaff38 = 0;
          _0x1c1849["recv_queue"]["length"] && (_0xbaff38 = _0x1c1849["recv_queue"][0]["data"]["length"]);
          _0x16bc78[_0x395378 >> 2] = _0xbaff38;
          return 0;
        default:
          return 28;
      }
    }, close: function (_0x19dbca) {
      if (_0x19dbca["server"]) {
        try {
          _0x19dbca["server"]["close"]();
        } catch (_0x32a7c8) {}
        _0x19dbca["server"] = null;
      }
      var _0x482aef = Object["keys"](_0x19dbca["peers"]);
      for (var _0x1fbecb = 0; _0x1fbecb < _0x482aef["length"]; _0x1fbecb++) {
        var _0x2c9eb7 = _0x19dbca["peers"][_0x482aef[_0x1fbecb]];
        try {
          _0x2c9eb7["socket"]["close"]();
        } catch (_0x3a6239) {}
        _0x17c297["websocket_sock_ops"]["removePeer"](_0x19dbca, _0x2c9eb7);
      }
      return 0;
    }, bind: function (_0x500a1f, _0x321fb6, _0x423fb7) {
      if (typeof _0x500a1f["saddr"] != "undefined" || typeof _0x500a1f["sport"] != "undefined") throw new _0x3fac35["ErrnoError"](28);
      _0x500a1f["saddr"] = _0x321fb6, _0x500a1f["sport"] = _0x423fb7;
      if (_0x500a1f["type"] === 2) {
        _0x500a1f["server"] && (_0x500a1f["server"]["close"](), _0x500a1f["server"] = null);
        try {
          _0x500a1f["sock_ops"]["listen"](_0x500a1f, 0);
        } catch (_0x3873f5) {
          if (!(_0x3873f5 instanceof _0x3fac35["ErrnoError"])) throw _0x3873f5;
          if (_0x3873f5["errno"] !== 138) throw _0x3873f5;
        }
      }
    }, connect: function (_0x43ea64, _0x4f0fe4, _0x4d04f4) {
      if (_0x43ea64["server"]) throw new _0x3fac35["ErrnoError"](138);
      if (typeof _0x43ea64["daddr"] != "undefined" && typeof _0x43ea64["dport"] != "undefined") {
        var _0x4d661e = _0x17c297["websocket_sock_ops"]["getPeer"](_0x43ea64, _0x43ea64["daddr"], _0x43ea64["dport"]);
        if (_0x4d661e) {
          if (_0x4d661e["socket"]["readyState"] === _0x4d661e["socket"]["CONNECTING"]) throw new _0x3fac35["ErrnoError"](7); else throw new _0x3fac35["ErrnoError"](30);
        }
      }
      var _0x32136b = _0x17c297["websocket_sock_ops"]["createPeer"](_0x43ea64, _0x4f0fe4, _0x4d04f4);
      _0x43ea64["daddr"] = _0x32136b["addr"], _0x43ea64["dport"] = _0x32136b["port"];
      throw new _0x3fac35["ErrnoError"](26);
    }, listen: function (_0x8e7a7f, _0x20b4b3) {
      if (!_0x38154b) throw new _0x3fac35["ErrnoError"](138);
      if (_0x8e7a7f["server"]) throw new _0x3fac35["ErrnoError"](28);
      var _0xa057ed = require("ws")["Server"], _0x303531 = _0x8e7a7f["saddr"];
      _0x8e7a7f["server"] = new _0xa057ed({host: _0x303531, port: _0x8e7a7f["sport"]}), _0xf3cdc["websocket"]["emit"]("listen", _0x8e7a7f["stream"]["fd"]), _0x8e7a7f["server"]["on"]("connection", function (_0x36bc80) {
        if (_0x8e7a7f["type"] === 1) {
          var _0x218eb1 = _0x17c297["createSocket"](_0x8e7a7f["family"], _0x8e7a7f["type"], _0x8e7a7f["protocol"]), _0x45a230 = _0x17c297["websocket_sock_ops"]["createPeer"](_0x218eb1, _0x36bc80);
          _0x218eb1["daddr"] = _0x45a230["addr"], _0x218eb1["dport"] = _0x45a230["port"], _0x8e7a7f["pending"]["push"](_0x218eb1), _0xf3cdc["websocket"]["emit"]("connection", _0x218eb1["stream"]["fd"]);
        } else _0x17c297["websocket_sock_ops"]["createPeer"](_0x8e7a7f, _0x36bc80), _0xf3cdc["websocket"]["emit"]("connection", _0x8e7a7f["stream"]["fd"]);
      }), _0x8e7a7f["server"]["on"]("closed", function () {
        _0xf3cdc["websocket"]["emit"]("close", _0x8e7a7f["stream"]["fd"]), _0x8e7a7f["server"] = null;
      }), _0x8e7a7f["server"]["on"]("error", function (_0xf747a3) {
        _0x8e7a7f["error"] = 23, _0xf3cdc["websocket"]["emit"]("error", [_0x8e7a7f["stream"]["fd"], _0x8e7a7f["error"], "EHOSTUNREACH: Host is unreachable"]);
      });
    }, accept: function (_0x4aa02d) {
      if (!_0x4aa02d["server"] || !_0x4aa02d["pending"]["length"]) throw new _0x3fac35["ErrnoError"](28);
      var _0x1a12c9 = _0x4aa02d["pending"]["shift"]();
      return _0x1a12c9["stream"]["flags"] = _0x4aa02d["stream"]["flags"], _0x1a12c9;
    }, getname: function (_0x31d4da, _0x1db2a0) {
      var _0x12e366, _0x1182b9;
      if (_0x1db2a0) {
        if (_0x31d4da["daddr"] === undefined || _0x31d4da["dport"] === undefined) throw new _0x3fac35["ErrnoError"](53);
        _0x12e366 = _0x31d4da["daddr"], _0x1182b9 = _0x31d4da["dport"];
      } else _0x12e366 = _0x31d4da["saddr"] || 0, _0x1182b9 = _0x31d4da["sport"] || 0;
      return {addr: _0x12e366, port: _0x1182b9};
    }, sendmsg: function (_0x1c3ea9, _0x435b0f, _0x5a89ff, _0x56c383, _0x59cec4, _0xf889ac) {
      if (_0x1c3ea9["type"] === 2) {
        (_0x59cec4 === undefined || _0xf889ac === undefined) && (_0x59cec4 = _0x1c3ea9["daddr"], _0xf889ac = _0x1c3ea9["dport"]);
        if (_0x59cec4 === undefined || _0xf889ac === undefined) throw new _0x3fac35["ErrnoError"](17);
      } else _0x59cec4 = _0x1c3ea9["daddr"], _0xf889ac = _0x1c3ea9["dport"];
      var _0x3771ef = _0x17c297["websocket_sock_ops"]["getPeer"](_0x1c3ea9, _0x59cec4, _0xf889ac);
      if (_0x1c3ea9["type"] === 1) {
        if (!_0x3771ef || _0x3771ef["socket"]["readyState"] === _0x3771ef["socket"]["CLOSING"] || _0x3771ef["socket"]["readyState"] === _0x3771ef["socket"]["CLOSED"]) throw new _0x3fac35["ErrnoError"](53); else {
          if (_0x3771ef["socket"]["readyState"] === _0x3771ef["socket"]["CONNECTING"]) throw new _0x3fac35["ErrnoError"](6);
        }
      }
      ArrayBuffer["isView"](_0x435b0f) && (_0x5a89ff += _0x435b0f["byteOffset"], _0x435b0f = _0x435b0f["buffer"]);
      var _0x11f4b3;
      _0x11f4b3 = _0x435b0f["slice"](_0x5a89ff, _0x5a89ff + _0x56c383);
      if (_0x1c3ea9["type"] === 2) {
        if (!_0x3771ef || _0x3771ef["socket"]["readyState"] !== _0x3771ef["socket"]["OPEN"]) return (!_0x3771ef || _0x3771ef["socket"]["readyState"] === _0x3771ef["socket"]["CLOSING"] || _0x3771ef["socket"]["readyState"] === _0x3771ef["socket"]["CLOSED"]) && (_0x3771ef = _0x17c297["websocket_sock_ops"]["createPeer"](_0x1c3ea9, _0x59cec4, _0xf889ac)), _0x3771ef["dgram_send_queue"]["push"](_0x11f4b3), _0x56c383;
      }
      try {
        return _0x3771ef["socket"]["send"](_0x11f4b3), _0x56c383;
      } catch (_0x593445) {
        throw new _0x3fac35["ErrnoError"](28);
      }
    }, recvmsg: function (_0x492687, _0x6c3898) {
      if (_0x492687["type"] === 1 && _0x492687["server"]) throw new _0x3fac35["ErrnoError"](53);
      var _0x31481e = _0x492687["recv_queue"]["shift"]();
      if (!_0x31481e) {
        if (_0x492687["type"] === 1) {
          var _0x3114aa = _0x17c297["websocket_sock_ops"]["getPeer"](_0x492687, _0x492687["daddr"], _0x492687["dport"]);
          if (!_0x3114aa) throw new _0x3fac35["ErrnoError"](53); else {
            if (_0x3114aa["socket"]["readyState"] === _0x3114aa["socket"]["CLOSING"] || _0x3114aa["socket"]["readyState"] === _0x3114aa["socket"]["CLOSED"]) return null; else throw new _0x3fac35["ErrnoError"](6);
          }
        } else throw new _0x3fac35["ErrnoError"](6);
      }
      var _0x2c52fc = _0x31481e["data"]["byteLength"] || _0x31481e["data"]["length"], _0x5e8a79 = _0x31481e["data"]["byteOffset"] || 0, _0x521e42 = _0x31481e["data"]["buffer"] || _0x31481e["data"], _0x41cb26 = Math["min"](_0x6c3898, _0x2c52fc), _0x47c990 = {buffer: new Uint8Array(_0x521e42, _0x5e8a79, _0x41cb26), addr: _0x31481e["addr"], port: _0x31481e["port"]};
      if (_0x492687["type"] === 1 && _0x41cb26 < _0x2c52fc) {
        var _0x9cc230 = _0x2c52fc - _0x41cb26;
        _0x31481e["data"] = new Uint8Array(_0x521e42, _0x5e8a79 + _0x41cb26, _0x9cc230), _0x492687["recv_queue"]["unshift"](_0x31481e);
      }
      return _0x47c990;
    }}};
    function _0x168aa8(_0x133b60) {
      var _0x2a2ed2 = _0x17c297["getSocket"](_0x133b60);
      if (!_0x2a2ed2) throw new _0x3fac35["ErrnoError"](8);
      return _0x2a2ed2;
    }
    function _0x35eedb(_0x412ec6) {
      return _0x16bc78[_0x4390d4() >> 2] = _0x412ec6, _0x412ec6;
    }
    function _0x107bc7(_0x4a4ce3) {
      var _0x650cb5 = _0x4a4ce3["split"](".");
      for (var _0x4a1b9f = 0; _0x4a1b9f < 4; _0x4a1b9f++) {
        var _0x21d37b = Number(_0x650cb5[_0x4a1b9f]);
        if (isNaN(_0x21d37b)) return null;
        _0x650cb5[_0x4a1b9f] = _0x21d37b;
      }
      return (_0x650cb5[0] | _0x650cb5[1] << 8 | _0x650cb5[2] << 16 | _0x650cb5[3] << 24) >>> 0;
    }
    function _0x33cf11(_0x465568) {
      return parseInt(_0x465568);
    }
    function _0x2dd778(_0x44f450) {
      var _0x6e9c62, _0xd52004, _0x11c19b, _0x506472, _0xc3090b = /^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i, _0x4d802f = [];
      if (!_0xc3090b["test"](_0x44f450)) return null;
      if (_0x44f450 === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
      _0x44f450["startsWith"]("::") ? _0x44f450 = _0x44f450["replace"]("::", "Z:") : _0x44f450 = _0x44f450["replace"]("::", ":Z:");
      _0x44f450["indexOf"](".") > 0 ? (_0x44f450 = _0x44f450["replace"](new RegExp("[.]", "g"), ":"), _0x6e9c62 = _0x44f450["split"](":"), _0x6e9c62[_0x6e9c62["length"] - 4] = _0x33cf11(_0x6e9c62[_0x6e9c62["length"] - 4]) + _0x33cf11(_0x6e9c62[_0x6e9c62["length"] - 3]) * 256, _0x6e9c62[_0x6e9c62["length"] - 3] = _0x33cf11(_0x6e9c62[_0x6e9c62["length"] - 2]) + _0x33cf11(_0x6e9c62[_0x6e9c62["length"] - 1]) * 256, _0x6e9c62 = _0x6e9c62["slice"](0, _0x6e9c62["length"] - 2)) : _0x6e9c62 = _0x44f450["split"](":");
      _0x11c19b = 0, _0x506472 = 0;
      for (_0xd52004 = 0; _0xd52004 < _0x6e9c62["length"]; _0xd52004++) {
        if (typeof _0x6e9c62[_0xd52004] == "string") {
          if (_0x6e9c62[_0xd52004] === "Z") {
            for (_0x506472 = 0; _0x506472 < 8 - _0x6e9c62["length"] + 1; _0x506472++) {
              _0x4d802f[_0xd52004 + _0x506472] = 0;
            }
            _0x11c19b = _0x506472 - 1;
          } else _0x4d802f[_0xd52004 + _0x11c19b] = _0x146e35(parseInt(_0x6e9c62[_0xd52004], 16));
        } else _0x4d802f[_0xd52004 + _0x11c19b] = _0x6e9c62[_0xd52004];
      }
      return [_0x4d802f[1] << 16 | _0x4d802f[0], _0x4d802f[3] << 16 | _0x4d802f[2], _0x4d802f[5] << 16 | _0x4d802f[4], _0x4d802f[7] << 16 | _0x4d802f[6]];
    }
    function _0x4ef988(_0x2b1690, _0x14dc15, _0x2642cf, _0x13fca7, _0x4ca502) {
      switch (_0x14dc15) {
        case 2:
          _0x2642cf = _0x107bc7(_0x2642cf), _0x1c4b5f(_0x2b1690, 16);
          _0x4ca502 && (_0x16bc78[_0x4ca502 >> 2] = 16);
          _0x55bab2[_0x2b1690 >> 1] = _0x14dc15, _0x16bc78[_0x2b1690 + 4 >> 2] = _0x2642cf, _0x55bab2[_0x2b1690 + 2 >> 1] = _0x146e35(_0x13fca7);
          break;
        case 10:
          _0x2642cf = _0x2dd778(_0x2642cf), _0x1c4b5f(_0x2b1690, 28);
          _0x4ca502 && (_0x16bc78[_0x4ca502 >> 2] = 28);
          _0x16bc78[_0x2b1690 >> 2] = _0x14dc15, _0x16bc78[_0x2b1690 + 8 >> 2] = _0x2642cf[0], _0x16bc78[_0x2b1690 + 12 >> 2] = _0x2642cf[1], _0x16bc78[_0x2b1690 + 16 >> 2] = _0x2642cf[2], _0x16bc78[_0x2b1690 + 20 >> 2] = _0x2642cf[3], _0x55bab2[_0x2b1690 + 2 >> 1] = _0x146e35(_0x13fca7);
          break;
        default:
          return 5;
      }
      return 0;
    }
    var _0x11d745 = {address_map: {id: 1, addrs: {}, names: {}}, lookup_name: function (_0x135737) {
      var _0x42414e = _0x107bc7(_0x135737);
      if (_0x42414e !== null) return _0x135737;
      _0x42414e = _0x2dd778(_0x135737);
      if (_0x42414e !== null) return _0x135737;
      var _0x1309fb;
      if (_0x11d745["address_map"]["addrs"][_0x135737]) _0x1309fb = _0x11d745["address_map"]["addrs"][_0x135737]; else {
        var _0x1e7899 = _0x11d745["address_map"]["id"]++;
        _0x58a8a4(_0x1e7899 < 65535, "exceeded max address mappings of 65535"), _0x1309fb = "172.29." + (_0x1e7899 & 255) + "." + (_0x1e7899 & 65280), _0x11d745["address_map"]["names"][_0x1309fb] = _0x135737, _0x11d745["address_map"]["addrs"][_0x135737] = _0x1309fb;
      }
      return _0x1309fb;
    }, lookup_addr: function (_0x8c511a) {
      if (_0x11d745["address_map"]["names"][_0x8c511a]) return _0x11d745["address_map"]["names"][_0x8c511a];
      return null;
    }};
    function _0x47c738(_0x2015cd, _0x52c6b0, _0x4ab2ac, _0x4a02fc) {
      try {
        var _0x1e1542 = _0x168aa8(_0x2015cd), _0x3321fb = _0x1e1542["sock_ops"]["accept"](_0x1e1542);
        if (_0x52c6b0) var _0x468b6d = _0x4ef988(_0x52c6b0, _0x3321fb["family"], _0x11d745["lookup_name"](_0x3321fb["daddr"]), _0x3321fb["dport"], _0x4ab2ac);
        return _0x3321fb["stream"]["fd"];
      } catch (_0x14335b) {
        if (typeof _0x3fac35 == "undefined" || !(_0x14335b instanceof _0x3fac35["ErrnoError"])) throw _0x14335b;
        return -_0x14335b["errno"];
      }
    }
    function _0x8c0861(_0x5b29e3) {
      return (_0x5b29e3 & 255) + "." + (_0x5b29e3 >> 8 & 255) + "." + (_0x5b29e3 >> 16 & 255) + "." + (_0x5b29e3 >> 24 & 255);
    }
    function _0x8f9119(_0x243e12) {
      var _0x141e7e = "", _0x4a50a0 = 0, _0x24ea88 = 0, _0x3fb456 = 0, _0xcfbdca = 0, _0x3b1c52 = 0, _0x3fa7ce = 0, _0x360d8b = [_0x243e12[0] & 65535, _0x243e12[0] >> 16, _0x243e12[1] & 65535, _0x243e12[1] >> 16, _0x243e12[2] & 65535, _0x243e12[2] >> 16, _0x243e12[3] & 65535, _0x243e12[3] >> 16], _0x48b7e8 = !![], _0x18fc34 = "";
      for (_0x3fa7ce = 0; _0x3fa7ce < 5; _0x3fa7ce++) {
        if (_0x360d8b[_0x3fa7ce] !== 0) {
          _0x48b7e8 = ![];
          break;
        }
      }
      if (_0x48b7e8) {
        _0x18fc34 = _0x8c0861(_0x360d8b[6] | _0x360d8b[7] << 16);
        if (_0x360d8b[5] === -1) return _0x141e7e = "::ffff:", _0x141e7e += _0x18fc34, _0x141e7e;
        if (_0x360d8b[5] === 0) {
          _0x141e7e = "::";
          if (_0x18fc34 === "0.0.0.0") _0x18fc34 = "";
          if (_0x18fc34 === "0.0.0.1") _0x18fc34 = "1";
          return _0x141e7e += _0x18fc34, _0x141e7e;
        }
      }
      for (_0x4a50a0 = 0; _0x4a50a0 < 8; _0x4a50a0++) {
        _0x360d8b[_0x4a50a0] === 0 && (_0x4a50a0 - _0x3fb456 > 1 && (_0x3b1c52 = 0), _0x3fb456 = _0x4a50a0, _0x3b1c52++), _0x3b1c52 > _0x24ea88 && (_0x24ea88 = _0x3b1c52, _0xcfbdca = _0x4a50a0 - _0x24ea88 + 1);
      }
      for (_0x4a50a0 = 0; _0x4a50a0 < 8; _0x4a50a0++) {
        if (_0x24ea88 > 1) {
          if (_0x360d8b[_0x4a50a0] === 0 && _0x4a50a0 >= _0xcfbdca && _0x4a50a0 < _0xcfbdca + _0x24ea88) {
            if (_0x4a50a0 === _0xcfbdca) {
              _0x141e7e += ":";
              if (_0xcfbdca === 0) _0x141e7e += ":";
            }
            continue;
          }
        }
        _0x141e7e += Number(_0x5c6f31(_0x360d8b[_0x4a50a0] & 65535))["toString"](16), _0x141e7e += _0x4a50a0 < 7 ? ":" : "";
      }
      return _0x141e7e;
    }
    function _0x548533(_0x5d2e66, _0x4901df) {
      var _0x27fb42 = _0x55bab2[_0x5d2e66 >> 1], _0xa9ca90 = _0x5c6f31(_0x2911fb[_0x5d2e66 + 2 >> 1]), _0x305159;
      switch (_0x27fb42) {
        case 2:
          if (_0x4901df !== 16) return {errno: 28};
          _0x305159 = _0x16bc78[_0x5d2e66 + 4 >> 2], _0x305159 = _0x8c0861(_0x305159);
          break;
        case 10:
          if (_0x4901df !== 28) return {errno: 28};
          _0x305159 = [_0x16bc78[_0x5d2e66 + 8 >> 2], _0x16bc78[_0x5d2e66 + 12 >> 2], _0x16bc78[_0x5d2e66 + 16 >> 2], _0x16bc78[_0x5d2e66 + 20 >> 2]], _0x305159 = _0x8f9119(_0x305159);
          break;
        default:
          return {errno: 5};
      }
      return {family: _0x27fb42, addr: _0x305159, port: _0xa9ca90};
    }
    function _0x145407(_0x98a14, _0x3b2354, _0x13d528) {
      if (_0x13d528 && _0x98a14 === 0) return null;
      var _0x59c3c9 = _0x548533(_0x98a14, _0x3b2354);
      if (_0x59c3c9["errno"]) throw new _0x3fac35["ErrnoError"](_0x59c3c9["errno"]);
      return _0x59c3c9["addr"] = _0x11d745["lookup_addr"](_0x59c3c9["addr"]) || _0x59c3c9["addr"], _0x59c3c9;
    }
    function _0x452609(_0x57b2bb, _0x212c27, _0x430609) {
      try {
        var _0x271c32 = _0x168aa8(_0x57b2bb), _0x16cebd = _0x145407(_0x212c27, _0x430609);
        return _0x271c32["sock_ops"]["bind"](_0x271c32, _0x16cebd["addr"], _0x16cebd["port"]), 0;
      } catch (_0x3d8f55) {
        if (typeof _0x3fac35 == "undefined" || !(_0x3d8f55 instanceof _0x3fac35["ErrnoError"])) throw _0x3d8f55;
        return -_0x3d8f55["errno"];
      }
    }
    function _0x4592ca(_0x86dfbf, _0x345456) {
      try {
        return _0x86dfbf = _0x127714["getStr"](_0x86dfbf), _0x3fac35["chmod"](_0x86dfbf, _0x345456), 0;
      } catch (_0x1dfb23) {
        if (typeof _0x3fac35 == "undefined" || !(_0x1dfb23 instanceof _0x3fac35["ErrnoError"])) throw _0x1dfb23;
        return -_0x1dfb23["errno"];
      }
    }
    function _0x3135c7(_0x1b71f1, _0x146a23, _0x490fec) {
      try {
        var _0x3ceba1 = _0x168aa8(_0x1b71f1), _0x3ac252 = _0x145407(_0x146a23, _0x490fec);
        return _0x3ceba1["sock_ops"]["connect"](_0x3ceba1, _0x3ac252["addr"], _0x3ac252["port"]), 0;
      } catch (_0x111ee9) {
        if (typeof _0x3fac35 == "undefined" || !(_0x111ee9 instanceof _0x3fac35["ErrnoError"])) throw _0x111ee9;
        return -_0x111ee9["errno"];
      }
    }
    function _0x4c46a7(_0x3d5221, _0x22c363, _0x2d8feb) {
      try {
        var _0x2daa68 = _0x127714["getStreamFromFD"](_0x3d5221);
        if (_0x2daa68["fd"] === _0x22c363) return -28;
        var _0x201d63 = _0x3fac35["getStream"](_0x22c363);
        if (_0x201d63) _0x3fac35["close"](_0x201d63);
        return _0x3fac35["open"](_0x2daa68["path"], _0x2daa68["flags"], 0, _0x22c363, _0x22c363)["fd"];
      } catch (_0x51b9ae) {
        if (typeof _0x3fac35 == "undefined" || !(_0x51b9ae instanceof _0x3fac35["ErrnoError"])) throw _0x51b9ae;
        return -_0x51b9ae["errno"];
      }
    }
    function _0x481974(_0x49e891, _0x4c90d5, _0x1baecb, _0x5c9933) {
      try {
        return _0x4c90d5 = _0x127714["getStr"](_0x4c90d5), _0x4c90d5 = _0x127714["calculateAt"](_0x49e891, _0x4c90d5), _0x127714["doAccess"](_0x4c90d5, _0x1baecb);
      } catch (_0x731321) {
        if (typeof _0x3fac35 == "undefined" || !(_0x731321 instanceof _0x3fac35["ErrnoError"])) throw _0x731321;
        return -_0x731321["errno"];
      }
    }
    function _0x23cfde(_0x53e7ca, _0x4532ae, _0x235445) {
      _0x127714["varargs"] = _0x235445;
      try {
        var _0x851817 = _0x127714["getStreamFromFD"](_0x53e7ca);
        switch (_0x4532ae) {
          case 0:
            {
              var _0x4d248f = _0x127714["get"]();
              if (_0x4d248f < 0) return -28;
              var _0x15faf4;
              return _0x15faf4 = _0x3fac35["open"](_0x851817["path"], _0x851817["flags"], 0, _0x4d248f), _0x15faf4["fd"];
            }
          case 1:
          case 2:
            return 0;
          case 3:
            return _0x851817["flags"];
          case 4:
            {
              var _0x4d248f = _0x127714["get"]();
              return _0x851817["flags"] |= _0x4d248f, 0;
            }
          case 5:
            {
              var _0x4d248f = _0x127714["get"](), _0x37ba9a = 0;
              return _0x55bab2[_0x4d248f + _0x37ba9a >> 1] = 2, 0;
            }
          case 6:
          case 7:
            return 0;
          case 16:
          case 8:
            return -28;
          case 9:
            _0x35eedb(28);
            return -1;
          default:
            {
              return -28;
            }
        }
      } catch (_0xa480ab) {
        if (typeof _0x3fac35 == "undefined" || !(_0xa480ab instanceof _0x3fac35["ErrnoError"])) throw _0xa480ab;
        return -_0xa480ab["errno"];
      }
    }
    function _0x35451a(_0x5c41b5, _0x12abf4) {
      try {
        var _0x567d5e = _0x127714["getStreamFromFD"](_0x5c41b5);
        return _0x127714["doStat"](_0x3fac35["stat"], _0x567d5e["path"], _0x12abf4);
      } catch (_0x55db04) {
        if (typeof _0x3fac35 == "undefined" || !(_0x55db04 instanceof _0x3fac35["ErrnoError"])) throw _0x55db04;
        return -_0x55db04["errno"];
      }
    }
    function _0x4e48e8(_0x32fa71, _0x20c129, _0x196034) {
      try {
        var _0x2199f7 = _0x127714["get64"](_0x20c129, _0x196034);
        return _0x3fac35["ftruncate"](_0x32fa71, _0x2199f7), 0;
      } catch (_0x4680f7) {
        if (typeof _0x3fac35 == "undefined" || !(_0x4680f7 instanceof _0x3fac35["ErrnoError"])) throw _0x4680f7;
        return -_0x4680f7["errno"];
      }
    }
    function _0xf15288(_0x48a745, _0x157235) {
      try {
        if (_0x157235 === 0) return -28;
        var _0x1efcf3 = _0x3fac35["cwd"](), _0x455e71 = _0x437c42(_0x1efcf3);
        if (_0x157235 < _0x455e71 + 1) return -68;
        return _0x346537(_0x1efcf3, _0x48a745, _0x157235), _0x48a745;
      } catch (_0xe04ef0) {
        if (typeof _0x3fac35 == "undefined" || !(_0xe04ef0 instanceof _0x3fac35["ErrnoError"])) throw _0xe04ef0;
        return -_0xe04ef0["errno"];
      }
    }
    function _0x55a07e(_0x40bfbf, _0x260365, _0x24755f) {
      try {
        var _0x519bba = _0x127714["getStreamFromFD"](_0x40bfbf);
        !_0x519bba["getdents"] && (_0x519bba["getdents"] = _0x3fac35["readdir"](_0x519bba["path"]));
        var _0x178ab0 = 280, _0x4174c8 = 0, _0x109865 = _0x3fac35["llseek"](_0x519bba, 0, 1), _0x337f2b = Math["floor"](_0x109865 / _0x178ab0);
        while (_0x337f2b < _0x519bba["getdents"]["length"] && _0x4174c8 + _0x178ab0 <= _0x24755f) {
          var _0x2a8145, _0x2750d8, _0x15e4f8 = _0x519bba["getdents"][_0x337f2b];
          if (_0x15e4f8 === ".") _0x2a8145 = _0x519bba["node"]["id"], _0x2750d8 = 4; else {
            if (_0x15e4f8 === "..") {
              var _0x4c6c38 = _0x3fac35["lookupPath"](_0x519bba["path"], {parent: !![]});
              _0x2a8145 = _0x4c6c38["node"]["id"], _0x2750d8 = 4;
            } else {
              var _0x4522b2 = _0x3fac35["lookupNode"](_0x519bba["node"], _0x15e4f8);
              _0x2a8145 = _0x4522b2["id"], _0x2750d8 = _0x3fac35["isChrdev"](_0x4522b2["mode"]) ? 2 : _0x3fac35["isDir"](_0x4522b2["mode"]) ? 4 : _0x3fac35["isLink"](_0x4522b2["mode"]) ? 10 : 8;
            }
          }
          _0x124a52 = [_0x2a8145 >>> 0, (_0x576311 = _0x2a8145, +Math["abs"](_0x576311) >= 1 ? _0x576311 > 0 ? (Math["min"](+Math["floor"](_0x576311 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x576311 - +(~~_0x576311 >>> 0)) / 4294967296) >>> 0 : 0)], _0x16bc78[_0x260365 + _0x4174c8 >> 2] = _0x124a52[0], _0x16bc78[_0x260365 + _0x4174c8 + 4 >> 2] = _0x124a52[1], (_0x124a52 = [(_0x337f2b + 1) * _0x178ab0 >>> 0, (_0x576311 = (_0x337f2b + 1) * _0x178ab0, +Math["abs"](_0x576311) >= 1 ? _0x576311 > 0 ? (Math["min"](+Math["floor"](_0x576311 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x576311 - +(~~_0x576311 >>> 0)) / 4294967296) >>> 0 : 0)], _0x16bc78[_0x260365 + _0x4174c8 + 8 >> 2] = _0x124a52[0], _0x16bc78[_0x260365 + _0x4174c8 + 12 >> 2] = _0x124a52[1]), _0x55bab2[_0x260365 + _0x4174c8 + 16 >> 1] = 280, _0x107f71[_0x260365 + _0x4174c8 + 18 >> 0] = _0x2750d8, _0x346537(_0x15e4f8, _0x260365 + _0x4174c8 + 19, 256), _0x4174c8 += _0x178ab0, _0x337f2b += 1;
        }
        return _0x3fac35["llseek"](_0x519bba, _0x337f2b * _0x178ab0, 0), _0x4174c8;
      } catch (_0x9c5f74) {
        if (typeof _0x3fac35 == "undefined" || !(_0x9c5f74 instanceof _0x3fac35["ErrnoError"])) throw _0x9c5f74;
        return -_0x9c5f74["errno"];
      }
    }
    function _0x40b22a(_0x208e63, _0x29ae20, _0x5e2075) {
      try {
        var _0x582da8 = _0x168aa8(_0x208e63);
        if (!_0x582da8["daddr"]) return -53;
        var _0x3d434f = _0x4ef988(_0x29ae20, _0x582da8["family"], _0x11d745["lookup_name"](_0x582da8["daddr"]), _0x582da8["dport"], _0x5e2075);
        return 0;
      } catch (_0x24e15e) {
        if (typeof _0x3fac35 == "undefined" || !(_0x24e15e instanceof _0x3fac35["ErrnoError"])) throw _0x24e15e;
        return -_0x24e15e["errno"];
      }
    }
    function _0x7a05f0(_0x50e88b, _0x4402e0, _0x49ae29) {
      try {
        _0x1835dc("__syscall_getsockname " + _0x50e88b);
        var _0x5c0e1b = _0x168aa8(_0x50e88b), _0x131358 = _0x4ef988(_0x4402e0, _0x5c0e1b["family"], _0x11d745["lookup_name"](_0x5c0e1b["saddr"] || "0.0.0.0"), _0x5c0e1b["sport"], _0x49ae29);
        return 0;
      } catch (_0x313353) {
        if (typeof _0x3fac35 == "undefined" || !(_0x313353 instanceof _0x3fac35["ErrnoError"])) throw _0x313353;
        return -_0x313353["errno"];
      }
    }
    function _0x6353a2(_0x89149f, _0x2df414, _0x9f653f, _0x504724, _0xef0879) {
      try {
        var _0x248e6e = _0x168aa8(_0x89149f);
        if (_0x2df414 === 1) {
          if (_0x9f653f === 4) return _0x16bc78[_0x504724 >> 2] = _0x248e6e["error"], _0x16bc78[_0xef0879 >> 2] = 4, _0x248e6e["error"] = null, 0;
        }
        return -50;
      } catch (_0x32fdfa) {
        if (typeof _0x3fac35 == "undefined" || !(_0x32fdfa instanceof _0x3fac35["ErrnoError"])) throw _0x32fdfa;
        return -_0x32fdfa["errno"];
      }
    }
    function _0x4a253f(_0x45ade1, _0x29d72d, _0x31e796) {
      _0x127714["varargs"] = _0x31e796;
      try {
        var _0xef05c7 = _0x127714["getStreamFromFD"](_0x45ade1);
        switch (_0x29d72d) {
          case 21509:
          case 21505:
            {
              if (!_0xef05c7["tty"]) return -59;
              return 0;
            }
          case 21510:
          case 21511:
          case 21512:
          case 21506:
          case 21507:
          case 21508:
            {
              if (!_0xef05c7["tty"]) return -59;
              return 0;
            }
          case 21519:
            {
              if (!_0xef05c7["tty"]) return -59;
              var _0x172257 = _0x127714["get"]();
              return _0x16bc78[_0x172257 >> 2] = 0, 0;
            }
          case 21520:
            {
              if (!_0xef05c7["tty"]) return -59;
              return -28;
            }
          case 21531:
            {
              var _0x172257 = _0x127714["get"]();
              return _0x3fac35["ioctl"](_0xef05c7, _0x29d72d, _0x172257);
            }
          case 21523:
            {
              if (!_0xef05c7["tty"]) return -59;
              return 0;
            }
          case 21524:
            {
              if (!_0xef05c7["tty"]) return -59;
              return 0;
            }
          default:
            _0x18b2de("bad ioctl syscall " + _0x29d72d);
        }
      } catch (_0x29960e) {
        if (typeof _0x3fac35 == "undefined" || !(_0x29960e instanceof _0x3fac35["ErrnoError"])) throw _0x29960e;
        return -_0x29960e["errno"];
      }
    }
    function _0x21e128(_0x1670d1, _0x52d0e9) {
      try {
        var _0x477d37 = _0x168aa8(_0x1670d1);
        return _0x477d37["sock_ops"]["listen"](_0x477d37, _0x52d0e9), 0;
      } catch (_0x29030c) {
        if (typeof _0x3fac35 == "undefined" || !(_0x29030c instanceof _0x3fac35["ErrnoError"])) throw _0x29030c;
        return -_0x29030c["errno"];
      }
    }
    function _0x23dbdd(_0x3c938a, _0x4d4c8b) {
      try {
        return _0x3c938a = _0x127714["getStr"](_0x3c938a), _0x127714["doStat"](_0x3fac35["lstat"], _0x3c938a, _0x4d4c8b);
      } catch (_0x178526) {
        if (typeof _0x3fac35 == "undefined" || !(_0x178526 instanceof _0x3fac35["ErrnoError"])) throw _0x178526;
        return -_0x178526["errno"];
      }
    }
    function _0x1e1744(_0x2a988f, _0x38b30b) {
      try {
        return _0x2a988f = _0x127714["getStr"](_0x2a988f), _0x127714["doMkdir"](_0x2a988f, _0x38b30b);
      } catch (_0x464d30) {
        if (typeof _0x3fac35 == "undefined" || !(_0x464d30 instanceof _0x3fac35["ErrnoError"])) throw _0x464d30;
        return -_0x464d30["errno"];
      }
    }
    function _0x137479(_0x3bdcfa, _0x44a446, _0x2dac0f, _0x5e5ddb) {
      try {
        _0x44a446 = _0x127714["getStr"](_0x44a446);
        var _0x3163fb = _0x5e5ddb & 256, _0x37782b = _0x5e5ddb & 4096;
        return _0x5e5ddb = _0x5e5ddb & ~4352, _0x44a446 = _0x127714["calculateAt"](_0x3bdcfa, _0x44a446, _0x37782b), _0x127714["doStat"](_0x3163fb ? _0x3fac35["lstat"] : _0x3fac35["stat"], _0x44a446, _0x2dac0f);
      } catch (_0x12366e) {
        if (typeof _0x3fac35 == "undefined" || !(_0x12366e instanceof _0x3fac35["ErrnoError"])) throw _0x12366e;
        return -_0x12366e["errno"];
      }
    }
    function _0x29ebc4(_0x5a9bb2, _0x5a6a94, _0x52d222, _0x4d9128) {
      _0x127714["varargs"] = _0x4d9128;
      try {
        _0x5a6a94 = _0x127714["getStr"](_0x5a6a94), _0x5a6a94 = _0x127714["calculateAt"](_0x5a9bb2, _0x5a6a94);
        var _0x598df7 = _0x4d9128 ? _0x127714["get"]() : 0;
        return _0x3fac35["open"](_0x5a6a94, _0x52d222, _0x598df7)["fd"];
      } catch (_0x363b6c) {
        if (typeof _0x3fac35 == "undefined" || !(_0x363b6c instanceof _0x3fac35["ErrnoError"])) throw _0x363b6c;
        return -_0x363b6c["errno"];
      }
    }
    var _0x2c49d6 = {BUCKET_BUFFER_SIZE: 8192, mount: function (_0x546faf) {
      return _0x3fac35["createNode"](null, "/", 16384 | 511, 0);
    }, createPipe: function () {
      var _0x111e53 = {buckets: [], refcnt: 2};
      _0x111e53["buckets"]["push"]({buffer: new Uint8Array(_0x2c49d6["BUCKET_BUFFER_SIZE"]), offset: 0, roffset: 0});
      var _0x3dea36 = _0x2c49d6["nextname"](), _0x37e44c = _0x2c49d6["nextname"](), _0x578253 = _0x3fac35["createNode"](_0x2c49d6["root"], _0x3dea36, 4096, 0), _0x3b43f7 = _0x3fac35["createNode"](_0x2c49d6["root"], _0x37e44c, 4096, 0);
      _0x578253["pipe"] = _0x111e53, _0x3b43f7["pipe"] = _0x111e53;
      var _0x448713 = _0x3fac35["createStream"]({path: _0x3dea36, node: _0x578253, flags: 0, seekable: ![], stream_ops: _0x2c49d6["stream_ops"]});
      _0x578253["stream"] = _0x448713;
      var _0x14860f = _0x3fac35["createStream"]({path: _0x37e44c, node: _0x3b43f7, flags: 1, seekable: ![], stream_ops: _0x2c49d6["stream_ops"]});
      return _0x3b43f7["stream"] = _0x14860f, {readable_fd: _0x448713["fd"], writable_fd: _0x14860f["fd"]};
    }, stream_ops: {poll: function (_0x4149ba) {
      var _0x258c57 = _0x4149ba["node"]["pipe"];
      if ((_0x4149ba["flags"] & 2097155) === 1) return 256 | 4; else {
        if (_0x258c57["buckets"]["length"] > 0) for (var _0x544923 = 0; _0x544923 < _0x258c57["buckets"]["length"]; _0x544923++) {
          var _0x29006c = _0x258c57["buckets"][_0x544923];
          if (_0x29006c["offset"] - _0x29006c["roffset"] > 0) return 64 | 1;
        }
      }
      return 0;
    }, ioctl: function (_0x50fb9e, _0x3b393c, _0x51f18d) {
      return 28;
    }, fsync: function (_0x4b5201) {
      return 28;
    }, read: function (_0x4521fd, _0x154b03, _0x15ba7b, _0x2d6979, _0x32a174) {
      var _0x4b6685 = _0x4521fd["node"]["pipe"], _0x497207 = 0;
      for (var _0x25c4a5 = 0; _0x25c4a5 < _0x4b6685["buckets"]["length"]; _0x25c4a5++) {
        var _0x5d4fbf = _0x4b6685["buckets"][_0x25c4a5];
        _0x497207 += _0x5d4fbf["offset"] - _0x5d4fbf["roffset"];
      }
      _0x58a8a4(_0x154b03 instanceof ArrayBuffer || ArrayBuffer["isView"](_0x154b03));
      var _0x440c29 = _0x154b03["subarray"](_0x15ba7b, _0x15ba7b + _0x2d6979);
      if (_0x2d6979 <= 0) return 0;
      if (_0x497207 == 0) throw new _0x3fac35["ErrnoError"](6);
      var _0x797773 = Math["min"](_0x497207, _0x2d6979), _0x58af09 = _0x797773, _0x60947d = 0;
      for (var _0x25c4a5 = 0; _0x25c4a5 < _0x4b6685["buckets"]["length"]; _0x25c4a5++) {
        var _0x3daa85 = _0x4b6685["buckets"][_0x25c4a5], _0x5e0b9f = _0x3daa85["offset"] - _0x3daa85["roffset"];
        if (_0x797773 <= _0x5e0b9f) {
          var _0x1ec094 = _0x3daa85["buffer"]["subarray"](_0x3daa85["roffset"], _0x3daa85["offset"]);
          _0x797773 < _0x5e0b9f ? (_0x1ec094 = _0x1ec094["subarray"](0, _0x797773), _0x3daa85["roffset"] += _0x797773) : _0x60947d++;
          _0x440c29["set"](_0x1ec094);
          break;
        } else {
          var _0x1ec094 = _0x3daa85["buffer"]["subarray"](_0x3daa85["roffset"], _0x3daa85["offset"]);
          _0x440c29["set"](_0x1ec094), _0x440c29 = _0x440c29["subarray"](_0x1ec094["byteLength"]), _0x797773 -= _0x1ec094["byteLength"], _0x60947d++;
        }
      }
      return _0x60947d && _0x60947d == _0x4b6685["buckets"]["length"] && (_0x60947d--, _0x4b6685["buckets"][_0x60947d]["offset"] = 0, _0x4b6685["buckets"][_0x60947d]["roffset"] = 0), _0x4b6685["buckets"]["splice"](0, _0x60947d), _0x58af09;
    }, write: function (_0x53367e, _0x3e2f4c, _0x583211, _0x137d19, _0x2762c7) {
      var _0x298d0d = _0x53367e["node"]["pipe"];
      _0x58a8a4(_0x3e2f4c instanceof ArrayBuffer || ArrayBuffer["isView"](_0x3e2f4c));
      var _0x29df34 = _0x3e2f4c["subarray"](_0x583211, _0x583211 + _0x137d19), _0x20d8d6 = _0x29df34["byteLength"];
      if (_0x20d8d6 <= 0) return 0;
      var _0x133b8b = null;
      _0x298d0d["buckets"]["length"] == 0 ? (_0x133b8b = {buffer: new Uint8Array(_0x2c49d6["BUCKET_BUFFER_SIZE"]), offset: 0, roffset: 0}, _0x298d0d["buckets"]["push"](_0x133b8b)) : _0x133b8b = _0x298d0d["buckets"][_0x298d0d["buckets"]["length"] - 1];
      _0x58a8a4(_0x133b8b["offset"] <= _0x2c49d6["BUCKET_BUFFER_SIZE"]);
      var _0x21e49d = _0x2c49d6["BUCKET_BUFFER_SIZE"] - _0x133b8b["offset"];
      if (_0x21e49d >= _0x20d8d6) return _0x133b8b["buffer"]["set"](_0x29df34, _0x133b8b["offset"]), _0x133b8b["offset"] += _0x20d8d6, _0x20d8d6; else _0x21e49d > 0 && (_0x133b8b["buffer"]["set"](_0x29df34["subarray"](0, _0x21e49d), _0x133b8b["offset"]), _0x133b8b["offset"] += _0x21e49d, _0x29df34 = _0x29df34["subarray"](_0x21e49d, _0x29df34["byteLength"]));
      var _0x3b4e87 = _0x29df34["byteLength"] / _0x2c49d6["BUCKET_BUFFER_SIZE"] | 0, _0x7f8257 = _0x29df34["byteLength"] % _0x2c49d6["BUCKET_BUFFER_SIZE"];
      for (var _0x11f5fa = 0; _0x11f5fa < _0x3b4e87; _0x11f5fa++) {
        var _0x4a1a70 = {buffer: new Uint8Array(_0x2c49d6["BUCKET_BUFFER_SIZE"]), offset: _0x2c49d6["BUCKET_BUFFER_SIZE"], roffset: 0};
        _0x298d0d["buckets"]["push"](_0x4a1a70), _0x4a1a70["buffer"]["set"](_0x29df34["subarray"](0, _0x2c49d6["BUCKET_BUFFER_SIZE"])), _0x29df34 = _0x29df34["subarray"](_0x2c49d6["BUCKET_BUFFER_SIZE"], _0x29df34["byteLength"]);
      }
      if (_0x7f8257 > 0) {
        var _0x4a1a70 = {buffer: new Uint8Array(_0x2c49d6["BUCKET_BUFFER_SIZE"]), offset: _0x29df34["byteLength"], roffset: 0};
        _0x298d0d["buckets"]["push"](_0x4a1a70), _0x4a1a70["buffer"]["set"](_0x29df34);
      }
      return _0x20d8d6;
    }, close: function (_0x256aab) {
      var _0x14e403 = _0x256aab["node"]["pipe"];
      _0x14e403["refcnt"]--, _0x14e403["refcnt"] === 0 && (_0x14e403["buckets"] = null);
    }}, nextname: function () {
      return !_0x2c49d6["nextname"]["current"] && (_0x2c49d6["nextname"]["current"] = 0), "pipe[" + _0x2c49d6["nextname"]["current"]++ + "]";
    }};
    function _0x25d2ba(_0xf308f9) {
      try {
        if (_0xf308f9 == 0) throw new _0x3fac35["ErrnoError"](21);
        var _0xea8a38 = _0x2c49d6["createPipe"]();
        return _0x16bc78[_0xf308f9 >> 2] = _0xea8a38["readable_fd"], _0x16bc78[_0xf308f9 + 4 >> 2] = _0xea8a38["writable_fd"], 0;
      } catch (_0x45aed7) {
        if (typeof _0x3fac35 == "undefined" || !(_0x45aed7 instanceof _0x3fac35["ErrnoError"])) throw _0x45aed7;
        return -_0x45aed7["errno"];
      }
    }
    function _0x488bc9(_0x39f73a, _0x5c1e2f, _0x3a6aa8) {
      try {
        var _0x206670 = 0;
        for (var _0x5d08a6 = 0; _0x5d08a6 < _0x5c1e2f; _0x5d08a6++) {
          var _0x4c9a2c = _0x39f73a + 8 * _0x5d08a6, _0x229955 = _0x16bc78[_0x4c9a2c >> 2], _0x352be9 = _0x55bab2[_0x4c9a2c + 4 >> 1], _0x1bdeae = 32, _0x15a633 = _0x3fac35["getStream"](_0x229955);
          _0x15a633 && (_0x1bdeae = _0x127714["DEFAULT_POLLMASK"], _0x15a633["stream_ops"]["poll"] && (_0x1bdeae = _0x15a633["stream_ops"]["poll"](_0x15a633)));
          _0x1bdeae &= _0x352be9 | 8 | 16;
          if (_0x1bdeae) _0x206670++;
          _0x55bab2[_0x4c9a2c + 6 >> 1] = _0x1bdeae;
        }
        return _0x206670;
      } catch (_0x8cf440) {
        if (typeof _0x3fac35 == "undefined" || !(_0x8cf440 instanceof _0x3fac35["ErrnoError"])) throw _0x8cf440;
        return -_0x8cf440["errno"];
      }
    }
    function _0x481486(_0x156257, _0x40fe8a, _0x39a3a3, _0x43a676) {
      try {
        return _0x40fe8a = _0x127714["getStr"](_0x40fe8a), _0x40fe8a = _0x127714["calculateAt"](_0x156257, _0x40fe8a), _0x127714["doReadlink"](_0x40fe8a, _0x39a3a3, _0x43a676);
      } catch (_0x538880) {
        if (typeof _0x3fac35 == "undefined" || !(_0x538880 instanceof _0x3fac35["ErrnoError"])) throw _0x538880;
        return -_0x538880["errno"];
      }
    }
    function _0x3236c7(_0x373aba, _0x5b364d, _0x55541f, _0x12836d, _0x4ad8f3, _0x477e85) {
      try {
        var _0x13c7d0 = _0x168aa8(_0x373aba), _0x59d696 = _0x13c7d0["sock_ops"]["recvmsg"](_0x13c7d0, _0x55541f);
        if (!_0x59d696) return 0;
        if (_0x4ad8f3) var _0x33f891 = _0x4ef988(_0x4ad8f3, _0x13c7d0["family"], _0x11d745["lookup_name"](_0x59d696["addr"]), _0x59d696["port"], _0x477e85);
        return _0x3106f7["set"](_0x59d696["buffer"], _0x5b364d), _0x59d696["buffer"]["byteLength"];
      } catch (_0x2819bb) {
        if (typeof _0x3fac35 == "undefined" || !(_0x2819bb instanceof _0x3fac35["ErrnoError"])) throw _0x2819bb;
        return -_0x2819bb["errno"];
      }
    }
    function _0x492dd2(_0x4ba37f, _0x18f1c3, _0x45471e) {
      try {
        var _0x45c67f = _0x168aa8(_0x4ba37f), _0x9ccd75 = _0x16bc78[_0x18f1c3 + 8 >> 2], _0x40b745 = _0x16bc78[_0x18f1c3 + 12 >> 2], _0x3b71c7 = 0;
        for (var _0x5c5fd8 = 0; _0x5c5fd8 < _0x40b745; _0x5c5fd8++) {
          _0x3b71c7 += _0x16bc78[_0x9ccd75 + (8 * _0x5c5fd8 + 4) >> 2];
        }
        var _0x1d29d2 = _0x45c67f["sock_ops"]["recvmsg"](_0x45c67f, _0x3b71c7);
        if (!_0x1d29d2) return 0;
        var _0xf354db = _0x16bc78[_0x18f1c3 >> 2];
        if (_0xf354db) var _0x371936 = _0x4ef988(_0xf354db, _0x45c67f["family"], _0x11d745["lookup_name"](_0x1d29d2["addr"]), _0x1d29d2["port"]);
        var _0x237094 = 0, _0x297978 = _0x1d29d2["buffer"]["byteLength"];
        for (var _0x5c5fd8 = 0; _0x297978 > 0 && _0x5c5fd8 < _0x40b745; _0x5c5fd8++) {
          var _0x341273 = _0x16bc78[_0x9ccd75 + (8 * _0x5c5fd8 + 0) >> 2], _0x3d38f6 = _0x16bc78[_0x9ccd75 + (8 * _0x5c5fd8 + 4) >> 2];
          if (!_0x3d38f6) continue;
          var _0x2aacb2 = Math["min"](_0x3d38f6, _0x297978), _0x1e37bb = _0x1d29d2["buffer"]["subarray"](_0x237094, _0x237094 + _0x2aacb2);
          _0x3106f7["set"](_0x1e37bb, _0x341273 + _0x237094), _0x237094 += _0x2aacb2, _0x297978 -= _0x2aacb2;
        }
        return _0x237094;
      } catch (_0x16014f) {
        if (typeof _0x3fac35 == "undefined" || !(_0x16014f instanceof _0x3fac35["ErrnoError"])) throw _0x16014f;
        return -_0x16014f["errno"];
      }
    }
    function _0xa29920(_0x2eddf6, _0x275cae, _0x2289a3, _0x3cfca5) {
      try {
        return _0x275cae = _0x127714["getStr"](_0x275cae), _0x3cfca5 = _0x127714["getStr"](_0x3cfca5), _0x275cae = _0x127714["calculateAt"](_0x2eddf6, _0x275cae), _0x3cfca5 = _0x127714["calculateAt"](_0x2289a3, _0x3cfca5), _0x3fac35["rename"](_0x275cae, _0x3cfca5), 0;
      } catch (_0x5551d6) {
        if (typeof _0x3fac35 == "undefined" || !(_0x5551d6 instanceof _0x3fac35["ErrnoError"])) throw _0x5551d6;
        return -_0x5551d6["errno"];
      }
    }
    function _0x5eedd6(_0x5e4a17) {
      try {
        return _0x5e4a17 = _0x127714["getStr"](_0x5e4a17), _0x3fac35["rmdir"](_0x5e4a17), 0;
      } catch (_0x42ae10) {
        if (typeof _0x3fac35 == "undefined" || !(_0x42ae10 instanceof _0x3fac35["ErrnoError"])) throw _0x42ae10;
        return -_0x42ae10["errno"];
      }
    }
    function _0x55e137(_0x140f5a, _0x2f42d5, _0x171822) {
      try {
        var _0x2a9b23 = _0x168aa8(_0x140f5a), _0x51928e = _0x16bc78[_0x2f42d5 + 8 >> 2], _0xe31684 = _0x16bc78[_0x2f42d5 + 12 >> 2], _0x59bbb7, _0x136739, _0xcef478 = _0x16bc78[_0x2f42d5 >> 2], _0x2adb4c = _0x16bc78[_0x2f42d5 + 4 >> 2];
        if (_0xcef478) {
          var _0xf41033 = _0x548533(_0xcef478, _0x2adb4c);
          if (_0xf41033["errno"]) return -_0xf41033["errno"];
          _0x136739 = _0xf41033["port"], _0x59bbb7 = _0x11d745["lookup_addr"](_0xf41033["addr"]) || _0xf41033["addr"];
        }
        var _0x3fc6d4 = 0;
        for (var _0x4d452c = 0; _0x4d452c < _0xe31684; _0x4d452c++) {
          _0x3fc6d4 += _0x16bc78[_0x51928e + (8 * _0x4d452c + 4) >> 2];
        }
        var _0x3bb3fd = new Uint8Array(_0x3fc6d4), _0x5f3bc1 = 0;
        for (var _0x4d452c = 0; _0x4d452c < _0xe31684; _0x4d452c++) {
          var _0xb9ed43 = _0x16bc78[_0x51928e + (8 * _0x4d452c + 0) >> 2], _0x2f603c = _0x16bc78[_0x51928e + (8 * _0x4d452c + 4) >> 2];
          for (var _0x4aa718 = 0; _0x4aa718 < _0x2f603c; _0x4aa718++) {
            _0x3bb3fd[_0x5f3bc1++] = _0x107f71[_0xb9ed43 + _0x4aa718 >> 0];
          }
        }
        return _0x2a9b23["sock_ops"]["sendmsg"](_0x2a9b23, _0x3bb3fd, 0, _0x3fc6d4, _0x59bbb7, _0x136739);
      } catch (_0x3d2fdf) {
        if (typeof _0x3fac35 == "undefined" || !(_0x3d2fdf instanceof _0x3fac35["ErrnoError"])) throw _0x3d2fdf;
        return -_0x3d2fdf["errno"];
      }
    }
    function _0x97cfc(_0x3cf873, _0x41b226, _0x26c26b, _0x2fc752, _0x2c8e73, _0x4b7cc7) {
      try {
        var _0x2c462c = _0x168aa8(_0x3cf873), _0x450486 = _0x145407(_0x2c8e73, _0x4b7cc7, !![]);
        return !_0x450486 ? _0x3fac35["write"](_0x2c462c["stream"], _0x107f71, _0x41b226, _0x26c26b) : _0x2c462c["sock_ops"]["sendmsg"](_0x2c462c, _0x107f71, _0x41b226, _0x26c26b, _0x450486["addr"], _0x450486["port"]);
      } catch (_0x1dc017) {
        if (typeof _0x3fac35 == "undefined" || !(_0x1dc017 instanceof _0x3fac35["ErrnoError"])) throw _0x1dc017;
        return -_0x1dc017["errno"];
      }
    }
    function _0x16605f(_0x36b936, _0x361ce5, _0x388a63) {
      try {
        var _0x2bbe10 = _0x17c297["createSocket"](_0x36b936, _0x361ce5, _0x388a63);
        return _0x2bbe10["stream"]["fd"];
      } catch (_0x3911d8) {
        if (typeof _0x3fac35 == "undefined" || !(_0x3911d8 instanceof _0x3fac35["ErrnoError"])) throw _0x3911d8;
        return -_0x3911d8["errno"];
      }
    }
    function _0x51863d(_0x12b63b, _0x34f4d4) {
      try {
        return _0x12b63b = _0x127714["getStr"](_0x12b63b), _0x127714["doStat"](_0x3fac35["stat"], _0x12b63b, _0x34f4d4);
      } catch (_0x4d4082) {
        if (typeof _0x3fac35 == "undefined" || !(_0x4d4082 instanceof _0x3fac35["ErrnoError"])) throw _0x4d4082;
        return -_0x4d4082["errno"];
      }
    }
    function _0x41e0b1(_0x59fcef, _0x56c783, _0x48079d) {
      try {
        return _0x59fcef = _0x127714["getStr"](_0x59fcef), _0x16bc78[_0x48079d + 4 >> 2] = 4096, _0x16bc78[_0x48079d + 40 >> 2] = 4096, _0x16bc78[_0x48079d + 8 >> 2] = 1e6, _0x16bc78[_0x48079d + 12 >> 2] = 5e5, _0x16bc78[_0x48079d + 16 >> 2] = 5e5, _0x16bc78[_0x48079d + 20 >> 2] = _0x3fac35["nextInode"], _0x16bc78[_0x48079d + 24 >> 2] = 1e6, _0x16bc78[_0x48079d + 28 >> 2] = 42, _0x16bc78[_0x48079d + 44 >> 2] = 2, _0x16bc78[_0x48079d + 36 >> 2] = 255, 0;
      } catch (_0x5869bc) {
        if (typeof _0x3fac35 == "undefined" || !(_0x5869bc instanceof _0x3fac35["ErrnoError"])) throw _0x5869bc;
        return -_0x5869bc["errno"];
      }
    }
    function _0xcbd271(_0x587441, _0x38f26e) {
      try {
        return _0x587441 = _0x127714["getStr"](_0x587441), _0x38f26e = _0x127714["getStr"](_0x38f26e), _0x3fac35["symlink"](_0x587441, _0x38f26e), 0;
      } catch (_0xa2c1bb) {
        if (typeof _0x3fac35 == "undefined" || !(_0xa2c1bb instanceof _0x3fac35["ErrnoError"])) throw _0xa2c1bb;
        return -_0xa2c1bb["errno"];
      }
    }
    function _0x1195e5(_0x502341, _0x138558, _0x32a48c) {
      try {
        _0x502341 = _0x127714["getStr"](_0x502341);
        var _0x5be9da = _0x127714["get64"](_0x138558, _0x32a48c);
        return _0x3fac35["truncate"](_0x502341, _0x5be9da), 0;
      } catch (_0xea7482) {
        if (typeof _0x3fac35 == "undefined" || !(_0xea7482 instanceof _0x3fac35["ErrnoError"])) throw _0xea7482;
        return -_0xea7482["errno"];
      }
    }
    function _0xdc7b50(_0x3a7a56, _0x1e0b94, _0x52f4bc) {
      try {
        _0x1e0b94 = _0x127714["getStr"](_0x1e0b94), _0x1e0b94 = _0x127714["calculateAt"](_0x3a7a56, _0x1e0b94);
        if (_0x52f4bc === 0) _0x3fac35["unlink"](_0x1e0b94); else _0x52f4bc === 512 ? _0x3fac35["rmdir"](_0x1e0b94) : _0x18b2de("Invalid flags passed to unlinkat");
        return 0;
      } catch (_0x49f46c) {
        if (typeof _0x3fac35 == "undefined" || !(_0x49f46c instanceof _0x3fac35["ErrnoError"])) throw _0x49f46c;
        return -_0x49f46c["errno"];
      }
    }
    function _0x4bce0c(_0x3bdc22, _0x274a26, _0x4588d8, _0x1e28f6) {
      try {
        _0x274a26 = _0x127714["getStr"](_0x274a26), _0x274a26 = _0x127714["calculateAt"](_0x3bdc22, _0x274a26, !![]);
        if (!_0x4588d8) var _0x159e30 = Date["now"](), _0x5e4cb4 = _0x159e30; else {
          var _0x1b97f5 = _0x16bc78[_0x4588d8 >> 2], _0x45a372 = _0x16bc78[_0x4588d8 + 4 >> 2];
          _0x159e30 = _0x1b97f5 * 1e3 + _0x45a372 / (1e3 * 1e3), _0x4588d8 += 8, _0x1b97f5 = _0x16bc78[_0x4588d8 >> 2], _0x45a372 = _0x16bc78[_0x4588d8 + 4 >> 2], _0x5e4cb4 = _0x1b97f5 * 1e3 + _0x45a372 / (1e3 * 1e3);
        }
        return _0x3fac35["utime"](_0x274a26, _0x159e30, _0x5e4cb4), 0;
      } catch (_0x27f7bc) {
        if (typeof _0x3fac35 == "undefined" || !(_0x27f7bc instanceof _0x3fac35["ErrnoError"])) throw _0x27f7bc;
        return -_0x27f7bc["errno"];
      }
    }
    var _0x1af85b = 0;
    function _0x32dae3(_0xcadc72) {
      var _0x576675 = !_0x1af85b;
      return _0x1af85b = 1, _0x576675;
    }
    function _0xda7081(_0x33b2e2, _0x461b3c) {
      return 0;
    }
    function _0x1d2ebb() {
      return Date["now"]();
    }
    var _0x41ea45 = !![];
    function _0x4850e6() {
      return _0x41ea45;
    }
    function _0x3ca6f7() {
      throw Infinity;
    }
    function _0x16708d(_0x40bd5f, _0x2b26e9) {
      var _0x57bee0 = new Date(_0x16bc78[_0x40bd5f >> 2] * 1e3);
      _0x16bc78[_0x2b26e9 >> 2] = _0x57bee0["getUTCSeconds"](), _0x16bc78[_0x2b26e9 + 4 >> 2] = _0x57bee0["getUTCMinutes"](), _0x16bc78[_0x2b26e9 + 8 >> 2] = _0x57bee0["getUTCHours"](), _0x16bc78[_0x2b26e9 + 12 >> 2] = _0x57bee0["getUTCDate"](), _0x16bc78[_0x2b26e9 + 16 >> 2] = _0x57bee0["getUTCMonth"](), _0x16bc78[_0x2b26e9 + 20 >> 2] = _0x57bee0["getUTCFullYear"]() - 1900, _0x16bc78[_0x2b26e9 + 24 >> 2] = _0x57bee0["getUTCDay"]();
      var _0x18c7e4 = Date["UTC"](_0x57bee0["getUTCFullYear"](), 0, 1, 0, 0, 0, 0), _0x3f4db7 = (_0x57bee0["getTime"]() - _0x18c7e4) / (1e3 * 60 * 60 * 24) | 0;
      _0x16bc78[_0x2b26e9 + 28 >> 2] = _0x3f4db7;
    }
    function _0x52031b(_0xa5cd01, _0xcfa938) {
      var _0x1fd17c = new Date(_0x16bc78[_0xa5cd01 >> 2] * 1e3);
      _0x16bc78[_0xcfa938 >> 2] = _0x1fd17c["getSeconds"](), _0x16bc78[_0xcfa938 + 4 >> 2] = _0x1fd17c["getMinutes"](), _0x16bc78[_0xcfa938 + 8 >> 2] = _0x1fd17c["getHours"](), _0x16bc78[_0xcfa938 + 12 >> 2] = _0x1fd17c["getDate"](), _0x16bc78[_0xcfa938 + 16 >> 2] = _0x1fd17c["getMonth"](), _0x16bc78[_0xcfa938 + 20 >> 2] = _0x1fd17c["getFullYear"]() - 1900, _0x16bc78[_0xcfa938 + 24 >> 2] = _0x1fd17c["getDay"]();
      var _0x31d6e5 = new Date(_0x1fd17c["getFullYear"](), 0, 1), _0x1e47ea = (_0x1fd17c["getTime"]() - _0x31d6e5["getTime"]()) / (1e3 * 60 * 60 * 24) | 0;
      _0x16bc78[_0xcfa938 + 28 >> 2] = _0x1e47ea, _0x16bc78[_0xcfa938 + 36 >> 2] = -(_0x1fd17c["getTimezoneOffset"]() * 60);
      var _0x144a87 = new Date(_0x1fd17c["getFullYear"](), 6, 1)["getTimezoneOffset"](), _0x281d86 = _0x31d6e5["getTimezoneOffset"](), _0x146c15 = (_0x144a87 != _0x281d86 && _0x1fd17c["getTimezoneOffset"]() == Math["min"](_0x281d86, _0x144a87)) | 0;
      _0x16bc78[_0xcfa938 + 32 >> 2] = _0x146c15;
    }
    function _0x56a690(_0x2f5cb7) {
      var _0x3742ed = new Date(_0x16bc78[_0x2f5cb7 + 20 >> 2] + 1900, _0x16bc78[_0x2f5cb7 + 16 >> 2], _0x16bc78[_0x2f5cb7 + 12 >> 2], _0x16bc78[_0x2f5cb7 + 8 >> 2], _0x16bc78[_0x2f5cb7 + 4 >> 2], _0x16bc78[_0x2f5cb7 >> 2], 0), _0x32245a = _0x16bc78[_0x2f5cb7 + 32 >> 2], _0x2a2081 = _0x3742ed["getTimezoneOffset"](), _0x4d3eb7 = new Date(_0x3742ed["getFullYear"](), 0, 1), _0x3272b7 = new Date(_0x3742ed["getFullYear"](), 6, 1)["getTimezoneOffset"](), _0x33a030 = _0x4d3eb7["getTimezoneOffset"](), _0x46d392 = Math["min"](_0x33a030, _0x3272b7);
      if (_0x32245a < 0) _0x16bc78[_0x2f5cb7 + 32 >> 2] = Number(_0x3272b7 != _0x33a030 && _0x46d392 == _0x2a2081); else {
        if (_0x32245a > 0 != (_0x46d392 == _0x2a2081)) {
          var _0x274c5e = Math["max"](_0x33a030, _0x3272b7), _0x11315b = _0x32245a > 0 ? _0x46d392 : _0x274c5e;
          _0x3742ed["setTime"](_0x3742ed["getTime"]() + (_0x11315b - _0x2a2081) * 6e4);
        }
      }
      _0x16bc78[_0x2f5cb7 + 24 >> 2] = _0x3742ed["getDay"]();
      var _0x389b85 = (_0x3742ed["getTime"]() - _0x4d3eb7["getTime"]()) / (1e3 * 60 * 60 * 24) | 0;
      return _0x16bc78[_0x2f5cb7 + 28 >> 2] = _0x389b85, _0x16bc78[_0x2f5cb7 >> 2] = _0x3742ed["getSeconds"](), _0x16bc78[_0x2f5cb7 + 4 >> 2] = _0x3742ed["getMinutes"](), _0x16bc78[_0x2f5cb7 + 8 >> 2] = _0x3742ed["getHours"](), _0x16bc78[_0x2f5cb7 + 12 >> 2] = _0x3742ed["getDate"](), _0x16bc78[_0x2f5cb7 + 16 >> 2] = _0x3742ed["getMonth"](), _0x3742ed["getTime"]() / 1e3 | 0;
    }
    function _0x565da3(_0x24e617, _0x244505, _0x14b6a8, _0x3acb7a, _0x168fd0, _0x58bcac) {
      try {
        var _0x35f153 = _0x3fac35["getStream"](_0x168fd0);
        _0x35f153 && (_0x14b6a8 & 2 && _0x127714["doMsync"](_0x24e617, _0x35f153, _0x244505, _0x3acb7a, _0x58bcac), _0x3fac35["munmap"](_0x35f153));
      } catch (_0x4ab586) {
        if (typeof _0x3fac35 == "undefined" || !(_0x4ab586 instanceof _0x3fac35["ErrnoError"])) throw _0x4ab586;
        return -_0x4ab586["errno"];
      }
    }
    function _0x3977c8(_0x2e1d57, _0x16631e, _0x298225) {
      var _0x556b98 = (new Date)["getFullYear"](), _0x154407 = new Date(_0x556b98, 0, 1), _0x1c9813 = new Date(_0x556b98, 6, 1), _0x3e4fd4 = _0x154407["getTimezoneOffset"](), _0x489b39 = _0x1c9813["getTimezoneOffset"](), _0x5c5cff = Math["max"](_0x3e4fd4, _0x489b39);
      _0x16bc78[_0x2e1d57 >> 2] = _0x5c5cff * 60, _0x16bc78[_0x16631e >> 2] = Number(_0x3e4fd4 != _0x489b39);
      function _0x4f3144(_0x1ee8a7) {
        var _0x2075e3 = _0x1ee8a7["toTimeString"]()["match"](/\(([A-Za-z ]+)\)$/);
        return _0x2075e3 ? _0x2075e3[1] : "GMT";
      }
      var _0x4f39df = _0x4f3144(_0x154407), _0x1a8096 = _0x4f3144(_0x1c9813), _0x5a263f = _0x1f1b71(_0x4f39df), _0x5b3b4a = _0x1f1b71(_0x1a8096);
      _0x489b39 < _0x3e4fd4 ? (_0x16bc78[_0x298225 >> 2] = _0x5a263f, _0x16bc78[_0x298225 + 4 >> 2] = _0x5b3b4a) : (_0x16bc78[_0x298225 >> 2] = _0x5b3b4a, _0x16bc78[_0x298225 + 4 >> 2] = _0x5a263f);
    }
    function _0x5b18be(_0x269695, _0x4fd0f9, _0x4462fe) {
      if (_0x5b18be["called"]) return;
      _0x5b18be["called"] = !![], _0x3977c8(_0x269695, _0x4fd0f9, _0x4462fe);
    }
    function _0x6c0cb7() {
      _0x18b2de("");
    }
    var _0x46a6b0 = [];
    function _0x172214(_0x682b4, _0x81e8af) {
      _0x46a6b0["length"] = 0;
      var _0x5335e;
      _0x81e8af >>= 2;
      while (_0x5335e = _0x3106f7[_0x682b4++]) {
        var _0xcf613b = _0x5335e < 105;
        if (_0xcf613b && _0x81e8af & 1) _0x81e8af++;
        _0x46a6b0["push"](_0xcf613b ? _0x18aa05[_0x81e8af++ >> 1] : _0x16bc78[_0x81e8af]), ++_0x81e8af;
      }
      return _0x46a6b0;
    }
    function _0xf0fc9a(_0x560606, _0x437ee0, _0x2e4983, _0x5b6b87) {
      var _0x2a5d38 = _0x172214(_0x437ee0, _0x2e4983);
      return _0x3c0a79[_0x560606]["apply"](null, _0x2a5d38);
    }
    function _0x37e39b(_0x403b69, _0x14785e, _0x366749) {
      return _0xf0fc9a(_0x403b69, _0x14785e, _0x366749, 1);
    }
    function _0x2cd809(_0x4acbe4, _0x2922df) {
      _0x42875e["mainLoop"]["timingMode"] = _0x4acbe4, _0x42875e["mainLoop"]["timingValue"] = _0x2922df;
      if (!_0x42875e["mainLoop"]["func"]) return 1;
      !_0x42875e["mainLoop"]["running"] && (_0x42875e["mainLoop"]["running"] = !![]);
      if (_0x4acbe4 == 0) _0x42875e["mainLoop"]["scheduler"] = function _0x3687e5() {
        var _0x34dfe0 = Math["max"](0, _0x42875e["mainLoop"]["tickStartTime"] + _0x2922df - _0x52ef27()) | 0;
        setTimeout(_0x42875e["mainLoop"]["runner"], _0x34dfe0);
      }, _0x42875e["mainLoop"]["method"] = "timeout"; else {
        if (_0x4acbe4 == 1) _0x42875e["mainLoop"]["scheduler"] = function _0x1c3394() {
          _0x42875e["requestAnimationFrame"](_0x42875e["mainLoop"]["runner"]);
        }, _0x42875e["mainLoop"]["method"] = "rAF"; else {
          if (_0x4acbe4 == 2) {
            if (typeof setImmediate == "undefined") {
              var _0x171a31 = [], _0x118577 = "setimmediate", _0x407c6c = function (_0x5378da) {
                (_0x5378da["data"] === _0x118577 || _0x5378da["data"]["target"] === _0x118577) && (_0x5378da["stopPropagation"](), _0x171a31["shift"]()());
              };
              addEventListener("message", _0x407c6c, !![]), setImmediate = function _0x1adee5(_0x4382fc) {
                _0x171a31["push"](_0x4382fc);
                if (_0x2fdd3d) {
                  if (_0xf3cdc["setImmediates"] === undefined) _0xf3cdc["setImmediates"] = [];
                  _0xf3cdc["setImmediates"]["push"](_0x4382fc), postMessage({target: _0x118577});
                } else postMessage(_0x118577, "*");
              };
            }
            _0x42875e["mainLoop"]["scheduler"] = function _0x55ea4c() {
              setImmediate(_0x42875e["mainLoop"]["runner"]);
            }, _0x42875e["mainLoop"]["method"] = "immediate";
          }
        }
      }
      return 0;
    }
    var _0x52ef27;
    if (_0x38154b) _0x52ef27 = () => {
      var _0x2b33d2 = process["hrtime"]();
      return _0x2b33d2[0] * 1e3 + _0x2b33d2[1] / 1e6;
    }; else _0x52ef27 = () => performance["now"]();
    function _0x2350fa(_0x51f514) {
      _0xf8f9f8(_0x51f514);
    }
    function _0x489094() {}
    function _0x264510(_0x5a5c78, _0x500de5, _0x250518, _0x350e3a, _0x3bc480) {
      _0x58a8a4(!_0x42875e["mainLoop"]["func"], "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters."), _0x42875e["mainLoop"]["func"] = _0x5a5c78, _0x42875e["mainLoop"]["arg"] = _0x350e3a;
      var _0x1b319b = _0x42875e["mainLoop"]["currentlyRunningMainloop"];
      function _0x2d820c() {
        if (_0x1b319b < _0x42875e["mainLoop"]["currentlyRunningMainloop"]) return _0x489094(), ![];
        return !![];
      }
      _0x42875e["mainLoop"]["running"] = ![], _0x42875e["mainLoop"]["runner"] = function _0x1f8fce() {
        if (_0x2a0f10) return;
        if (_0x42875e["mainLoop"]["queue"]["length"] > 0) {
          var _0x18f774 = Date["now"](), _0x1e7dd6 = _0x42875e["mainLoop"]["queue"]["shift"]();
          _0x1e7dd6["func"](_0x1e7dd6["arg"]);
          if (_0x42875e["mainLoop"]["remainingBlockers"]) {
            var _0x347896 = _0x42875e["mainLoop"]["remainingBlockers"], _0x3f30fd = _0x347896 % 1 == 0 ? _0x347896 - 1 : Math["floor"](_0x347896);
            _0x1e7dd6["counted"] ? _0x42875e["mainLoop"]["remainingBlockers"] = _0x3f30fd : (_0x3f30fd = _0x3f30fd + 0.5, _0x42875e["mainLoop"]["remainingBlockers"] = (8 * _0x347896 + _0x3f30fd) / 9);
          }
          _0x36449c('main loop blocker "' + _0x1e7dd6["name"] + '" took ' + (Date["now"]() - _0x18f774) + " ms"), _0x42875e["mainLoop"]["updateStatus"]();
          if (!_0x2d820c()) return;
          setTimeout(_0x42875e["mainLoop"]["runner"], 0);
          return;
        }
        if (!_0x2d820c()) return;
        _0x42875e["mainLoop"]["currentFrameNumber"] = _0x42875e["mainLoop"]["currentFrameNumber"] + 1 | 0;
        if (_0x42875e["mainLoop"]["timingMode"] == 1 && _0x42875e["mainLoop"]["timingValue"] > 1 && _0x42875e["mainLoop"]["currentFrameNumber"] % _0x42875e["mainLoop"]["timingValue"] != 0) {
          _0x42875e["mainLoop"]["scheduler"]();
          return;
        } else _0x42875e["mainLoop"]["timingMode"] == 0 && (_0x42875e["mainLoop"]["tickStartTime"] = _0x52ef27());
        _0x2de765["newRenderingFrameStarted"](), _0x42875e["mainLoop"]["runIter"](_0x5a5c78);
        if (!_0x2d820c()) return;
        if (typeof SDL == "object" && SDL["audio"] && SDL["audio"]["queueNewAudioData"]) SDL["audio"]["queueNewAudioData"]();
        _0x42875e["mainLoop"]["scheduler"]();
      };
      if (!_0x3bc480) {
        if (_0x500de5 && _0x500de5 > 0) _0x2cd809(0, 1e3 / _0x500de5); else _0x2cd809(1, 1);
        _0x42875e["mainLoop"]["scheduler"]();
      }
      if (_0x250518) throw "unwind";
    }
    function _0x214b58(_0x1435a7, _0x43cd8e) {
      if (_0x2a0f10) return;
      if (_0x43cd8e) {
        _0x1435a7();
        return;
      }
      try {
        _0x1435a7();
      } catch (_0x3c8f29) {
        _0x39016e(_0x3c8f29);
      }
    }
    function _0x4a87ee(_0x52b28b, _0x1939e2) {
      return setTimeout(function () {
        _0x214b58(_0x52b28b);
      }, _0x1939e2);
    }
    var _0x42875e = {mainLoop: {running: ![], scheduler: null, method: "", currentlyRunningMainloop: 0, func: null, arg: 0, timingMode: 0, timingValue: 0, currentFrameNumber: 0, queue: [], pause: function () {
      _0x42875e["mainLoop"]["scheduler"] = null, _0x42875e["mainLoop"]["currentlyRunningMainloop"]++;
    }, resume: function () {
      _0x42875e["mainLoop"]["currentlyRunningMainloop"]++;
      var _0x150c12 = _0x42875e["mainLoop"]["timingMode"], _0x1221f4 = _0x42875e["mainLoop"]["timingValue"], _0x2f091a = _0x42875e["mainLoop"]["func"];
      _0x42875e["mainLoop"]["func"] = null, _0x264510(_0x2f091a, 0, ![], _0x42875e["mainLoop"]["arg"], !![]), _0x2cd809(_0x150c12, _0x1221f4), _0x42875e["mainLoop"]["scheduler"]();
    }, updateStatus: function () {
      if (_0xf3cdc["setStatus"]) {
        var _0x5775d0 = _0xf3cdc["statusMessage"] || "Please wait...", _0x17be5b = _0x42875e["mainLoop"]["remainingBlockers"], _0x38ce44 = _0x42875e["mainLoop"]["expectedBlockers"];
        _0x17be5b ? _0x17be5b < _0x38ce44 ? _0xf3cdc["setStatus"](_0x5775d0 + " (" + (_0x38ce44 - _0x17be5b) + "/" + _0x38ce44 + ")") : _0xf3cdc["setStatus"](_0x5775d0) : _0xf3cdc["setStatus"]("");
      }
    }, runIter: function (_0x2e22c0) {
      if (_0x2a0f10) return;
      if (_0xf3cdc["preMainLoop"]) {
        var _0x567f98 = _0xf3cdc["preMainLoop"]();
        if (_0x567f98 === ![]) return;
      }
      _0x214b58(_0x2e22c0);
      if (_0xf3cdc["postMainLoop"]) _0xf3cdc["postMainLoop"]();
    }}, isFullscreen: ![], pointerLock: ![], moduleContextCreatedCallbacks: [], workers: [], init: function () {
      if (!_0xf3cdc["preloadPlugins"]) _0xf3cdc["preloadPlugins"] = [];
      if (_0x42875e["initted"]) return;
      _0x42875e["initted"] = !![];
      try {
        new Blob, _0x42875e["hasBlobConstructor"] = !![];
      } catch (_0x107d00) {
        _0x42875e["hasBlobConstructor"] = ![], _0x36449c("warning: no blob constructor, cannot create blobs with mimetypes");
      }
      _0x42875e["BlobBuilder"] = typeof MozBlobBuilder != "undefined" ? MozBlobBuilder : typeof WebKitBlobBuilder != "undefined" ? WebKitBlobBuilder : !_0x42875e["hasBlobConstructor"] ? _0x36449c("warning: no BlobBuilder") : null, _0x42875e["URLObject"] = typeof window != "undefined" ? window["URL"] ? window["URL"] : window["webkitURL"] : undefined;
      !_0xf3cdc["noImageDecoding"] && typeof _0x42875e["URLObject"] == "undefined" && (_0x36449c("warning: Browser does not support creating object URLs. Built-in browser image decoding will not be available."), _0xf3cdc["noImageDecoding"] = !![]);
      var _0x1ecd6b = {};
      _0x1ecd6b["canHandle"] = function _0x559369(_0x322ad7) {
        return !_0xf3cdc["noImageDecoding"] && /\.(jpg|jpeg|png|bmp)$/i["test"](_0x322ad7);
      }, _0x1ecd6b["handle"] = function _0x2c7269(_0x50b7d3, _0xbadff7, _0x22a2b2, _0x36a5a2) {
        var _0x4ae808 = null;
        if (_0x42875e["hasBlobConstructor"]) try {
          _0x4ae808 = new Blob([_0x50b7d3], {type: _0x42875e["getMimetype"](_0xbadff7)}), _0x4ae808["size"] !== _0x50b7d3["length"] && (_0x4ae808 = new Blob([new Uint8Array(_0x50b7d3)["buffer"]], {type: _0x42875e["getMimetype"](_0xbadff7)}));
        } catch (_0x5a557c) {
          _0xa52cdc("Blob constructor present but fails: " + _0x5a557c + "; falling back to blob builder");
        }
        if (!_0x4ae808) {
          var _0x4c079d = new _0x42875e["BlobBuilder"];
          _0x4c079d["append"](new Uint8Array(_0x50b7d3)["buffer"]), _0x4ae808 = _0x4c079d["getBlob"]();
        }
        var _0x3e0f42 = _0x42875e["URLObject"]["createObjectURL"](_0x4ae808), _0x5ed60e = new Image;
        _0x5ed60e["onload"] = () => {
          _0x58a8a4(_0x5ed60e["complete"], "Image " + _0xbadff7 + " could not be decoded");
          var _0x4d998d = document["createElement"]("canvas");
          _0x4d998d["width"] = _0x5ed60e["width"], _0x4d998d["height"] = _0x5ed60e["height"];
          var _0x289967 = _0x4d998d["getContext"]("2d");
          _0x289967["drawImage"](_0x5ed60e, 0, 0), _0xf3cdc["preloadedImages"][_0xbadff7] = _0x4d998d, _0x42875e["URLObject"]["revokeObjectURL"](_0x3e0f42);
          if (_0x22a2b2) _0x22a2b2(_0x50b7d3);
        }, _0x5ed60e["onerror"] = _0x493720 => {
          _0x36449c("Image " + _0x3e0f42 + " could not be decoded");
          if (_0x36a5a2) _0x36a5a2();
        }, _0x5ed60e["src"] = _0x3e0f42;
      }, _0xf3cdc["preloadPlugins"]["push"](_0x1ecd6b);
      var _0xa1eb7d = {};
      _0xa1eb7d["canHandle"] = function _0x19ec28(_0x138178) {
        return !_0xf3cdc["noAudioDecoding"] && _0x138178["substr"](-4) in {".ogg": 1, ".wav": 1, ".mp3": 1};
      }, _0xa1eb7d["handle"] = function _0x251358(_0x3a11f9, _0x47c937, _0x381bcf, _0x55c3cd) {
        var _0x23811d = ![];
        function _0x23b5e1(_0x23873) {
          if (_0x23811d) return;
          _0x23811d = !![], _0xf3cdc["preloadedAudios"][_0x47c937] = _0x23873;
          if (_0x381bcf) _0x381bcf(_0x3a11f9);
        }
        function _0x5ba1c8() {
          if (_0x23811d) return;
          _0x23811d = !![], _0xf3cdc["preloadedAudios"][_0x47c937] = new Audio;
          if (_0x55c3cd) _0x55c3cd();
        }
        if (_0x42875e["hasBlobConstructor"]) {
          try {
            var _0x242be3 = new Blob([_0x3a11f9], {type: _0x42875e["getMimetype"](_0x47c937)});
          } catch (_0x396065) {
            return _0x5ba1c8();
          }
          var _0x3cef8a = _0x42875e["URLObject"]["createObjectURL"](_0x242be3), _0x55e84a = new Audio;
          _0x55e84a["addEventListener"]("canplaythrough", function () {
            _0x23b5e1(_0x55e84a);
          }, ![]), _0x55e84a["onerror"] = function _0x56c73e(_0x2a4fd9) {
            if (_0x23811d) return;
            _0x36449c("warning: browser could not fully decode audio " + _0x47c937 + ", trying slower base64 approach");
            function _0x2dc14c(_0x1a1fe2) {
              var _0x28cf68 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", _0x5ef2c4 = "=", _0x5a5447 = "", _0x391d99 = 0, _0x2501c7 = 0;
              for (var _0x21e33c = 0; _0x21e33c < _0x1a1fe2["length"]; _0x21e33c++) {
                _0x391d99 = _0x391d99 << 8 | _0x1a1fe2[_0x21e33c], _0x2501c7 += 8;
                while (_0x2501c7 >= 6) {
                  var _0x3779f3 = _0x391d99 >> _0x2501c7 - 6 & 63;
                  _0x2501c7 -= 6, _0x5a5447 += _0x28cf68[_0x3779f3];
                }
              }
              if (_0x2501c7 == 2) _0x5a5447 += _0x28cf68[(_0x391d99 & 3) << 4], _0x5a5447 += _0x5ef2c4 + _0x5ef2c4; else _0x2501c7 == 4 && (_0x5a5447 += _0x28cf68[(_0x391d99 & 15) << 2], _0x5a5447 += _0x5ef2c4);
              return _0x5a5447;
            }
            _0x55e84a["src"] = "data:audio/x-" + _0x47c937["substr"](-3) + ";base64," + _0x2dc14c(_0x3a11f9), _0x23b5e1(_0x55e84a);
          }, _0x55e84a["src"] = _0x3cef8a, _0x4a87ee(function () {
            _0x23b5e1(_0x55e84a);
          }, 1e4);
        } else return _0x5ba1c8();
      }, _0xf3cdc["preloadPlugins"]["push"](_0xa1eb7d);
      function _0x2f9222() {
        _0x42875e["pointerLock"] = document["pointerLockElement"] === _0xf3cdc["canvas"] || document["mozPointerLockElement"] === _0xf3cdc["canvas"] || document["webkitPointerLockElement"] === _0xf3cdc["canvas"] || document["msPointerLockElement"] === _0xf3cdc["canvas"];
      }
      var _0x4b4485 = _0xf3cdc["canvas"];
      _0x4b4485 && (_0x4b4485["requestPointerLock"] = _0x4b4485["requestPointerLock"] || _0x4b4485["mozRequestPointerLock"] || _0x4b4485["webkitRequestPointerLock"] || _0x4b4485["msRequestPointerLock"] || function () {}, _0x4b4485["exitPointerLock"] = document["exitPointerLock"] || document["mozExitPointerLock"] || document["webkitExitPointerLock"] || document["msExitPointerLock"] || function () {}, _0x4b4485["exitPointerLock"] = _0x4b4485["exitPointerLock"]["bind"](document), document["addEventListener"]("pointerlockchange", _0x2f9222, ![]), document["addEventListener"]("mozpointerlockchange", _0x2f9222, ![]), document["addEventListener"]("webkitpointerlockchange", _0x2f9222, ![]), document["addEventListener"]("mspointerlockchange", _0x2f9222, ![]), _0xf3cdc["elementPointerLock"] && _0x4b4485["addEventListener"]("click", function (_0x22c814) {
        !_0x42875e["pointerLock"] && _0xf3cdc["canvas"]["requestPointerLock"] && (_0xf3cdc["canvas"]["requestPointerLock"](), _0x22c814["preventDefault"]());
      }, ![]));
    }, handledByPreloadPlugin: function (_0x5d08c3, _0x297581, _0x4694bc, _0x5cdc39) {
      _0x42875e["init"]();
      var _0x3ebbae = ![];
      return _0xf3cdc["preloadPlugins"]["forEach"](function (_0x167b9f) {
        if (_0x3ebbae) return;
        _0x167b9f["canHandle"](_0x297581) && (_0x167b9f["handle"](_0x5d08c3, _0x297581, _0x4694bc, _0x5cdc39), _0x3ebbae = !![]);
      }), _0x3ebbae;
    }, createContext: function (_0x5292cd, _0x1c9e13, _0x459869, _0x55ac94) {
      if (_0x1c9e13 && _0xf3cdc["ctx"] && _0x5292cd == _0xf3cdc["canvas"]) return _0xf3cdc["ctx"];
      var _0x367391, _0x3ff491;
      if (_0x1c9e13) {
        var _0x2bea44 = {antialias: ![], alpha: ![], majorVersion: typeof WebGL2RenderingContext != "undefined" ? 2 : 1};
        if (_0x55ac94) for (var _0x617981 in _0x55ac94) {
          _0x2bea44[_0x617981] = _0x55ac94[_0x617981];
        }
        typeof _0x2de765 != "undefined" && (_0x3ff491 = _0x2de765["createContext"](_0x5292cd, _0x2bea44), _0x3ff491 && (_0x367391 = _0x2de765["getContext"](_0x3ff491)["GLctx"]));
      } else _0x367391 = _0x5292cd["getContext"]("2d");
      if (!_0x367391) return null;
      if (_0x459869) {
        if (!_0x1c9e13) _0x58a8a4(typeof _0x1fbe67 == "undefined", "cannot set in module if GLctx is used, but we are a non-GL context that would replace it");
        _0xf3cdc["ctx"] = _0x367391;
        if (_0x1c9e13) _0x2de765["makeContextCurrent"](_0x3ff491);
        _0xf3cdc["useWebGL"] = _0x1c9e13, _0x42875e["moduleContextCreatedCallbacks"]["forEach"](function (_0x1a3b17) {
          _0x1a3b17();
        }), _0x42875e["init"]();
      }
      return _0x367391;
    }, destroyContext: function (_0x6aa20c, _0x113511, _0x3f8494) {}, fullscreenHandlersInstalled: ![], lockPointer: undefined, resizeCanvas: undefined, requestFullscreen: function (_0x58e1e3, _0x457af6) {
      _0x42875e["lockPointer"] = _0x58e1e3, _0x42875e["resizeCanvas"] = _0x457af6;
      if (typeof _0x42875e["lockPointer"] == "undefined") _0x42875e["lockPointer"] = !![];
      if (typeof _0x42875e["resizeCanvas"] == "undefined") _0x42875e["resizeCanvas"] = ![];
      var _0x3a3b4a = _0xf3cdc["canvas"];
      function _0x29f108() {
        _0x42875e["isFullscreen"] = ![];
        var _0x28ff46 = _0x3a3b4a["parentNode"];
        if ((document["fullscreenElement"] || document["mozFullScreenElement"] || document["msFullscreenElement"] || document["webkitFullscreenElement"] || document["webkitCurrentFullScreenElement"]) === _0x28ff46) {
          _0x3a3b4a["exitFullscreen"] = _0x42875e["exitFullscreen"];
          if (_0x42875e["lockPointer"]) _0x3a3b4a["requestPointerLock"]();
          _0x42875e["isFullscreen"] = !![], _0x42875e["resizeCanvas"] ? _0x42875e["setFullscreenCanvasSize"]() : _0x42875e["updateCanvasDimensions"](_0x3a3b4a);
        } else _0x28ff46["parentNode"]["insertBefore"](_0x3a3b4a, _0x28ff46), _0x28ff46["parentNode"]["removeChild"](_0x28ff46), _0x42875e["resizeCanvas"] ? _0x42875e["setWindowedCanvasSize"]() : _0x42875e["updateCanvasDimensions"](_0x3a3b4a);
        if (_0xf3cdc["onFullScreen"]) _0xf3cdc["onFullScreen"](_0x42875e["isFullscreen"]);
        if (_0xf3cdc["onFullscreen"]) _0xf3cdc["onFullscreen"](_0x42875e["isFullscreen"]);
      }
      !_0x42875e["fullscreenHandlersInstalled"] && (_0x42875e["fullscreenHandlersInstalled"] = !![], document["addEventListener"]("fullscreenchange", _0x29f108, ![]), document["addEventListener"]("mozfullscreenchange", _0x29f108, ![]), document["addEventListener"]("webkitfullscreenchange", _0x29f108, ![]), document["addEventListener"]("MSFullscreenChange", _0x29f108, ![]));
      var _0x5794c8 = document["createElement"]("div");
      _0x3a3b4a["parentNode"]["insertBefore"](_0x5794c8, _0x3a3b4a), _0x5794c8["appendChild"](_0x3a3b4a), _0x5794c8["requestFullscreen"] = _0x5794c8["requestFullscreen"] || _0x5794c8["mozRequestFullScreen"] || _0x5794c8["msRequestFullscreen"] || (_0x5794c8["webkitRequestFullscreen"] ? function () {
        _0x5794c8["webkitRequestFullscreen"](Element["ALLOW_KEYBOARD_INPUT"]);
      } : null) || (_0x5794c8["webkitRequestFullScreen"] ? function () {
        _0x5794c8["webkitRequestFullScreen"](Element["ALLOW_KEYBOARD_INPUT"]);
      } : null), _0x5794c8["requestFullscreen"]();
    }, exitFullscreen: function () {
      if (!_0x42875e["isFullscreen"]) return ![];
      var _0x6f1bf3 = document["exitFullscreen"] || document["cancelFullScreen"] || document["mozCancelFullScreen"] || document["msExitFullscreen"] || document["webkitCancelFullScreen"] || function () {};
      return _0x6f1bf3["apply"](document, []), !![];
    }, nextRAF: 0, fakeRequestAnimationFrame: function (_0x349a99) {
      var _0x5b5ee6 = Date["now"]();
      if (_0x42875e["nextRAF"] === 0) _0x42875e["nextRAF"] = _0x5b5ee6 + 1e3 / 60; else while (_0x5b5ee6 + 2 >= _0x42875e["nextRAF"]) {
        _0x42875e["nextRAF"] += 1e3 / 60;
      }
      var _0x16b483 = Math["max"](_0x42875e["nextRAF"] - _0x5b5ee6, 0);
      setTimeout(_0x349a99, _0x16b483);
    }, requestAnimationFrame: function (_0x32334e) {
      if (typeof requestAnimationFrame == "function") {
        requestAnimationFrame(_0x32334e);
        return;
      }
      var _0x1b5736 = _0x42875e["fakeRequestAnimationFrame"];
      _0x1b5736(_0x32334e);
    }, safeSetTimeout: function (_0x32b4b0) {
      return _0x4a87ee(_0x32b4b0);
    }, safeRequestAnimationFrame: function (_0x1d0631) {
      return _0x42875e["requestAnimationFrame"](function () {
        _0x214b58(_0x1d0631);
      });
    }, getMimetype: function (_0x2538a5) {
      return {jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", bmp: "image/bmp", ogg: "audio/ogg", wav: "audio/wav", mp3: "audio/mpeg"}[_0x2538a5["substr"](_0x2538a5["lastIndexOf"](".") + 1)];
    }, getUserMedia: function (_0x2604fb) {
      !window["getUserMedia"] && (window["getUserMedia"] = navigator["getUserMedia"] || navigator["mozGetUserMedia"]), window["getUserMedia"](_0x2604fb);
    }, getMovementX: function (_0x3d2df0) {
      return _0x3d2df0["movementX"] || _0x3d2df0["mozMovementX"] || _0x3d2df0["webkitMovementX"] || 0;
    }, getMovementY: function (_0x399a24) {
      return _0x399a24["movementY"] || _0x399a24["mozMovementY"] || _0x399a24["webkitMovementY"] || 0;
    }, getMouseWheelDelta: function (_0x2a064e) {
      var _0x54294c = 0;
      switch (_0x2a064e["type"]) {
        case "DOMMouseScroll":
          _0x54294c = _0x2a064e["detail"] / 3;
          break;
        case "mousewheel":
          _0x54294c = _0x2a064e["wheelDelta"] / 120;
          break;
        case "wheel":
          _0x54294c = _0x2a064e["deltaY"];
          switch (_0x2a064e["deltaMode"]) {
            case 0:
              _0x54294c /= 100;
              break;
            case 1:
              _0x54294c /= 3;
              break;
            case 2:
              _0x54294c *= 80;
              break;
            default:
              throw "unrecognized mouse wheel delta mode: " + _0x2a064e["deltaMode"];
          }
          break;
        default:
          throw "unrecognized mouse wheel event: " + _0x2a064e["type"];
      }
      return _0x54294c;
    }, mouseX: 0, mouseY: 0, mouseMovementX: 0, mouseMovementY: 0, touches: {}, lastTouches: {}, calculateMouseEvent: function (_0x5f49d8) {
      if (_0x42875e["pointerLock"]) _0x5f49d8["type"] != "mousemove" && "mozMovementX" in _0x5f49d8 ? _0x42875e["mouseMovementX"] = _0x42875e["mouseMovementY"] = 0 : (_0x42875e["mouseMovementX"] = _0x42875e["getMovementX"](_0x5f49d8), _0x42875e["mouseMovementY"] = _0x42875e["getMovementY"](_0x5f49d8)), typeof SDL != "undefined" ? (_0x42875e["mouseX"] = SDL["mouseX"] + _0x42875e["mouseMovementX"], _0x42875e["mouseY"] = SDL["mouseY"] + _0x42875e["mouseMovementY"]) : (_0x42875e["mouseX"] += _0x42875e["mouseMovementX"], _0x42875e["mouseY"] += _0x42875e["mouseMovementY"]); else {
        var _0x118c9a = _0xf3cdc["canvas"]["getBoundingClientRect"](), _0x47269a = _0xf3cdc["canvas"]["width"], _0x27f2cf = _0xf3cdc["canvas"]["height"], _0x48496c = typeof window["scrollX"] != "undefined" ? window["scrollX"] : window["pageXOffset"], _0x447aca = typeof window["scrollY"] != "undefined" ? window["scrollY"] : window["pageYOffset"];
        if (_0x5f49d8["type"] === "touchstart" || _0x5f49d8["type"] === "touchend" || _0x5f49d8["type"] === "touchmove") {
          var _0x2c8171 = _0x5f49d8["touch"];
          if (_0x2c8171 === undefined) return;
          var _0x57ee38 = _0x2c8171["pageX"] - (_0x48496c + _0x118c9a["left"]), _0x17995c = _0x2c8171["pageY"] - (_0x447aca + _0x118c9a["top"]);
          _0x57ee38 = _0x57ee38 * (_0x47269a / _0x118c9a["width"]), _0x17995c = _0x17995c * (_0x27f2cf / _0x118c9a["height"]);
          var _0x2d8443 = {x: _0x57ee38, y: _0x17995c};
          if (_0x5f49d8["type"] === "touchstart") _0x42875e["lastTouches"][_0x2c8171["identifier"]] = _0x2d8443, _0x42875e["touches"][_0x2c8171["identifier"]] = _0x2d8443; else {
            if (_0x5f49d8["type"] === "touchend" || _0x5f49d8["type"] === "touchmove") {
              var _0xdceb61 = _0x42875e["touches"][_0x2c8171["identifier"]];
              if (!_0xdceb61) _0xdceb61 = _0x2d8443;
              _0x42875e["lastTouches"][_0x2c8171["identifier"]] = _0xdceb61, _0x42875e["touches"][_0x2c8171["identifier"]] = _0x2d8443;
            }
          }
          return;
        }
        var _0x1d9542 = _0x5f49d8["pageX"] - (_0x48496c + _0x118c9a["left"]), _0x2e7639 = _0x5f49d8["pageY"] - (_0x447aca + _0x118c9a["top"]);
        _0x1d9542 = _0x1d9542 * (_0x47269a / _0x118c9a["width"]), _0x2e7639 = _0x2e7639 * (_0x27f2cf / _0x118c9a["height"]), _0x42875e["mouseMovementX"] = _0x1d9542 - _0x42875e["mouseX"], _0x42875e["mouseMovementY"] = _0x2e7639 - _0x42875e["mouseY"], _0x42875e["mouseX"] = _0x1d9542, _0x42875e["mouseY"] = _0x2e7639;
      }
    }, resizeListeners: [], updateResizeListeners: function () {
      var _0x3c530d = _0xf3cdc["canvas"];
      _0x42875e["resizeListeners"]["forEach"](function (_0x5ea7ba) {
        _0x5ea7ba(_0x3c530d["width"], _0x3c530d["height"]);
      });
    }, setCanvasSize: function (_0x2bd01e, _0x51a0a9, _0x12f6ce) {
      var _0x27c935 = _0xf3cdc["canvas"];
      _0x42875e["updateCanvasDimensions"](_0x27c935, _0x2bd01e, _0x51a0a9);
      if (!_0x12f6ce) _0x42875e["updateResizeListeners"]();
    }, windowedWidth: 0, windowedHeight: 0, setFullscreenCanvasSize: function () {
      if (typeof SDL != "undefined") {
        var _0x130761 = _0x47859c[SDL["screen"] >> 2];
        _0x130761 = _0x130761 | 8388608, _0x16bc78[SDL["screen"] >> 2] = _0x130761;
      }
      _0x42875e["updateCanvasDimensions"](_0xf3cdc["canvas"]), _0x42875e["updateResizeListeners"]();
    }, setWindowedCanvasSize: function () {
      if (typeof SDL != "undefined") {
        var _0x1a4624 = _0x47859c[SDL["screen"] >> 2];
        _0x1a4624 = _0x1a4624 & ~8388608, _0x16bc78[SDL["screen"] >> 2] = _0x1a4624;
      }
      _0x42875e["updateCanvasDimensions"](_0xf3cdc["canvas"]), _0x42875e["updateResizeListeners"]();
    }, updateCanvasDimensions: function (_0x4755e6, _0x18ef7c, _0x5aca78) {
      _0x18ef7c && _0x5aca78 ? (_0x4755e6["widthNative"] = _0x18ef7c, _0x4755e6["heightNative"] = _0x5aca78) : (_0x18ef7c = _0x4755e6["widthNative"], _0x5aca78 = _0x4755e6["heightNative"]);
      var _0x478c54 = _0x18ef7c, _0xaaaa23 = _0x5aca78;
      _0xf3cdc["forcedAspectRatio"] && _0xf3cdc["forcedAspectRatio"] > 0 && (_0x478c54 / _0xaaaa23 < _0xf3cdc["forcedAspectRatio"] ? _0x478c54 = Math["round"](_0xaaaa23 * _0xf3cdc["forcedAspectRatio"]) : _0xaaaa23 = Math["round"](_0x478c54 / _0xf3cdc["forcedAspectRatio"]));
      if ((document["fullscreenElement"] || document["mozFullScreenElement"] || document["msFullscreenElement"] || document["webkitFullscreenElement"] || document["webkitCurrentFullScreenElement"]) === _0x4755e6["parentNode"] && typeof screen != "undefined") {
        var _0x443709 = Math["min"](screen["width"] / _0x478c54, screen["height"] / _0xaaaa23);
        _0x478c54 = Math["round"](_0x478c54 * _0x443709), _0xaaaa23 = Math["round"](_0xaaaa23 * _0x443709);
      }
      if (_0x42875e["resizeCanvas"]) {
        if (_0x4755e6["width"] != _0x478c54) _0x4755e6["width"] = _0x478c54;
        if (_0x4755e6["height"] != _0xaaaa23) _0x4755e6["height"] = _0xaaaa23;
        typeof _0x4755e6["style"] != "undefined" && (_0x4755e6["style"]["removeProperty"]("width"), _0x4755e6["style"]["removeProperty"]("height"));
      } else {
        if (_0x4755e6["width"] != _0x18ef7c) _0x4755e6["width"] = _0x18ef7c;
        if (_0x4755e6["height"] != _0x5aca78) _0x4755e6["height"] = _0x5aca78;
        typeof _0x4755e6["style"] != "undefined" && (_0x478c54 != _0x18ef7c || _0xaaaa23 != _0x5aca78 ? (_0x4755e6["style"]["setProperty"]("width", _0x478c54 + "px", "important"), _0x4755e6["style"]["setProperty"]("height", _0xaaaa23 + "px", "important")) : (_0x4755e6["style"]["removeProperty"]("width"), _0x4755e6["style"]["removeProperty"]("height")));
      }
    }};
    function _0x33bfe2() {
      _0x42875e["mainLoop"]["pause"](), _0x42875e["mainLoop"]["func"] = null;
    }
    function _0xb3a09c(_0x38bd7f) {
      clearInterval(_0x38bd7f);
    }
    function _0x573c7b() {
      return Date["now"]();
    }
    var _0x20a8ee = {inEventHandler: 0, removeAllEventListeners: function () {
      for (var _0x40b38a = _0x20a8ee["eventHandlers"]["length"] - 1; _0x40b38a >= 0; --_0x40b38a) {
        _0x20a8ee["_removeHandler"](_0x40b38a);
      }
      _0x20a8ee["eventHandlers"] = [], _0x20a8ee["deferredCalls"] = [];
    }, registerRemoveEventListeners: function () {
      !_0x20a8ee["removeEventListenersRegistered"] && (_0x3bb757["push"](_0x20a8ee["removeAllEventListeners"]), _0x20a8ee["removeEventListenersRegistered"] = !![]);
    }, deferredCalls: [], deferCall: function (_0x1c911c, _0x2c90a5, _0x5df088) {
      function _0xa0ac97(_0x5e3fdd, _0xcd6dc0) {
        if (_0x5e3fdd["length"] != _0xcd6dc0["length"]) return ![];
        for (var _0x173231 in _0x5e3fdd) {
          if (_0x5e3fdd[_0x173231] != _0xcd6dc0[_0x173231]) return ![];
        }
        return !![];
      }
      for (var _0x5834e3 in _0x20a8ee["deferredCalls"]) {
        var _0x71c872 = _0x20a8ee["deferredCalls"][_0x5834e3];
        if (_0x71c872["targetFunction"] == _0x1c911c && _0xa0ac97(_0x71c872["argsList"], _0x5df088)) return;
      }
      _0x20a8ee["deferredCalls"]["push"]({targetFunction: _0x1c911c, precedence: _0x2c90a5, argsList: _0x5df088}), _0x20a8ee["deferredCalls"]["sort"](function (_0x5e94d7, _0x624d1e) {
        return _0x5e94d7["precedence"] < _0x624d1e["precedence"];
      });
    }, removeDeferredCalls: function (_0x102c5e) {
      for (var _0x9a4835 = 0; _0x9a4835 < _0x20a8ee["deferredCalls"]["length"]; ++_0x9a4835) {
        _0x20a8ee["deferredCalls"][_0x9a4835]["targetFunction"] == _0x102c5e && (_0x20a8ee["deferredCalls"]["splice"](_0x9a4835, 1), --_0x9a4835);
      }
    }, canPerformEventHandlerRequests: function () {
      return _0x20a8ee["inEventHandler"] && _0x20a8ee["currentEventHandler"]["allowsDeferredCalls"];
    }, runDeferredCalls: function () {
      if (!_0x20a8ee["canPerformEventHandlerRequests"]()) return;
      for (var _0x29b03e = 0; _0x29b03e < _0x20a8ee["deferredCalls"]["length"]; ++_0x29b03e) {
        var _0x24c962 = _0x20a8ee["deferredCalls"][_0x29b03e];
        _0x20a8ee["deferredCalls"]["splice"](_0x29b03e, 1), --_0x29b03e, _0x24c962["targetFunction"]["apply"](null, _0x24c962["argsList"]);
      }
    }, eventHandlers: [], removeAllHandlersOnTarget: function (_0x2794bb, _0x566bb5) {
      for (var _0x309f67 = 0; _0x309f67 < _0x20a8ee["eventHandlers"]["length"]; ++_0x309f67) {
        _0x20a8ee["eventHandlers"][_0x309f67]["target"] == _0x2794bb && (!_0x566bb5 || _0x566bb5 == _0x20a8ee["eventHandlers"][_0x309f67]["eventTypeString"]) && _0x20a8ee["_removeHandler"](_0x309f67--);
      }
    }, _removeHandler: function (_0x18fb72) {
      var _0x540f62 = _0x20a8ee["eventHandlers"][_0x18fb72];
      _0x540f62["target"]["removeEventListener"](_0x540f62["eventTypeString"], _0x540f62["eventListenerFunc"], _0x540f62["useCapture"]), _0x20a8ee["eventHandlers"]["splice"](_0x18fb72, 1);
    }, registerOrRemoveHandler: function (_0x4441a0) {
      var _0x224dfc = function _0x8f64d0(_0x1291c8) {
        ++_0x20a8ee["inEventHandler"], _0x20a8ee["currentEventHandler"] = _0x4441a0, _0x20a8ee["runDeferredCalls"](), _0x4441a0["handlerFunc"](_0x1291c8), _0x20a8ee["runDeferredCalls"](), --_0x20a8ee["inEventHandler"];
      };
      if (_0x4441a0["callbackfunc"]) _0x4441a0["eventListenerFunc"] = _0x224dfc, _0x4441a0["target"]["addEventListener"](_0x4441a0["eventTypeString"], _0x224dfc, _0x4441a0["useCapture"]), _0x20a8ee["eventHandlers"]["push"](_0x4441a0), _0x20a8ee["registerRemoveEventListeners"](); else for (var _0x4223c0 = 0; _0x4223c0 < _0x20a8ee["eventHandlers"]["length"]; ++_0x4223c0) {
        _0x20a8ee["eventHandlers"][_0x4223c0]["target"] == _0x4441a0["target"] && _0x20a8ee["eventHandlers"][_0x4223c0]["eventTypeString"] == _0x4441a0["eventTypeString"] && _0x20a8ee["_removeHandler"](_0x4223c0--);
      }
    }, getNodeNameForTarget: function (_0xe7730) {
      if (!_0xe7730) return "";
      if (_0xe7730 == window) return "#window";
      if (_0xe7730 == screen) return "#screen";
      return _0xe7730 && _0xe7730["nodeName"] ? _0xe7730["nodeName"] : "";
    }, fullscreenEnabled: function () {
      return document["fullscreenEnabled"] || document["webkitFullscreenEnabled"];
    }}, _0x5002e4 = {};
    function _0x213754(_0x71cbf9) {
      return _0x71cbf9 > 2 ? _0x18a291(_0x71cbf9) : _0x71cbf9;
    }
    var _0xcdc22a = [0, typeof document != "undefined" ? document : 0, typeof window != "undefined" ? window : 0];
    function _0x184189(_0x5220c0) {
      _0x5220c0 = _0x213754(_0x5220c0);
      var _0x402892 = _0xcdc22a[_0x5220c0] || (typeof document != "undefined" ? document["querySelector"](_0x5220c0) : undefined);
      return _0x402892;
    }
    function _0x1cd640(_0x423ed7) {
      return _0x184189(_0x423ed7);
    }
    function _0x2baec1(_0x36d6da, _0xcff169, _0x32af7a) {
      var _0x6e2802 = _0x1cd640(_0x36d6da);
      if (!_0x6e2802) return -4;
      _0x16bc78[_0xcff169 >> 2] = _0x6e2802["width"], _0x16bc78[_0x32af7a >> 2] = _0x6e2802["height"];
    }
    function _0x227dd5(_0x3ce082) {
      return _0x44f6c9(function () {
        var _0x3de9d5 = _0x414ed4(8), _0x3fb276 = _0x3de9d5 + 4, _0x49261e = _0x414ed4(_0x3ce082["id"]["length"] + 1);
        _0x346537(_0x3ce082["id"], _0x49261e, _0x3ce082["id"]["length"] + 1);
        var _0x3030e1 = _0x2baec1(_0x49261e, _0x3de9d5, _0x3fb276), _0x5af66c = [_0x16bc78[_0x3de9d5 >> 2], _0x16bc78[_0x3fb276 >> 2]];
        return _0x5af66c;
      });
    }
    function _0x4e3683(_0x52758f, _0x28e004, _0x4b63c4) {
      var _0x5ee1d0 = _0x1cd640(_0x52758f);
      if (!_0x5ee1d0) return -4;
      return _0x5ee1d0["width"] = _0x28e004, _0x5ee1d0["height"] = _0x4b63c4, 0;
    }
    function _0x22bb15(_0x4703be, _0x55dd42, _0x25a11c) {
      !_0x4703be["controlTransferredOffscreen"] ? (_0x4703be["width"] = _0x55dd42, _0x4703be["height"] = _0x25a11c) : _0x44f6c9(function () {
        var _0x48c1f1 = _0x414ed4(_0x4703be["id"]["length"] + 1);
        _0x346537(_0x4703be["id"], _0x48c1f1, _0x4703be["id"]["length"] + 1), _0x4e3683(_0x48c1f1, _0x55dd42, _0x25a11c);
      });
    }
    function _0x408d7d(_0x1a4aeb) {
      var _0x295f9f = _0x227dd5(_0x1a4aeb), _0x160785 = _0x295f9f[0], _0x1e0b8f = _0x295f9f[1], _0x36ff5d = _0x1a4aeb["style"]["width"], _0x385ea2 = _0x1a4aeb["style"]["height"], _0x292418 = _0x1a4aeb["style"]["backgroundColor"], _0x4a6125 = document["body"]["style"]["backgroundColor"], _0xbfb1ba = _0x1a4aeb["style"]["paddingLeft"], _0x20fb75 = _0x1a4aeb["style"]["paddingRight"], _0x56944e = _0x1a4aeb["style"]["paddingTop"], _0x5dab0b = _0x1a4aeb["style"]["paddingBottom"], _0x2b137e = _0x1a4aeb["style"]["marginLeft"], _0x3f0693 = _0x1a4aeb["style"]["marginRight"], _0x53a667 = _0x1a4aeb["style"]["marginTop"], _0x430d8a = _0x1a4aeb["style"]["marginBottom"], _0x57ec56 = document["body"]["style"]["margin"], _0x4da787 = document["documentElement"]["style"]["overflow"], _0x1d2360 = document["body"]["scroll"], _0x5aa49f = _0x1a4aeb["style"]["imageRendering"];
      function _0x20f0d7() {
        var _0x4d2b85 = document["fullscreenElement"] || document["webkitFullscreenElement"] || document["msFullscreenElement"];
        if (!_0x4d2b85) {
          document["removeEventListener"]("fullscreenchange", _0x20f0d7), document["removeEventListener"]("webkitfullscreenchange", _0x20f0d7), _0x22bb15(_0x1a4aeb, _0x160785, _0x1e0b8f), _0x1a4aeb["style"]["width"] = _0x36ff5d, _0x1a4aeb["style"]["height"] = _0x385ea2, _0x1a4aeb["style"]["backgroundColor"] = _0x292418;
          if (!_0x4a6125) document["body"]["style"]["backgroundColor"] = "white";
          document["body"]["style"]["backgroundColor"] = _0x4a6125, _0x1a4aeb["style"]["paddingLeft"] = _0xbfb1ba, _0x1a4aeb["style"]["paddingRight"] = _0x20fb75, _0x1a4aeb["style"]["paddingTop"] = _0x56944e, _0x1a4aeb["style"]["paddingBottom"] = _0x5dab0b, _0x1a4aeb["style"]["marginLeft"] = _0x2b137e, _0x1a4aeb["style"]["marginRight"] = _0x3f0693, _0x1a4aeb["style"]["marginTop"] = _0x53a667, _0x1a4aeb["style"]["marginBottom"] = _0x430d8a, document["body"]["style"]["margin"] = _0x57ec56, document["documentElement"]["style"]["overflow"] = _0x4da787, document["body"]["scroll"] = _0x1d2360, _0x1a4aeb["style"]["imageRendering"] = _0x5aa49f;
          if (_0x1a4aeb["GLctxObject"]) _0x1a4aeb["GLctxObject"]["GLctx"]["viewport"](0, 0, _0x160785, _0x1e0b8f);
          _0x5002e4["canvasResizedCallback"] && function (_0x472b8f, _0x130740, _0x30d908) {
            return _0x487ab3["apply"](null, [_0x5002e4["canvasResizedCallback"], _0x472b8f, _0x130740, _0x30d908]);
          }(37, 0, _0x5002e4["canvasResizedCallbackUserData"]);
        }
      }
      return document["addEventListener"]("fullscreenchange", _0x20f0d7), document["addEventListener"]("webkitfullscreenchange", _0x20f0d7), _0x20f0d7;
    }
    function _0x48e385(_0x4d7b99, _0x5cefd2, _0x2a3968) {
      _0x4d7b99["style"]["paddingLeft"] = _0x4d7b99["style"]["paddingRight"] = _0x2a3968 + "px", _0x4d7b99["style"]["paddingTop"] = _0x4d7b99["style"]["paddingBottom"] = _0x5cefd2 + "px";
    }
    function _0x1161c1(_0x494732) {
      return _0xcdc22a["indexOf"](_0x494732) < 0 ? _0x494732["getBoundingClientRect"]() : {left: 0, top: 0};
    }
    function _0x4d720c(_0x37d62c, _0x4f9fff) {
      var _0x42c586 = _0x408d7d(_0x37d62c), _0x3c022e = _0x4f9fff["softFullscreen"] ? innerWidth : screen["width"], _0x57a46b = _0x4f9fff["softFullscreen"] ? innerHeight : screen["height"], _0x5b1f79 = _0x1161c1(_0x37d62c), _0x5ca40a = _0x5b1f79["width"], _0x319fe7 = _0x5b1f79["height"], _0x3c5bc0 = _0x227dd5(_0x37d62c), _0x2f74e5 = _0x3c5bc0[0], _0x3f62dd = _0x3c5bc0[1];
      if (_0x4f9fff["scaleMode"] == 3) _0x48e385(_0x37d62c, (_0x57a46b - _0x319fe7) / 2, (_0x3c022e - _0x5ca40a) / 2), _0x3c022e = _0x5ca40a, _0x57a46b = _0x319fe7; else {
        if (_0x4f9fff["scaleMode"] == 2) {
          if (_0x3c022e * _0x3f62dd < _0x2f74e5 * _0x57a46b) {
            var _0x3a5eff = _0x3f62dd * _0x3c022e / _0x2f74e5;
            _0x48e385(_0x37d62c, (_0x57a46b - _0x3a5eff) / 2, 0), _0x57a46b = _0x3a5eff;
          } else {
            var _0x681fac = _0x2f74e5 * _0x57a46b / _0x3f62dd;
            _0x48e385(_0x37d62c, 0, (_0x3c022e - _0x681fac) / 2), _0x3c022e = _0x681fac;
          }
        }
      }
      if (!_0x37d62c["style"]["backgroundColor"]) _0x37d62c["style"]["backgroundColor"] = "black";
      if (!document["body"]["style"]["backgroundColor"]) document["body"]["style"]["backgroundColor"] = "black";
      _0x37d62c["style"]["width"] = _0x3c022e + "px", _0x37d62c["style"]["height"] = _0x57a46b + "px";
      _0x4f9fff["filteringMode"] == 1 && (_0x37d62c["style"]["imageRendering"] = "optimizeSpeed", _0x37d62c["style"]["imageRendering"] = "-moz-crisp-edges", _0x37d62c["style"]["imageRendering"] = "-o-crisp-edges", _0x37d62c["style"]["imageRendering"] = "-webkit-optimize-contrast", _0x37d62c["style"]["imageRendering"] = "optimize-contrast", _0x37d62c["style"]["imageRendering"] = "crisp-edges", _0x37d62c["style"]["imageRendering"] = "pixelated");
      var _0x20fcba = _0x4f9fff["canvasResolutionScaleMode"] == 2 ? devicePixelRatio : 1;
      if (_0x4f9fff["canvasResolutionScaleMode"] != 0) {
        var _0x369a7a = _0x3c022e * _0x20fcba | 0, _0x290d60 = _0x57a46b * _0x20fcba | 0;
        _0x22bb15(_0x37d62c, _0x369a7a, _0x290d60);
        if (_0x37d62c["GLctxObject"]) _0x37d62c["GLctxObject"]["GLctx"]["viewport"](0, 0, _0x369a7a, _0x290d60);
      }
      return _0x42c586;
    }
    function _0x447c2e(_0xfa9399, _0x470326) {
      (_0x470326["scaleMode"] != 0 || _0x470326["canvasResolutionScaleMode"] != 0) && _0x4d720c(_0xfa9399, _0x470326);
      if (_0xfa9399["requestFullscreen"]) _0xfa9399["requestFullscreen"](); else {
        if (_0xfa9399["webkitRequestFullscreen"]) _0xfa9399["webkitRequestFullscreen"](Element["ALLOW_KEYBOARD_INPUT"]); else return _0x20a8ee["fullscreenEnabled"]() ? -3 : -1;
      }
      return _0x5002e4 = _0x470326, _0x470326["canvasResizedCallback"] && function (_0x302986, _0x560aba, _0x3f6bf1) {
        return _0x487ab3["apply"](null, [_0x470326["canvasResizedCallback"], _0x302986, _0x560aba, _0x3f6bf1]);
      }(37, 0, _0x470326["canvasResizedCallbackUserData"]), 0;
    }
    function _0xe86788() {
      if (!_0x20a8ee["fullscreenEnabled"]()) return -1;
      _0x20a8ee["removeDeferredCalls"](_0x447c2e);
      var _0x22c284 = _0xcdc22a[1];
      if (_0x22c284["exitFullscreen"]) _0x22c284["fullscreenElement"] && _0x22c284["exitFullscreen"](); else {
        if (_0x22c284["webkitExitFullscreen"]) _0x22c284["webkitFullscreenElement"] && _0x22c284["webkitExitFullscreen"](); else return -1;
      }
      return 0;
    }
    function _0x53d44a(_0x428e0d) {
      if (_0x428e0d["requestPointerLock"]) _0x428e0d["requestPointerLock"](); else {
        if (_0x428e0d["msRequestPointerLock"]) _0x428e0d["msRequestPointerLock"](); else return document["body"]["requestPointerLock"] || document["body"]["msRequestPointerLock"] ? -3 : -1;
      }
      return 0;
    }
    function _0x5edfd5() {
      _0x20a8ee["removeDeferredCalls"](_0x53d44a);
      if (document["exitPointerLock"]) document["exitPointerLock"](); else {
        if (document["msExitPointerLock"]) document["msExitPointerLock"](); else return -1;
      }
      return 0;
    }
    function _0x3940be(_0x194b14) {
      var _0x1603d6 = document["fullscreenElement"] || document["mozFullScreenElement"] || document["webkitFullscreenElement"] || document["msFullscreenElement"], _0x1006af = !!_0x1603d6;
      _0x16bc78[_0x194b14 >> 2] = _0x1006af, _0x16bc78[_0x194b14 + 4 >> 2] = _0x20a8ee["fullscreenEnabled"]();
      var _0x2caa60 = _0x1006af ? _0x1603d6 : _0x20a8ee["previousFullscreenElement"], _0x2dfe9f = _0x20a8ee["getNodeNameForTarget"](_0x2caa60), _0x1d9736 = _0x2caa60 && _0x2caa60["id"] ? _0x2caa60["id"] : "";
      _0x346537(_0x2dfe9f, _0x194b14 + 8, 128), _0x346537(_0x1d9736, _0x194b14 + 136, 128), _0x16bc78[_0x194b14 + 264 >> 2] = _0x2caa60 ? _0x2caa60["clientWidth"] : 0, _0x16bc78[_0x194b14 + 268 >> 2] = _0x2caa60 ? _0x2caa60["clientHeight"] : 0, _0x16bc78[_0x194b14 + 272 >> 2] = screen["width"], _0x16bc78[_0x194b14 + 276 >> 2] = screen["height"], _0x1006af && (_0x20a8ee["previousFullscreenElement"] = _0x1603d6);
    }
    function _0x2fbcf1(_0x4a21de) {
      if (!_0x20a8ee["fullscreenEnabled"]()) return -1;
      return _0x3940be(_0x4a21de), 0;
    }
    function _0x44ef6f(_0xce66d7, _0x549771) {
      _0x18aa05[_0xce66d7 >> 3] = _0x549771["timestamp"];
      for (var _0x1f699c = 0; _0x1f699c < _0x549771["axes"]["length"]; ++_0x1f699c) {
        _0x18aa05[_0xce66d7 + _0x1f699c * 8 + 16 >> 3] = _0x549771["axes"][_0x1f699c];
      }
      for (var _0x1f699c = 0; _0x1f699c < _0x549771["buttons"]["length"]; ++_0x1f699c) {
        typeof _0x549771["buttons"][_0x1f699c] == "object" ? _0x18aa05[_0xce66d7 + _0x1f699c * 8 + 528 >> 3] = _0x549771["buttons"][_0x1f699c]["value"] : _0x18aa05[_0xce66d7 + _0x1f699c * 8 + 528 >> 3] = _0x549771["buttons"][_0x1f699c];
      }
      for (var _0x1f699c = 0; _0x1f699c < _0x549771["buttons"]["length"]; ++_0x1f699c) {
        typeof _0x549771["buttons"][_0x1f699c] == "object" ? _0x16bc78[_0xce66d7 + _0x1f699c * 4 + 1040 >> 2] = _0x549771["buttons"][_0x1f699c]["pressed"] : _0x16bc78[_0xce66d7 + _0x1f699c * 4 + 1040 >> 2] = _0x549771["buttons"][_0x1f699c] == 1;
      }
      _0x16bc78[_0xce66d7 + 1296 >> 2] = _0x549771["connected"], _0x16bc78[_0xce66d7 + 1300 >> 2] = _0x549771["index"], _0x16bc78[_0xce66d7 + 8 >> 2] = _0x549771["axes"]["length"], _0x16bc78[_0xce66d7 + 12 >> 2] = _0x549771["buttons"]["length"], _0x346537(_0x549771["id"], _0xce66d7 + 1304, 64), _0x346537(_0x549771["mapping"], _0xce66d7 + 1368, 64);
    }
    function _0x16f20c(_0x4f95cd, _0x2bcfca) {
      if (_0x4f95cd < 0 || _0x4f95cd >= _0x20a8ee["lastGamepadState"]["length"]) return -5;
      if (!_0x20a8ee["lastGamepadState"][_0x4f95cd]) return -7;
      return _0x44ef6f(_0x2bcfca, _0x20a8ee["lastGamepadState"][_0x4f95cd]), 0;
    }
    function _0x6a16c2() {
      return 2147483648;
    }
    function _0x5244b5() {
      if (_0x38154b) return 1; else return 1e3;
    }
    function _0x40458d() {
      return _0x20a8ee["lastGamepadState"]["length"];
    }
    function _0x3ed71c() {
      _0x20a8ee["removeAllEventListeners"]();
    }
    function _0x40b347(_0x4c896e) {
      return !_0x2de765["contexts"][_0x4c896e] || _0x2de765["contexts"][_0x4c896e]["GLctx"]["isContextLost"]();
    }
    function _0xadcd98(_0x2df1e8) {
      return _0x2df1e8 < 0 || _0x2df1e8 === 0 && 1 / _0x2df1e8 === -Infinity;
    }
    function _0xbc5eb(_0x201f79, _0xf4fd2d) {
      return (_0x201f79 >>> 0) + _0xf4fd2d * 4294967296;
    }
    function _0x3de1be(_0xb0f7b8, _0x5e50e4) {
      return (_0xb0f7b8 >>> 0) + (_0x5e50e4 >>> 0) * 4294967296;
    }
    function _0x17eb77(_0x55195e, _0x3a3baa) {
      if (_0x55195e <= 0) return _0x55195e;
      var _0x373fc9 = _0x3a3baa <= 32 ? Math["abs"](1 << _0x3a3baa - 1) : Math["pow"](2, _0x3a3baa - 1);
      return _0x55195e >= _0x373fc9 && (_0x3a3baa <= 32 || _0x55195e > _0x373fc9) && (_0x55195e = -2 * _0x373fc9 + _0x55195e), _0x55195e;
    }
    function _0x4bb36d(_0x498c71, _0x391ee6) {
      if (_0x498c71 >= 0) return _0x498c71;
      return _0x391ee6 <= 32 ? 2 * Math["abs"](1 << _0x391ee6 - 1) + _0x498c71 : Math["pow"](2, _0x391ee6) + _0x498c71;
    }
    function _0x32609c(_0x59e6fc, _0x3715fb) {
      var _0x163427 = _0x59e6fc, _0x51322b = _0x3715fb;
      function _0x47a419(_0x4ee713, _0x19847b) {
        if (_0x19847b === "double" || _0x19847b === "i64") _0x4ee713 & 7 && (_0x4ee713 += 4); else {}
        return _0x4ee713;
      }
      function _0x2c2732(_0x3000d6) {
        var _0x2e0567;
        _0x51322b = _0x47a419(_0x51322b, _0x3000d6);
        if (_0x3000d6 === "double") _0x2e0567 = Number(_0x18aa05[_0x51322b >> 3]), _0x51322b += 8; else _0x3000d6 == "i64" ? (_0x2e0567 = [_0x16bc78[_0x51322b >> 2], _0x16bc78[_0x51322b + 4 >> 2]], _0x51322b += 8) : (_0x3000d6 = "i32", _0x2e0567 = _0x16bc78[_0x51322b >> 2], _0x51322b += 4);
        return _0x2e0567;
      }
      var _0x4116f4 = [], _0x14f8dc, _0x8b3223, _0x189b16;
      while (1) {
        var _0x20b389 = _0x163427;
        _0x14f8dc = _0x107f71[_0x163427 >> 0];
        if (_0x14f8dc === 0) break;
        _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
        if (_0x14f8dc == 37) {
          var _0x59dadb = ![], _0x515542 = ![], _0x57efaf = ![], _0x57795e = ![], _0x4e83f1 = ![];
          _0x22deb7: while (1) {
            switch (_0x8b3223) {
              case 43:
                _0x59dadb = !![];
                break;
              case 45:
                _0x515542 = !![];
                break;
              case 35:
                _0x57efaf = !![];
                break;
              case 48:
                if (_0x57795e) break _0x22deb7; else {
                  _0x57795e = !![];
                  break;
                }
              case 32:
                _0x4e83f1 = !![];
                break;
              default:
                break _0x22deb7;
            }
            _0x163427++, _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
          }
          var _0x266ff2 = 0;
          if (_0x8b3223 == 42) _0x266ff2 = _0x2c2732("i32"), _0x163427++, _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0]; else while (_0x8b3223 >= 48 && _0x8b3223 <= 57) {
            _0x266ff2 = _0x266ff2 * 10 + (_0x8b3223 - 48), _0x163427++, _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
          }
          var _0x40f2db = ![], _0x5714e1 = -1;
          if (_0x8b3223 == 46) {
            _0x5714e1 = 0, _0x40f2db = !![], _0x163427++, _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
            if (_0x8b3223 == 42) _0x5714e1 = _0x2c2732("i32"), _0x163427++; else while (1) {
              var _0x3f9d60 = _0x107f71[_0x163427 + 1 >> 0];
              if (_0x3f9d60 < 48 || _0x3f9d60 > 57) break;
              _0x5714e1 = _0x5714e1 * 10 + (_0x3f9d60 - 48), _0x163427++;
            }
            _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
          }
          _0x5714e1 < 0 && (_0x5714e1 = 6, _0x40f2db = ![]);
          var _0x344068;
          switch (String["fromCharCode"](_0x8b3223)) {
            case "h":
              var _0x4affa2 = _0x107f71[_0x163427 + 2 >> 0];
              _0x4affa2 == 104 ? (_0x163427++, _0x344068 = 1) : _0x344068 = 2;
              break;
            case "l":
              var _0x4affa2 = _0x107f71[_0x163427 + 2 >> 0];
              _0x4affa2 == 108 ? (_0x163427++, _0x344068 = 8) : _0x344068 = 4;
              break;
            case "L":
            case "q":
            case "j":
              _0x344068 = 8;
              break;
            case "z":
            case "t":
            case "I":
              _0x344068 = 4;
              break;
            default:
              _0x344068 = null;
          }
          if (_0x344068) _0x163427++;
          _0x8b3223 = _0x107f71[_0x163427 + 1 >> 0];
          switch (String["fromCharCode"](_0x8b3223)) {
            case "d":
            case "i":
            case "u":
            case "o":
            case "x":
            case "X":
            case "p":
              {
                var _0x586ed4 = _0x8b3223 == 100 || _0x8b3223 == 105;
                _0x344068 = _0x344068 || 4, _0x189b16 = _0x2c2732("i" + _0x344068 * 8);
                var _0x412da1;
                _0x344068 == 8 && (_0x189b16 = _0x8b3223 == 117 ? _0x3de1be(_0x189b16[0], _0x189b16[1]) : _0xbc5eb(_0x189b16[0], _0x189b16[1]));
                if (_0x344068 <= 4) {
                  var _0x1d7727 = Math["pow"](256, _0x344068) - 1;
                  _0x189b16 = (_0x586ed4 ? _0x17eb77 : _0x4bb36d)(_0x189b16 & _0x1d7727, _0x344068 * 8);
                }
                var _0x26626c = Math["abs"](_0x189b16), _0x340d5f = "";
                if (_0x8b3223 == 100 || _0x8b3223 == 105) _0x412da1 = _0x17eb77(_0x189b16, 8 * _0x344068)["toString"](10); else {
                  if (_0x8b3223 == 117) _0x412da1 = _0x4bb36d(_0x189b16, 8 * _0x344068)["toString"](10), _0x189b16 = Math["abs"](_0x189b16); else {
                    if (_0x8b3223 == 111) _0x412da1 = (_0x57efaf ? "0" : "") + _0x26626c["toString"](8); else {
                      if (_0x8b3223 == 120 || _0x8b3223 == 88) {
                        _0x340d5f = _0x57efaf && _0x189b16 != 0 ? "0x" : "";
                        if (_0x189b16 < 0) {
                          _0x189b16 = -_0x189b16, _0x412da1 = (_0x26626c - 1)["toString"](16);
                          var _0x30be9e = [];
                          for (var _0x20d7ec = 0; _0x20d7ec < _0x412da1["length"]; _0x20d7ec++) {
                            _0x30be9e["push"]((15 - parseInt(_0x412da1[_0x20d7ec], 16))["toString"](16));
                          }
                          _0x412da1 = _0x30be9e["join"]("");
                          while (_0x412da1["length"] < _0x344068 * 2) _0x412da1 = "f" + _0x412da1;
                        } else _0x412da1 = _0x26626c["toString"](16);
                        _0x8b3223 == 88 && (_0x340d5f = _0x340d5f["toUpperCase"](), _0x412da1 = _0x412da1["toUpperCase"]());
                      } else _0x8b3223 == 112 && (_0x26626c === 0 ? _0x412da1 = "(nil)" : (_0x340d5f = "0x", _0x412da1 = _0x26626c["toString"](16)));
                    }
                  }
                }
                if (_0x40f2db) while (_0x412da1["length"] < _0x5714e1) {
                  _0x412da1 = "0" + _0x412da1;
                }
                if (_0x189b16 >= 0) {
                  if (_0x59dadb) _0x340d5f = "+" + _0x340d5f; else _0x4e83f1 && (_0x340d5f = " " + _0x340d5f);
                }
                _0x412da1["charAt"](0) == "-" && (_0x340d5f = "-" + _0x340d5f, _0x412da1 = _0x412da1["substr"](1));
                while (_0x340d5f["length"] + _0x412da1["length"] < _0x266ff2) {
                  _0x515542 ? _0x412da1 += " " : _0x57795e ? _0x412da1 = "0" + _0x412da1 : _0x340d5f = " " + _0x340d5f;
                }
                _0x412da1 = _0x340d5f + _0x412da1, _0x412da1["split"]("")["forEach"](function (_0x597946) {
                  _0x4116f4["push"](_0x597946["charCodeAt"](0));
                });
                break;
              }
            case "f":
            case "F":
            case "e":
            case "E":
            case "g":
            case "G":
              {
                _0x189b16 = _0x2c2732("double");
                var _0x412da1;
                if (isNaN(_0x189b16)) _0x412da1 = "nan", _0x57795e = ![]; else {
                  if (!isFinite(_0x189b16)) _0x412da1 = (_0x189b16 < 0 ? "-" : "") + "inf", _0x57795e = ![]; else {
                    var _0x5cc435 = ![], _0x1cb30c = Math["min"](_0x5714e1, 20);
                    if (_0x8b3223 == 103 || _0x8b3223 == 71) {
                      _0x5cc435 = !![], _0x5714e1 = _0x5714e1 || 1;
                      var _0x234589 = parseInt(_0x189b16["toExponential"](_0x1cb30c)["split"]("e")[1], 10);
                      _0x5714e1 > _0x234589 && _0x234589 >= -4 ? (_0x8b3223 = (_0x8b3223 == 103 ? "f" : "F")["charCodeAt"](0), _0x5714e1 -= _0x234589 + 1) : (_0x8b3223 = (_0x8b3223 == 103 ? "e" : "E")["charCodeAt"](0), _0x5714e1--), _0x1cb30c = Math["min"](_0x5714e1, 20);
                    }
                    if (_0x8b3223 == 101 || _0x8b3223 == 69) _0x412da1 = _0x189b16["toExponential"](_0x1cb30c), /[eE][-+]\d$/["test"](_0x412da1) && (_0x412da1 = _0x412da1["slice"](0, -1) + "0" + _0x412da1["slice"](-1)); else (_0x8b3223 == 102 || _0x8b3223 == 70) && (_0x412da1 = _0x189b16["toFixed"](_0x1cb30c), _0x189b16 === 0 && _0xadcd98(_0x189b16) && (_0x412da1 = "-" + _0x412da1));
                    var _0xc89a05 = _0x412da1["split"]("e");
                    if (_0x5cc435 && !_0x57efaf) while (_0xc89a05[0]["length"] > 1 && _0xc89a05[0]["includes"](".") && (_0xc89a05[0]["slice"](-1) == "0" || _0xc89a05[0]["slice"](-1) == ".")) {
                      _0xc89a05[0] = _0xc89a05[0]["slice"](0, -1);
                    } else {
                      if (_0x57efaf && _0x412da1["indexOf"](".") == -1) _0xc89a05[0] += ".";
                      while (_0x5714e1 > _0x1cb30c++) _0xc89a05[0] += "0";
                    }
                    _0x412da1 = _0xc89a05[0] + (_0xc89a05["length"] > 1 ? "e" + _0xc89a05[1] : "");
                    if (_0x8b3223 == 69) _0x412da1 = _0x412da1["toUpperCase"]();
                    if (_0x189b16 >= 0) {
                      if (_0x59dadb) _0x412da1 = "+" + _0x412da1; else _0x4e83f1 && (_0x412da1 = " " + _0x412da1);
                    }
                  }
                }
                while (_0x412da1["length"] < _0x266ff2) {
                  _0x515542 ? _0x412da1 += " " : _0x57795e && (_0x412da1[0] == "-" || _0x412da1[0] == "+") ? _0x412da1 = _0x412da1[0] + "0" + _0x412da1["slice"](1) : _0x412da1 = (_0x57795e ? "0" : " ") + _0x412da1;
                }
                if (_0x8b3223 < 97) _0x412da1 = _0x412da1["toUpperCase"]();
                _0x412da1["split"]("")["forEach"](function (_0x5749cf) {
                  _0x4116f4["push"](_0x5749cf["charCodeAt"](0));
                });
                break;
              }
            case "s":
              {
                var _0x1e2deb = _0x2c2732("i8*"), _0x2414ca = _0x1e2deb ? _0x164582(_0x1e2deb) : "(null)"["length"];
                if (_0x40f2db) _0x2414ca = Math["min"](_0x2414ca, _0x5714e1);
                if (!_0x515542) while (_0x2414ca < _0x266ff2--) {
                  _0x4116f4["push"](32);
                }
                if (_0x1e2deb) for (var _0x20d7ec = 0; _0x20d7ec < _0x2414ca; _0x20d7ec++) {
                  _0x4116f4["push"](_0x3106f7[_0x1e2deb++ >> 0]);
                } else _0x4116f4 = _0x4116f4["concat"](_0x9911f7("(null)"["substr"](0, _0x2414ca), !![]));
                if (_0x515542) while (_0x2414ca < _0x266ff2--) {
                  _0x4116f4["push"](32);
                }
                break;
              }
            case "c":
              {
                if (_0x515542) _0x4116f4["push"](_0x2c2732("i8"));
                while (--_0x266ff2 > 0) {
                  _0x4116f4["push"](32);
                }
                if (!_0x515542) _0x4116f4["push"](_0x2c2732("i8"));
                break;
              }
            case "n":
              {
                var _0x3af9e3 = _0x2c2732("i32*");
                _0x16bc78[_0x3af9e3 >> 2] = _0x4116f4["length"];
                break;
              }
            case "%":
              {
                _0x4116f4["push"](_0x14f8dc);
                break;
              }
            default:
              {
                for (var _0x20d7ec = _0x20b389; _0x20d7ec < _0x163427 + 2; _0x20d7ec++) {
                  _0x4116f4["push"](_0x107f71[_0x20d7ec >> 0]);
                }
              }
          }
          _0x163427 += 2;
        } else _0x4116f4["push"](_0x14f8dc), _0x163427 += 1;
      }
      return _0x4116f4;
    }
    function _0x473e30(_0x55e342) {
      if (!_0x55e342 || !_0x55e342["callee"] || !_0x55e342["callee"]["name"]) return [null, "", ""];
      var _0x5bfd85 = _0x55e342["callee"]["toString"](), _0x139834 = _0x55e342["callee"]["name"], _0x4a12e6 = "(", _0x38b5b7 = !![];
      for (var _0x3a66f9 in _0x55e342) {
        var _0xe343fb = _0x55e342[_0x3a66f9];
        !_0x38b5b7 && (_0x4a12e6 += ", "), _0x38b5b7 = ![], typeof _0xe343fb == "number" || typeof _0xe343fb == "string" ? _0x4a12e6 += _0xe343fb : _0x4a12e6 += "(" + typeof _0xe343fb + ")";
      }
      _0x4a12e6 += ")";
      var _0x39a77c = _0x55e342["callee"]["caller"];
      _0x55e342 = _0x39a77c ? _0x39a77c["arguments"] : [];
      if (_0x38b5b7) _0x4a12e6 = "";
      return [_0x55e342, _0x139834, _0x4a12e6];
    }
    function _0x3dc8ea(_0x2f07dd) {
      var _0x333b3c = _0x2460a9(), _0x232d67 = _0x333b3c["lastIndexOf"]("_emscripten_log"), _0x2e163e = _0x333b3c["lastIndexOf"]("_emscripten_get_callstack"), _0x411186 = _0x333b3c["indexOf"]("\n", Math["max"](_0x232d67, _0x2e163e)) + 1;
      _0x333b3c = _0x333b3c["slice"](_0x411186);
      _0x2f07dd & 32 && _0xa52cdc("EM_LOG_DEMANGLE is deprecated; ignoring");
      _0x2f07dd & 8 && typeof emscripten_source_map == "undefined" && (_0xa52cdc('Source map information is not available, emscripten_log with EM_LOG_C_STACK will be ignored. Build with "--pre-js $EMSCRIPTEN/src/emscripten-source-map.min.js" linker flag to add source map loading to code.'), _0x2f07dd ^= 8, _0x2f07dd |= 16);
      var _0x2d5882 = null;
      if (_0x2f07dd & 128) {
        _0x2d5882 = _0x473e30(arguments);
        while (_0x2d5882[1]["includes"]("_emscripten_")) _0x2d5882 = _0x473e30(_0x2d5882[0]);
      }
      var _0x1fabfe = _0x333b3c["split"]("\n");
      _0x333b3c = "";
      var _0x127ae0 = new RegExp("\\s*(.*?)@(.*?):([0-9]+):([0-9]+)"), _0x2bdb18 = new RegExp("\\s*(.*?)@(.*):(.*)(:(.*))?"), _0x5a4eda = new RegExp("\\s*at (.*?) \\((.*):(.*):(.*)\\)");
      for (var _0x492920 in _0x1fabfe) {
        var _0x3b838a = _0x1fabfe[_0x492920], _0x20e5a4 = "", _0x37e95f = "", _0x2ead8e = 0, _0x1e765c = 0, _0x3031f7 = _0x5a4eda["exec"](_0x3b838a);
        if (_0x3031f7 && _0x3031f7["length"] == 5) _0x20e5a4 = _0x3031f7[1], _0x37e95f = _0x3031f7[2], _0x2ead8e = _0x3031f7[3], _0x1e765c = _0x3031f7[4]; else {
          _0x3031f7 = _0x127ae0["exec"](_0x3b838a);
          if (!_0x3031f7) _0x3031f7 = _0x2bdb18["exec"](_0x3b838a);
          if (_0x3031f7 && _0x3031f7["length"] >= 4) _0x20e5a4 = _0x3031f7[1], _0x37e95f = _0x3031f7[2], _0x2ead8e = _0x3031f7[3], _0x1e765c = _0x3031f7[4] | 0; else {
            _0x333b3c += _0x3b838a + "\n";
            continue;
          }
        }
        var _0x252868 = ![];
        if (_0x2f07dd & 8) {
          var _0x1c0eda = emscripten_source_map["originalPositionFor"]({line: _0x2ead8e, column: _0x1e765c});
          _0x252868 = _0x1c0eda && _0x1c0eda["source"], _0x252868 && (_0x2f07dd & 64 && (_0x1c0eda["source"] = _0x1c0eda["source"]["substring"](_0x1c0eda["source"]["replace"](/\\/g, "/")["lastIndexOf"]("/") + 1)), _0x333b3c += "    at " + _0x20e5a4 + " (" + _0x1c0eda["source"] + ":" + _0x1c0eda["line"] + ":" + _0x1c0eda["column"] + ")\n");
        }
        (_0x2f07dd & 16 || !_0x252868) && (_0x2f07dd & 64 && (_0x37e95f = _0x37e95f["substring"](_0x37e95f["replace"](/\\/g, "/")["lastIndexOf"]("/") + 1)), _0x333b3c += (_0x252868 ? "     = " + _0x20e5a4 : "    at " + _0x20e5a4) + " (" + _0x37e95f + ":" + _0x2ead8e + ":" + _0x1e765c + ")\n"), _0x2f07dd & 128 && _0x2d5882[0] && (_0x2d5882[1] == _0x20e5a4 && _0x2d5882[2]["length"] > 0 && (_0x333b3c = _0x333b3c["replace"](/\s+$/, ""), _0x333b3c += " with values: " + _0x2d5882[1] + _0x2d5882[2] + "\n"), _0x2d5882 = _0x473e30(_0x2d5882[0]));
      }
      return _0x333b3c = _0x333b3c["replace"](/\s+$/, ""), _0x333b3c;
    }
    function _0x9d2d0f(_0x44f4b9, _0x4f63a5) {
      _0x44f4b9 & 24 && (_0x4f63a5 = _0x4f63a5["replace"](/\s+$/, ""), _0x4f63a5 += (_0x4f63a5["length"] > 0 ? "\n" : "") + _0x3dc8ea(_0x44f4b9));
      if (_0x44f4b9 & 1) {
        if (_0x44f4b9 & 4) console["error"](_0x4f63a5); else {
          if (_0x44f4b9 & 2) console["warn"](_0x4f63a5); else {
            if (_0x44f4b9 & 512) console["info"](_0x4f63a5); else _0x44f4b9 & 256 ? console["debug"](_0x4f63a5) : console["log"](_0x4f63a5);
          }
        }
      } else _0x44f4b9 & 6 ? _0x1835dc(_0x4f63a5) : _0x36449c(_0x4f63a5);
    }
    function _0x249017(_0x5a8d80, _0x629070, _0x31320e) {
      var _0x1c599e = _0x32609c(_0x629070, _0x31320e), _0x541692 = _0x34740e(_0x1c599e, 0);
      _0x9d2d0f(_0x5a8d80, _0x541692);
    }
    function _0x253c1d(_0x3f2419, _0x4ab737, _0x192846) {
      _0x3106f7["copyWithin"](_0x3f2419, _0x4ab737, _0x4ab737 + _0x192846);
    }
    function _0x1e24b5(_0x59bead, _0x50806e) {
      if (!_0x20a8ee["fullscreenEnabled"]()) return -1;
      _0x59bead = _0x184189(_0x59bead);
      if (!_0x59bead) return -4;
      if (!_0x59bead["requestFullscreen"] && !_0x59bead["webkitRequestFullscreen"]) return -3;
      var _0x3aa72c = _0x20a8ee["canPerformEventHandlerRequests"]();
      if (!_0x3aa72c) return _0x50806e["deferUntilInEventHandler"] ? (_0x20a8ee["deferCall"](_0x447c2e, 1, [_0x59bead, _0x50806e]), 1) : -2;
      return _0x447c2e(_0x59bead, _0x50806e);
    }
    function _0x37af8e(_0x558a80, _0x2e1783) {
      var _0x2fa0d3 = {scaleMode: 0, canvasResolutionScaleMode: 0, filteringMode: 0, deferUntilInEventHandler: _0x2e1783, canvasResizedCallbackTargetThread: 2};
      return _0x1e24b5(_0x558a80, _0x2fa0d3);
    }
    function _0x1c33ad(_0x34d382, _0x4402c5) {
      _0x34d382 = _0x184189(_0x34d382);
      if (!_0x34d382) return -4;
      if (!_0x34d382["requestPointerLock"] && !_0x34d382["msRequestPointerLock"]) return -1;
      var _0x206c6f = _0x20a8ee["canPerformEventHandlerRequests"]();
      if (!_0x206c6f) return _0x4402c5 ? (_0x20a8ee["deferCall"](_0x53d44a, 2, [_0x34d382]), 1) : -2;
      return _0x53d44a(_0x34d382);
    }
    function _0x393195(_0x59aee5) {
      try {
        return _0x629ef5["grow"](_0x59aee5 - _0x5e5615["byteLength"] + 65535 >>> 16), _0x519adb(_0x629ef5["buffer"]), 1;
      } catch (_0x485fcb) {}
    }
    function _0x1849f9(_0x58d248) {
      var _0x3651a8 = _0x3106f7["length"];
      _0x58d248 = _0x58d248 >>> 0;
      var _0xf69bb9 = _0x6a16c2();
      if (_0x58d248 > _0xf69bb9) return ![];
      let _0x6d3b24 = (_0x3539ca, _0x3b3133) => _0x3539ca + (_0x3b3133 - _0x3539ca % _0x3b3133) % _0x3b3133;
      for (var _0x358453 = 1; _0x358453 <= 4; _0x358453 *= 2) {
        var _0x36556b = _0x3651a8 * (1 + 0.2 / _0x358453);
        _0x36556b = Math["min"](_0x36556b, _0x58d248 + 100663296);
        var _0x375082 = Math["min"](_0xf69bb9, _0x6d3b24(Math["max"](_0x58d248, _0x36556b), 65536)), _0x12d953 = _0x393195(_0x375082);
        if (_0x12d953) return !![];
      }
      return ![];
    }
    function _0x23cda0() {
      try {
        if (navigator["getGamepads"]) return (_0x20a8ee["lastGamepadState"] = navigator["getGamepads"]()) ? 0 : -1;
      } catch (_0x4ae216) {
        navigator["getGamepads"] = null;
      }
      return -1;
    }
    function _0x38c1d5(_0x299a7e, _0xb2a10b, _0x31e919, _0x4a04b9, _0x1fa9ac, _0x33d049, _0x2abd7f) {
      if (!_0x20a8ee["focusEvent"]) _0x20a8ee["focusEvent"] = _0x20b90f(256);
      var _0x283ba9 = function (_0x389fc3) {
        var _0x249180 = _0x389fc3 || event, _0x4e53ac = _0x20a8ee["getNodeNameForTarget"](_0x249180["target"]), _0x3d20ee = _0x249180["target"]["id"] ? _0x249180["target"]["id"] : "", _0xad97b7 = _0x20a8ee["focusEvent"];
        _0x346537(_0x4e53ac, _0xad97b7 + 0, 128), _0x346537(_0x3d20ee, _0xad97b7 + 128, 128);
        if (function (_0x4958e0, _0x3e2de7, _0x1f383f) {
          return _0x487ab3["apply"](null, [_0x4a04b9, _0x4958e0, _0x3e2de7, _0x1f383f]);
        }(_0x1fa9ac, _0xad97b7, _0xb2a10b)) _0x249180["preventDefault"]();
      }, _0x8efb86 = {target: _0x184189(_0x299a7e), eventTypeString: _0x33d049, callbackfunc: _0x4a04b9, handlerFunc: _0x283ba9, useCapture: _0x31e919};
      _0x20a8ee["registerOrRemoveHandler"](_0x8efb86);
    }
    function _0x32f520(_0x6e6a45, _0x2205cf, _0x13ccce, _0x269671, _0x79d3cd) {
      return _0x38c1d5(_0x6e6a45, _0x2205cf, _0x13ccce, _0x269671, 12, "blur", _0x79d3cd), 0;
    }
    function _0x1cc156(_0x4a241c, _0x3b8676, _0x3c0d30, _0x209406, _0x5e387a) {
      return _0x38c1d5(_0x4a241c, _0x3b8676, _0x3c0d30, _0x209406, 13, "focus", _0x5e387a), 0;
    }
    function _0x4b6724(_0xe71207, _0x11a2ba, _0x405b9d, _0x5db28d, _0x37e922, _0x52684f, _0x285bda) {
      if (!_0x20a8ee["fullscreenChangeEvent"]) _0x20a8ee["fullscreenChangeEvent"] = _0x20b90f(280);
      var _0x2986b6 = function (_0x4fba2a) {
        var _0x5964b1 = _0x4fba2a || event, _0x3828e0 = _0x20a8ee["fullscreenChangeEvent"];
        _0x3940be(_0x3828e0);
        if (function (_0x8471f5, _0x5d8594, _0x78d42) {
          return _0x487ab3["apply"](null, [_0x5db28d, _0x8471f5, _0x5d8594, _0x78d42]);
        }(_0x37e922, _0x3828e0, _0x11a2ba)) _0x5964b1["preventDefault"]();
      }, _0x2868ae = {target: _0xe71207, eventTypeString: _0x52684f, callbackfunc: _0x5db28d, handlerFunc: _0x2986b6, useCapture: _0x405b9d};
      _0x20a8ee["registerOrRemoveHandler"](_0x2868ae);
    }
    function _0x472c7e(_0x5e735f, _0x378712, _0x547a07, _0x1b2796, _0xaa8bde) {
      if (!_0x20a8ee["fullscreenEnabled"]()) return -1;
      _0x5e735f = _0x184189(_0x5e735f);
      if (!_0x5e735f) return -4;
      return _0x4b6724(_0x5e735f, _0x378712, _0x547a07, _0x1b2796, 19, "fullscreenchange", _0xaa8bde), _0x4b6724(_0x5e735f, _0x378712, _0x547a07, _0x1b2796, 19, "webkitfullscreenchange", _0xaa8bde), 0;
    }
    function _0xd8b52c(_0x2d2b9d, _0x303a11, _0x2c32a7, _0x57e4eb, _0x3224c5, _0x464894, _0x5edc55) {
      if (!_0x20a8ee["gamepadEvent"]) _0x20a8ee["gamepadEvent"] = _0x20b90f(1432);
      var _0x2758f6 = function (_0x50b243) {
        var _0x3c3f1a = _0x50b243 || event, _0x232d6a = _0x20a8ee["gamepadEvent"];
        _0x44ef6f(_0x232d6a, _0x3c3f1a["gamepad"]);
        if (function (_0x1c004b, _0x2ec992, _0x390b63) {
          return _0x487ab3["apply"](null, [_0x57e4eb, _0x1c004b, _0x2ec992, _0x390b63]);
        }(_0x3224c5, _0x232d6a, _0x303a11)) _0x3c3f1a["preventDefault"]();
      }, _0x278f3c = {target: _0x184189(_0x2d2b9d), allowsDeferredCalls: !![], eventTypeString: _0x464894, callbackfunc: _0x57e4eb, handlerFunc: _0x2758f6, useCapture: _0x2c32a7};
      _0x20a8ee["registerOrRemoveHandler"](_0x278f3c);
    }
    function _0x29feb5(_0x107483, _0x2653f2, _0x5da460, _0x58e339) {
      if (_0x23cda0()) return -1;
      return _0xd8b52c(2, _0x107483, _0x2653f2, _0x5da460, 26, "gamepadconnected", _0x58e339);
    }
    function _0x4baf6c(_0x440e81, _0x11a40f, _0x91b5f7, _0x5cb9aa) {
      if (_0x23cda0()) return -1;
      return _0xd8b52c(2, _0x440e81, _0x11a40f, _0x91b5f7, 27, "gamepaddisconnected", _0x5cb9aa);
    }
    function _0x28a240(_0x60c285, _0x3ab14d, _0x426fc7) {
      return setInterval(function () {
        _0x214b58(function () {
          (function (_0x59c1ae) {
            _0x9d0597["apply"](null, [_0x60c285, _0x59c1ae]);
          }(_0x426fc7));
        });
      }, _0x3ab14d);
    }
    function _0x7e6f49(_0x3d6e77, _0x1f03fc, _0x1996c4, _0x21961e, _0x51e7d8, _0x1bb7e0, _0x33e45e) {
      if (!_0x20a8ee["keyEvent"]) _0x20a8ee["keyEvent"] = _0x20b90f(176);
      var _0x4d8678 = function (_0x5c241d) {
        var _0x4e4934 = _0x20a8ee["keyEvent"];
        _0x18aa05[_0x4e4934 >> 3] = _0x5c241d["timeStamp"];
        var _0x214b1f = _0x4e4934 >> 2;
        _0x16bc78[_0x214b1f + 2] = _0x5c241d["location"], _0x16bc78[_0x214b1f + 3] = _0x5c241d["ctrlKey"], _0x16bc78[_0x214b1f + 4] = _0x5c241d["shiftKey"], _0x16bc78[_0x214b1f + 5] = _0x5c241d["altKey"], _0x16bc78[_0x214b1f + 6] = _0x5c241d["metaKey"], _0x16bc78[_0x214b1f + 7] = _0x5c241d["repeat"], _0x16bc78[_0x214b1f + 8] = _0x5c241d["charCode"], _0x16bc78[_0x214b1f + 9] = _0x5c241d["keyCode"], _0x16bc78[_0x214b1f + 10] = _0x5c241d["which"], _0x346537(_0x5c241d["key"] || "", _0x4e4934 + 44, 32), _0x346537(_0x5c241d["code"] || "", _0x4e4934 + 76, 32), _0x346537(_0x5c241d["char"] || "", _0x4e4934 + 108, 32), _0x346537(_0x5c241d["locale"] || "", _0x4e4934 + 140, 32);
        if (function (_0x385961, _0x5050ee, _0x29f723) {
          return _0x487ab3["apply"](null, [_0x21961e, _0x385961, _0x5050ee, _0x29f723]);
        }(_0x51e7d8, _0x4e4934, _0x1f03fc)) _0x5c241d["preventDefault"]();
      }, _0xcd7fae = {target: _0x184189(_0x3d6e77), allowsDeferredCalls: !![], eventTypeString: _0x1bb7e0, callbackfunc: _0x21961e, handlerFunc: _0x4d8678, useCapture: _0x1996c4};
      _0x20a8ee["registerOrRemoveHandler"](_0xcd7fae);
    }
    function _0x28ac39(_0x2cdbc3, _0x14e2ff, _0x3d19a2, _0x4a002a, _0xd9b1a8) {
      return _0x7e6f49(_0x2cdbc3, _0x14e2ff, _0x3d19a2, _0x4a002a, 2, "keydown", _0xd9b1a8), 0;
    }
    function _0x1e55dc(_0x4a07b8, _0x12520e, _0x5f3582, _0x2b2ccd, _0x539ede) {
      return _0x7e6f49(_0x4a07b8, _0x12520e, _0x5f3582, _0x2b2ccd, 1, "keypress", _0x539ede), 0;
    }
    function _0x3e8f91(_0xb4bf74, _0x257ca7, _0x2e897a, _0x56b260, _0x271cf1) {
      return _0x7e6f49(_0xb4bf74, _0x257ca7, _0x2e897a, _0x56b260, 3, "keyup", _0x271cf1), 0;
    }
    function _0x5d9058(_0x1a8a22, _0x2ddff6, _0x1c40e0) {
      var _0x21e23e = function () {
        _0x158716["call"](null, _0x1a8a22);
      };
      _0x264510(_0x21e23e, _0x2ddff6, _0x1c40e0);
    }
    function _0x1d9e20(_0x5acece, _0x4bf8ee, _0x330148) {
      _0x18aa05[_0x5acece >> 3] = _0x4bf8ee["timeStamp"];
      var _0x22ab80 = _0x5acece >> 2;
      _0x16bc78[_0x22ab80 + 2] = _0x4bf8ee["screenX"], _0x16bc78[_0x22ab80 + 3] = _0x4bf8ee["screenY"], _0x16bc78[_0x22ab80 + 4] = _0x4bf8ee["clientX"], _0x16bc78[_0x22ab80 + 5] = _0x4bf8ee["clientY"], _0x16bc78[_0x22ab80 + 6] = _0x4bf8ee["ctrlKey"], _0x16bc78[_0x22ab80 + 7] = _0x4bf8ee["shiftKey"], _0x16bc78[_0x22ab80 + 8] = _0x4bf8ee["altKey"], _0x16bc78[_0x22ab80 + 9] = _0x4bf8ee["metaKey"], _0x55bab2[_0x22ab80 * 2 + 20] = _0x4bf8ee["button"], _0x55bab2[_0x22ab80 * 2 + 21] = _0x4bf8ee["buttons"], _0x16bc78[_0x22ab80 + 11] = _0x4bf8ee["movementX"], _0x16bc78[_0x22ab80 + 12] = _0x4bf8ee["movementY"];
      var _0x3ca5bc = _0x1161c1(_0x330148);
      _0x16bc78[_0x22ab80 + 13] = _0x4bf8ee["clientX"] - _0x3ca5bc["left"], _0x16bc78[_0x22ab80 + 14] = _0x4bf8ee["clientY"] - _0x3ca5bc["top"];
    }
    function _0x1eb769(_0x6cfb10, _0x4102a8, _0x110d00, _0x839c72, _0x4bf4cf, _0x446cf8, _0x554239) {
      if (!_0x20a8ee["mouseEvent"]) _0x20a8ee["mouseEvent"] = _0x20b90f(72);
      _0x6cfb10 = _0x184189(_0x6cfb10);
      var _0x9a9516 = function (_0x4c8b42) {
        var _0x4fd525 = _0x4c8b42 || event;
        _0x1d9e20(_0x20a8ee["mouseEvent"], _0x4fd525, _0x6cfb10);
        if (function (_0x42c218, _0x1d5066, _0x7630e7) {
          return _0x487ab3["apply"](null, [_0x839c72, _0x42c218, _0x1d5066, _0x7630e7]);
        }(_0x4bf4cf, _0x20a8ee["mouseEvent"], _0x4102a8)) _0x4fd525["preventDefault"]();
      }, _0x3dc4ec = {target: _0x6cfb10, allowsDeferredCalls: _0x446cf8 != "mousemove" && _0x446cf8 != "mouseenter" && _0x446cf8 != "mouseleave", eventTypeString: _0x446cf8, callbackfunc: _0x839c72, handlerFunc: _0x9a9516, useCapture: _0x110d00};
      _0x20a8ee["registerOrRemoveHandler"](_0x3dc4ec);
    }
    function _0x4573ac(_0x4fb3ea, _0x46dd4d, _0x2b938c, _0x246c4e, _0x5d4dd2) {
      return _0x1eb769(_0x4fb3ea, _0x46dd4d, _0x2b938c, _0x246c4e, 5, "mousedown", _0x5d4dd2), 0;
    }
    function _0x1b00e7(_0x45a0d0, _0x1851a0, _0x107bca, _0x441b68, _0x3e6567) {
      return _0x1eb769(_0x45a0d0, _0x1851a0, _0x107bca, _0x441b68, 8, "mousemove", _0x3e6567), 0;
    }
    function _0x70b930(_0xcf45de, _0x714bc, _0xdc777a, _0x5e8c9b, _0x1bb225) {
      return _0x1eb769(_0xcf45de, _0x714bc, _0xdc777a, _0x5e8c9b, 6, "mouseup", _0x1bb225), 0;
    }
    function _0x568d51(_0x100515) {
      var _0x828653 = document["pointerLockElement"] || document["mozPointerLockElement"] || document["webkitPointerLockElement"] || document["msPointerLockElement"], _0x1ad961 = !!_0x828653;
      _0x16bc78[_0x100515 >> 2] = _0x1ad961;
      var _0x545a88 = _0x20a8ee["getNodeNameForTarget"](_0x828653), _0x4342b5 = _0x828653 && _0x828653["id"] ? _0x828653["id"] : "";
      _0x346537(_0x545a88, _0x100515 + 4, 128), _0x346537(_0x4342b5, _0x100515 + 132, 128);
    }
    function _0x26f912(_0x512168, _0xdd297a, _0x3ca266, _0x5625ce, _0x23ee23, _0x4af7a8, _0x277118) {
      if (!_0x20a8ee["pointerlockChangeEvent"]) _0x20a8ee["pointerlockChangeEvent"] = _0x20b90f(260);
      var _0x1d730a = function (_0xee95c4) {
        var _0x291b85 = _0xee95c4 || event, _0x3993cd = _0x20a8ee["pointerlockChangeEvent"];
        _0x568d51(_0x3993cd);
        if (function (_0x103663, _0x4a4d11, _0x421d9e) {
          return _0x487ab3["apply"](null, [_0x5625ce, _0x103663, _0x4a4d11, _0x421d9e]);
        }(_0x23ee23, _0x3993cd, _0xdd297a)) _0x291b85["preventDefault"]();
      }, _0x4fba3a = {target: _0x512168, eventTypeString: _0x4af7a8, callbackfunc: _0x5625ce, handlerFunc: _0x1d730a, useCapture: _0x3ca266};
      _0x20a8ee["registerOrRemoveHandler"](_0x4fba3a);
    }
    function _0x5d9d82(_0x114ab2, _0x3078fc, _0x416e08, _0x1719e5, _0xa5158a) {
      if (!document || !document["body"] || !document["body"]["requestPointerLock"] && !document["body"]["mozRequestPointerLock"] && !document["body"]["webkitRequestPointerLock"] && !document["body"]["msRequestPointerLock"]) return -1;
      _0x114ab2 = _0x184189(_0x114ab2);
      if (!_0x114ab2) return -4;
      return _0x26f912(_0x114ab2, _0x3078fc, _0x416e08, _0x1719e5, 20, "pointerlockchange", _0xa5158a), _0x26f912(_0x114ab2, _0x3078fc, _0x416e08, _0x1719e5, 20, "mozpointerlockchange", _0xa5158a), _0x26f912(_0x114ab2, _0x3078fc, _0x416e08, _0x1719e5, 20, "webkitpointerlockchange", _0xa5158a), _0x26f912(_0x114ab2, _0x3078fc, _0x416e08, _0x1719e5, 20, "mspointerlockchange", _0xa5158a), 0;
    }
    function _0x389b58(_0x279996, _0x3e2df9, _0x2b3524, _0x33ddf0, _0x562103, _0x3e0c03, _0x6bd193) {
      if (!_0x20a8ee["touchEvent"]) _0x20a8ee["touchEvent"] = _0x20b90f(1696);
      _0x279996 = _0x184189(_0x279996);
      var _0x3374b0 = function (_0xb4ea06) {
        var _0x3f525a, _0x4a494d = {}, _0x49a56d = _0xb4ea06["touches"];
        for (var _0x24fab2 = 0; _0x24fab2 < _0x49a56d["length"]; ++_0x24fab2) {
          _0x3f525a = _0x49a56d[_0x24fab2], _0x3f525a["isChanged"] = _0x3f525a["onTarget"] = 0, _0x4a494d[_0x3f525a["identifier"]] = _0x3f525a;
        }
        for (var _0x24fab2 = 0; _0x24fab2 < _0xb4ea06["changedTouches"]["length"]; ++_0x24fab2) {
          _0x3f525a = _0xb4ea06["changedTouches"][_0x24fab2], _0x3f525a["isChanged"] = 1, _0x4a494d[_0x3f525a["identifier"]] = _0x3f525a;
        }
        for (var _0x24fab2 = 0; _0x24fab2 < _0xb4ea06["targetTouches"]["length"]; ++_0x24fab2) {
          _0x4a494d[_0xb4ea06["targetTouches"][_0x24fab2]["identifier"]]["onTarget"] = 1;
        }
        var _0x389474 = _0x20a8ee["touchEvent"], _0x3f7169 = _0x389474 >> 2;
        _0x16bc78[_0x3f7169 + 3] = _0xb4ea06["ctrlKey"], _0x16bc78[_0x3f7169 + 4] = _0xb4ea06["shiftKey"], _0x16bc78[_0x3f7169 + 5] = _0xb4ea06["altKey"], _0x16bc78[_0x3f7169 + 6] = _0xb4ea06["metaKey"], _0x3f7169 += 7;
        var _0x2667cc = _0x1161c1(_0x279996), _0x15c8db = 0;
        for (var _0x24fab2 in _0x4a494d) {
          var _0x3f525a = _0x4a494d[_0x24fab2];
          _0x16bc78[_0x3f7169 + 0] = _0x3f525a["identifier"], _0x16bc78[_0x3f7169 + 1] = _0x3f525a["screenX"], _0x16bc78[_0x3f7169 + 2] = _0x3f525a["screenY"], _0x16bc78[_0x3f7169 + 3] = _0x3f525a["clientX"], _0x16bc78[_0x3f7169 + 4] = _0x3f525a["clientY"], _0x16bc78[_0x3f7169 + 5] = _0x3f525a["pageX"], _0x16bc78[_0x3f7169 + 6] = _0x3f525a["pageY"], _0x16bc78[_0x3f7169 + 7] = _0x3f525a["isChanged"], _0x16bc78[_0x3f7169 + 8] = _0x3f525a["onTarget"], _0x16bc78[_0x3f7169 + 9] = _0x3f525a["clientX"] - _0x2667cc["left"], _0x16bc78[_0x3f7169 + 10] = _0x3f525a["clientY"] - _0x2667cc["top"], _0x3f7169 += 13;
          if (++_0x15c8db > 31) break;
        }
        _0x16bc78[_0x389474 + 8 >> 2] = _0x15c8db;
        if (function (_0x2dd551, _0x2b3791, _0x36eb90) {
          return _0x487ab3["apply"](null, [_0x33ddf0, _0x2dd551, _0x2b3791, _0x36eb90]);
        }(_0x562103, _0x389474, _0x3e2df9)) _0xb4ea06["preventDefault"]();
      }, _0x4a48b9 = {target: _0x279996, allowsDeferredCalls: _0x3e0c03 == "touchstart" || _0x3e0c03 == "touchend", eventTypeString: _0x3e0c03, callbackfunc: _0x33ddf0, handlerFunc: _0x3374b0, useCapture: _0x2b3524};
      _0x20a8ee["registerOrRemoveHandler"](_0x4a48b9);
    }
    function _0x2c837b(_0x2a309b, _0x4e3168, _0x590754, _0x1b2952, _0x34f511) {
      return _0x389b58(_0x2a309b, _0x4e3168, _0x590754, _0x1b2952, 25, "touchcancel", _0x34f511), 0;
    }
    function _0x22c84b(_0x516f14, _0x2f81d4, _0x1a5abb, _0x19e741, _0x330d4c) {
      return _0x389b58(_0x516f14, _0x2f81d4, _0x1a5abb, _0x19e741, 23, "touchend", _0x330d4c), 0;
    }
    function _0x1d1c9a(_0xc9b46f, _0x308f32, _0x466fe8, _0x2d421b, _0x4e3214) {
      return _0x389b58(_0xc9b46f, _0x308f32, _0x466fe8, _0x2d421b, 24, "touchmove", _0x4e3214), 0;
    }
    function _0x7f512e(_0x1fc7bb, _0x246435, _0x540468, _0x3c1aa3, _0x10a603) {
      return _0x389b58(_0x1fc7bb, _0x246435, _0x540468, _0x3c1aa3, 22, "touchstart", _0x10a603), 0;
    }
    function _0x3f0c81(_0x3e1f41, _0x1adc06, _0x32340b, _0x55af73, _0x53ac13, _0x27174f, _0x3cf24f) {
      if (!_0x20a8ee["wheelEvent"]) _0x20a8ee["wheelEvent"] = _0x20b90f(104);
      var _0x34523e = function (_0x1b9518) {
        var _0x32ce37 = _0x1b9518 || event, _0x4aaf8a = _0x20a8ee["wheelEvent"];
        _0x1d9e20(_0x4aaf8a, _0x32ce37, _0x3e1f41), _0x18aa05[_0x4aaf8a + 72 >> 3] = _0x32ce37["deltaX"], _0x18aa05[_0x4aaf8a + 80 >> 3] = _0x32ce37["deltaY"], _0x18aa05[_0x4aaf8a + 88 >> 3] = _0x32ce37["deltaZ"], _0x16bc78[_0x4aaf8a + 96 >> 2] = _0x32ce37["deltaMode"];
        if (function (_0x3f612b, _0x40d40e, _0x14450b) {
          return _0x487ab3["apply"](null, [_0x55af73, _0x3f612b, _0x40d40e, _0x14450b]);
        }(_0x53ac13, _0x4aaf8a, _0x1adc06)) _0x32ce37["preventDefault"]();
      }, _0x1c83ff = {target: _0x3e1f41, allowsDeferredCalls: !![], eventTypeString: _0x27174f, callbackfunc: _0x55af73, handlerFunc: _0x34523e, useCapture: _0x32340b};
      _0x20a8ee["registerOrRemoveHandler"](_0x1c83ff);
    }
    function _0x1d0ee9(_0x212e63, _0x5f105e, _0x199405, _0x293988, _0x20fe3d) {
      return _0x212e63 = _0x184189(_0x212e63), typeof _0x212e63["onwheel"] != "undefined" ? (_0x3f0c81(_0x212e63, _0x5f105e, _0x199405, _0x293988, 9, "wheel", _0x20fe3d), 0) : -1;
    }
    function _0x3bc48a(_0x323f42) {
      var _0x4821fc = _0x323f42["getExtension"]("ANGLE_instanced_arrays");
      if (_0x4821fc) return _0x323f42["vertexAttribDivisor"] = function (_0x32b255, _0x57908) {
        _0x4821fc["vertexAttribDivisorANGLE"](_0x32b255, _0x57908);
      }, _0x323f42["drawArraysInstanced"] = function (_0x59fb23, _0x2fa0be, _0xaef6ff, _0x2478fe) {
        _0x4821fc["drawArraysInstancedANGLE"](_0x59fb23, _0x2fa0be, _0xaef6ff, _0x2478fe);
      }, _0x323f42["drawElementsInstanced"] = function (_0x37b0a1, _0x2e1b96, _0x4b77f0, _0x40d1e4, _0x4f4b22) {
        _0x4821fc["drawElementsInstancedANGLE"](_0x37b0a1, _0x2e1b96, _0x4b77f0, _0x40d1e4, _0x4f4b22);
      }, 1;
    }
    function _0x579496(_0x2d3603) {
      var _0xe3f8c8 = _0x2d3603["getExtension"]("OES_vertex_array_object");
      if (_0xe3f8c8) return _0x2d3603["createVertexArray"] = function () {
        return _0xe3f8c8["createVertexArrayOES"]();
      }, _0x2d3603["deleteVertexArray"] = function (_0x4876ac) {
        _0xe3f8c8["deleteVertexArrayOES"](_0x4876ac);
      }, _0x2d3603["bindVertexArray"] = function (_0x4f3d2b) {
        _0xe3f8c8["bindVertexArrayOES"](_0x4f3d2b);
      }, _0x2d3603["isVertexArray"] = function (_0x4f778b) {
        return _0xe3f8c8["isVertexArrayOES"](_0x4f778b);
      }, 1;
    }
    function _0x4cb52f(_0x29cdd9) {
      var _0x2adc95 = _0x29cdd9["getExtension"]("WEBGL_draw_buffers");
      if (_0x2adc95) return _0x29cdd9["drawBuffers"] = function (_0x32dc9f, _0x4f28b2) {
        _0x2adc95["drawBuffersWEBGL"](_0x32dc9f, _0x4f28b2);
      }, 1;
    }
    function _0x1e83ae(_0x9fc8ee) {
      return !!(_0x9fc8ee["dibvbi"] = _0x9fc8ee["getExtension"]("WEBGL_draw_instanced_base_vertex_base_instance"));
    }
    function _0x2d96ca(_0x743b79) {
      return !!(_0x743b79["mdibvbi"] = _0x743b79["getExtension"]("WEBGL_multi_draw_instanced_base_vertex_base_instance"));
    }
    function _0x376449(_0xa3897d) {
      return !!(_0xa3897d["multiDrawWebgl"] = _0xa3897d["getExtension"]("WEBGL_multi_draw"));
    }
    var _0x2de765 = {counter: 1, buffers: [], mappedBuffers: {}, programs: [], framebuffers: [], renderbuffers: [], textures: [], shaders: [], vaos: [], contexts: [], offscreenCanvases: {}, queries: [], samplers: [], transformFeedbacks: [], syncs: [], byteSizeByTypeRoot: 5120, byteSizeByType: [1, 1, 2, 2, 4, 4, 4, 2, 3, 4, 8], stringCache: {}, stringiCache: {}, unpackAlignment: 4, recordError: function _0x45e9fe(_0xe162e4) {
      !_0x2de765["lastError"] && (_0x2de765["lastError"] = _0xe162e4);
    }, getNewId: function (_0x3ec1c0) {
      var _0x1a69ed = _0x2de765["counter"]++;
      for (var _0x2999f3 = _0x3ec1c0["length"]; _0x2999f3 < _0x1a69ed; _0x2999f3++) {
        _0x3ec1c0[_0x2999f3] = null;
      }
      return _0x1a69ed;
    }, MAX_TEMP_BUFFER_SIZE: 2097152, numTempVertexBuffersPerSize: 64, log2ceilLookup: function (_0x40e2ee) {
      return 32 - Math["clz32"](_0x40e2ee === 0 ? 0 : _0x40e2ee - 1);
    }, generateTempBuffers: function (_0x1f8c9e, _0xd8ac56) {
      var _0xea2182 = _0x2de765["log2ceilLookup"](_0x2de765["MAX_TEMP_BUFFER_SIZE"]);
      _0xd8ac56["tempVertexBufferCounters1"] = [], _0xd8ac56["tempVertexBufferCounters2"] = [], _0xd8ac56["tempVertexBufferCounters1"]["length"] = _0xd8ac56["tempVertexBufferCounters2"]["length"] = _0xea2182 + 1, _0xd8ac56["tempVertexBuffers1"] = [], _0xd8ac56["tempVertexBuffers2"] = [], _0xd8ac56["tempVertexBuffers1"]["length"] = _0xd8ac56["tempVertexBuffers2"]["length"] = _0xea2182 + 1, _0xd8ac56["tempIndexBuffers"] = [], _0xd8ac56["tempIndexBuffers"]["length"] = _0xea2182 + 1;
      for (var _0x2abe27 = 0; _0x2abe27 <= _0xea2182; ++_0x2abe27) {
        _0xd8ac56["tempIndexBuffers"][_0x2abe27] = null, _0xd8ac56["tempVertexBufferCounters1"][_0x2abe27] = _0xd8ac56["tempVertexBufferCounters2"][_0x2abe27] = 0;
        var _0x5e0655 = _0x2de765["numTempVertexBuffersPerSize"];
        _0xd8ac56["tempVertexBuffers1"][_0x2abe27] = [], _0xd8ac56["tempVertexBuffers2"][_0x2abe27] = [];
        var _0x355d3b = _0xd8ac56["tempVertexBuffers1"][_0x2abe27], _0x591c0a = _0xd8ac56["tempVertexBuffers2"][_0x2abe27];
        _0x355d3b["length"] = _0x591c0a["length"] = _0x5e0655;
        for (var _0x1fb7d3 = 0; _0x1fb7d3 < _0x5e0655; ++_0x1fb7d3) {
          _0x355d3b[_0x1fb7d3] = _0x591c0a[_0x1fb7d3] = null;
        }
      }
      if (_0x1f8c9e) {
        _0xd8ac56["tempQuadIndexBuffer"] = _0x1fbe67["createBuffer"](), _0xd8ac56["GLctx"]["bindBuffer"](34963, _0xd8ac56["tempQuadIndexBuffer"]);
        var _0x2a9bfc = _0x2de765["MAX_TEMP_BUFFER_SIZE"] >> 1, _0x4c840b = new Uint16Array(_0x2a9bfc), _0x2abe27 = 0, _0x4493a2 = 0;
        while (1) {
          _0x4c840b[_0x2abe27++] = _0x4493a2;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4c840b[_0x2abe27++] = _0x4493a2 + 1;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4c840b[_0x2abe27++] = _0x4493a2 + 2;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4c840b[_0x2abe27++] = _0x4493a2;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4c840b[_0x2abe27++] = _0x4493a2 + 2;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4c840b[_0x2abe27++] = _0x4493a2 + 3;
          if (_0x2abe27 >= _0x2a9bfc) break;
          _0x4493a2 += 4;
        }
        _0xd8ac56["GLctx"]["bufferData"](34963, _0x4c840b, 35044), _0xd8ac56["GLctx"]["bindBuffer"](34963, null);
      }
    }, getTempVertexBuffer: function _0x4e239d(_0x29b86e) {
      var _0x5d0f7e = _0x2de765["log2ceilLookup"](_0x29b86e), _0xfac23d = _0x2de765["currentContext"]["tempVertexBuffers1"][_0x5d0f7e], _0xc29a93 = _0x2de765["currentContext"]["tempVertexBufferCounters1"][_0x5d0f7e];
      _0x2de765["currentContext"]["tempVertexBufferCounters1"][_0x5d0f7e] = _0x2de765["currentContext"]["tempVertexBufferCounters1"][_0x5d0f7e] + 1 & _0x2de765["numTempVertexBuffersPerSize"] - 1;
      var _0x15aa4f = _0xfac23d[_0xc29a93];
      if (_0x15aa4f) return _0x15aa4f;
      var _0x3b1c90 = _0x1fbe67["getParameter"](34964);
      return _0xfac23d[_0xc29a93] = _0x1fbe67["createBuffer"](), _0x1fbe67["bindBuffer"](34962, _0xfac23d[_0xc29a93]), _0x1fbe67["bufferData"](34962, 1 << _0x5d0f7e, 35048), _0x1fbe67["bindBuffer"](34962, _0x3b1c90), _0xfac23d[_0xc29a93];
    }, getTempIndexBuffer: function _0xe2c9cc(_0x263767) {
      var _0x5e8212 = _0x2de765["log2ceilLookup"](_0x263767), _0x45e8b9 = _0x2de765["currentContext"]["tempIndexBuffers"][_0x5e8212];
      if (_0x45e8b9) return _0x45e8b9;
      var _0x3ce136 = _0x1fbe67["getParameter"](34965);
      return _0x2de765["currentContext"]["tempIndexBuffers"][_0x5e8212] = _0x1fbe67["createBuffer"](), _0x1fbe67["bindBuffer"](34963, _0x2de765["currentContext"]["tempIndexBuffers"][_0x5e8212]), _0x1fbe67["bufferData"](34963, 1 << _0x5e8212, 35048), _0x1fbe67["bindBuffer"](34963, _0x3ce136), _0x2de765["currentContext"]["tempIndexBuffers"][_0x5e8212];
    }, newRenderingFrameStarted: function _0x13f74a() {
      if (!_0x2de765["currentContext"]) return;
      var _0x132549 = _0x2de765["currentContext"]["tempVertexBuffers1"];
      _0x2de765["currentContext"]["tempVertexBuffers1"] = _0x2de765["currentContext"]["tempVertexBuffers2"], _0x2de765["currentContext"]["tempVertexBuffers2"] = _0x132549, _0x132549 = _0x2de765["currentContext"]["tempVertexBufferCounters1"], _0x2de765["currentContext"]["tempVertexBufferCounters1"] = _0x2de765["currentContext"]["tempVertexBufferCounters2"], _0x2de765["currentContext"]["tempVertexBufferCounters2"] = _0x132549;
      var _0x12cb51 = _0x2de765["log2ceilLookup"](_0x2de765["MAX_TEMP_BUFFER_SIZE"]);
      for (var _0x275e8b = 0; _0x275e8b <= _0x12cb51; ++_0x275e8b) {
        _0x2de765["currentContext"]["tempVertexBufferCounters1"][_0x275e8b] = 0;
      }
    }, getSource: function (_0x476679, _0x61f2d6, _0x57985f, _0x14c091) {
      var _0x20712a = "";
      for (var _0x34c05a = 0; _0x34c05a < _0x61f2d6; ++_0x34c05a) {
        var _0x3e84ab = _0x14c091 ? _0x16bc78[_0x14c091 + _0x34c05a * 4 >> 2] : -1;
        _0x20712a += _0x18a291(_0x16bc78[_0x57985f + _0x34c05a * 4 >> 2], _0x3e84ab < 0 ? undefined : _0x3e84ab);
      }
      return _0x20712a;
    }, calcBufLength: function _0xcaeafd(_0x5bf141, _0x6dea74, _0x5ecc26, _0x133e3b) {
      if (_0x5ecc26 > 0) return _0x133e3b * _0x5ecc26;
      var _0x5e1fe4 = _0x2de765["byteSizeByType"][_0x6dea74 - _0x2de765["byteSizeByTypeRoot"]];
      return _0x5bf141 * _0x5e1fe4 * _0x133e3b;
    }, usedTempBuffers: [], preDrawHandleClientVertexAttribBindings: function _0x3cc6f3(_0x2e4611) {
      _0x2de765["resetBufferBinding"] = ![];
      for (var _0x21a03c = 0; _0x21a03c < _0x2de765["currentContext"]["maxVertexAttribs"]; ++_0x21a03c) {
        var _0x1d92e4 = _0x2de765["currentContext"]["clientBuffers"][_0x21a03c];
        if (!_0x1d92e4["clientside"] || !_0x1d92e4["enabled"]) continue;
        _0x2de765["resetBufferBinding"] = !![];
        var _0xf5e8e1 = _0x2de765["calcBufLength"](_0x1d92e4["size"], _0x1d92e4["type"], _0x1d92e4["stride"], _0x2e4611), _0x1a0efc = _0x2de765["getTempVertexBuffer"](_0xf5e8e1);
        _0x1fbe67["bindBuffer"](34962, _0x1a0efc), _0x1fbe67["bufferSubData"](34962, 0, _0x3106f7["subarray"](_0x1d92e4["ptr"], _0x1d92e4["ptr"] + _0xf5e8e1)), _0x1d92e4["vertexAttribPointerAdaptor"]["call"](_0x1fbe67, _0x21a03c, _0x1d92e4["size"], _0x1d92e4["type"], _0x1d92e4["normalized"], _0x1d92e4["stride"], 0);
      }
    }, postDrawHandleClientVertexAttribBindings: function _0x32553d() {
      _0x2de765["resetBufferBinding"] && _0x1fbe67["bindBuffer"](34962, _0x2de765["buffers"][_0x1fbe67["currentArrayBufferBinding"]]);
    }, createContext: function (_0x3051fc, _0x4ec4cd) {
      if (!_0x3051fc["getContextSafariWebGL2Fixed"]) {
        _0x3051fc["getContextSafariWebGL2Fixed"] = _0x3051fc["getContext"];
        function _0x236e4f(_0x3da2a4, _0x2411ad) {
          var _0x37d3c7 = _0x3051fc["getContextSafariWebGL2Fixed"](_0x3da2a4, _0x2411ad);
          return _0x3da2a4 == "webgl" == _0x37d3c7 instanceof WebGLRenderingContext ? _0x37d3c7 : null;
        }
        _0x3051fc["getContext"] = _0x236e4f;
      }
      var _0x23e0a4 = _0x4ec4cd["majorVersion"] > 1 ? _0x3051fc["getContext"]("webgl2", _0x4ec4cd) : _0x3051fc["getContext"]("webgl", _0x4ec4cd);
      if (!_0x23e0a4) return 0;
      var _0x39e1d6 = _0x2de765["registerContext"](_0x23e0a4, _0x4ec4cd);
      return _0x39e1d6;
    }, registerContext: function (_0x12d5bf, _0x5ea4d9) {
      var _0x4f1598 = _0x2de765["getNewId"](_0x2de765["contexts"]), _0x179eb9 = {handle: _0x4f1598, attributes: _0x5ea4d9, version: _0x5ea4d9["majorVersion"], GLctx: _0x12d5bf};
      if (_0x12d5bf["canvas"]) _0x12d5bf["canvas"]["GLctxObject"] = _0x179eb9;
      _0x2de765["contexts"][_0x4f1598] = _0x179eb9;
      (typeof _0x5ea4d9["enableExtensionsByDefault"] == "undefined" || _0x5ea4d9["enableExtensionsByDefault"]) && _0x2de765["initExtensions"](_0x179eb9);
      _0x179eb9["maxVertexAttribs"] = _0x179eb9["GLctx"]["getParameter"](34921), _0x179eb9["clientBuffers"] = [];
      for (var _0x4d0c47 = 0; _0x4d0c47 < _0x179eb9["maxVertexAttribs"]; _0x4d0c47++) {
        _0x179eb9["clientBuffers"][_0x4d0c47] = {enabled: ![], clientside: ![], size: 0, type: 0, normalized: 0, stride: 0, ptr: 0, vertexAttribPointerAdaptor: null};
      }
      return _0x2de765["generateTempBuffers"](![], _0x179eb9), _0x4f1598;
    }, makeContextCurrent: function (_0x889e36) {
      return _0x2de765["currentContext"] = _0x2de765["contexts"][_0x889e36], _0xf3cdc["ctx"] = _0x1fbe67 = _0x2de765["currentContext"] && _0x2de765["currentContext"]["GLctx"], !(_0x889e36 && !_0x1fbe67);
    }, getContext: function (_0x3f9361) {
      return _0x2de765["contexts"][_0x3f9361];
    }, deleteContext: function (_0x33962d) {
      if (_0x2de765["currentContext"] === _0x2de765["contexts"][_0x33962d]) _0x2de765["currentContext"] = null;
      if (typeof _0x20a8ee == "object") _0x20a8ee["removeAllHandlersOnTarget"](_0x2de765["contexts"][_0x33962d]["GLctx"]["canvas"]);
      if (_0x2de765["contexts"][_0x33962d] && _0x2de765["contexts"][_0x33962d]["GLctx"]["canvas"]) _0x2de765["contexts"][_0x33962d]["GLctx"]["canvas"]["GLctxObject"] = undefined;
      _0x2de765["contexts"][_0x33962d] = null;
    }, initExtensions: function (_0x269c20) {
      if (!_0x269c20) _0x269c20 = _0x2de765["currentContext"];
      if (_0x269c20["initExtensionsDone"]) return;
      _0x269c20["initExtensionsDone"] = !![];
      var _0x545efa = _0x269c20["GLctx"];
      _0x3bc48a(_0x545efa), _0x579496(_0x545efa), _0x4cb52f(_0x545efa), _0x1e83ae(_0x545efa), _0x2d96ca(_0x545efa);
      _0x269c20["version"] >= 2 && (_0x545efa["disjointTimerQueryExt"] = _0x545efa["getExtension"]("EXT_disjoint_timer_query_webgl2"));
      (_0x269c20["version"] < 2 || !_0x545efa["disjointTimerQueryExt"]) && (_0x545efa["disjointTimerQueryExt"] = _0x545efa["getExtension"]("EXT_disjoint_timer_query"));
      _0x376449(_0x545efa);
      var _0xc99d45 = _0x545efa["getSupportedExtensions"]() || [];
      _0xc99d45["forEach"](function (_0x50e010) {
        !_0x50e010["includes"]("lose_context") && !_0x50e010["includes"]("debug") && _0x545efa["getExtension"](_0x50e010);
      });
    }}, _0x200805 = ["default", "low-power", "high-performance"];
    function _0x17de69(_0x5e6c0e, _0x560b7a) {
      var _0x1c3d59 = _0x560b7a >> 2, _0xc352d4 = _0x16bc78[_0x1c3d59 + (24 >> 2)], _0x1d6d95 = {alpha: !!_0x16bc78[_0x1c3d59 + (0 >> 2)], depth: !!_0x16bc78[_0x1c3d59 + (4 >> 2)], stencil: !!_0x16bc78[_0x1c3d59 + (8 >> 2)], antialias: !!_0x16bc78[_0x1c3d59 + (12 >> 2)], premultipliedAlpha: !!_0x16bc78[_0x1c3d59 + (16 >> 2)], preserveDrawingBuffer: !!_0x16bc78[_0x1c3d59 + (20 >> 2)], powerPreference: _0x200805[_0xc352d4], failIfMajorPerformanceCaveat: !!_0x16bc78[_0x1c3d59 + (28 >> 2)], majorVersion: _0x16bc78[_0x1c3d59 + (32 >> 2)], minorVersion: _0x16bc78[_0x1c3d59 + (36 >> 2)], enableExtensionsByDefault: _0x16bc78[_0x1c3d59 + (40 >> 2)], explicitSwapControl: _0x16bc78[_0x1c3d59 + (44 >> 2)], proxyContextToMainThread: _0x16bc78[_0x1c3d59 + (48 >> 2)], renderViaOffscreenBackBuffer: _0x16bc78[_0x1c3d59 + (52 >> 2)]}, _0x16e11c = _0x1cd640(_0x5e6c0e);
      if (!_0x16e11c) return 0;
      if (_0x1d6d95["explicitSwapControl"]) return 0;
      var _0x5bf5c7 = _0x2de765["createContext"](_0x16e11c, _0x1d6d95);
      return _0x5bf5c7;
    }
    function _0x2fcb23(_0x5a7f31, _0x5dbb20) {
      return _0x17de69(_0x5a7f31, _0x5dbb20);
    }
    function _0x41e743(_0x4bf24c) {
      if (_0x2de765["currentContext"] == _0x4bf24c) _0x2de765["currentContext"] = 0;
      _0x2de765["deleteContext"](_0x4bf24c);
    }
    function _0x5071d6(_0x21d424, _0x163401) {
      var _0x1cd7fd = _0x2de765["getContext"](_0x21d424), _0x2a303c = _0x18a291(_0x163401);
      if (_0x2a303c["startsWith"]("GL_")) _0x2a303c = _0x2a303c["substr"](3);
      if (_0x2a303c == "ANGLE_instanced_arrays") _0x3bc48a(_0x1fbe67);
      if (_0x2a303c == "OES_vertex_array_object") _0x579496(_0x1fbe67);
      if (_0x2a303c == "WEBGL_draw_buffers") _0x4cb52f(_0x1fbe67);
      if (_0x2a303c == "WEBGL_draw_instanced_base_vertex_base_instance") _0x1e83ae(_0x1fbe67);
      if (_0x2a303c == "WEBGL_multi_draw_instanced_base_vertex_base_instance") _0x2d96ca(_0x1fbe67);
      if (_0x2a303c == "WEBGL_multi_draw") _0x376449(_0x1fbe67);
      var _0x52ed6b = _0x1cd7fd["GLctx"]["getExtension"](_0x2a303c);
      return !!_0x52ed6b;
    }
    function _0x25d182() {
      return _0x2de765["currentContext"] ? _0x2de765["currentContext"]["handle"] : 0;
    }
    function _0x33a8dd() {
      return _0x25d182();
    }
    function _0xb9934f(_0x4730e4) {
      var _0x5cb227 = _0x4730e4 >> 2;
      for (var _0x58316f = 0; _0x58316f < 56 >> 2; ++_0x58316f) {
        _0x16bc78[_0x5cb227 + _0x58316f] = 0;
      }
      _0x16bc78[_0x5cb227 + (0 >> 2)] = _0x16bc78[_0x5cb227 + (4 >> 2)] = _0x16bc78[_0x5cb227 + (12 >> 2)] = _0x16bc78[_0x5cb227 + (16 >> 2)] = _0x16bc78[_0x5cb227 + (32 >> 2)] = _0x16bc78[_0x5cb227 + (40 >> 2)] = 1;
    }
    function _0x3969a4(_0x56eb92) {
      var _0x1a8d29 = _0x2de765["makeContextCurrent"](_0x56eb92);
      return _0x1a8d29 ? 0 : -5;
    }
    var _0x458877 = {};
    function _0x362c04() {
      return _0x3a873f || "./this.program";
    }
    function _0x381634() {
      if (!_0x381634["strings"]) {
        var _0x5b797a = (typeof navigator == "object" && navigator["languages"] && navigator["languages"][0] || "C")["replace"]("-", "_") + ".UTF-8", _0x54477c = {USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: _0x5b797a, _: _0x362c04()};
        for (var _0x2a1af3 in _0x458877) {
          if (_0x458877[_0x2a1af3] === undefined) delete _0x54477c[_0x2a1af3]; else _0x54477c[_0x2a1af3] = _0x458877[_0x2a1af3];
        }
        var _0x1d47b1 = [];
        for (var _0x2a1af3 in _0x54477c) {
          _0x1d47b1["push"](_0x2a1af3 + "=" + _0x54477c[_0x2a1af3]);
        }
        _0x381634["strings"] = _0x1d47b1;
      }
      return _0x381634["strings"];
    }
    function _0x19ae23(_0x1237f9, _0x19171b) {
      var _0x4ed5db = 0;
      return _0x381634()["forEach"](function (_0x393748, _0x5269dd) {
        var _0x193dcb = _0x19171b + _0x4ed5db;
        _0x16bc78[_0x1237f9 + _0x5269dd * 4 >> 2] = _0x193dcb, _0x3d9e71(_0x393748, _0x193dcb), _0x4ed5db += _0x393748["length"] + 1;
      }), 0;
    }
    function _0x6889e1(_0x425006, _0x164aec) {
      var _0x3783f2 = _0x381634();
      _0x16bc78[_0x425006 >> 2] = _0x3783f2["length"];
      var _0x4e35ae = 0;
      return _0x3783f2["forEach"](function (_0x3d3e22) {
        _0x4e35ae += _0x3d3e22["length"] + 1;
      }), _0x16bc78[_0x164aec >> 2] = _0x4e35ae, 0;
    }
    function _0x171946(_0x52b77c) {
      try {
        var _0x3dc875 = _0x127714["getStreamFromFD"](_0x52b77c);
        return _0x3fac35["close"](_0x3dc875), 0;
      } catch (_0x3f6a66) {
        if (typeof _0x3fac35 == "undefined" || !(_0x3f6a66 instanceof _0x3fac35["ErrnoError"])) throw _0x3f6a66;
        return _0x3f6a66["errno"];
      }
    }
    function _0x295fa1(_0x5ee011, _0x36fa4c) {
      try {
        var _0x34399e = _0x127714["getStreamFromFD"](_0x5ee011), _0xe683ee = _0x34399e["tty"] ? 2 : _0x3fac35["isDir"](_0x34399e["mode"]) ? 3 : _0x3fac35["isLink"](_0x34399e["mode"]) ? 7 : 4;
        return _0x107f71[_0x36fa4c >> 0] = _0xe683ee, 0;
      } catch (_0x24a95c) {
        if (typeof _0x3fac35 == "undefined" || !(_0x24a95c instanceof _0x3fac35["ErrnoError"])) throw _0x24a95c;
        return _0x24a95c["errno"];
      }
    }
    function _0x260396(_0x273f09, _0x4a5588, _0xaed0d, _0x2e6c6f) {
      try {
        var _0x100b7d = _0x127714["getStreamFromFD"](_0x273f09), _0x264b4a = _0x127714["doReadv"](_0x100b7d, _0x4a5588, _0xaed0d);
        return _0x16bc78[_0x2e6c6f >> 2] = _0x264b4a, 0;
      } catch (_0x461548) {
        if (typeof _0x3fac35 == "undefined" || !(_0x461548 instanceof _0x3fac35["ErrnoError"])) throw _0x461548;
        return _0x461548["errno"];
      }
    }
    function _0x1f0fdc(_0x94fb71, _0x447674, _0x42f830, _0x49e4a, _0x5724ab) {
      try {
        var _0x665171 = _0x127714["getStreamFromFD"](_0x94fb71), _0x45f7dc = 4294967296, _0x4b6cc8 = _0x42f830 * _0x45f7dc + (_0x447674 >>> 0), _0x3a5b99 = 0x20000000000000;
        if (_0x4b6cc8 <= -_0x3a5b99 || _0x4b6cc8 >= _0x3a5b99) return -61;
        _0x3fac35["llseek"](_0x665171, _0x4b6cc8, _0x49e4a), (_0x124a52 = [_0x665171["position"] >>> 0, (_0x576311 = _0x665171["position"], +Math["abs"](_0x576311) >= 1 ? _0x576311 > 0 ? (Math["min"](+Math["floor"](_0x576311 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x576311 - +(~~_0x576311 >>> 0)) / 4294967296) >>> 0 : 0)], _0x16bc78[_0x5724ab >> 2] = _0x124a52[0], _0x16bc78[_0x5724ab + 4 >> 2] = _0x124a52[1]);
        if (_0x665171["getdents"] && _0x4b6cc8 === 0 && _0x49e4a === 0) _0x665171["getdents"] = null;
        return 0;
      } catch (_0x25812e) {
        if (typeof _0x3fac35 == "undefined" || !(_0x25812e instanceof _0x3fac35["ErrnoError"])) throw _0x25812e;
        return _0x25812e["errno"];
      }
    }
    function _0x285a88(_0x5abb53, _0x1f2d3e, _0x2d3a5c, _0x24c33d) {
      try {
        var _0x15e028 = _0x127714["getStreamFromFD"](_0x5abb53), _0x412b88 = _0x127714["doWritev"](_0x15e028, _0x1f2d3e, _0x2d3a5c);
        return _0x16bc78[_0x24c33d >> 2] = _0x412b88, 0;
      } catch (_0x1b67d2) {
        if (typeof _0x3fac35 == "undefined" || !(_0x1b67d2 instanceof _0x3fac35["ErrnoError"])) throw _0x1b67d2;
        return _0x1b67d2["errno"];
      }
    }
    function _0x47eee5() {
      return _0x4b6a1d();
    }
    function _0x57e1b1(_0x576629, _0x406ec2, _0x5d0c53, _0x10eb47) {
      var _0x21a163 = 0, _0x15e2d7 = 0, _0x3df721 = 0, _0x3929f0 = 0, _0x2cd11c = 0, _0x49cc1c = 0, _0x2d21bd;
      function _0x311dcf(_0x398309, _0x310904, _0x31334f, _0x513251, _0x4b9a07, _0x2c7f93) {
        var _0x3d08e8, _0x20fdbc, _0x3c59ec, _0x866670;
        return _0x20fdbc = _0x398309 === 10 ? 28 : 16, _0x4b9a07 = _0x398309 === 10 ? _0x8f9119(_0x4b9a07) : _0x8c0861(_0x4b9a07), _0x3d08e8 = _0x20b90f(_0x20fdbc), _0x866670 = _0x4ef988(_0x3d08e8, _0x398309, _0x4b9a07, _0x2c7f93), _0x58a8a4(!_0x866670), _0x3c59ec = _0x20b90f(32), _0x16bc78[_0x3c59ec + 4 >> 2] = _0x398309, _0x16bc78[_0x3c59ec + 8 >> 2] = _0x310904, _0x16bc78[_0x3c59ec + 12 >> 2] = _0x31334f, _0x16bc78[_0x3c59ec + 24 >> 2] = _0x513251, _0x16bc78[_0x3c59ec + 20 >> 2] = _0x3d08e8, _0x398309 === 10 ? _0x16bc78[_0x3c59ec + 16 >> 2] = 28 : _0x16bc78[_0x3c59ec + 16 >> 2] = 16, _0x16bc78[_0x3c59ec + 28 >> 2] = 0, _0x3c59ec;
      }
      _0x5d0c53 && (_0x3df721 = _0x16bc78[_0x5d0c53 >> 2], _0x3929f0 = _0x16bc78[_0x5d0c53 + 4 >> 2], _0x2cd11c = _0x16bc78[_0x5d0c53 + 8 >> 2], _0x49cc1c = _0x16bc78[_0x5d0c53 + 12 >> 2]);
      _0x2cd11c && !_0x49cc1c && (_0x49cc1c = _0x2cd11c === 2 ? 17 : 6);
      !_0x2cd11c && _0x49cc1c && (_0x2cd11c = _0x49cc1c === 17 ? 2 : 1);
      _0x49cc1c === 0 && (_0x49cc1c = 6);
      _0x2cd11c === 0 && (_0x2cd11c = 1);
      if (!_0x576629 && !_0x406ec2) return -2;
      if (_0x3df721 & ~(1 | 2 | 4 | 1024 | 8 | 16 | 32)) return -1;
      if (_0x5d0c53 !== 0 && _0x16bc78[_0x5d0c53 >> 2] & 2 && !_0x576629) return -1;
      if (_0x3df721 & 32) return -2;
      if (_0x2cd11c !== 0 && _0x2cd11c !== 1 && _0x2cd11c !== 2) return -7;
      if (_0x3929f0 !== 0 && _0x3929f0 !== 2 && _0x3929f0 !== 10) return -6;
      if (_0x406ec2) {
        _0x406ec2 = _0x18a291(_0x406ec2), _0x15e2d7 = parseInt(_0x406ec2, 10);
        if (isNaN(_0x15e2d7)) {
          if (_0x3df721 & 1024) return -2;
          return -8;
        }
      }
      if (!_0x576629) return _0x3929f0 === 0 && (_0x3929f0 = 2), (_0x3df721 & 1) === 0 && (_0x3929f0 === 2 ? _0x21a163 = _0x539eb6(2130706433) : _0x21a163 = [0, 0, 0, 1]), _0x2d21bd = _0x311dcf(_0x3929f0, _0x2cd11c, _0x49cc1c, null, _0x21a163, _0x15e2d7), _0x16bc78[_0x10eb47 >> 2] = _0x2d21bd, 0;
      _0x576629 = _0x18a291(_0x576629), _0x21a163 = _0x107bc7(_0x576629);
      if (_0x21a163 !== null) {
        if (_0x3929f0 === 0 || _0x3929f0 === 2) _0x3929f0 = 2; else {
          if (_0x3929f0 === 10 && _0x3df721 & 8) _0x21a163 = [0, 0, _0x539eb6(65535), _0x21a163], _0x3929f0 = 10; else return -2;
        }
      } else {
        _0x21a163 = _0x2dd778(_0x576629);
        if (_0x21a163 !== null) {
          if (_0x3929f0 === 0 || _0x3929f0 === 10) _0x3929f0 = 10; else return -2;
        }
      }
      if (_0x21a163 != null) return _0x2d21bd = _0x311dcf(_0x3929f0, _0x2cd11c, _0x49cc1c, _0x576629, _0x21a163, _0x15e2d7), _0x16bc78[_0x10eb47 >> 2] = _0x2d21bd, 0;
      if (_0x3df721 & 4) return -2;
      _0x576629 = _0x11d745["lookup_name"](_0x576629), _0x21a163 = _0x107bc7(_0x576629);
      if (_0x3929f0 === 0) _0x3929f0 = 2; else _0x3929f0 === 10 && (_0x21a163 = [0, 0, _0x539eb6(65535), _0x21a163]);
      return _0x2d21bd = _0x311dcf(_0x3929f0, _0x2cd11c, _0x49cc1c, null, _0x21a163, _0x15e2d7), _0x16bc78[_0x10eb47 >> 2] = _0x2d21bd, 0;
    }
    function _0x51092e(_0x434b9e) {
      var _0x15df1b = _0x20b90f(20), _0x31ab42 = _0x20b90f(_0x434b9e["length"] + 1);
      _0x346537(_0x434b9e, _0x31ab42, _0x434b9e["length"] + 1), _0x16bc78[_0x15df1b >> 2] = _0x31ab42;
      var _0x3aabe4 = _0x20b90f(4);
      _0x16bc78[_0x3aabe4 >> 2] = 0, _0x16bc78[_0x15df1b + 4 >> 2] = _0x3aabe4;
      var _0x3a6213 = 2;
      _0x16bc78[_0x15df1b + 8 >> 2] = _0x3a6213, _0x16bc78[_0x15df1b + 12 >> 2] = 4;
      var _0x1fff02 = _0x20b90f(12);
      return _0x16bc78[_0x1fff02 >> 2] = _0x1fff02 + 8, _0x16bc78[_0x1fff02 + 4 >> 2] = 0, _0x16bc78[_0x1fff02 + 8 >> 2] = _0x107bc7(_0x11d745["lookup_name"](_0x434b9e)), _0x16bc78[_0x15df1b + 16 >> 2] = _0x1fff02, _0x15df1b;
    }
    function _0x576c19(_0x59f612, _0x11049e, _0x2e6478) {
      if (_0x2e6478 !== 2) return _0x35eedb(5), null;
      _0x59f612 = _0x16bc78[_0x59f612 >> 2];
      var _0x161d37 = _0x8c0861(_0x59f612), _0x4bce1d = _0x11d745["lookup_addr"](_0x161d37);
      return _0x4bce1d && (_0x161d37 = _0x4bce1d), _0x51092e(_0x161d37);
    }
    function _0x496cf8(_0x19d7f5) {
      return _0x51092e(_0x18a291(_0x19d7f5));
    }
    function _0x49d53d(_0x1f35b1, _0x485741, _0xfb6135, _0x5b831f, _0x47e9f3, _0x14b55c, _0x4cb6c4) {
      var _0x296198 = _0x548533(_0x1f35b1, _0x485741);
      if (_0x296198["errno"]) return -6;
      var _0x3dc506 = _0x296198["port"], _0x114525 = _0x296198["addr"], _0x4e2205 = ![];
      if (_0xfb6135 && _0x5b831f) {
        var _0x52eea3;
        if (_0x4cb6c4 & 1 || !(_0x52eea3 = _0x11d745["lookup_addr"](_0x114525))) {
          if (_0x4cb6c4 & 8) return -2;
        } else _0x114525 = _0x52eea3;
        var _0xd6e331 = _0x346537(_0x114525, _0xfb6135, _0x5b831f);
        _0xd6e331 + 1 >= _0x5b831f && (_0x4e2205 = !![]);
      }
      if (_0x47e9f3 && _0x14b55c) {
        _0x3dc506 = "" + _0x3dc506;
        var _0xd6e331 = _0x346537(_0x3dc506, _0x47e9f3, _0x14b55c);
        _0xd6e331 + 1 >= _0x14b55c && (_0x4e2205 = !![]);
      }
      if (_0x4e2205) return -12;
      return 0;
    }
    function _0xae7355(_0x38a4bb) {
      _0x1fbe67["activeTexture"](_0x38a4bb);
    }
    function _0x1781e1(_0x30c6b0, _0x481092) {
      _0x30c6b0 = _0x2de765["programs"][_0x30c6b0], _0x481092 = _0x2de765["shaders"][_0x481092], _0x30c6b0[_0x481092["shaderType"]] = _0x481092, _0x1fbe67["attachShader"](_0x30c6b0, _0x481092);
    }
    function _0xa6d699(_0x29409b, _0x5b09ac) {
      _0x1fbe67["beginQuery"](_0x29409b, _0x2de765["queries"][_0x5b09ac]);
    }
    function _0x28a6fa(_0x5e5b9d, _0x44d352, _0x259543) {
      _0x1fbe67["bindAttribLocation"](_0x2de765["programs"][_0x5e5b9d], _0x44d352, _0x18a291(_0x259543));
    }
    function _0xfc90f7(_0x30c7f1, _0x44f90b) {
      if (_0x30c7f1 == 34962) _0x1fbe67["currentArrayBufferBinding"] = _0x44f90b; else _0x30c7f1 == 34963 && (_0x1fbe67["currentElementArrayBufferBinding"] = _0x44f90b);
      if (_0x30c7f1 == 35051) _0x1fbe67["currentPixelPackBufferBinding"] = _0x44f90b; else _0x30c7f1 == 35052 && (_0x1fbe67["currentPixelUnpackBufferBinding"] = _0x44f90b);
      _0x1fbe67["bindBuffer"](_0x30c7f1, _0x2de765["buffers"][_0x44f90b]);
    }
    function _0x1363cc(_0x3515df, _0x41f5ce, _0x4cae2c) {
      _0x1fbe67["bindBufferBase"](_0x3515df, _0x41f5ce, _0x2de765["buffers"][_0x4cae2c]);
    }
    function _0x42acc0(_0x229e47, _0x512ebe, _0x2b76fe, _0x314e20, _0x4d4d63) {
      _0x1fbe67["bindBufferRange"](_0x229e47, _0x512ebe, _0x2de765["buffers"][_0x2b76fe], _0x314e20, _0x4d4d63);
    }
    function _0x584f89(_0xa161af, _0xfd0f53) {
      _0x1fbe67["bindFramebuffer"](_0xa161af, _0x2de765["framebuffers"][_0xfd0f53]);
    }
    function _0x380ca7(_0x2bc66f, _0x1b7a41) {
      _0x1fbe67["bindRenderbuffer"](_0x2bc66f, _0x2de765["renderbuffers"][_0x1b7a41]);
    }
    function _0x67750c(_0xffd7cd, _0x2d8a54) {
      _0x1fbe67["bindSampler"](_0xffd7cd, _0x2de765["samplers"][_0x2d8a54]);
    }
    function _0x1b9137(_0x29124c, _0x26cbd6) {
      _0x1fbe67["bindTexture"](_0x29124c, _0x2de765["textures"][_0x26cbd6]);
    }
    function _0x170ad9(_0x4744ed) {
      _0x1fbe67["bindVertexArray"](_0x2de765["vaos"][_0x4744ed]);
      var _0x3856e0 = _0x1fbe67["getParameter"](34965);
      _0x1fbe67["currentElementArrayBufferBinding"] = _0x3856e0 ? _0x3856e0["name"] | 0 : 0;
    }
    function _0x5b282e(_0x22815f) {
      _0x1fbe67["blendEquation"](_0x22815f);
    }
    function _0x4acaa1(_0x3b3f29, _0x2816a0) {
      _0x1fbe67["blendEquationSeparate"](_0x3b3f29, _0x2816a0);
    }
    function _0x4b88f5(_0x26ab11, _0x567210, _0x5d8ab4, _0x33cb2f) {
      _0x1fbe67["blendFuncSeparate"](_0x26ab11, _0x567210, _0x5d8ab4, _0x33cb2f);
    }
    function _0x14979d(_0x5920c6, _0x116fc2, _0x41ec68, _0x5cede7, _0x1aff7f, _0x4bcb2e, _0x3820bd, _0x2b7fe5, _0x4bb580, _0x2b1c14) {
      _0x1fbe67["blitFramebuffer"](_0x5920c6, _0x116fc2, _0x41ec68, _0x5cede7, _0x1aff7f, _0x4bcb2e, _0x3820bd, _0x2b7fe5, _0x4bb580, _0x2b1c14);
    }
    function _0x88fed6(_0x3fa4ad, _0x2d7486, _0x437730, _0xab07f6) {
      _0x2de765["currentContext"]["version"] >= 2 ? _0x437730 ? _0x1fbe67["bufferData"](_0x3fa4ad, _0x3106f7, _0xab07f6, _0x437730, _0x2d7486) : _0x1fbe67["bufferData"](_0x3fa4ad, _0x2d7486, _0xab07f6) : _0x1fbe67["bufferData"](_0x3fa4ad, _0x437730 ? _0x3106f7["subarray"](_0x437730, _0x437730 + _0x2d7486) : _0x2d7486, _0xab07f6);
    }
    function _0x47cc7e(_0xa989f8, _0x1fd7bd, _0x5edbbd, _0x3ae4ac) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["bufferSubData"](_0xa989f8, _0x1fd7bd, _0x3106f7, _0x3ae4ac, _0x5edbbd);
        return;
      }
      _0x1fbe67["bufferSubData"](_0xa989f8, _0x1fd7bd, _0x3106f7["subarray"](_0x3ae4ac, _0x3ae4ac + _0x5edbbd));
    }
    function _0x22eb87(_0x417674) {
      return _0x1fbe67["checkFramebufferStatus"](_0x417674);
    }
    function _0x42ae0c(_0x449df7) {
      _0x1fbe67["clear"](_0x449df7);
    }
    function _0x502c78(_0x185a6b, _0x28bbf5, _0x11b083, _0x975563) {
      _0x1fbe67["clearBufferfi"](_0x185a6b, _0x28bbf5, _0x11b083, _0x975563);
    }
    function _0x310c42(_0x36f601, _0x420a7c, _0x1526c8) {
      _0x1fbe67["clearBufferfv"](_0x36f601, _0x420a7c, _0x2a94e1, _0x1526c8 >> 2);
    }
    function _0x1f42fa(_0x4c97f6, _0x4ad4b2, _0x4d630f) {
      _0x1fbe67["clearBufferuiv"](_0x4c97f6, _0x4ad4b2, _0x47859c, _0x4d630f >> 2);
    }
    function _0x3d185f(_0x291207, _0x48e68a, _0x143331, _0x2ba1f4) {
      _0x1fbe67["clearColor"](_0x291207, _0x48e68a, _0x143331, _0x2ba1f4);
    }
    function _0x2a2967(_0x1671cf) {
      _0x1fbe67["clearDepth"](_0x1671cf);
    }
    function _0x1ec5a8(_0x36fdd8) {
      _0x1fbe67["clearStencil"](_0x36fdd8);
    }
    function _0x3be68d(_0x222e04, _0x33638e, _0x8a7895, _0x5d37b5) {
      return _0x1fbe67["clientWaitSync"](_0x2de765["syncs"][_0x222e04], _0x33638e, _0xbc5eb(_0x8a7895, _0x5d37b5));
    }
    function _0x39829c(_0x54f665, _0x28272a, _0x2f8d31, _0x4cad9c) {
      _0x1fbe67["colorMask"](!!_0x54f665, !!_0x28272a, !!_0x2f8d31, !!_0x4cad9c);
    }
    function _0x1e557a(_0x37df8b) {
      _0x1fbe67["compileShader"](_0x2de765["shaders"][_0x37df8b]);
    }
    function _0x2ad04c(_0x2370f5, _0x287a7d, _0x52c57d, _0xd5af8, _0x1eab74, _0x5a1fd1, _0x26feac, _0x2272e7) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["currentPixelUnpackBufferBinding"] ? _0x1fbe67["compressedTexImage2D"](_0x2370f5, _0x287a7d, _0x52c57d, _0xd5af8, _0x1eab74, _0x5a1fd1, _0x26feac, _0x2272e7) : _0x1fbe67["compressedTexImage2D"](_0x2370f5, _0x287a7d, _0x52c57d, _0xd5af8, _0x1eab74, _0x5a1fd1, _0x3106f7, _0x2272e7, _0x26feac);
        return;
      }
      _0x1fbe67["compressedTexImage2D"](_0x2370f5, _0x287a7d, _0x52c57d, _0xd5af8, _0x1eab74, _0x5a1fd1, _0x2272e7 ? _0x3106f7["subarray"](_0x2272e7, _0x2272e7 + _0x26feac) : null);
    }
    function _0x9a57d7(_0x2605b4, _0x5c300f, _0x5ac2b4, _0x3693de, _0x342b0b, _0x2f8579, _0x24e243, _0xb1c0d, _0x5b0d64) {
      _0x1fbe67["currentPixelUnpackBufferBinding"] ? _0x1fbe67["compressedTexImage3D"](_0x2605b4, _0x5c300f, _0x5ac2b4, _0x3693de, _0x342b0b, _0x2f8579, _0x24e243, _0xb1c0d, _0x5b0d64) : _0x1fbe67["compressedTexImage3D"](_0x2605b4, _0x5c300f, _0x5ac2b4, _0x3693de, _0x342b0b, _0x2f8579, _0x24e243, _0x3106f7, _0x5b0d64, _0xb1c0d);
    }
    function _0x2d3ce2(_0x153a8f, _0x8be1b4, _0x3dd07b, _0x254373, _0x336dde, _0xf41201, _0x125823, _0x1ce408, _0x1c04d0) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["currentPixelUnpackBufferBinding"] ? _0x1fbe67["compressedTexSubImage2D"](_0x153a8f, _0x8be1b4, _0x3dd07b, _0x254373, _0x336dde, _0xf41201, _0x125823, _0x1ce408, _0x1c04d0) : _0x1fbe67["compressedTexSubImage2D"](_0x153a8f, _0x8be1b4, _0x3dd07b, _0x254373, _0x336dde, _0xf41201, _0x125823, _0x3106f7, _0x1c04d0, _0x1ce408);
        return;
      }
      _0x1fbe67["compressedTexSubImage2D"](_0x153a8f, _0x8be1b4, _0x3dd07b, _0x254373, _0x336dde, _0xf41201, _0x125823, _0x1c04d0 ? _0x3106f7["subarray"](_0x1c04d0, _0x1c04d0 + _0x1ce408) : null);
    }
    function _0x33f18e(_0x2ea42f, _0x2de2f0, _0x51a0f0, _0x194095, _0x2d2371, _0xf1d889, _0x2b7931, _0x46c6e3, _0x4db475, _0x39f97c, _0x1361d0) {
      _0x1fbe67["currentPixelUnpackBufferBinding"] ? _0x1fbe67["compressedTexSubImage3D"](_0x2ea42f, _0x2de2f0, _0x51a0f0, _0x194095, _0x2d2371, _0xf1d889, _0x2b7931, _0x46c6e3, _0x4db475, _0x39f97c, _0x1361d0) : _0x1fbe67["compressedTexSubImage3D"](_0x2ea42f, _0x2de2f0, _0x51a0f0, _0x194095, _0x2d2371, _0xf1d889, _0x2b7931, _0x46c6e3, _0x4db475, _0x3106f7, _0x1361d0, _0x39f97c);
    }
    function _0xc4c65c(_0x6298e9, _0x1588f9, _0x5bcddd, _0x8a5d69, _0x42c69d) {
      _0x1fbe67["copyBufferSubData"](_0x6298e9, _0x1588f9, _0x5bcddd, _0x8a5d69, _0x42c69d);
    }
    function _0x4b7e1e(_0x1dfda7, _0x29fa92, _0x227017, _0x16eb0f, _0x48b135, _0x3af34f, _0x46368f, _0x3eaa74) {
      _0x1fbe67["copyTexImage2D"](_0x1dfda7, _0x29fa92, _0x227017, _0x16eb0f, _0x48b135, _0x3af34f, _0x46368f, _0x3eaa74);
    }
    function _0x37675e(_0x29cf82, _0x39e839, _0x515b09, _0x3d4d57, _0x5e3bfa, _0x75c6e5, _0x20e9e0, _0x4e5808) {
      _0x1fbe67["copyTexSubImage2D"](_0x29cf82, _0x39e839, _0x515b09, _0x3d4d57, _0x5e3bfa, _0x75c6e5, _0x20e9e0, _0x4e5808);
    }
    function _0x2915bd() {
      var _0x1f4f8a = _0x2de765["getNewId"](_0x2de765["programs"]), _0x17444a = _0x1fbe67["createProgram"]();
      return _0x17444a["name"] = _0x1f4f8a, _0x17444a["maxUniformLength"] = _0x17444a["maxAttributeLength"] = _0x17444a["maxUniformBlockNameLength"] = 0, _0x17444a["uniformIdCounter"] = 1, _0x2de765["programs"][_0x1f4f8a] = _0x17444a, _0x1f4f8a;
    }
    function _0x4bba7f(_0x48229a) {
      var _0x2af7e1 = _0x2de765["getNewId"](_0x2de765["shaders"]);
      return _0x2de765["shaders"][_0x2af7e1] = _0x1fbe67["createShader"](_0x48229a), _0x2de765["shaders"][_0x2af7e1]["shaderType"] = _0x48229a & 1 ? "vs" : "fs", _0x2af7e1;
    }
    function _0x4885b0(_0x1952ce) {
      _0x1fbe67["cullFace"](_0x1952ce);
    }
    function _0x215105(_0x34b713, _0x1142a2) {
      for (var _0x17fec8 = 0; _0x17fec8 < _0x34b713; _0x17fec8++) {
        var _0x1640d2 = _0x16bc78[_0x1142a2 + _0x17fec8 * 4 >> 2], _0x7aaf1f = _0x2de765["buffers"][_0x1640d2];
        if (!_0x7aaf1f) continue;
        _0x1fbe67["deleteBuffer"](_0x7aaf1f), _0x7aaf1f["name"] = 0, _0x2de765["buffers"][_0x1640d2] = null;
        if (_0x1640d2 == _0x1fbe67["currentArrayBufferBinding"]) _0x1fbe67["currentArrayBufferBinding"] = 0;
        if (_0x1640d2 == _0x1fbe67["currentElementArrayBufferBinding"]) _0x1fbe67["currentElementArrayBufferBinding"] = 0;
        if (_0x1640d2 == _0x1fbe67["currentPixelPackBufferBinding"]) _0x1fbe67["currentPixelPackBufferBinding"] = 0;
        if (_0x1640d2 == _0x1fbe67["currentPixelUnpackBufferBinding"]) _0x1fbe67["currentPixelUnpackBufferBinding"] = 0;
      }
    }
    function _0x148f82(_0x3b99de, _0xc2e67f) {
      for (var _0x2c6683 = 0; _0x2c6683 < _0x3b99de; ++_0x2c6683) {
        var _0x2a8493 = _0x16bc78[_0xc2e67f + _0x2c6683 * 4 >> 2], _0x69dad7 = _0x2de765["framebuffers"][_0x2a8493];
        if (!_0x69dad7) continue;
        _0x1fbe67["deleteFramebuffer"](_0x69dad7), _0x69dad7["name"] = 0, _0x2de765["framebuffers"][_0x2a8493] = null;
      }
    }
    function _0x430eea(_0x392bb2) {
      if (!_0x392bb2) return;
      var _0x3774ef = _0x2de765["programs"][_0x392bb2];
      if (!_0x3774ef) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1fbe67["deleteProgram"](_0x3774ef), _0x3774ef["name"] = 0, _0x2de765["programs"][_0x392bb2] = null;
    }
    function _0x4b087b(_0x5ce972, _0xcb05d9) {
      for (var _0x12ec17 = 0; _0x12ec17 < _0x5ce972; _0x12ec17++) {
        var _0x1ed8d2 = _0x16bc78[_0xcb05d9 + _0x12ec17 * 4 >> 2], _0x2d03c6 = _0x2de765["queries"][_0x1ed8d2];
        if (!_0x2d03c6) continue;
        _0x1fbe67["deleteQuery"](_0x2d03c6), _0x2de765["queries"][_0x1ed8d2] = null;
      }
    }
    function _0x3484dc(_0x28a426, _0x36631b) {
      for (var _0x14d07c = 0; _0x14d07c < _0x28a426; _0x14d07c++) {
        var _0x8fc27a = _0x16bc78[_0x36631b + _0x14d07c * 4 >> 2], _0x50a62f = _0x2de765["renderbuffers"][_0x8fc27a];
        if (!_0x50a62f) continue;
        _0x1fbe67["deleteRenderbuffer"](_0x50a62f), _0x50a62f["name"] = 0, _0x2de765["renderbuffers"][_0x8fc27a] = null;
      }
    }
    function _0x2c9e7a(_0x46ede0, _0x805453) {
      for (var _0x4d77c7 = 0; _0x4d77c7 < _0x46ede0; _0x4d77c7++) {
        var _0x3667ab = _0x16bc78[_0x805453 + _0x4d77c7 * 4 >> 2], _0x528b2c = _0x2de765["samplers"][_0x3667ab];
        if (!_0x528b2c) continue;
        _0x1fbe67["deleteSampler"](_0x528b2c), _0x528b2c["name"] = 0, _0x2de765["samplers"][_0x3667ab] = null;
      }
    }
    function _0x496ed5(_0xbadb6) {
      if (!_0xbadb6) return;
      var _0x22cdc6 = _0x2de765["shaders"][_0xbadb6];
      if (!_0x22cdc6) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1fbe67["deleteShader"](_0x22cdc6), _0x2de765["shaders"][_0xbadb6] = null;
    }
    function _0x38dea7(_0x557775) {
      if (!_0x557775) return;
      var _0x8bee04 = _0x2de765["syncs"][_0x557775];
      if (!_0x8bee04) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1fbe67["deleteSync"](_0x8bee04), _0x8bee04["name"] = 0, _0x2de765["syncs"][_0x557775] = null;
    }
    function _0x3dbe99(_0x5afd60, _0x1f13d8) {
      for (var _0x1b1b72 = 0; _0x1b1b72 < _0x5afd60; _0x1b1b72++) {
        var _0x27312e = _0x16bc78[_0x1f13d8 + _0x1b1b72 * 4 >> 2], _0x20b056 = _0x2de765["textures"][_0x27312e];
        if (!_0x20b056) continue;
        _0x1fbe67["deleteTexture"](_0x20b056), _0x20b056["name"] = 0, _0x2de765["textures"][_0x27312e] = null;
      }
    }
    function _0x50962c(_0xa3a2ba, _0x32c9f4) {
      for (var _0x390406 = 0; _0x390406 < _0xa3a2ba; _0x390406++) {
        var _0x1e6e89 = _0x16bc78[_0x32c9f4 + _0x390406 * 4 >> 2];
        _0x1fbe67["deleteVertexArray"](_0x2de765["vaos"][_0x1e6e89]), _0x2de765["vaos"][_0x1e6e89] = null;
      }
    }
    function _0x4fb9b9(_0x52001e) {
      _0x1fbe67["depthFunc"](_0x52001e);
    }
    function _0x5911b0(_0x4fd493) {
      _0x1fbe67["depthMask"](!!_0x4fd493);
    }
    function _0x18215e(_0x2a10e5, _0x52fced) {
      _0x1fbe67["detachShader"](_0x2de765["programs"][_0x2a10e5], _0x2de765["shaders"][_0x52fced]);
    }
    function _0x254505(_0x45cf35) {
      _0x1fbe67["disable"](_0x45cf35);
    }
    function _0x11fc9c(_0x2ed462) {
      var _0x5183eb = _0x2de765["currentContext"]["clientBuffers"][_0x2ed462];
      _0x5183eb["enabled"] = ![], _0x1fbe67["disableVertexAttribArray"](_0x2ed462);
    }
    function _0x3092a7(_0x48646e, _0x5e65e3, _0x48cabf) {
      _0x2de765["preDrawHandleClientVertexAttribBindings"](_0x5e65e3 + _0x48cabf), _0x1fbe67["drawArrays"](_0x48646e, _0x5e65e3, _0x48cabf), _0x2de765["postDrawHandleClientVertexAttribBindings"]();
    }
    function _0x6d3cd4(_0xd9cf6, _0x4ee087, _0x926a02, _0x562afb) {
      _0x1fbe67["drawArraysInstanced"](_0xd9cf6, _0x4ee087, _0x926a02, _0x562afb);
    }
    var _0x2cc165 = [];
    function _0x5cc74f(_0x2e0cdd, _0x36ab1e) {
      var _0x39a846 = _0x2cc165[_0x2e0cdd];
      for (var _0x17fff2 = 0; _0x17fff2 < _0x2e0cdd; _0x17fff2++) {
        _0x39a846[_0x17fff2] = _0x16bc78[_0x36ab1e + _0x17fff2 * 4 >> 2];
      }
      _0x1fbe67["drawBuffers"](_0x39a846);
    }
    function _0x28c80f(_0x1079d5, _0x52dfe3, _0x5081ab, _0x36f08d) {
      var _0x4e0ff9;
      if (!_0x1fbe67["currentElementArrayBufferBinding"]) {
        var _0x5b8fdb = _0x2de765["calcBufLength"](1, _0x5081ab, 0, _0x52dfe3);
        _0x4e0ff9 = _0x2de765["getTempIndexBuffer"](_0x5b8fdb), _0x1fbe67["bindBuffer"](34963, _0x4e0ff9), _0x1fbe67["bufferSubData"](34963, 0, _0x3106f7["subarray"](_0x36f08d, _0x36f08d + _0x5b8fdb)), _0x36f08d = 0;
      }
      _0x2de765["preDrawHandleClientVertexAttribBindings"](_0x52dfe3), _0x1fbe67["drawElements"](_0x1079d5, _0x52dfe3, _0x5081ab, _0x36f08d), _0x2de765["postDrawHandleClientVertexAttribBindings"](_0x52dfe3), !_0x1fbe67["currentElementArrayBufferBinding"] && _0x1fbe67["bindBuffer"](34963, null);
    }
    function _0x22dc8b(_0x5ce00e, _0xd531fa, _0x4fe5ea, _0x842016, _0x5f184a) {
      _0x1fbe67["drawElementsInstanced"](_0x5ce00e, _0xd531fa, _0x4fe5ea, _0x842016, _0x5f184a);
    }
    function _0x352e6e(_0x4a6075) {
      _0x1fbe67["enable"](_0x4a6075);
    }
    function _0x17e6cf(_0x105a26) {
      var _0x3fc2da = _0x2de765["currentContext"]["clientBuffers"][_0x105a26];
      _0x3fc2da["enabled"] = !![], _0x1fbe67["enableVertexAttribArray"](_0x105a26);
    }
    function _0x2fdb3d(_0x2c479a) {
      _0x1fbe67["endQuery"](_0x2c479a);
    }
    function _0x2f4adf(_0x32364d, _0x419d42) {
      var _0x3cac37 = _0x1fbe67["fenceSync"](_0x32364d, _0x419d42);
      if (_0x3cac37) {
        var _0x53521b = _0x2de765["getNewId"](_0x2de765["syncs"]);
        return _0x3cac37["name"] = _0x53521b, _0x2de765["syncs"][_0x53521b] = _0x3cac37, _0x53521b;
      } else return 0;
    }
    function _0x16daae() {
      _0x1fbe67["finish"]();
    }
    function _0x20f15f() {
      _0x1fbe67["flush"]();
    }
    function _0x18e1b6(_0x54ceb8) {
      switch (_0x54ceb8) {
        case 34962:
          _0x54ceb8 = 34964;
          break;
        case 34963:
          _0x54ceb8 = 34965;
          break;
        case 35051:
          _0x54ceb8 = 35053;
          break;
        case 35052:
          _0x54ceb8 = 35055;
          break;
        case 35982:
          _0x54ceb8 = 35983;
          break;
        case 36662:
          _0x54ceb8 = 36662;
          break;
        case 36663:
          _0x54ceb8 = 36663;
          break;
        case 35345:
          _0x54ceb8 = 35368;
          break;
      }
      var _0x176300 = _0x1fbe67["getParameter"](_0x54ceb8);
      if (_0x176300) return _0x176300["name"] | 0; else return 0;
    }
    function _0xa7d5c6(_0x2264dc) {
      switch (_0x2264dc) {
        case 34962:
        case 34963:
        case 36662:
        case 36663:
        case 35051:
        case 35052:
        case 35882:
        case 35982:
        case 35345:
          return !![];
        default:
          return ![];
      }
    }
    function _0x500566(_0xd21e22, _0x228ba6, _0x5f3fe6) {
      if (!_0xa7d5c6(_0xd21e22)) {
        _0x2de765["recordError"](1280), _0x1835dc("GL_INVALID_ENUM in glFlushMappedBufferRange");
        return;
      }
      var _0xfafa46 = _0x2de765["mappedBuffers"][_0x18e1b6(_0xd21e22)];
      if (!_0xfafa46) {
        _0x2de765["recordError"](1282), _0x1835dc("buffer was never mapped in glFlushMappedBufferRange");
        return;
      }
      if (!(_0xfafa46["access"] & 16)) {
        _0x2de765["recordError"](1282), _0x1835dc("buffer was not mapped with GL_MAP_FLUSH_EXPLICIT_BIT in glFlushMappedBufferRange");
        return;
      }
      if (_0x228ba6 < 0 || _0x5f3fe6 < 0 || _0x228ba6 + _0x5f3fe6 > _0xfafa46["length"]) {
        _0x2de765["recordError"](1281), _0x1835dc("invalid range in glFlushMappedBufferRange");
        return;
      }
      _0x1fbe67["bufferSubData"](_0xd21e22, _0xfafa46["offset"], _0x3106f7["subarray"](_0xfafa46["mem"] + _0x228ba6, _0xfafa46["mem"] + _0x228ba6 + _0x5f3fe6));
    }
    function _0x34b09b(_0x570a89, _0x5c684a, _0xc08ac0, _0x470ec5) {
      _0x1fbe67["framebufferRenderbuffer"](_0x570a89, _0x5c684a, _0xc08ac0, _0x2de765["renderbuffers"][_0x470ec5]);
    }
    function _0x12e31e(_0x2574ef, _0x434544, _0x5f0337, _0x114bab, _0x35bdbc) {
      _0x1fbe67["framebufferTexture2D"](_0x2574ef, _0x434544, _0x5f0337, _0x2de765["textures"][_0x114bab], _0x35bdbc);
    }
    function _0x29eb18(_0x1c0fba, _0x272b8a, _0x2105b0, _0x478905, _0x59fc70) {
      _0x1fbe67["framebufferTextureLayer"](_0x1c0fba, _0x272b8a, _0x2de765["textures"][_0x2105b0], _0x478905, _0x59fc70);
    }
    function _0x3e34a9(_0x519a41) {
      _0x1fbe67["frontFace"](_0x519a41);
    }
    function _0x2f4c53(_0x5cb322, _0x504cc1, _0x5b9864, _0x130a2b) {
      for (var _0x18ba78 = 0; _0x18ba78 < _0x5cb322; _0x18ba78++) {
        var _0x674b39 = _0x1fbe67[_0x5b9864](), _0x4ffc9a = _0x674b39 && _0x2de765["getNewId"](_0x130a2b);
        _0x674b39 ? (_0x674b39["name"] = _0x4ffc9a, _0x130a2b[_0x4ffc9a] = _0x674b39) : _0x2de765["recordError"](1282), _0x16bc78[_0x504cc1 + _0x18ba78 * 4 >> 2] = _0x4ffc9a;
      }
    }
    function _0x24c561(_0x2acdb8, _0x186550) {
      _0x2f4c53(_0x2acdb8, _0x186550, "createBuffer", _0x2de765["buffers"]);
    }
    function _0x5c8c8c(_0x144930, _0x26789d) {
      _0x2f4c53(_0x144930, _0x26789d, "createFramebuffer", _0x2de765["framebuffers"]);
    }
    function _0xa49833(_0x2f7dc4, _0x5a4918) {
      _0x2f4c53(_0x2f7dc4, _0x5a4918, "createQuery", _0x2de765["queries"]);
    }
    function _0x244388(_0x54cf3e, _0x1d3373) {
      _0x2f4c53(_0x54cf3e, _0x1d3373, "createRenderbuffer", _0x2de765["renderbuffers"]);
    }
    function _0x3ebc4c(_0x4556ba, _0x2728c3) {
      _0x2f4c53(_0x4556ba, _0x2728c3, "createSampler", _0x2de765["samplers"]);
    }
    function _0x4df4ae(_0x354f4f, _0x3bf8db) {
      _0x2f4c53(_0x354f4f, _0x3bf8db, "createTexture", _0x2de765["textures"]);
    }
    function _0x16510a(_0x517547, _0x2597cc) {
      _0x2f4c53(_0x517547, _0x2597cc, "createVertexArray", _0x2de765["vaos"]);
    }
    function _0x218e4d(_0x328e86) {
      _0x1fbe67["generateMipmap"](_0x328e86);
    }
    function _0x1f5ed5(_0x25d6de, _0x406611, _0x808322, _0x87ac94, _0x31370f, _0xab8b64, _0x295121, _0x57c097) {
      _0x406611 = _0x2de765["programs"][_0x406611];
      var _0x403262 = _0x1fbe67[_0x25d6de](_0x406611, _0x808322);
      if (_0x403262) {
        var _0x1f66ee = _0x57c097 && _0x346537(_0x403262["name"], _0x57c097, _0x87ac94);
        if (_0x31370f) _0x16bc78[_0x31370f >> 2] = _0x1f66ee;
        if (_0xab8b64) _0x16bc78[_0xab8b64 >> 2] = _0x403262["size"];
        if (_0x295121) _0x16bc78[_0x295121 >> 2] = _0x403262["type"];
      }
    }
    function _0x215f31(_0x53c4e5, _0x16f720, _0x369597, _0x31ff98, _0x54978b, _0x402eb6, _0x5b1ec9) {
      _0x1f5ed5("getActiveAttrib", _0x53c4e5, _0x16f720, _0x369597, _0x31ff98, _0x54978b, _0x402eb6, _0x5b1ec9);
    }
    function _0x42f90d(_0x6d8abf, _0x4dd5f5, _0x87d7af, _0xd07a19, _0x56e87f, _0x3db30d, _0x3f9766) {
      _0x1f5ed5("getActiveUniform", _0x6d8abf, _0x4dd5f5, _0x87d7af, _0xd07a19, _0x56e87f, _0x3db30d, _0x3f9766);
    }
    function _0xdbd5b4(_0x2bd17f, _0x3798b5, _0x118fc4, _0x25a7fc, _0x3491da) {
      _0x2bd17f = _0x2de765["programs"][_0x2bd17f];
      var _0x2d3f16 = _0x1fbe67["getActiveUniformBlockName"](_0x2bd17f, _0x3798b5);
      if (!_0x2d3f16) return;
      if (_0x3491da && _0x118fc4 > 0) {
        var _0x3e5b2e = _0x346537(_0x2d3f16, _0x3491da, _0x118fc4);
        if (_0x25a7fc) _0x16bc78[_0x25a7fc >> 2] = _0x3e5b2e;
      } else {
        if (_0x25a7fc) _0x16bc78[_0x25a7fc >> 2] = 0;
      }
    }
    function _0x1d72d1(_0x1242cb, _0x2cc89c, _0x4a04db, _0x4c3db2) {
      if (!_0x4c3db2) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1242cb = _0x2de765["programs"][_0x1242cb];
      if (_0x4a04db == 35393) {
        var _0x3a0081 = _0x1fbe67["getActiveUniformBlockName"](_0x1242cb, _0x2cc89c);
        _0x16bc78[_0x4c3db2 >> 2] = _0x3a0081["length"] + 1;
        return;
      }
      var _0x7dc4ab = _0x1fbe67["getActiveUniformBlockParameter"](_0x1242cb, _0x2cc89c, _0x4a04db);
      if (_0x7dc4ab === null) return;
      if (_0x4a04db == 35395) for (var _0xc881a0 = 0; _0xc881a0 < _0x7dc4ab["length"]; _0xc881a0++) {
        _0x16bc78[_0x4c3db2 + _0xc881a0 * 4 >> 2] = _0x7dc4ab[_0xc881a0];
      } else _0x16bc78[_0x4c3db2 >> 2] = _0x7dc4ab;
    }
    function _0xfd9b86(_0x1f3ba6, _0x33f101, _0x197d9d, _0x1080d8, _0x879a18) {
      if (!_0x879a18) {
        _0x2de765["recordError"](1281);
        return;
      }
      if (_0x33f101 > 0 && _0x197d9d == 0) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1f3ba6 = _0x2de765["programs"][_0x1f3ba6];
      var _0x3e8554 = [];
      for (var _0x58a2d7 = 0; _0x58a2d7 < _0x33f101; _0x58a2d7++) {
        _0x3e8554["push"](_0x16bc78[_0x197d9d + _0x58a2d7 * 4 >> 2]);
      }
      var _0x188fd8 = _0x1fbe67["getActiveUniforms"](_0x1f3ba6, _0x3e8554, _0x1080d8);
      if (!_0x188fd8) return;
      var _0x45574a = _0x188fd8["length"];
      for (var _0x58a2d7 = 0; _0x58a2d7 < _0x45574a; _0x58a2d7++) {
        _0x16bc78[_0x879a18 + _0x58a2d7 * 4 >> 2] = _0x188fd8[_0x58a2d7];
      }
    }
    function _0x227555(_0x4b0e20, _0x54c070) {
      return _0x1fbe67["getAttribLocation"](_0x2de765["programs"][_0x4b0e20], _0x18a291(_0x54c070));
    }
    function _0x1dcf28(_0x325510, _0x57fec3, _0xb55297, _0x520220) {
      if (!_0x520220) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1fbe67["getBufferSubData"](_0x325510, _0x57fec3, _0x3106f7, _0x520220, _0xb55297);
    }
    function _0x2db2b8() {
      var _0x10d395 = _0x1fbe67["getError"]() || _0x2de765["lastError"];
      return _0x2de765["lastError"] = 0, _0x10d395;
    }
    function _0x5bbc16(_0x465851, _0x3bdef2, _0x550fec, _0x1a1a6a) {
      var _0x5cdf52 = _0x1fbe67["getFramebufferAttachmentParameter"](_0x465851, _0x3bdef2, _0x550fec);
      (_0x5cdf52 instanceof WebGLRenderbuffer || _0x5cdf52 instanceof WebGLTexture) && (_0x5cdf52 = _0x5cdf52["name"] | 0), _0x16bc78[_0x1a1a6a >> 2] = _0x5cdf52;
    }
    function _0x81a647(_0x2bc20e, _0x341252) {
      _0x47859c[_0x2bc20e >> 2] = _0x341252, _0x47859c[_0x2bc20e + 4 >> 2] = (_0x341252 - _0x47859c[_0x2bc20e >> 2]) / 4294967296;
    }
    function _0x157095(_0x332d90, _0x4ed5df, _0x24a9f6, _0x249bf7) {
      if (!_0x24a9f6) {
        _0x2de765["recordError"](1281);
        return;
      }
      var _0x15bcca = _0x1fbe67["getIndexedParameter"](_0x332d90, _0x4ed5df), _0x7d7c0b;
      switch (typeof _0x15bcca) {
        case "boolean":
          _0x7d7c0b = _0x15bcca ? 1 : 0;
          break;
        case "number":
          _0x7d7c0b = _0x15bcca;
          break;
        case "object":
          if (_0x15bcca === null) switch (_0x332d90) {
            case 35983:
            case 35368:
              _0x7d7c0b = 0;
              break;
            default:
              {
                _0x2de765["recordError"](1280);
                return;
              }
          } else {
            if (_0x15bcca instanceof WebGLBuffer) _0x7d7c0b = _0x15bcca["name"] | 0; else {
              _0x2de765["recordError"](1280);
              return;
            }
          }
          break;
        default:
          _0x2de765["recordError"](1280);
          return;
      }
      switch (_0x249bf7) {
        case 1:
          _0x81a647(_0x24a9f6, _0x7d7c0b);
          break;
        case 0:
          _0x16bc78[_0x24a9f6 >> 2] = _0x7d7c0b;
          break;
        case 2:
          _0x2a94e1[_0x24a9f6 >> 2] = _0x7d7c0b;
          break;
        case 4:
          _0x107f71[_0x24a9f6 >> 0] = _0x7d7c0b ? 1 : 0;
          break;
        default:
          throw "internal emscriptenWebGLGetIndexed() error, bad type: " + _0x249bf7;
      }
    }
    function _0x55c264(_0x208eb9, _0x1e9e00, _0x3fbd9e) {
      _0x157095(_0x208eb9, _0x1e9e00, _0x3fbd9e, 0);
    }
    function _0x3d4a63(_0x5c2212, _0x432c3b, _0x376381) {
      if (!_0x432c3b) {
        _0x2de765["recordError"](1281);
        return;
      }
      var _0x19fb50 = undefined;
      switch (_0x5c2212) {
        case 36346:
          _0x19fb50 = 1;
          break;
        case 36344:
          _0x376381 != 0 && _0x376381 != 1 && _0x2de765["recordError"](1280);
          return;
        case 34814:
        case 36345:
          _0x19fb50 = 0;
          break;
        case 34466:
          var _0x2b8c7c = _0x1fbe67["getParameter"](34467);
          _0x19fb50 = _0x2b8c7c ? _0x2b8c7c["length"] : 0;
          break;
        case 33390:
          _0x19fb50 = 1048576;
          break;
        case 33309:
          if (_0x2de765["currentContext"]["version"] < 2) {
            _0x2de765["recordError"](1282);
            return;
          }
          var _0x1b8fba = _0x1fbe67["getSupportedExtensions"]() || [];
          _0x19fb50 = 2 * _0x1b8fba["length"];
          break;
        case 33307:
        case 33308:
          if (_0x2de765["currentContext"]["version"] < 2) {
            _0x2de765["recordError"](1280);
            return;
          }
          _0x19fb50 = _0x5c2212 == 33307 ? 3 : 0;
          break;
      }
      if (_0x19fb50 === undefined) {
        var _0x410519 = _0x1fbe67["getParameter"](_0x5c2212);
        switch (typeof _0x410519) {
          case "number":
            _0x19fb50 = _0x410519;
            break;
          case "boolean":
            _0x19fb50 = _0x410519 ? 1 : 0;
            break;
          case "string":
            _0x2de765["recordError"](1280);
            return;
          case "object":
            if (_0x410519 === null) switch (_0x5c2212) {
              case 34964:
              case 35725:
              case 34965:
              case 36006:
              case 36007:
              case 32873:
              case 34229:
              case 36662:
              case 36663:
              case 35053:
              case 35055:
              case 36010:
              case 35097:
              case 35869:
              case 32874:
              case 36389:
              case 35983:
              case 35368:
              case 34068:
                {
                  _0x19fb50 = 0;
                  break;
                }
              default:
                {
                  _0x2de765["recordError"](1280);
                  return;
                }
            } else {
              if (_0x410519 instanceof Float32Array || _0x410519 instanceof Uint32Array || _0x410519 instanceof Int32Array || _0x410519 instanceof Array) {
                for (var _0x9c41f7 = 0; _0x9c41f7 < _0x410519["length"]; ++_0x9c41f7) {
                  switch (_0x376381) {
                    case 0:
                      _0x16bc78[_0x432c3b + _0x9c41f7 * 4 >> 2] = _0x410519[_0x9c41f7];
                      break;
                    case 2:
                      _0x2a94e1[_0x432c3b + _0x9c41f7 * 4 >> 2] = _0x410519[_0x9c41f7];
                      break;
                    case 4:
                      _0x107f71[_0x432c3b + _0x9c41f7 >> 0] = _0x410519[_0x9c41f7] ? 1 : 0;
                      break;
                  }
                }
                return;
              } else try {
                _0x19fb50 = _0x410519["name"] | 0;
              } catch (_0x3fb524) {
                _0x2de765["recordError"](1280), _0x1835dc("GL_INVALID_ENUM in glGet" + _0x376381 + "v: Unknown object returned from WebGL getParameter(" + _0x5c2212 + ")! (error: " + _0x3fb524 + ")");
                return;
              }
            }
            break;
          default:
            _0x2de765["recordError"](1280), _0x1835dc("GL_INVALID_ENUM in glGet" + _0x376381 + "v: Native code calling glGet" + _0x376381 + "v(" + _0x5c2212 + ") and it returns " + _0x410519 + " of type " + typeof _0x410519 + "!");
            return;
        }
      }
      switch (_0x376381) {
        case 1:
          _0x81a647(_0x432c3b, _0x19fb50);
          break;
        case 0:
          _0x16bc78[_0x432c3b >> 2] = _0x19fb50;
          break;
        case 2:
          _0x2a94e1[_0x432c3b >> 2] = _0x19fb50;
          break;
        case 4:
          _0x107f71[_0x432c3b >> 0] = _0x19fb50 ? 1 : 0;
          break;
      }
    }
    function _0x424c36(_0x385f85, _0x2b2083) {
      _0x3d4a63(_0x385f85, _0x2b2083, 0);
    }
    function _0x4100d6(_0x2c682, _0x2823fd, _0x42cb1d, _0x17542a, _0x3f980a) {
      if (_0x17542a < 0) {
        _0x2de765["recordError"](1281);
        return;
      }
      if (!_0x3f980a) {
        _0x2de765["recordError"](1281);
        return;
      }
      var _0x2b3112 = _0x1fbe67["getInternalformatParameter"](_0x2c682, _0x2823fd, _0x42cb1d);
      if (_0x2b3112 === null) return;
      for (var _0x91bde5 = 0; _0x91bde5 < _0x2b3112["length"] && _0x91bde5 < _0x17542a; ++_0x91bde5) {
        _0x16bc78[_0x3f980a + _0x91bde5 * 4 >> 2] = _0x2b3112[_0x91bde5];
      }
    }
    function _0x45ac00(_0x269c01, _0x5829e2, _0xe05169, _0x36d0d3, _0x5474dd) {
      _0x2de765["recordError"](1282);
    }
    function _0x261e33(_0x210009, _0x2a18b3, _0x4e984d, _0x57c767) {
      var _0x232042 = _0x1fbe67["getProgramInfoLog"](_0x2de765["programs"][_0x210009]);
      if (_0x232042 === null) _0x232042 = "(unknown error)";
      var _0x49433a = _0x2a18b3 > 0 && _0x57c767 ? _0x346537(_0x232042, _0x57c767, _0x2a18b3) : 0;
      if (_0x4e984d) _0x16bc78[_0x4e984d >> 2] = _0x49433a;
    }
    function _0x3ff354(_0xa1e941, _0x483fd6, _0x477410) {
      if (!_0x477410) {
        _0x2de765["recordError"](1281);
        return;
      }
      if (_0xa1e941 >= _0x2de765["counter"]) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0xa1e941 = _0x2de765["programs"][_0xa1e941];
      if (_0x483fd6 == 35716) {
        var _0x5407cf = _0x1fbe67["getProgramInfoLog"](_0xa1e941);
        if (_0x5407cf === null) _0x5407cf = "(unknown error)";
        _0x16bc78[_0x477410 >> 2] = _0x5407cf["length"] + 1;
      } else {
        if (_0x483fd6 == 35719) {
          if (!_0xa1e941["maxUniformLength"]) for (var _0x5c215f = 0; _0x5c215f < _0x1fbe67["getProgramParameter"](_0xa1e941, 35718); ++_0x5c215f) {
            _0xa1e941["maxUniformLength"] = Math["max"](_0xa1e941["maxUniformLength"], _0x1fbe67["getActiveUniform"](_0xa1e941, _0x5c215f)["name"]["length"] + 1);
          }
          _0x16bc78[_0x477410 >> 2] = _0xa1e941["maxUniformLength"];
        } else {
          if (_0x483fd6 == 35722) {
            if (!_0xa1e941["maxAttributeLength"]) for (var _0x5c215f = 0; _0x5c215f < _0x1fbe67["getProgramParameter"](_0xa1e941, 35721); ++_0x5c215f) {
              _0xa1e941["maxAttributeLength"] = Math["max"](_0xa1e941["maxAttributeLength"], _0x1fbe67["getActiveAttrib"](_0xa1e941, _0x5c215f)["name"]["length"] + 1);
            }
            _0x16bc78[_0x477410 >> 2] = _0xa1e941["maxAttributeLength"];
          } else {
            if (_0x483fd6 == 35381) {
              if (!_0xa1e941["maxUniformBlockNameLength"]) for (var _0x5c215f = 0; _0x5c215f < _0x1fbe67["getProgramParameter"](_0xa1e941, 35382); ++_0x5c215f) {
                _0xa1e941["maxUniformBlockNameLength"] = Math["max"](_0xa1e941["maxUniformBlockNameLength"], _0x1fbe67["getActiveUniformBlockName"](_0xa1e941, _0x5c215f)["length"] + 1);
              }
              _0x16bc78[_0x477410 >> 2] = _0xa1e941["maxUniformBlockNameLength"];
            } else _0x16bc78[_0x477410 >> 2] = _0x1fbe67["getProgramParameter"](_0xa1e941, _0x483fd6);
          }
        }
      }
    }
    function _0x5a4543(_0x3f4840, _0x5a6a45, _0x4eced3) {
      if (!_0x4eced3) {
        _0x2de765["recordError"](1281);
        return;
      }
      var _0x15f45e = _0x2de765["queries"][_0x3f4840], _0x32ea70 = _0x1fbe67["getQueryParameter"](_0x15f45e, _0x5a6a45), _0x466b25;
      typeof _0x32ea70 == "boolean" ? _0x466b25 = _0x32ea70 ? 1 : 0 : _0x466b25 = _0x32ea70, _0x16bc78[_0x4eced3 >> 2] = _0x466b25;
    }
    function _0x3e2d18(_0xe12ebe, _0x1437d9, _0x25a42b) {
      if (!_0x25a42b) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x16bc78[_0x25a42b >> 2] = _0x1fbe67["getQuery"](_0xe12ebe, _0x1437d9);
    }
    function _0x8b3a3f(_0x230259, _0x57b6cc, _0x5c74be) {
      if (!_0x5c74be) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x16bc78[_0x5c74be >> 2] = _0x1fbe67["getRenderbufferParameter"](_0x230259, _0x57b6cc);
    }
    function _0x3229b4(_0x1a4640, _0x58eeea, _0x45ce37, _0x2116c9) {
      var _0x18c674 = _0x1fbe67["getShaderInfoLog"](_0x2de765["shaders"][_0x1a4640]);
      if (_0x18c674 === null) _0x18c674 = "(unknown error)";
      var _0x4c6684 = _0x58eeea > 0 && _0x2116c9 ? _0x346537(_0x18c674, _0x2116c9, _0x58eeea) : 0;
      if (_0x45ce37) _0x16bc78[_0x45ce37 >> 2] = _0x4c6684;
    }
    function _0x4846d1(_0x263664, _0x212bd5, _0x1c3191, _0xf08dd8) {
      var _0x1931b5 = _0x1fbe67["getShaderPrecisionFormat"](_0x263664, _0x212bd5);
      _0x16bc78[_0x1c3191 >> 2] = _0x1931b5["rangeMin"], _0x16bc78[_0x1c3191 + 4 >> 2] = _0x1931b5["rangeMax"], _0x16bc78[_0xf08dd8 >> 2] = _0x1931b5["precision"];
    }
    function _0x3aef62(_0x4a79f9, _0x45ab44, _0x519649, _0x113e05) {
      var _0xb26999 = _0x1fbe67["getShaderSource"](_0x2de765["shaders"][_0x4a79f9]);
      if (!_0xb26999) return;
      var _0x32b89f = _0x45ab44 > 0 && _0x113e05 ? _0x346537(_0xb26999, _0x113e05, _0x45ab44) : 0;
      if (_0x519649) _0x16bc78[_0x519649 >> 2] = _0x32b89f;
    }
    function _0x30ebb4(_0x167b8c, _0x5eb133, _0x5bf1cc) {
      if (!_0x5bf1cc) {
        _0x2de765["recordError"](1281);
        return;
      }
      if (_0x5eb133 == 35716) {
        var _0x540cf8 = _0x1fbe67["getShaderInfoLog"](_0x2de765["shaders"][_0x167b8c]);
        if (_0x540cf8 === null) _0x540cf8 = "(unknown error)";
        var _0x480da1 = _0x540cf8 ? _0x540cf8["length"] + 1 : 0;
        _0x16bc78[_0x5bf1cc >> 2] = _0x480da1;
      } else {
        if (_0x5eb133 == 35720) {
          var _0x2c1f1b = _0x1fbe67["getShaderSource"](_0x2de765["shaders"][_0x167b8c]), _0xc47ae0 = _0x2c1f1b ? _0x2c1f1b["length"] + 1 : 0;
          _0x16bc78[_0x5bf1cc >> 2] = _0xc47ae0;
        } else _0x16bc78[_0x5bf1cc >> 2] = _0x1fbe67["getShaderParameter"](_0x2de765["shaders"][_0x167b8c], _0x5eb133);
      }
    }
    function _0x5161b7(_0x57ee17) {
      var _0x496a4c = _0x2de765["stringCache"][_0x57ee17];
      if (!_0x496a4c) {
        switch (_0x57ee17) {
          case 7939:
            var _0x4d64dc = _0x1fbe67["getSupportedExtensions"]() || [];
            _0x4d64dc = _0x4d64dc["concat"](_0x4d64dc["map"](function (_0x280528) {
              return "GL_" + _0x280528;
            })), _0x496a4c = _0x3e343a(_0x4d64dc["join"](" "));
            break;
          case 7936:
          case 7937:
          case 37445:
          case 37446:
            var _0x3c7a92 = _0x1fbe67["getParameter"](_0x57ee17);
            !_0x3c7a92 && _0x2de765["recordError"](1280);
            _0x496a4c = _0x3c7a92 && _0x3e343a(_0x3c7a92);
            break;
          case 7938:
            var _0x26718f = _0x1fbe67["getParameter"](7938);
            if (_0x2de765["currentContext"]["version"] >= 2) _0x26718f = "OpenGL ES 3.0 (" + _0x26718f + ")"; else _0x26718f = "OpenGL ES 2.0 (" + _0x26718f + ")";
            _0x496a4c = _0x3e343a(_0x26718f);
            break;
          case 35724:
            var _0x47d903 = _0x1fbe67["getParameter"](35724), _0x114c16 = /^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/, _0x2e1f8c = _0x47d903["match"](_0x114c16);
            if (_0x2e1f8c !== null) {
              if (_0x2e1f8c[1]["length"] == 3) _0x2e1f8c[1] = _0x2e1f8c[1] + "0";
              _0x47d903 = "OpenGL ES GLSL ES " + _0x2e1f8c[1] + " (" + _0x47d903 + ")";
            }
            _0x496a4c = _0x3e343a(_0x47d903);
            break;
          default:
            _0x2de765["recordError"](1280);
        }
        _0x2de765["stringCache"][_0x57ee17] = _0x496a4c;
      }
      return _0x496a4c;
    }
    function _0x43094d(_0x2980ad, _0x312ae9) {
      if (_0x2de765["currentContext"]["version"] < 2) return _0x2de765["recordError"](1282), 0;
      var _0x273b19 = _0x2de765["stringiCache"][_0x2980ad];
      if (_0x273b19) {
        if (_0x312ae9 < 0 || _0x312ae9 >= _0x273b19["length"]) return _0x2de765["recordError"](1281), 0;
        return _0x273b19[_0x312ae9];
      }
      switch (_0x2980ad) {
        case 7939:
          var _0x1206d6 = _0x1fbe67["getSupportedExtensions"]() || [];
          _0x1206d6 = _0x1206d6["concat"](_0x1206d6["map"](function (_0x4365ea) {
            return "GL_" + _0x4365ea;
          })), _0x1206d6 = _0x1206d6["map"](function (_0x32764f) {
            return _0x3e343a(_0x32764f);
          }), _0x273b19 = _0x2de765["stringiCache"][_0x2980ad] = _0x1206d6;
          if (_0x312ae9 < 0 || _0x312ae9 >= _0x273b19["length"]) return _0x2de765["recordError"](1281), 0;
          return _0x273b19[_0x312ae9];
        default:
          _0x2de765["recordError"](1280);
          return 0;
      }
    }
    function _0x1b784b(_0x131ade, _0x77c599, _0x24e8d8) {
      if (!_0x24e8d8) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x16bc78[_0x24e8d8 >> 2] = _0x1fbe67["getTexParameter"](_0x131ade, _0x77c599);
    }
    function _0x3effbd(_0x1d556d, _0x24d425) {
      return _0x1fbe67["getUniformBlockIndex"](_0x2de765["programs"][_0x1d556d], _0x18a291(_0x24d425));
    }
    function _0x1a4bdd(_0x828c2e, _0x2e937e, _0xc648b4, _0x229275) {
      if (!_0x229275) {
        _0x2de765["recordError"](1281);
        return;
      }
      if (_0x2e937e > 0 && (_0xc648b4 == 0 || _0x229275 == 0)) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x828c2e = _0x2de765["programs"][_0x828c2e];
      var _0x1820b4 = [];
      for (var _0x34ad5c = 0; _0x34ad5c < _0x2e937e; _0x34ad5c++) _0x1820b4["push"](_0x18a291(_0x16bc78[_0xc648b4 + _0x34ad5c * 4 >> 2]));
      var _0x164d5b = _0x1fbe67["getUniformIndices"](_0x828c2e, _0x1820b4);
      if (!_0x164d5b) return;
      var _0x1e263c = _0x164d5b["length"];
      for (var _0x34ad5c = 0; _0x34ad5c < _0x1e263c; _0x34ad5c++) {
        _0x16bc78[_0x229275 + _0x34ad5c * 4 >> 2] = _0x164d5b[_0x34ad5c];
      }
    }
    function _0x5317fb(_0x43f58c) {
      return _0x43f58c["slice"](-1) == "]" && _0x43f58c["lastIndexOf"]("[");
    }
    function _0x1ab797(_0x17b7ad) {
      var _0x2d2a31 = _0x17b7ad["uniformLocsById"], _0x2b9d6e = _0x17b7ad["uniformSizeAndIdsByName"], _0x473cf9, _0x1287a3;
      if (!_0x2d2a31) {
        _0x17b7ad["uniformLocsById"] = _0x2d2a31 = {}, _0x17b7ad["uniformArrayNamesById"] = {};
        for (_0x473cf9 = 0; _0x473cf9 < _0x1fbe67["getProgramParameter"](_0x17b7ad, 35718); ++_0x473cf9) {
          var _0x23cbb2 = _0x1fbe67["getActiveUniform"](_0x17b7ad, _0x473cf9), _0x555352 = _0x23cbb2["name"], _0x2de6ff = _0x23cbb2["size"], _0x302b1a = _0x5317fb(_0x555352), _0x2002ca = _0x302b1a > 0 ? _0x555352["slice"](0, _0x302b1a) : _0x555352, _0x227494 = _0x2b9d6e[_0x2002ca] ? _0x2b9d6e[_0x2002ca][1] : _0x17b7ad["uniformIdCounter"];
          _0x17b7ad["uniformIdCounter"] = Math["max"](_0x227494 + _0x2de6ff, _0x17b7ad["uniformIdCounter"]), _0x2b9d6e[_0x2002ca] = [_0x2de6ff, _0x227494];
          for (_0x1287a3 = 0; _0x1287a3 < _0x2de6ff; ++_0x1287a3) {
            _0x2d2a31[_0x227494] = _0x1287a3, _0x17b7ad["uniformArrayNamesById"][_0x227494++] = _0x2002ca;
          }
        }
      }
    }
    function _0x23f82a(_0x30763f, _0xb791b7) {
      _0xb791b7 = _0x18a291(_0xb791b7);
      if (_0x30763f = _0x2de765["programs"][_0x30763f]) {
        _0x1ab797(_0x30763f);
        var _0x4b253e = _0x30763f["uniformLocsById"], _0x3512ef = 0, _0x370eb8 = _0xb791b7, _0x47c7ed = _0x5317fb(_0xb791b7);
        _0x47c7ed > 0 && (_0x3512ef = _0x33cf11(_0xb791b7["slice"](_0x47c7ed + 1)) >>> 0, _0x370eb8 = _0xb791b7["slice"](0, _0x47c7ed));
        var _0x2db22a = _0x30763f["uniformSizeAndIdsByName"][_0x370eb8];
        if (_0x2db22a && _0x3512ef < _0x2db22a[0]) {
          _0x3512ef += _0x2db22a[1];
          if (_0x4b253e[_0x3512ef] = _0x4b253e[_0x3512ef] || _0x1fbe67["getUniformLocation"](_0x30763f, _0xb791b7)) return _0x3512ef;
        }
      } else _0x2de765["recordError"](1281);
      return -1;
    }
    function _0x4f746f(_0x43bfec) {
      var _0x25b6f3 = _0x1fbe67["currentProgram"];
      if (_0x25b6f3) {
        var _0x160722 = _0x25b6f3["uniformLocsById"][_0x43bfec];
        return typeof _0x160722 == "number" && (_0x25b6f3["uniformLocsById"][_0x43bfec] = _0x160722 = _0x1fbe67["getUniformLocation"](_0x25b6f3, _0x25b6f3["uniformArrayNamesById"][_0x43bfec] + (_0x160722 > 0 ? "[" + _0x160722 + "]" : ""))), _0x160722;
      } else _0x2de765["recordError"](1282);
    }
    function _0x8f6024(_0x1f1b47, _0x30a298, _0x3953c8, _0x5eb341) {
      if (!_0x3953c8) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x1f1b47 = _0x2de765["programs"][_0x1f1b47], _0x1ab797(_0x1f1b47);
      var _0x52cfb9 = _0x1fbe67["getUniform"](_0x1f1b47, _0x4f746f(_0x30a298));
      if (typeof _0x52cfb9 == "number" || typeof _0x52cfb9 == "boolean") switch (_0x5eb341) {
        case 0:
          _0x16bc78[_0x3953c8 >> 2] = _0x52cfb9;
          break;
        case 2:
          _0x2a94e1[_0x3953c8 >> 2] = _0x52cfb9;
          break;
      } else for (var _0x29292e = 0; _0x29292e < _0x52cfb9["length"]; _0x29292e++) {
        switch (_0x5eb341) {
          case 0:
            _0x16bc78[_0x3953c8 + _0x29292e * 4 >> 2] = _0x52cfb9[_0x29292e];
            break;
          case 2:
            _0x2a94e1[_0x3953c8 + _0x29292e * 4 >> 2] = _0x52cfb9[_0x29292e];
            break;
        }
      }
    }
    function _0x5620aa(_0x409d5b, _0x4ddb26, _0x25b963) {
      _0x8f6024(_0x409d5b, _0x4ddb26, _0x25b963, 0);
    }
    function _0x251609(_0x3f8ac2, _0x174a26, _0x26832f, _0x153af3) {
      if (!_0x26832f) {
        _0x2de765["recordError"](1281);
        return;
      }
      _0x2de765["currentContext"]["clientBuffers"][_0x3f8ac2]["enabled"] && _0x1835dc("glGetVertexAttrib*v on client-side array: not supported, bad data returned");
      var _0x5ae777 = _0x1fbe67["getVertexAttrib"](_0x3f8ac2, _0x174a26);
      if (_0x174a26 == 34975) _0x16bc78[_0x26832f >> 2] = _0x5ae777 && _0x5ae777["name"]; else {
        if (typeof _0x5ae777 == "number" || typeof _0x5ae777 == "boolean") switch (_0x153af3) {
          case 0:
            _0x16bc78[_0x26832f >> 2] = _0x5ae777;
            break;
          case 2:
            _0x2a94e1[_0x26832f >> 2] = _0x5ae777;
            break;
          case 5:
            _0x16bc78[_0x26832f >> 2] = Math["fround"](_0x5ae777);
            break;
        } else for (var _0x460694 = 0; _0x460694 < _0x5ae777["length"]; _0x460694++) {
          switch (_0x153af3) {
            case 0:
              _0x16bc78[_0x26832f + _0x460694 * 4 >> 2] = _0x5ae777[_0x460694];
              break;
            case 2:
              _0x2a94e1[_0x26832f + _0x460694 * 4 >> 2] = _0x5ae777[_0x460694];
              break;
            case 5:
              _0x16bc78[_0x26832f + _0x460694 * 4 >> 2] = Math["fround"](_0x5ae777[_0x460694]);
              break;
          }
        }
      }
    }
    function _0x4767b6(_0x56ef9c, _0x4b893c, _0x2d40b7) {
      _0x251609(_0x56ef9c, _0x4b893c, _0x2d40b7, 5);
    }
    function _0xa29a15(_0x4ed57f, _0x41a2c0, _0x305df6) {
      var _0x4ed6c9 = _0x2cc165[_0x41a2c0];
      for (var _0x3a412c = 0; _0x3a412c < _0x41a2c0; _0x3a412c++) {
        _0x4ed6c9[_0x3a412c] = _0x16bc78[_0x305df6 + _0x3a412c * 4 >> 2];
      }
      _0x1fbe67["invalidateFramebuffer"](_0x4ed57f, _0x4ed6c9);
    }
    function _0x550413(_0x2fcfae) {
      return _0x1fbe67["isEnabled"](_0x2fcfae);
    }
    function _0x3c7556(_0x530622) {
      var _0x3068a4 = _0x2de765["vaos"][_0x530622];
      if (!_0x3068a4) return 0;
      return _0x1fbe67["isVertexArray"](_0x3068a4);
    }
    function _0x525480(_0x2d8052) {
      _0x2d8052 = _0x2de765["programs"][_0x2d8052], _0x1fbe67["linkProgram"](_0x2d8052), _0x2d8052["uniformLocsById"] = 0, _0x2d8052["uniformSizeAndIdsByName"] = {}, [_0x2d8052["vs"], _0x2d8052["fs"]]["forEach"](function (_0x47097e) {
        Object["keys"](_0x47097e["explicitUniformLocations"])["forEach"](function (_0x3ac1b2) {
          var _0x51e1e7 = _0x47097e["explicitUniformLocations"][_0x3ac1b2];
          _0x2d8052["uniformSizeAndIdsByName"][_0x3ac1b2] = [1, _0x51e1e7], _0x2d8052["uniformIdCounter"] = Math["max"](_0x2d8052["uniformIdCounter"], _0x51e1e7 + 1);
        });
      });
      function _0x36d74d(_0x180424, _0x220ab2) {
        Object["keys"](_0x220ab2)["forEach"](function (_0x21d9cf) {
          _0x180424[_0x21d9cf] = _0x220ab2[_0x21d9cf];
        });
      }
      _0x2d8052["explicitUniformBindings"] = {}, _0x2d8052["explicitSamplerBindings"] = {}, [_0x2d8052["vs"], _0x2d8052["fs"]]["forEach"](function (_0x4b8116) {
        _0x36d74d(_0x2d8052["explicitUniformBindings"], _0x4b8116["explicitUniformBindings"]), _0x36d74d(_0x2d8052["explicitSamplerBindings"], _0x4b8116["explicitSamplerBindings"]);
      }), _0x2d8052["explicitProgramBindingsApplied"] = 0;
    }
    function _0x40626a(_0x12a5d0, _0x14cffd, _0x258ec5, _0x492b25) {
      if (_0x492b25 != 26 && _0x492b25 != 10) return _0x1835dc("glMapBufferRange is only supported when access is MAP_WRITE|INVALIDATE_BUFFER"), 0;
      if (!_0xa7d5c6(_0x12a5d0)) return _0x2de765["recordError"](1280), _0x1835dc("GL_INVALID_ENUM in glMapBufferRange"), 0;
      var _0x51aebb = _0x20b90f(_0x258ec5);
      if (!_0x51aebb) return 0;
      return _0x2de765["mappedBuffers"][_0x18e1b6(_0x12a5d0)] = {offset: _0x14cffd, length: _0x258ec5, mem: _0x51aebb, access: _0x492b25}, _0x51aebb;
    }
    function _0x19f4d1(_0x207d4e, _0x20b85a) {
      _0x207d4e == 3317 && (_0x2de765["unpackAlignment"] = _0x20b85a), _0x1fbe67["pixelStorei"](_0x207d4e, _0x20b85a);
    }
    function _0x56dd4c(_0x5b9c32, _0x2d89e1) {
      _0x1fbe67["polygonOffset"](_0x5b9c32, _0x2d89e1);
    }
    function _0x37be2b(_0x2f155c, _0x9ef82, _0x3314ce, _0x30db6a) {
      _0x2de765["recordError"](1280);
    }
    function _0x56cdd2(_0xb3fc8e, _0x47969e, _0x52f4fd) {
      _0x2de765["recordError"](1280);
    }
    function _0x28c52a(_0xe5774e) {
      _0x1fbe67["readBuffer"](_0xe5774e);
    }
    function _0x539c63(_0x5dedad, _0x5920a7, _0x388ef5, _0x3cf6a8) {
      function _0x1f6829(_0x22a586, _0x5da81f) {
        return _0x22a586 + _0x5da81f - 1 & -_0x5da81f;
      }
      var _0x3f87da = _0x5dedad * _0x388ef5, _0x2d52a7 = _0x1f6829(_0x3f87da, _0x3cf6a8);
      return _0x5920a7 * _0x2d52a7;
    }
    function _0x474772(_0x374d9d) {
      var _0x570b1d = {5: 3, 6: 4, 8: 2, 29502: 3, 29504: 4, 26917: 2, 26918: 2, 29846: 3, 29847: 4};
      return _0x570b1d[_0x374d9d - 6402] || 1;
    }
    function _0x42784c(_0x1143f8) {
      _0x1143f8 -= 5120;
      if (_0x1143f8 == 0) return _0x107f71;
      if (_0x1143f8 == 1) return _0x3106f7;
      if (_0x1143f8 == 2) return _0x55bab2;
      if (_0x1143f8 == 4) return _0x16bc78;
      if (_0x1143f8 == 6) return _0x2a94e1;
      if (_0x1143f8 == 5 || _0x1143f8 == 28922 || _0x1143f8 == 28520 || _0x1143f8 == 30779 || _0x1143f8 == 30782) return _0x47859c;
      return _0x2911fb;
    }
    function _0x23e7f1(_0x4ec217) {
      return 31 - Math["clz32"](_0x4ec217["BYTES_PER_ELEMENT"]);
    }
    function _0x4e98d4(_0x48cb87, _0x376416, _0x319896, _0x1f0c08, _0x138c8b, _0x266b0a) {
      var _0x3e03c2 = _0x42784c(_0x48cb87), _0x3acad4 = _0x23e7f1(_0x3e03c2), _0x2dbaef = 1 << _0x3acad4, _0x598c6d = _0x474772(_0x376416) * _0x2dbaef, _0x2dd97b = _0x539c63(_0x319896, _0x1f0c08, _0x598c6d, _0x2de765["unpackAlignment"]);
      return _0x3e03c2["subarray"](_0x138c8b >> _0x3acad4, _0x138c8b + _0x2dd97b >> _0x3acad4);
    }
    function _0x4a37a8(_0x42f120, _0x5ccfac, _0x13a963, _0x179972, _0x5f42d4, _0x33e2f3, _0x4026c0) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        if (_0x1fbe67["currentPixelPackBufferBinding"]) _0x1fbe67["readPixels"](_0x42f120, _0x5ccfac, _0x13a963, _0x179972, _0x5f42d4, _0x33e2f3, _0x4026c0); else {
          var _0x5bc337 = _0x42784c(_0x33e2f3);
          _0x1fbe67["readPixels"](_0x42f120, _0x5ccfac, _0x13a963, _0x179972, _0x5f42d4, _0x33e2f3, _0x5bc337, _0x4026c0 >> _0x23e7f1(_0x5bc337));
        }
        return;
      }
      var _0x27ad2a = _0x4e98d4(_0x33e2f3, _0x5f42d4, _0x13a963, _0x179972, _0x4026c0, _0x5f42d4);
      if (!_0x27ad2a) {
        _0x2de765["recordError"](1280);
        return;
      }
      _0x1fbe67["readPixels"](_0x42f120, _0x5ccfac, _0x13a963, _0x179972, _0x5f42d4, _0x33e2f3, _0x27ad2a);
    }
    function _0x15c52b(_0x3cc916, _0x4ca2b7, _0x1ae1f6, _0x12ed9c) {
      _0x1fbe67["renderbufferStorage"](_0x3cc916, _0x4ca2b7, _0x1ae1f6, _0x12ed9c);
    }
    function _0x26bc36(_0x13d8d7, _0x57136d, _0x4e9d88, _0x4e0751, _0x36b12a) {
      _0x1fbe67["renderbufferStorageMultisample"](_0x13d8d7, _0x57136d, _0x4e9d88, _0x4e0751, _0x36b12a);
    }
    function _0x3c5751(_0x223dd8, _0x1492e1, _0x39477a) {
      _0x1fbe67["samplerParameteri"](_0x2de765["samplers"][_0x223dd8], _0x1492e1, _0x39477a);
    }
    function _0x5d2cb3(_0x2fb9c2, _0x13d6a5, _0x34ec0f, _0x1b003f) {
      _0x1fbe67["scissor"](_0x2fb9c2, _0x13d6a5, _0x34ec0f, _0x1b003f);
    }
    function _0x4f1737(_0x7c31fa, _0x3a02b6, _0x2b7016 = "(", _0x399b9d = ")") {
      for (var _0x5800ba = 0; _0x3a02b6 < _0x7c31fa["length"]; ++_0x3a02b6) {
        if (_0x7c31fa[_0x3a02b6] == _0x2b7016) ++_0x5800ba;
        if (_0x7c31fa[_0x3a02b6] == _0x399b9d && --_0x5800ba == 0) return _0x3a02b6;
      }
    }
    function _0x341ccb(_0x22163d, _0x2dfc33 = {}) {
      var _0x214b9e = 0, _0x6a03b6 = _0x22163d["length"], _0x2a8001 = "", _0x3be4d8 = [1];
      _0x2dfc33["defined"] = _0x10c90f => {
        return _0x2dfc33[_0x10c90f[0]] ? 1 : 0;
      };
      function _0x30d188(_0x1f1054, _0x3af562) {
        return !(_0x1f1054["charCodeAt"](_0x3af562) > 32);
      }
      function _0x3be9de(_0x2f4a1b, _0x21cdfa) {
        while (!_0x30d188(_0x2f4a1b, _0x21cdfa)) ++_0x21cdfa;
        return _0x21cdfa;
      }
      function _0x38a7bf(_0x33954f, _0x45d309) {
        var _0x378260 = _0x33954f["charCodeAt"](_0x45d309);
        if (_0x378260 > 32) {
          if (_0x378260 < 48) return 1;
          if (_0x378260 < 58) return 2;
          if (_0x378260 < 65) return 1;
          if (_0x378260 < 91 || _0x378260 == 95) return 3;
          if (_0x378260 < 97) return 1;
          if (_0x378260 < 123) return 3;
          return 1;
        }
        return _0x378260 < 33 ? 0 : 4;
      }
      function _0x42551b(_0x1ea120, _0x66bdb) {
        var _0x27d133 = [], _0x339b9b = _0x1ea120["length"];
        for (var _0x306928 = 0; _0x306928 <= _0x339b9b; ++_0x306928) {
          var _0x142c59 = _0x38a7bf(_0x1ea120, _0x306928);
          if (_0x142c59 == 2 || _0x142c59 == 3) for (var _0x546a81 = _0x306928 + 1; _0x546a81 <= _0x339b9b; ++_0x546a81) {
            var _0x2773c8 = _0x38a7bf(_0x1ea120, _0x546a81);
            if (_0x2773c8 != _0x142c59 && (_0x2773c8 != 2 || _0x142c59 != 3)) {
              _0x27d133["push"](_0x1ea120["substring"](_0x306928, _0x546a81)), _0x306928 = _0x546a81 - 1;
              break;
            }
          } else {
            if (_0x142c59 == 1) {
              var _0x1b162e = _0x1ea120["substr"](_0x306928, 2);
              ["<=", ">=", "==", "!=", "&&", "||"]["includes"](_0x1b162e) ? (_0x27d133["push"](_0x1b162e), ++_0x306928) : _0x27d133["push"](_0x1ea120[_0x306928]);
            }
          }
        }
        return _0x27d133;
      }
      function _0x459433(_0x5b642e, _0x3fe005, _0x5647e) {
        if (_0x5647e === undefined) _0x5647e = _0x5b642e["length"];
        var _0x3ec6bd = _0x5b642e["length"], _0x3545ea = "";
        for (var _0xc6de27 = _0x3fe005; _0xc6de27 < _0x5647e; ++_0xc6de27) {
          var _0x54f3c2 = _0x38a7bf(_0x5b642e, _0xc6de27);
          if (_0x54f3c2 == 3) for (var _0x410e84 = _0xc6de27 + 1; _0x410e84 <= _0x5647e; ++_0x410e84) {
            var _0x55a60e = _0x38a7bf(_0x5b642e, _0x410e84);
            if (_0x55a60e != 2 && _0x55a60e != 3) {
              var _0x2b1dac = _0x5b642e["substring"](_0xc6de27, _0x410e84), _0x538e12 = _0x2dfc33[_0x2b1dac];
              if (_0x538e12) {
                var _0x3fb3f0 = _0x5b642e["substring"](_0x3fe005, _0xc6de27);
                if (_0x538e12["length"] && _0x5b642e[_0x410e84] == "(") {
                  var _0xbefb76 = _0x4f1737(_0x5b642e, _0x410e84);
                  _0x3fb3f0 += _0x538e12(_0x5b642e["substring"](_0x410e84 + 1, _0xbefb76)["split"](",")) + _0x5b642e["substring"](_0xbefb76 + 1, _0x5647e);
                } else _0x3fb3f0 += _0x538e12() + _0x5b642e["substring"](_0x410e84, _0x5647e);
                return _0x459433(_0x3fb3f0, 0);
              } else {
                _0x3545ea += _0x2b1dac, _0xc6de27 = _0x410e84 - 1;
                break;
              }
            }
          } else _0x3545ea += _0x5b642e[_0xc6de27];
        }
        return _0x3545ea;
      }
      function _0x57550c(_0x41e4fc) {
        while (_0x41e4fc["length"] > 1 || typeof _0x41e4fc[0] != "function") {
          _0x41e4fc = function (_0x13486c) {
            var _0x49de7d, _0x30e339, _0x34dd01, _0x4881a0 = -2;
            for (_0x30e339 = 0; _0x30e339 < _0x13486c["length"]; ++_0x30e339) {
              (_0x34dd01 = ["*", "/", "+", "-", "!", "<", "<=", ">", ">=", "==", "!=", "&&", "||", "("]["indexOf"](_0x13486c[_0x30e339])) > _0x4881a0 && (_0x49de7d = _0x30e339, _0x4881a0 = _0x34dd01);
            }
            if (_0x4881a0 == 13) {
              var _0x30e339 = _0x4f1737(_0x13486c, _0x49de7d);
              if (_0x30e339) return _0x13486c["splice"](_0x49de7d, _0x30e339 + 1 - _0x49de7d, _0x57550c(_0x13486c["slice"](_0x49de7d + 1, _0x30e339))), _0x13486c;
            }
            if (_0x4881a0 == 4) {
              _0x49de7d = _0x13486c["lastIndexOf"]("!");
              var _0x122922 = _0x57550c(_0x13486c["slice"](_0x49de7d + 1, _0x49de7d + 2));
              return _0x13486c["splice"](_0x49de7d, 2, function () {
                return !_0x122922();
              }), _0x13486c;
            }
            if (_0x4881a0 >= 0) {
              var _0x5ebd6c = _0x57550c(_0x13486c["slice"](0, _0x49de7d)), _0x282812 = _0x57550c(_0x13486c["slice"](_0x49de7d + 1));
              switch (_0x13486c[_0x49de7d]) {
                case "&&":
                  return [function () {
                    return _0x5ebd6c() && _0x282812();
                  }];
                case "||":
                  return [function () {
                    return _0x5ebd6c() || _0x282812();
                  }];
                case "==":
                  return [function () {
                    return _0x5ebd6c() == _0x282812();
                  }];
                case "!=":
                  return [function () {
                    return _0x5ebd6c() != _0x282812();
                  }];
                case "<":
                  return [function () {
                    return _0x5ebd6c() < _0x282812();
                  }];
                case "<=":
                  return [function () {
                    return _0x5ebd6c() <= _0x282812();
                  }];
                case ">":
                  return [function () {
                    return _0x5ebd6c() > _0x282812();
                  }];
                case ">=":
                  return [function () {
                    return _0x5ebd6c() >= _0x282812();
                  }];
                case "+":
                  return [function () {
                    return _0x5ebd6c() + _0x282812();
                  }];
                case "-":
                  return [function () {
                    return _0x5ebd6c() - _0x282812();
                  }];
                case "*":
                  return [function () {
                    return _0x5ebd6c() * _0x282812();
                  }];
                case "/":
                  return [function () {
                    return Math["floor"](_0x5ebd6c() / _0x282812());
                  }];
              }
            }
            var _0x1f598e = _0x33cf11(_0x13486c[_0x49de7d]);
            return [function () {
              return _0x1f598e;
            }];
          }(_0x41e4fc);
        }
        return _0x41e4fc[0];
      }
      for (; _0x214b9e < _0x6a03b6; ++_0x214b9e) {
        var _0x69b5e1 = _0x214b9e;
        _0x214b9e = _0x22163d["indexOf"]("\n", _0x214b9e);
        if (_0x214b9e < 0) _0x214b9e = _0x6a03b6;
        for (var _0x385c91 = _0x69b5e1; _0x385c91 < _0x214b9e && _0x30d188(_0x22163d, _0x385c91); ++_0x385c91) ;
        var _0x1d4431 = _0x3be4d8[_0x3be4d8["length"] - 1];
        if (_0x22163d[_0x385c91] != "#") {
          _0x1d4431 && (_0x2a8001 += _0x459433(_0x22163d, _0x69b5e1, _0x214b9e) + "\n");
          continue;
        }
        var _0x20d55b = _0x3be9de(_0x22163d, _0x385c91), _0xa23029 = _0x22163d["substring"](_0x385c91 + 1, _0x20d55b), _0x2c9cf6 = _0x22163d["substring"](_0x20d55b, _0x214b9e)["trim"]();
        switch (_0xa23029) {
          case "if":
            var _0x7ae818 = _0x42551b(_0x459433(_0x2c9cf6, 0)), _0x3ed9fd = _0x57550c(_0x7ae818), _0x194ad6 = _0x3ed9fd();
            _0x3be4d8["push"](!!_0x194ad6 * _0x3be4d8[_0x3be4d8["length"] - 1]);
            break;
          case "ifdef":
            _0x3be4d8["push"](!!_0x2dfc33[_0x2c9cf6] * _0x3be4d8[_0x3be4d8["length"] - 1]);
            break;
          case "ifndef":
            _0x3be4d8["push"](!_0x2dfc33[_0x2c9cf6] * _0x3be4d8[_0x3be4d8["length"] - 1]);
            break;
          case "else":
            _0x3be4d8[_0x3be4d8["length"] - 1] = 1 - _0x3be4d8[_0x3be4d8["length"] - 1];
            break;
          case "endif":
            _0x3be4d8["pop"]();
            break;
          case "define":
            if (_0x1d4431) {
              var _0xe649cf = _0x2c9cf6["indexOf"]("("), _0x18e98c = _0x3be9de(_0x2c9cf6, 0);
              if (_0x18e98c < _0xe649cf) _0xe649cf = 0;
              if (_0xe649cf > 0) {
                var _0x231ad3 = _0x2c9cf6["indexOf"](")", _0xe649cf);
                let _0x564d95 = _0x2c9cf6["substring"](_0xe649cf + 1, _0x231ad3)["split"](",")["map"](_0x40efa8 => _0x40efa8["trim"]()), _0x3ed2e3 = _0x42551b(_0x2c9cf6["substring"](_0x231ad3 + 1)["trim"]());
                _0x2dfc33[_0x2c9cf6["substring"](0, _0xe649cf)] = _0x5849e4 => {
                  var _0x411424 = "";
                  return _0x3ed2e3["forEach"](_0x582bdd => {
                    var _0x1eec37 = _0x564d95["indexOf"](_0x582bdd);
                    _0x411424 += _0x1eec37 >= 0 ? _0x5849e4[_0x1eec37] : _0x582bdd;
                  }), _0x411424;
                };
              } else {
                let _0x47ca39 = _0x459433(_0x2c9cf6["substring"](_0x18e98c + 1)["trim"](), 0);
                _0x2dfc33[_0x2c9cf6["substring"](0, _0x18e98c)] = () => _0x47ca39;
              }
            }
            break;
          case "undef":
            if (_0x1d4431) delete _0x2dfc33[_0x2c9cf6];
            break;
          default:
            if (_0xa23029 != "version" && _0xa23029 != "pragma" && _0xa23029 != "extension") {}
            _0x2a8001 += _0x459433(_0x22163d, _0x69b5e1, _0x214b9e) + "\n";
        }
      }
      return _0x2a8001;
    }
    function _0x1c283a(_0x337f9) {
      var _0x88575 = 0, _0x1b8f03 = "", _0x50c062, _0xba2294, _0x1f0535 = _0x337f9["length"];
      for (; _0x88575 < _0x1f0535; ++_0x88575) {
        _0x50c062 = _0x337f9[_0x88575];
        if (_0x50c062 == "/") {
          _0xba2294 = _0x337f9[_0x88575 + 1];
          if (_0xba2294 == "/") {
            while (_0x88575 < _0x1f0535 && _0x337f9[_0x88575 + 1] != "\n") ++_0x88575;
          } else {
            if (_0xba2294 == "*") {
              while (_0x88575 < _0x1f0535 && (_0x337f9[_0x88575 - 1] != "*" || _0x337f9[_0x88575] != "/")) ++_0x88575;
            } else _0x1b8f03 += _0x50c062;
          }
        } else _0x1b8f03 += _0x50c062;
      }
      return _0x1b8f03;
    }
    function _0x523189(_0xc139ab, _0x30954c, _0xb0c02c, _0x4d7a8c) {
      var _0x57e96b = _0x2de765["getSource"](_0xc139ab, _0x30954c, _0xb0c02c, _0x4d7a8c);
      _0x57e96b = _0x341ccb(_0x1c283a(_0x57e96b), {GL_FRAGMENT_PRECISION_HIGH: () => 1, GL_ES: () => 1, __VERSION__: () => _0x57e96b["includes"]("#version 300") ? 300 : 100});
      var _0xa53174 = /layout\s*\(\s*location\s*=\s*(-?\d+)\s*\)\s*(uniform\s+((lowp|mediump|highp)\s+)?\w+\s+(\w+))/g, _0x3c4f96 = {}, _0x410a0a;
      while (_0x410a0a = _0xa53174["exec"](_0x57e96b)) {
        _0x3c4f96[_0x410a0a[5]] = _0x33cf11(_0x410a0a[1]);
        if (!(_0x3c4f96[_0x410a0a[5]] >= 0 && _0x3c4f96[_0x410a0a[5]] < 1048576)) {
          _0x1835dc('Specified an out of range layout(location=x) directive "' + _0x3c4f96[_0x410a0a[5]] + '"! (' + _0x410a0a[0] + ")"), _0x2de765["recordError"](1281);
          return;
        }
      }
      _0x57e96b = _0x57e96b["replace"](_0xa53174, "$2"), _0x2de765["shaders"][_0xc139ab]["explicitUniformLocations"] = _0x3c4f96;
      var _0x182476 = /layout\s*\(.*?binding\s*=\s*(-?\d+).*?\)\s*uniform\s+(\w+)\s+(\w+)?/g, _0x54bc5b = {}, _0x131318 = {}, _0x4bc659;
      while (_0x4bc659 = _0x182476["exec"](_0x57e96b)) {
        var _0x2c4920 = 1;
        for (var _0x474d75 = _0x4bc659["index"]; _0x474d75 < _0x57e96b["length"] && _0x57e96b[_0x474d75] != ";"; ++_0x474d75) {
          if (_0x57e96b[_0x474d75] == "[") {
            _0x2c4920 = _0x33cf11(_0x57e96b["slice"](_0x474d75 + 1));
            break;
          }
          if (_0x57e96b[_0x474d75] == "{") _0x474d75 = _0x4f1737(_0x57e96b, _0x474d75, "{", "}") - 1;
        }
        var _0x3b2b33 = _0x33cf11(_0x4bc659[1]), _0x50bfa0 = 34930;
        _0x4bc659[3] && _0x4bc659[2]["indexOf"]("sampler") != -1 ? _0x54bc5b[_0x4bc659[3]] = [_0x3b2b33, _0x2c4920] : (_0x50bfa0 = 35374, _0x131318[_0x4bc659[2]] = [_0x3b2b33, _0x2c4920]);
        var _0x35af18 = _0x1fbe67["getParameter"](_0x50bfa0);
        if (!(_0x3b2b33 >= 0 && _0x3b2b33 + _0x2c4920 <= _0x35af18)) {
          _0x1835dc('Specified an out of range layout(binding=x) directive "' + _0x3b2b33 + '"! (' + _0x4bc659[0] + "). Valid range is [0, " + _0x35af18 + "-1]"), _0x2de765["recordError"](1281);
          return;
        }
      }
      _0x57e96b = _0x57e96b["replace"](/layout\s*\(.*?binding\s*=\s*([-\d]+).*?\)/g, ""), _0x57e96b = _0x57e96b["replace"](/(layout\s*\((.*?)),\s*binding\s*=\s*([-\d]+)\)/g, "$1)"), _0x57e96b = _0x57e96b["replace"](/layout\s*\(\s*binding\s*=\s*([-\d]+)\s*,(.*?)\)/g, "layout($2)"), _0x2de765["shaders"][_0xc139ab]["explicitSamplerBindings"] = _0x54bc5b, _0x2de765["shaders"][_0xc139ab]["explicitUniformBindings"] = _0x131318, _0x1fbe67["shaderSource"](_0x2de765["shaders"][_0xc139ab], _0x57e96b);
    }
    function _0x490ac2(_0x5a7f71, _0x4d698a, _0x2ce417, _0x953e27) {
      _0x1fbe67["stencilFuncSeparate"](_0x5a7f71, _0x4d698a, _0x2ce417, _0x953e27);
    }
    function _0x379670(_0x4e0388) {
      _0x1fbe67["stencilMask"](_0x4e0388);
    }
    function _0x16ac38(_0x1143ca, _0x7eea, _0x3d828b, _0x49cadf) {
      _0x1fbe67["stencilOpSeparate"](_0x1143ca, _0x7eea, _0x3d828b, _0x49cadf);
    }
    function _0xfd429a(_0x3f11c7, _0x4457bc, _0x5e2319, _0x1e7338, _0x4af41e, _0x41f153, _0x352f9e, _0xa7c540, _0x121d8f) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        if (_0x1fbe67["currentPixelUnpackBufferBinding"]) _0x1fbe67["texImage2D"](_0x3f11c7, _0x4457bc, _0x5e2319, _0x1e7338, _0x4af41e, _0x41f153, _0x352f9e, _0xa7c540, _0x121d8f); else {
          if (_0x121d8f) {
            var _0x5e5610 = _0x42784c(_0xa7c540);
            _0x1fbe67["texImage2D"](_0x3f11c7, _0x4457bc, _0x5e2319, _0x1e7338, _0x4af41e, _0x41f153, _0x352f9e, _0xa7c540, _0x5e5610, _0x121d8f >> _0x23e7f1(_0x5e5610));
          } else _0x1fbe67["texImage2D"](_0x3f11c7, _0x4457bc, _0x5e2319, _0x1e7338, _0x4af41e, _0x41f153, _0x352f9e, _0xa7c540, null);
        }
        return;
      }
      _0x1fbe67["texImage2D"](_0x3f11c7, _0x4457bc, _0x5e2319, _0x1e7338, _0x4af41e, _0x41f153, _0x352f9e, _0xa7c540, _0x121d8f ? _0x4e98d4(_0xa7c540, _0x352f9e, _0x1e7338, _0x4af41e, _0x121d8f, _0x5e2319) : null);
    }
    function _0x2ecf54(_0x4d3aa6, _0x335e76, _0x49bfe0, _0x3bd629, _0x152b1d, _0x356dd4, _0x10c2d9, _0x36560d, _0x141e6c, _0x3217d5) {
      if (_0x1fbe67["currentPixelUnpackBufferBinding"]) _0x1fbe67["texImage3D"](_0x4d3aa6, _0x335e76, _0x49bfe0, _0x3bd629, _0x152b1d, _0x356dd4, _0x10c2d9, _0x36560d, _0x141e6c, _0x3217d5); else {
        if (_0x3217d5) {
          var _0x49a6ff = _0x42784c(_0x141e6c);
          _0x1fbe67["texImage3D"](_0x4d3aa6, _0x335e76, _0x49bfe0, _0x3bd629, _0x152b1d, _0x356dd4, _0x10c2d9, _0x36560d, _0x141e6c, _0x49a6ff, _0x3217d5 >> _0x23e7f1(_0x49a6ff));
        } else _0x1fbe67["texImage3D"](_0x4d3aa6, _0x335e76, _0x49bfe0, _0x3bd629, _0x152b1d, _0x356dd4, _0x10c2d9, _0x36560d, _0x141e6c, null);
      }
    }
    function _0x510f42(_0x2279b0, _0x16cdd7, _0x4012b3) {
      _0x1fbe67["texParameterf"](_0x2279b0, _0x16cdd7, _0x4012b3);
    }
    function _0xd2233d(_0x42bfc5, _0x51cb55, _0x5e3ff9) {
      _0x1fbe67["texParameteri"](_0x42bfc5, _0x51cb55, _0x5e3ff9);
    }
    function _0x5ce000(_0x471af5, _0x1f5ee3, _0x4a7141) {
      var _0x5d19cc = _0x16bc78[_0x4a7141 >> 2];
      _0x1fbe67["texParameteri"](_0x471af5, _0x1f5ee3, _0x5d19cc);
    }
    function _0xabcf83(_0x28bbed, _0x527424, _0xc59ed0, _0x35f442, _0x1be4b6) {
      _0x1fbe67["texStorage2D"](_0x28bbed, _0x527424, _0xc59ed0, _0x35f442, _0x1be4b6);
    }
    function _0x278f2e(_0x4544fc, _0x462ac8, _0x4e2af9, _0x4635ea, _0x551c16, _0x5bef8c) {
      _0x1fbe67["texStorage3D"](_0x4544fc, _0x462ac8, _0x4e2af9, _0x4635ea, _0x551c16, _0x5bef8c);
    }
    function _0x168914(_0x2ea1e1, _0x196bc6, _0x1461af, _0x2f173f, _0xe4f742, _0x1a0ef3, _0x32831f, _0x5adf9c, _0x43e591) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        if (_0x1fbe67["currentPixelUnpackBufferBinding"]) _0x1fbe67["texSubImage2D"](_0x2ea1e1, _0x196bc6, _0x1461af, _0x2f173f, _0xe4f742, _0x1a0ef3, _0x32831f, _0x5adf9c, _0x43e591); else {
          if (_0x43e591) {
            var _0x3bae9f = _0x42784c(_0x5adf9c);
            _0x1fbe67["texSubImage2D"](_0x2ea1e1, _0x196bc6, _0x1461af, _0x2f173f, _0xe4f742, _0x1a0ef3, _0x32831f, _0x5adf9c, _0x3bae9f, _0x43e591 >> _0x23e7f1(_0x3bae9f));
          } else _0x1fbe67["texSubImage2D"](_0x2ea1e1, _0x196bc6, _0x1461af, _0x2f173f, _0xe4f742, _0x1a0ef3, _0x32831f, _0x5adf9c, null);
        }
        return;
      }
      var _0x3041be = null;
      if (_0x43e591) _0x3041be = _0x4e98d4(_0x5adf9c, _0x32831f, _0xe4f742, _0x1a0ef3, _0x43e591, 0);
      _0x1fbe67["texSubImage2D"](_0x2ea1e1, _0x196bc6, _0x1461af, _0x2f173f, _0xe4f742, _0x1a0ef3, _0x32831f, _0x5adf9c, _0x3041be);
    }
    function _0x200702(_0x2a5b70, _0x3d1881, _0x25a595, _0x16b648, _0x5efd95, _0x1110e6, _0x15703c, _0x5c74d4, _0x2f8fcc, _0xa45526, _0x467391) {
      if (_0x1fbe67["currentPixelUnpackBufferBinding"]) _0x1fbe67["texSubImage3D"](_0x2a5b70, _0x3d1881, _0x25a595, _0x16b648, _0x5efd95, _0x1110e6, _0x15703c, _0x5c74d4, _0x2f8fcc, _0xa45526, _0x467391); else {
        if (_0x467391) {
          var _0x3f00d6 = _0x42784c(_0xa45526);
          _0x1fbe67["texSubImage3D"](_0x2a5b70, _0x3d1881, _0x25a595, _0x16b648, _0x5efd95, _0x1110e6, _0x15703c, _0x5c74d4, _0x2f8fcc, _0xa45526, _0x3f00d6, _0x467391 >> _0x23e7f1(_0x3f00d6));
        } else _0x1fbe67["texSubImage3D"](_0x2a5b70, _0x3d1881, _0x25a595, _0x16b648, _0x5efd95, _0x1110e6, _0x15703c, _0x5c74d4, _0x2f8fcc, _0xa45526, null);
      }
    }
    var _0x134eb0 = [];
    function _0x2cfd8a(_0x15dd62, _0x5505aa, _0x2ba209) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform1fv"](_0x4f746f(_0x15dd62), _0x2a94e1, _0x2ba209 >> 2, _0x5505aa);
        return;
      }
      if (_0x5505aa <= 288) {
        var _0x25f0ca = _0x134eb0[_0x5505aa - 1];
        for (var _0x44faa9 = 0; _0x44faa9 < _0x5505aa; ++_0x44faa9) {
          _0x25f0ca[_0x44faa9] = _0x2a94e1[_0x2ba209 + 4 * _0x44faa9 >> 2];
        }
      } else var _0x25f0ca = _0x2a94e1["subarray"](_0x2ba209 >> 2, _0x2ba209 + _0x5505aa * 4 >> 2);
      _0x1fbe67["uniform1fv"](_0x4f746f(_0x15dd62), _0x25f0ca);
    }
    function _0x52f392(_0x4a4264, _0x58bbab) {
      _0x1fbe67["uniform1i"](_0x4f746f(_0x4a4264), _0x58bbab);
    }
    var _0x3be2c4 = [];
    function _0x1a28d8(_0x416155, _0x4cca5c, _0x56e5d7) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform1iv"](_0x4f746f(_0x416155), _0x16bc78, _0x56e5d7 >> 2, _0x4cca5c);
        return;
      }
      if (_0x4cca5c <= 288) {
        var _0x29e318 = _0x3be2c4[_0x4cca5c - 1];
        for (var _0x345c25 = 0; _0x345c25 < _0x4cca5c; ++_0x345c25) {
          _0x29e318[_0x345c25] = _0x16bc78[_0x56e5d7 + 4 * _0x345c25 >> 2];
        }
      } else var _0x29e318 = _0x16bc78["subarray"](_0x56e5d7 >> 2, _0x56e5d7 + _0x4cca5c * 4 >> 2);
      _0x1fbe67["uniform1iv"](_0x4f746f(_0x416155), _0x29e318);
    }
    function _0x19aea9(_0x200260, _0x51aee5, _0x5305b9) {
      _0x1fbe67["uniform1uiv"](_0x4f746f(_0x200260), _0x47859c, _0x5305b9 >> 2, _0x51aee5);
    }
    function _0x68ff15(_0x4738b1, _0x1a8c4f, _0x4d1332) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform2fv"](_0x4f746f(_0x4738b1), _0x2a94e1, _0x4d1332 >> 2, _0x1a8c4f * 2);
        return;
      }
      if (_0x1a8c4f <= 144) {
        var _0x26c105 = _0x134eb0[2 * _0x1a8c4f - 1];
        for (var _0x303743 = 0; _0x303743 < 2 * _0x1a8c4f; _0x303743 += 2) {
          _0x26c105[_0x303743] = _0x2a94e1[_0x4d1332 + 4 * _0x303743 >> 2], _0x26c105[_0x303743 + 1] = _0x2a94e1[_0x4d1332 + (4 * _0x303743 + 4) >> 2];
        }
      } else var _0x26c105 = _0x2a94e1["subarray"](_0x4d1332 >> 2, _0x4d1332 + _0x1a8c4f * 8 >> 2);
      _0x1fbe67["uniform2fv"](_0x4f746f(_0x4738b1), _0x26c105);
    }
    function _0x212469(_0x2b143e, _0x1e6276, _0x433400) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform2iv"](_0x4f746f(_0x2b143e), _0x16bc78, _0x433400 >> 2, _0x1e6276 * 2);
        return;
      }
      if (_0x1e6276 <= 144) {
        var _0x440abc = _0x3be2c4[2 * _0x1e6276 - 1];
        for (var _0x2e1012 = 0; _0x2e1012 < 2 * _0x1e6276; _0x2e1012 += 2) {
          _0x440abc[_0x2e1012] = _0x16bc78[_0x433400 + 4 * _0x2e1012 >> 2], _0x440abc[_0x2e1012 + 1] = _0x16bc78[_0x433400 + (4 * _0x2e1012 + 4) >> 2];
        }
      } else var _0x440abc = _0x16bc78["subarray"](_0x433400 >> 2, _0x433400 + _0x1e6276 * 8 >> 2);
      _0x1fbe67["uniform2iv"](_0x4f746f(_0x2b143e), _0x440abc);
    }
    function _0x534d36(_0x4c7b68, _0x321c6a, _0x595202) {
      _0x1fbe67["uniform2uiv"](_0x4f746f(_0x4c7b68), _0x47859c, _0x595202 >> 2, _0x321c6a * 2);
    }
    function _0x4685ad(_0x53102f, _0x15f39a, _0x4461fd) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform3fv"](_0x4f746f(_0x53102f), _0x2a94e1, _0x4461fd >> 2, _0x15f39a * 3);
        return;
      }
      if (_0x15f39a <= 96) {
        var _0x521854 = _0x134eb0[3 * _0x15f39a - 1];
        for (var _0x459962 = 0; _0x459962 < 3 * _0x15f39a; _0x459962 += 3) {
          _0x521854[_0x459962] = _0x2a94e1[_0x4461fd + 4 * _0x459962 >> 2], _0x521854[_0x459962 + 1] = _0x2a94e1[_0x4461fd + (4 * _0x459962 + 4) >> 2], _0x521854[_0x459962 + 2] = _0x2a94e1[_0x4461fd + (4 * _0x459962 + 8) >> 2];
        }
      } else var _0x521854 = _0x2a94e1["subarray"](_0x4461fd >> 2, _0x4461fd + _0x15f39a * 12 >> 2);
      _0x1fbe67["uniform3fv"](_0x4f746f(_0x53102f), _0x521854);
    }
    function _0x353820(_0x5bfc25, _0x113374, _0x9c84be) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform3iv"](_0x4f746f(_0x5bfc25), _0x16bc78, _0x9c84be >> 2, _0x113374 * 3);
        return;
      }
      if (_0x113374 <= 96) {
        var _0xdef7e9 = _0x3be2c4[3 * _0x113374 - 1];
        for (var _0x49a379 = 0; _0x49a379 < 3 * _0x113374; _0x49a379 += 3) {
          _0xdef7e9[_0x49a379] = _0x16bc78[_0x9c84be + 4 * _0x49a379 >> 2], _0xdef7e9[_0x49a379 + 1] = _0x16bc78[_0x9c84be + (4 * _0x49a379 + 4) >> 2], _0xdef7e9[_0x49a379 + 2] = _0x16bc78[_0x9c84be + (4 * _0x49a379 + 8) >> 2];
        }
      } else var _0xdef7e9 = _0x16bc78["subarray"](_0x9c84be >> 2, _0x9c84be + _0x113374 * 12 >> 2);
      _0x1fbe67["uniform3iv"](_0x4f746f(_0x5bfc25), _0xdef7e9);
    }
    function _0x335b71(_0x25e189, _0x2da618, _0x48ceee) {
      _0x1fbe67["uniform3uiv"](_0x4f746f(_0x25e189), _0x47859c, _0x48ceee >> 2, _0x2da618 * 3);
    }
    function _0x2c3422(_0x4d1730, _0x2b681a, _0x484e86) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform4fv"](_0x4f746f(_0x4d1730), _0x2a94e1, _0x484e86 >> 2, _0x2b681a * 4);
        return;
      }
      if (_0x2b681a <= 72) {
        var _0x3aceac = _0x134eb0[4 * _0x2b681a - 1], _0x20ed07 = _0x2a94e1;
        _0x484e86 >>= 2;
        for (var _0x187559 = 0; _0x187559 < 4 * _0x2b681a; _0x187559 += 4) {
          var _0x1ff312 = _0x484e86 + _0x187559;
          _0x3aceac[_0x187559] = _0x20ed07[_0x1ff312], _0x3aceac[_0x187559 + 1] = _0x20ed07[_0x1ff312 + 1], _0x3aceac[_0x187559 + 2] = _0x20ed07[_0x1ff312 + 2], _0x3aceac[_0x187559 + 3] = _0x20ed07[_0x1ff312 + 3];
        }
      } else var _0x3aceac = _0x2a94e1["subarray"](_0x484e86 >> 2, _0x484e86 + _0x2b681a * 16 >> 2);
      _0x1fbe67["uniform4fv"](_0x4f746f(_0x4d1730), _0x3aceac);
    }
    function _0x3f1cc8(_0x1885cc, _0x7509be, _0x1f109d) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniform4iv"](_0x4f746f(_0x1885cc), _0x16bc78, _0x1f109d >> 2, _0x7509be * 4);
        return;
      }
      if (_0x7509be <= 72) {
        var _0x42557a = _0x3be2c4[4 * _0x7509be - 1];
        for (var _0x2aa877 = 0; _0x2aa877 < 4 * _0x7509be; _0x2aa877 += 4) {
          _0x42557a[_0x2aa877] = _0x16bc78[_0x1f109d + 4 * _0x2aa877 >> 2], _0x42557a[_0x2aa877 + 1] = _0x16bc78[_0x1f109d + (4 * _0x2aa877 + 4) >> 2], _0x42557a[_0x2aa877 + 2] = _0x16bc78[_0x1f109d + (4 * _0x2aa877 + 8) >> 2], _0x42557a[_0x2aa877 + 3] = _0x16bc78[_0x1f109d + (4 * _0x2aa877 + 12) >> 2];
        }
      } else var _0x42557a = _0x16bc78["subarray"](_0x1f109d >> 2, _0x1f109d + _0x7509be * 16 >> 2);
      _0x1fbe67["uniform4iv"](_0x4f746f(_0x1885cc), _0x42557a);
    }
    function _0xc6f163(_0x20c20e, _0x39a242, _0x5c4a71) {
      _0x1fbe67["uniform4uiv"](_0x4f746f(_0x20c20e), _0x47859c, _0x5c4a71 >> 2, _0x39a242 * 4);
    }
    function _0x19682b(_0x2fba86, _0x587b94, _0x41a70e) {
      _0x2fba86 = _0x2de765["programs"][_0x2fba86], _0x1fbe67["uniformBlockBinding"](_0x2fba86, _0x587b94, _0x41a70e);
    }
    function _0x342a0d(_0x3f0d80, _0x590fc4, _0x54fb07, _0x905626) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniformMatrix3fv"](_0x4f746f(_0x3f0d80), !!_0x54fb07, _0x2a94e1, _0x905626 >> 2, _0x590fc4 * 9);
        return;
      }
      if (_0x590fc4 <= 32) {
        var _0x380d56 = _0x134eb0[9 * _0x590fc4 - 1];
        for (var _0x21389a = 0; _0x21389a < 9 * _0x590fc4; _0x21389a += 9) {
          _0x380d56[_0x21389a] = _0x2a94e1[_0x905626 + 4 * _0x21389a >> 2], _0x380d56[_0x21389a + 1] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 4) >> 2], _0x380d56[_0x21389a + 2] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 8) >> 2], _0x380d56[_0x21389a + 3] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 12) >> 2], _0x380d56[_0x21389a + 4] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 16) >> 2], _0x380d56[_0x21389a + 5] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 20) >> 2], _0x380d56[_0x21389a + 6] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 24) >> 2], _0x380d56[_0x21389a + 7] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 28) >> 2], _0x380d56[_0x21389a + 8] = _0x2a94e1[_0x905626 + (4 * _0x21389a + 32) >> 2];
        }
      } else var _0x380d56 = _0x2a94e1["subarray"](_0x905626 >> 2, _0x905626 + _0x590fc4 * 36 >> 2);
      _0x1fbe67["uniformMatrix3fv"](_0x4f746f(_0x3f0d80), !!_0x54fb07, _0x380d56);
    }
    function _0x126abd(_0x3d516f, _0x46fbe6, _0x262da1, _0x200e90) {
      if (_0x2de765["currentContext"]["version"] >= 2) {
        _0x1fbe67["uniformMatrix4fv"](_0x4f746f(_0x3d516f), !!_0x262da1, _0x2a94e1, _0x200e90 >> 2, _0x46fbe6 * 16);
        return;
      }
      if (_0x46fbe6 <= 18) {
        var _0x2a83b9 = _0x134eb0[16 * _0x46fbe6 - 1], _0x23b8d1 = _0x2a94e1;
        _0x200e90 >>= 2;
        for (var _0x46891b = 0; _0x46891b < 16 * _0x46fbe6; _0x46891b += 16) {
          var _0x158fb0 = _0x200e90 + _0x46891b;
          _0x2a83b9[_0x46891b] = _0x23b8d1[_0x158fb0], _0x2a83b9[_0x46891b + 1] = _0x23b8d1[_0x158fb0 + 1], _0x2a83b9[_0x46891b + 2] = _0x23b8d1[_0x158fb0 + 2], _0x2a83b9[_0x46891b + 3] = _0x23b8d1[_0x158fb0 + 3], _0x2a83b9[_0x46891b + 4] = _0x23b8d1[_0x158fb0 + 4], _0x2a83b9[_0x46891b + 5] = _0x23b8d1[_0x158fb0 + 5], _0x2a83b9[_0x46891b + 6] = _0x23b8d1[_0x158fb0 + 6], _0x2a83b9[_0x46891b + 7] = _0x23b8d1[_0x158fb0 + 7], _0x2a83b9[_0x46891b + 8] = _0x23b8d1[_0x158fb0 + 8], _0x2a83b9[_0x46891b + 9] = _0x23b8d1[_0x158fb0 + 9], _0x2a83b9[_0x46891b + 10] = _0x23b8d1[_0x158fb0 + 10], _0x2a83b9[_0x46891b + 11] = _0x23b8d1[_0x158fb0 + 11], _0x2a83b9[_0x46891b + 12] = _0x23b8d1[_0x158fb0 + 12], _0x2a83b9[_0x46891b + 13] = _0x23b8d1[_0x158fb0 + 13], _0x2a83b9[_0x46891b + 14] = _0x23b8d1[_0x158fb0 + 14], _0x2a83b9[_0x46891b + 15] = _0x23b8d1[_0x158fb0 + 15];
        }
      } else var _0x2a83b9 = _0x2a94e1["subarray"](_0x200e90 >> 2, _0x200e90 + _0x46fbe6 * 64 >> 2);
      _0x1fbe67["uniformMatrix4fv"](_0x4f746f(_0x3d516f), !!_0x262da1, _0x2a83b9);
    }
    function _0x53d728(_0x43ff41) {
      if (!_0xa7d5c6(_0x43ff41)) return _0x2de765["recordError"](1280), _0x1835dc("GL_INVALID_ENUM in glUnmapBuffer"), 0;
      var _0x4de349 = _0x18e1b6(_0x43ff41), _0x4b76cc = _0x2de765["mappedBuffers"][_0x4de349];
      if (!_0x4b76cc) return _0x2de765["recordError"](1282), _0x1835dc("buffer was never mapped in glUnmapBuffer"), 0;
      _0x2de765["mappedBuffers"][_0x4de349] = null;
      if (!(_0x4b76cc["access"] & 16)) _0x2de765["currentContext"]["version"] >= 2 ? _0x1fbe67["bufferSubData"](_0x43ff41, _0x4b76cc["offset"], _0x3106f7, _0x4b76cc["mem"], _0x4b76cc["length"]) : _0x1fbe67["bufferSubData"](_0x43ff41, _0x4b76cc["offset"], _0x3106f7["subarray"](_0x4b76cc["mem"], _0x4b76cc["mem"] + _0x4b76cc["length"]));
      return _0x54ce38(_0x4b76cc["mem"]), 1;
    }
    function _0x1d49df() {
      var _0x41162f = _0x1fbe67["currentProgram"];
      !_0x41162f["explicitProgramBindingsApplied"] && (_0x2de765["currentContext"]["version"] >= 2 && Object["keys"](_0x41162f["explicitUniformBindings"])["forEach"](function (_0x57a44f) {
        var _0x1bc4b1 = _0x41162f["explicitUniformBindings"][_0x57a44f];
        for (var _0xededb9 = 0; _0xededb9 < _0x1bc4b1[1]; ++_0xededb9) {
          var _0x41dc82 = _0x1fbe67["getUniformBlockIndex"](_0x41162f, _0x57a44f + (_0x1bc4b1[1] > 1 ? "[" + _0xededb9 + "]" : ""));
          _0x1fbe67["uniformBlockBinding"](_0x41162f, _0x41dc82, _0x1bc4b1[0] + _0xededb9);
        }
      }), Object["keys"](_0x41162f["explicitSamplerBindings"])["forEach"](function (_0x49b46f) {
        var _0x2365c4 = _0x41162f["explicitSamplerBindings"][_0x49b46f];
        for (var _0xe30d50 = 0; _0xe30d50 < _0x2365c4[1]; ++_0xe30d50) {
          _0x1fbe67["uniform1i"](_0x1fbe67["getUniformLocation"](_0x41162f, _0x49b46f + (_0xe30d50 ? "[" + _0xe30d50 + "]" : "")), _0x2365c4[0] + _0xe30d50);
        }
      }), _0x41162f["explicitProgramBindingsApplied"] = 1);
    }
    function _0x5a0ef8(_0x28cbfe) {
      _0x28cbfe = _0x2de765["programs"][_0x28cbfe], _0x1fbe67["useProgram"](_0x28cbfe), (_0x1fbe67["currentProgram"] = _0x28cbfe) && _0x1d49df();
    }
    function _0x583871(_0x588772) {
      _0x1fbe67["validateProgram"](_0x2de765["programs"][_0x588772]);
    }
    function _0x19af7d(_0x13bbb9, _0x3beccb, _0x20274c, _0x436e8d, _0x51673c) {
      _0x1fbe67["vertexAttrib4f"](_0x13bbb9, _0x3beccb, _0x20274c, _0x436e8d, _0x51673c);
    }
    function _0x3eff41(_0x3cdd95, _0x527767) {
      _0x1fbe67["vertexAttrib4f"](_0x3cdd95, _0x2a94e1[_0x527767 >> 2], _0x2a94e1[_0x527767 + 4 >> 2], _0x2a94e1[_0x527767 + 8 >> 2], _0x2a94e1[_0x527767 + 12 >> 2]);
    }
    function _0x3cf9c0(_0x159b86, _0x48caeb, _0x2e7b07, _0x3e7dac, _0x2bc286) {
      var _0x193ffc = _0x2de765["currentContext"]["clientBuffers"][_0x159b86];
      if (!_0x1fbe67["currentArrayBufferBinding"]) {
        _0x193ffc["size"] = _0x48caeb, _0x193ffc["type"] = _0x2e7b07, _0x193ffc["normalized"] = ![], _0x193ffc["stride"] = _0x3e7dac, _0x193ffc["ptr"] = _0x2bc286, _0x193ffc["clientside"] = !![], _0x193ffc["vertexAttribPointerAdaptor"] = function (_0x340e3f, _0x4900f4, _0x501a9e, _0x229bac, _0x50fa2a, _0x3d0749) {
          this["vertexAttribIPointer"](_0x340e3f, _0x4900f4, _0x501a9e, _0x50fa2a, _0x3d0749);
        };
        return;
      }
      _0x193ffc["clientside"] = ![], _0x1fbe67["vertexAttribIPointer"](_0x159b86, _0x48caeb, _0x2e7b07, _0x3e7dac, _0x2bc286);
    }
    function _0x50ae7b(_0x39f846, _0x1367c9, _0x36d808, _0x11b0bf, _0x37df91, _0x3f0c95) {
      var _0x4a02dc = _0x2de765["currentContext"]["clientBuffers"][_0x39f846];
      if (!_0x1fbe67["currentArrayBufferBinding"]) {
        _0x4a02dc["size"] = _0x1367c9, _0x4a02dc["type"] = _0x36d808, _0x4a02dc["normalized"] = _0x11b0bf, _0x4a02dc["stride"] = _0x37df91, _0x4a02dc["ptr"] = _0x3f0c95, _0x4a02dc["clientside"] = !![], _0x4a02dc["vertexAttribPointerAdaptor"] = function (_0x5b4b74, _0x4baabd, _0x1e25e0, _0x3c004e, _0x43f5bf, _0xbaba05) {
          this["vertexAttribPointer"](_0x5b4b74, _0x4baabd, _0x1e25e0, _0x3c004e, _0x43f5bf, _0xbaba05);
        };
        return;
      }
      _0x4a02dc["clientside"] = ![], _0x1fbe67["vertexAttribPointer"](_0x39f846, _0x1367c9, _0x36d808, !!_0x11b0bf, _0x37df91, _0x3f0c95);
    }
    function _0x16a1fb(_0x3e2bc8, _0x207efe, _0x2d7579, _0xd0a5fa) {
      _0x1fbe67["viewport"](_0x3e2bc8, _0x207efe, _0x2d7579, _0xd0a5fa);
    }
    function _0x3e53ee(_0x5953de) {
      return _0x5953de;
    }
    function _0x31bb46(_0x56f5cf) {
      _0x5584c4(_0x56f5cf);
    }
    function _0x9421ea(_0x43f6f7) {
      return _0x43f6f7 % 4 === 0 && (_0x43f6f7 % 100 !== 0 || _0x43f6f7 % 400 === 0);
    }
    function _0x2aca54(_0x9dd636, _0x444b82) {
      var _0x1c88f4 = 0;
      for (var _0x4d0dae = 0; _0x4d0dae <= _0x444b82; _0x1c88f4 += _0x9dd636[_0x4d0dae++]) {}
      return _0x1c88f4;
    }
    var _0x253f10 = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], _0x506bdb = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function _0x2f70bd(_0x72772, _0x277ba6) {
      var _0x3ebd9b = new Date(_0x72772["getTime"]());
      while (_0x277ba6 > 0) {
        var _0x5140cf = _0x9421ea(_0x3ebd9b["getFullYear"]()), _0x3429b8 = _0x3ebd9b["getMonth"](), _0x5bfd7f = (_0x5140cf ? _0x253f10 : _0x506bdb)[_0x3429b8];
        if (_0x277ba6 > _0x5bfd7f - _0x3ebd9b["getDate"]()) _0x277ba6 -= _0x5bfd7f - _0x3ebd9b["getDate"]() + 1, _0x3ebd9b["setDate"](1), _0x3429b8 < 11 ? _0x3ebd9b["setMonth"](_0x3429b8 + 1) : (_0x3ebd9b["setMonth"](0), _0x3ebd9b["setFullYear"](_0x3ebd9b["getFullYear"]() + 1)); else return _0x3ebd9b["setDate"](_0x3ebd9b["getDate"]() + _0x277ba6), _0x3ebd9b;
      }
      return _0x3ebd9b;
    }
    function _0x45ec38(_0x58f3bb, _0x47321d, _0x4430a6, _0x3688ee) {
      var _0x4786c7 = _0x16bc78[_0x3688ee + 40 >> 2], _0x5e3e7d = {tm_sec: _0x16bc78[_0x3688ee >> 2], tm_min: _0x16bc78[_0x3688ee + 4 >> 2], tm_hour: _0x16bc78[_0x3688ee + 8 >> 2], tm_mday: _0x16bc78[_0x3688ee + 12 >> 2], tm_mon: _0x16bc78[_0x3688ee + 16 >> 2], tm_year: _0x16bc78[_0x3688ee + 20 >> 2], tm_wday: _0x16bc78[_0x3688ee + 24 >> 2], tm_yday: _0x16bc78[_0x3688ee + 28 >> 2], tm_isdst: _0x16bc78[_0x3688ee + 32 >> 2], tm_gmtoff: _0x16bc78[_0x3688ee + 36 >> 2], tm_zone: _0x4786c7 ? _0x18a291(_0x4786c7) : ""}, _0x26f23f = _0x18a291(_0x4430a6), _0x2be6c6 = {"%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y"};
      for (var _0x2e8736 in _0x2be6c6) {
        _0x26f23f = _0x26f23f["replace"](new RegExp(_0x2e8736, "g"), _0x2be6c6[_0x2e8736]);
      }
      var _0x4a21d3 = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], _0x49603b = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      function _0x181262(_0xe6d409, _0x2fe567, _0x1b3dd4) {
        var _0x11608f = typeof _0xe6d409 == "number" ? _0xe6d409["toString"]() : _0xe6d409 || "";
        while (_0x11608f["length"] < _0x2fe567) {
          _0x11608f = _0x1b3dd4[0] + _0x11608f;
        }
        return _0x11608f;
      }
      function _0x574c67(_0x50e973, _0x55c7ee) {
        return _0x181262(_0x50e973, _0x55c7ee, "0");
      }
      function _0x1074cd(_0x49047c, _0x43da00) {
        function _0x5b1441(_0x1ccaa9) {
          return _0x1ccaa9 < 0 ? -1 : _0x1ccaa9 > 0 ? 1 : 0;
        }
        var _0x1e6e75;
        return (_0x1e6e75 = _0x5b1441(_0x49047c["getFullYear"]() - _0x43da00["getFullYear"]())) === 0 && ((_0x1e6e75 = _0x5b1441(_0x49047c["getMonth"]() - _0x43da00["getMonth"]())) === 0 && (_0x1e6e75 = _0x5b1441(_0x49047c["getDate"]() - _0x43da00["getDate"]()))), _0x1e6e75;
      }
      function _0x160228(_0xc6350e) {
        switch (_0xc6350e["getDay"]()) {
          case 0:
            return new Date(_0xc6350e["getFullYear"]() - 1, 11, 29);
          case 1:
            return _0xc6350e;
          case 2:
            return new Date(_0xc6350e["getFullYear"](), 0, 3);
          case 3:
            return new Date(_0xc6350e["getFullYear"](), 0, 2);
          case 4:
            return new Date(_0xc6350e["getFullYear"](), 0, 1);
          case 5:
            return new Date(_0xc6350e["getFullYear"]() - 1, 11, 31);
          case 6:
            return new Date(_0xc6350e["getFullYear"]() - 1, 11, 30);
        }
      }
      function _0x333b1e(_0x5616a2) {
        var _0x497e8d = _0x2f70bd(new Date(_0x5616a2["tm_year"] + 1900, 0, 1), _0x5616a2["tm_yday"]), _0x13d642 = new Date(_0x497e8d["getFullYear"](), 0, 4), _0x77b31 = new Date(_0x497e8d["getFullYear"]() + 1, 0, 4), _0x5d300e = _0x160228(_0x13d642), _0x32c7e3 = _0x160228(_0x77b31);
        return _0x1074cd(_0x5d300e, _0x497e8d) <= 0 ? _0x1074cd(_0x32c7e3, _0x497e8d) <= 0 ? _0x497e8d["getFullYear"]() + 1 : _0x497e8d["getFullYear"]() : _0x497e8d["getFullYear"]() - 1;
      }
      var _0x29c0ad = {"%a": function (_0x60b0c1) {
        return _0x4a21d3[_0x60b0c1["tm_wday"]]["substring"](0, 3);
      }, "%A": function (_0x3219c1) {
        return _0x4a21d3[_0x3219c1["tm_wday"]];
      }, "%b": function (_0x3d9f3a) {
        return _0x49603b[_0x3d9f3a["tm_mon"]]["substring"](0, 3);
      }, "%B": function (_0x5f5982) {
        return _0x49603b[_0x5f5982["tm_mon"]];
      }, "%C": function (_0x1f1688) {
        var _0x1d5779 = _0x1f1688["tm_year"] + 1900;
        return _0x574c67(_0x1d5779 / 100 | 0, 2);
      }, "%d": function (_0x1a08b0) {
        return _0x574c67(_0x1a08b0["tm_mday"], 2);
      }, "%e": function (_0x5b8ad1) {
        return _0x181262(_0x5b8ad1["tm_mday"], 2, " ");
      }, "%g": function (_0x271e11) {
        return _0x333b1e(_0x271e11)["toString"]()["substring"](2);
      }, "%G": function (_0x1e4b35) {
        return _0x333b1e(_0x1e4b35);
      }, "%H": function (_0x75c0ed) {
        return _0x574c67(_0x75c0ed["tm_hour"], 2);
      }, "%I": function (_0x18afd0) {
        var _0x374a20 = _0x18afd0["tm_hour"];
        if (_0x374a20 == 0) _0x374a20 = 12; else {
          if (_0x374a20 > 12) _0x374a20 -= 12;
        }
        return _0x574c67(_0x374a20, 2);
      }, "%j": function (_0x179aff) {
        return _0x574c67(_0x179aff["tm_mday"] + _0x2aca54(_0x9421ea(_0x179aff["tm_year"] + 1900) ? _0x253f10 : _0x506bdb, _0x179aff["tm_mon"] - 1), 3);
      }, "%m": function (_0x3fa6b7) {
        return _0x574c67(_0x3fa6b7["tm_mon"] + 1, 2);
      }, "%M": function (_0xd0a501) {
        return _0x574c67(_0xd0a501["tm_min"], 2);
      }, "%n": function () {
        return "\n";
      }, "%p": function (_0x353687) {
        return _0x353687["tm_hour"] >= 0 && _0x353687["tm_hour"] < 12 ? "AM" : "PM";
      }, "%S": function (_0x50e6cc) {
        return _0x574c67(_0x50e6cc["tm_sec"], 2);
      }, "%t": function () {
        return "	";
      }, "%u": function (_0x26859d) {
        return _0x26859d["tm_wday"] || 7;
      }, "%U": function (_0x8fba29) {
        var _0x1ddef0 = _0x8fba29["tm_yday"] + 7 - _0x8fba29["tm_wday"];
        return _0x574c67(Math["floor"](_0x1ddef0 / 7), 2);
      }, "%V": function (_0x2bbcba) {
        var _0x150764 = Math["floor"]((_0x2bbcba["tm_yday"] + 7 - (_0x2bbcba["tm_wday"] + 6) % 7) / 7);
        (_0x2bbcba["tm_wday"] + 371 - _0x2bbcba["tm_yday"] - 2) % 7 <= 2 && _0x150764++;
        if (!_0x150764) {
          _0x150764 = 52;
          var _0x364948 = (_0x2bbcba["tm_wday"] + 7 - _0x2bbcba["tm_yday"] - 1) % 7;
          (_0x364948 == 4 || _0x364948 == 5 && _0x9421ea(_0x2bbcba["tm_year"] % 400 - 1)) && _0x150764++;
        } else {
          if (_0x150764 == 53) {
            var _0x180554 = (_0x2bbcba["tm_wday"] + 371 - _0x2bbcba["tm_yday"]) % 7;
            if (_0x180554 != 4 && (_0x180554 != 3 || !_0x9421ea(_0x2bbcba["tm_year"]))) _0x150764 = 1;
          }
        }
        return _0x574c67(_0x150764, 2);
      }, "%w": function (_0x3f1ca8) {
        return _0x3f1ca8["tm_wday"];
      }, "%W": function (_0x2c8260) {
        var _0x5ec9e1 = _0x2c8260["tm_yday"] + 7 - (_0x2c8260["tm_wday"] + 6) % 7;
        return _0x574c67(Math["floor"](_0x5ec9e1 / 7), 2);
      }, "%y": function (_0x316a05) {
        return (_0x316a05["tm_year"] + 1900)["toString"]()["substring"](2);
      }, "%Y": function (_0x36df66) {
        return _0x36df66["tm_year"] + 1900;
      }, "%z": function (_0x1f2045) {
        var _0x1510ff = _0x1f2045["tm_gmtoff"], _0x4bb020 = _0x1510ff >= 0;
        return _0x1510ff = Math["abs"](_0x1510ff) / 60, _0x1510ff = _0x1510ff / 60 * 100 + _0x1510ff % 60, (_0x4bb020 ? "+" : "-") + String("0000" + _0x1510ff)["slice"](-4);
      }, "%Z": function (_0x33b28c) {
        return _0x33b28c["tm_zone"];
      }, "%%": function () {
        return "%";
      }};
      _0x26f23f = _0x26f23f["replace"](/%%/g, "");
      for (var _0x2e8736 in _0x29c0ad) {
        _0x26f23f["includes"](_0x2e8736) && (_0x26f23f = _0x26f23f["replace"](new RegExp(_0x2e8736, "g"), _0x29c0ad[_0x2e8736](_0x5e3e7d)));
      }
      _0x26f23f = _0x26f23f["replace"](/\0\0/g, "%");
      var _0x4d2b40 = _0x9911f7(_0x26f23f, ![]);
      if (_0x4d2b40["length"] > _0x47321d) return 0;
      return _0x3674c8(_0x4d2b40, _0x58f3bb), _0x4d2b40["length"] - 1;
    }
    window["GM_H5_REWARD"] = window["GM_H5_REWARD"] || {requested: ![], showFn: null, showCalled: ![], adShown: ![], resolved: ![]};
    var _0x57afa2 = function (_0x26f0fd, _0xace944, _0x3089af, _0x43adf0) {
      !_0x26f0fd && (_0x26f0fd = this), this["parent"] = _0x26f0fd, this["mount"] = _0x26f0fd["mount"], this["mounted"] = null, this["id"] = _0x3fac35["nextInode"]++, this["name"] = _0xace944, this["mode"] = _0x3089af, this["node_ops"] = {}, this["stream_ops"] = {}, this["rdev"] = _0x43adf0;
    }, _0x5df213 = 292 | 73, _0x57b57b = 146;
    Object["defineProperties"](_0x57afa2["prototype"], {read: {get: function () {
      return (this["mode"] & _0x5df213) === _0x5df213;
    }, set: function (_0x2a1c86) {
      _0x2a1c86 ? this["mode"] |= _0x5df213 : this["mode"] &= ~_0x5df213;
    }}, write: {get: function () {
      return (this["mode"] & _0x57b57b) === _0x57b57b;
    }, set: function (_0x2ae84a) {
      _0x2ae84a ? this["mode"] |= _0x57b57b : this["mode"] &= ~_0x57b57b;
    }}, isFolder: {get: function () {
      return _0x3fac35["isDir"](this["mode"]);
    }}, isDevice: {get: function () {
      return _0x3fac35["isChrdev"](this["mode"]);
    }}}), _0x3fac35["FSNode"] = _0x57afa2, _0x3fac35["staticInit"](), _0xf3cdc["FS_createPath"] = _0x3fac35["createPath"], _0xf3cdc["FS_createDataFile"] = _0x3fac35["createDataFile"], _0xf3cdc["requestFullscreen"] = function _0x196af5(_0x5954d5, _0x558743) {
      _0x42875e["requestFullscreen"](_0x5954d5, _0x558743);
    }, _0xf3cdc["requestAnimationFrame"] = function _0x323586(_0x3ea106) {
      _0x42875e["requestAnimationFrame"](_0x3ea106);
    }, _0xf3cdc["setCanvasSize"] = function _0x5349b6(_0x576cd6, _0x216599, _0x4ca998) {
      _0x42875e["setCanvasSize"](_0x576cd6, _0x216599, _0x4ca998);
    }, _0xf3cdc["pauseMainLoop"] = function _0x1da588() {
      _0x42875e["mainLoop"]["pause"]();
    }, _0xf3cdc["resumeMainLoop"] = function _0x5d4808() {
      _0x42875e["mainLoop"]["resume"]();
    }, _0xf3cdc["getUserMedia"] = function _0x4854e9() {
      _0x42875e["getUserMedia"]();
    }, _0xf3cdc["createContext"] = function _0x5998c3(_0x1a8953, _0x4d2c28, _0x12361f, _0x202ddc) {
      return _0x42875e["createContext"](_0x1a8953, _0x4d2c28, _0x12361f, _0x202ddc);
    };
    var _0x1fbe67;
    for (var _0xde061 = 0; _0xde061 < 32; ++_0xde061) _0x2cc165["push"](new Array(_0xde061));
    var _0x7597c4 = new Float32Array(288);
    for (var _0xde061 = 0; _0xde061 < 288; ++_0xde061) {
      _0x134eb0[_0xde061] = _0x7597c4["subarray"](0, _0xde061 + 1);
    }
    var _0x3406a6 = new Int32Array(288);
    for (var _0xde061 = 0; _0xde061 < 288; ++_0xde061) {
      _0x3be2c4[_0xde061] = _0x3406a6["subarray"](0, _0xde061 + 1);
    }
    function _0x9911f7(_0x3c2e9d, _0x1d2212, _0x3fa0bf) {
      var _0x1c15df = _0x3fa0bf > 0 ? _0x3fa0bf : _0x437c42(_0x3c2e9d) + 1, _0x1ef7ec = new Array(_0x1c15df), _0x33c3d6 = _0x22f9a7(_0x3c2e9d, _0x1ef7ec, 0, _0x1ef7ec["length"]);
      if (_0x1d2212) _0x1ef7ec["length"] = _0x33c3d6;
      return _0x1ef7ec;
    }
    var _0x108211 = {jk: _0xf67f7c, fk: _0x2f5062, od: _0x458655, Fd: _0x3c9ddc, Ij: _0x171aa4, wd: _0x562c44, Gk: _0x45ddd6, Qj: _0x1119a2, Ia: _0x46dd61, Cd: _0x424230, Dd: _0x154bac, Ha: _0x106adb, hk: _0x5ebde4, gk: _0x19495f, xk: _0x3eedd0, Zj: _0x559bb6, Xc: _0xea8291, lb: _0x5f0b78, be: _0x285d31, $d: _0x128f2d, Wd: _0x2d7af0, Od: _0x3c6bfc, ke: _0x30b85a, ie: _0x5c87f8, he: _0x5d8b49, Xd: _0x5e94a7, mb: _0x260857, Zd: _0x227519, ob: _0x32ea0f, Jd: _0x504f7d, Ld: _0x504670, Kd: _0x55d375, Md: _0x4b99c3, Nd: _0x4a5287, Rd: _0xbd085c, Pd: _0x399f1f, nb: _0xcce0b2, de: _0x578a58, na: _0x55ffb9, ce: _0x16a4fa, Td: _0x5f169b, ee: _0x2d1e45, ae: _0xe10704, fe: _0x2755a0, Sd: _0x3d7f38, Qd: _0x48acf7, Vd: _0x4a15ba, le: _0x21498e, ge: _0x87a945, Yd: _0x48dca9, me: _0x5d40e7, pb: _0x42dd82, Ud: _0xdcf436, cd: _0x38de9b, bd: _0x1e1c72, ed: _0x3fb3e5, fd: _0x1de84c, je: _0x5e9159, dd: _0x1fad68, kb: _0x24e7cd, jb: _0xa732d7, O: _0x21b99e, Nj: _0x431019, Mj: _0x1f836d, pe: _0x3e5dca, mk: _0x14665f, lk: _0x186357, Sj: _0x5283ab, Ad: _0x3cd40e, Bd: _0x4cec7d, zd: _0x2e0768, ug: _0x3d0d97, Bk: _0x3a6a46, kd: _0xf9847b, Fj: _0x3dfba0, Ej: _0x5e1694, Dj: _0x49ccbd, Uc: _0x5898e3, Tc: _0x5af514, Sc: _0x42aaae, Rc: _0x96775d, Oj: _0x65bafb, Lj: _0x4f9132, dk: _0x32f8de, Id: _0x2af588, Bj: _0x139ca5, Cg: _0x507ffe, Qb: _0x10ac7b, Pb: _0x189d99, yb: _0x40adcd, Gg: _0x2ebf93, Ra: _0x54e822, Pa: _0x10b89d, Yf: _0x41f31c, ag: _0x144a41, fg: _0x1dfae7, Rf: _0x5c979d, ia: _0x19318b, zg: _0x3e49ae, Mb: _0x350f8e, Lb: _0xd01514, xg: _0x220e5f, yg: _0x2b8428, Kb: _0x22a353, Jb: _0x174046, nj: _0x23c6ce, Ag: _0x260f2e, Ob: _0x356f59, Nb: _0x53ba07, Zf: _0x18fa9b, gg: _0x3d0cf0, pg: _0x400e2a, qa: _0xa10b9b, zb: _0x3882b6, cg: _0x20e8c7, Ma: _0x33fdd3, dg: _0x34554e, eg: _0x7a5c6f, bg: _0x10df5a, Bb: _0xa0f344, Dg: _0xbd2069, Sb: _0x4b3a26, Rb: _0x47acbe, Xb: _0x4322b5, Uf: _0x1674c1, wg: _0x2e66e4, Eg: _0x316d2d, ha: _0x14a256, ih: _0x1adb8b, W: _0x5a8f58, V: _0x2b3d26, ka: _0x2552bf, ch: _0x179700, ah: _0x36ea6d, kc: _0x504e90, bh: _0x479105, Ua: _0x471277, Va: _0x644989, Yb: _0x5a8677, eh: _0xcd3291, _g: _0x52b805, $g: _0x213197, mc: _0x25adf9, lc: _0x166d26, ya: _0x561377, nc: _0x145665, gh: _0x13d980, fh: _0x7f09f4, za: _0x53be8d, ic: _0x5de589, Db: _0x2fc77a, ra: _0x5a8008, jc: _0x14763b, xb: _0x179489, Cb: _0x2bc570, Ib: _0x616811, Na: _0x21f8bd, Eb: _0x238199, Gb: _0x1dc80e, ig: _0x3b0dee, oc: _0x121712, Hg: _0x42d39c, Fb: _0x5289a4, tg: _0x1bf341, xa: _0x3c2594, Xf: _0x37de6f, Xg: _0x48aeb8, Ug: _0x42edec, Vg: _0x3f02bf, Wg: _0x53bfa2, Ta: _0x279e06, Qg: _0x5f36b5, Sg: _0x57be27, Rg: _0x271436, Tg: _0x403c79, Kj: _0x2a008f, Aj: _0x591a8a, uk: _0x59291c, sk: _0xe65fe3, qk: _0x92b8d6, ak: _0x2ebecb, ck: _0x40c2e6, wk: _0x2e88bb, ne: _0x307af9, qb: _0x47cbb4, ok: _0x4f8379, Ck: _0x4c45a8, Zc: _0xf9e080, Ak: _0x8eecd5, Gd: _0xf76daa, zk: _0x5b0e47, gb: _0x489a6a, pd: _0x1f4f2f, Yc: _0x5d3be0, ud: _0x234cf0, Wc: _0x16815b, ek: _0x36b418, td: _0x532844, Hd: _0x53832c, Ed: _0x2ff0d4, yd: _0x4b36d8, jd: _0x486446, id: _0x1ccc4e, gd: _0x450d29, hd: _0x33d29c, kk: _0x4a3785, sd: _0x28bce0, oe: _0x36b351, Gj: _0x4ef57a, Hj: _0x46168a, xd: _0x58c564, Vc: _0x441052, Hk: _0x27c3e0, Fk: _0x11414f, Dk: _0x46618f, Ek: _0x57c3cc, tk: _0x266a31, rk: _0x3ba0ad, pk: _0x4e5ed7, $j: _0x2f681e, bk: _0x403fa4, vk: _0x87476b, rd: _0x1ac9d7, qd: _0x5a5c22, nd: _0x5cc73f, md: _0x276d5f, Cj: _0x5ee00f, nk: _0x16911c, ik: _0x3e55de, yk: _0x27cfff, vd: _0xa4be77, _j: _0x318f6b, sb: _0x375a49, xe: _0xa9285d, se: _0x286ed5, ve: _0xc61f06, ye: _0x3ec444, te: _0x2349d7, re: _0x48e44c, ue: _0x5f18a1, we: _0x1f9165, o: _0x13250c, i: _0x9b3168, n: _0x243560, j: _0x200644, a: _0x278085, Ae: _0x2794f8, Ka: _0x26a26e, Be: _0x522374, Z: _0x184e83, l: _0x1a2147, Fg: _0x50f3a2, Ki: _0x47c738, wj: _0x452609, _e: _0x4592ca, sj: _0x3135c7, Ee: _0x4c46a7, kf: _0x481974, T: _0x23cfde, Yj: _0x35451a, Jj: _0x4e48e8, Le: _0xf15288, He: _0x55a07e, Fe: _0x40b22a, $i: _0x7a05f0, tj: _0x6353a2, Wb: _0x4a253f, Ti: _0x21e128, Pj: _0x23dbdd, Ke: _0x1e1744, Rj: _0x137479, _d: _0x29ebc4, vf: _0x25d2ba, ij: _0x488bc9, oj: _0x481486, li: _0x3236c7, Ce: _0x492dd2, Ne: _0xa29920, Je: _0x5eedd6, De: _0x55e137, ti: _0x97cfc, ub: _0x16605f, Wj: _0x51863d, _f: _0x41e0b1, pj: _0xcbd271, $f: _0x1195e5, Pe: _0xdc7b50, Me: _0x4bce0c, ld: _0x32dae3, yj: _0xda7081, ja: _0x1d2ebb, hc: _0x4850e6, jh: _0x3ca6f7, dh: _0x16708d, hh: _0x52031b, lh: _0x56a690, Ie: _0x565da3, uh: _0x5b18be, x: _0x6c0cb7, Sa: _0x37e39b, Vf: _0x33bfe2, Tf: _0xb3a09c, pa: _0x573c7b, rg: _0xe86788, jg: _0x5edfd5, hg: _0x2baec1, qg: _0x2fbcf1, Tb: _0x16f20c, og: _0x6a16c2, J: _0x52ef27, Ig: _0x5244b5, Ub: _0x40458d, Wf: _0x3ed71c, Lg: _0x40b347, A: _0x249017, Kk: _0x253c1d, sg: _0x37af8e, kg: _0x1c33ad, Lk: _0x1849f9, Vb: _0x23cda0, Hb: _0x32f520, Oa: _0x4e3683, mg: _0x1cc156, ng: _0x472c7e, _b: _0x29feb5, Zb: _0x4baf6c, Qf: _0x28a240, ua: _0x28ac39, sa: _0x1e55dc, ta: _0x3e8f91, Pf: _0x5d9058, Sf: _0x2cd809, fc: _0x4573ac, ec: _0x1b00e7, gc: _0x70b930, lg: _0x5d9d82, $b: _0x2c837b, bc: _0x22c84b, ac: _0x1d1c9a, cc: _0x7f512e, dc: _0x1d0ee9, Ng: _0x2fcb23, Mg: _0x41e743, va: _0x5071d6, Kg: _0x33a8dd, Og: _0xb9934f, wa: _0x3969a4, vg: _0x19ae23, Bg: _0x6889e1, B: _0x2350fa, la: _0x171946, wb: _0x295fa1, Ab: _0x260396, Of: _0x1f0fdc, Qa: _0x285a88, b: _0x47eee5, Ge: _0x57e1b1, Yg: _0x576c19, Zg: _0x496cf8, vb: _0x49d53d, fj: _0xae7355, cj: _0x1781e1, vc: _0xa6d699, Ga: _0x28a6fa, bj: _0xfc90f7, zh: _0x1363cc, wh: _0x42acc0, Zi: _0x584f89, _i: _0x380ca7, rh: _0x67750c, aj: _0x1b9137, Qh: _0x170ad9, Oc: _0x5b282e, Pc: _0x4acaa1, Qc: _0x4b88f5, Hh: _0x14979d, Xi: _0x88fed6, Yi: _0x47cc7e, Wi: _0x22eb87, Ri: _0x42ae0c, nh: _0x502c78, mh: _0x310c42, kh: _0x1f42fa, Si: _0x3d185f, Ui: _0x2a2967, Vi: _0x1ec5a8, Oe: _0x3be68d, eb: _0x39829c, Qi: _0x1e557a, Oi: _0x2ad04c, Mh: _0x9a57d7, Pi: _0x2d3ce2, Ph: _0x33f18e, Bh: _0xc4c65c, Ni: _0x4b7e1e, Nc: _0x37675e, Mi: _0x2915bd, Li: _0x4bba7f, Ji: _0x4885b0, Ii: _0x215105, Hi: _0x148f82, Gi: _0x430eea, uc: _0x4b087b, Fi: _0x3484dc, qh: _0x2c9e7a, Ei: _0x496ed5, qc: _0x38dea7, Di: _0x3dbe99, Sh: _0x50962c, Fa: _0x4fb9b9, Ea: _0x5911b0, Ci: _0x18215e, Bi: _0x254505, Ai: _0x11fc9c, xi: _0x3092a7, Dh: _0x6d3cd4, Ah: _0x5cc74f, yi: _0x28c80f, Ch: _0x22dc8b, zi: _0x352e6e, wi: _0x17e6cf, wc: _0x2fdb3d, pc: _0x2f4adf, ui: _0x16daae, Mc: _0x20f15f, Gh: _0x500566, S: _0x34b09b, R: _0x12e31e, Aa: _0x29eb18, Da: _0x3e34a9, si: _0x24c561, oi: _0x5c8c8c, tc: _0xa49833, pi: _0x244388, ph: _0x3ebc4c, ri: _0x4df4ae, Th: _0x16510a, qi: _0x218e4d, mj: _0x215f31, db: _0x42f90d, Xa: _0xdbd5b4, ca: _0x1d72d1, ba: _0xfd9b86, lj: _0x227555, Jg: _0x1dcf28, ni: _0x2db2b8, mi: _0x5bbc16, ej: _0x55c264, fb: _0x424c36, th: _0x4100d6, rc: _0x45ac00, hj: _0x261e33, Y: _0x3ff354, xc: _0x5a4543, Uh: _0x3e2d18, vi: _0x8b3a3f, ji: _0x3229b4, Lc: _0x4846d1, ki: _0x3aef62, gj: _0x30ebb4, ii: _0x5161b7, Jh: _0x43094d, hi: _0x1b784b, vh: _0x3effbd, Wa: _0x1a4bdd, ma: _0x23f82a, Kc: _0x5620aa, kj: _0x4767b6, Za: _0xa29a15, dj: _0x550413, Rh: _0x3c7556, gi: _0x525480, Eh: _0x40626a, cb: _0x19f4d1, Jc: _0x56dd4c, sc: _0x37be2b, oh: _0x56cdd2, yh: _0x28c52a, _: _0x4a37a8, fi: _0x15c52b, Ih: _0x26bc36, sh: _0x3c5751, bb: _0x5d2cb3, di: _0x523189, ei: _0x490ac2, bi: _0x379670, ci: _0x16ac38, $h: _0xfd429a, Nh: _0x2ecf54, ai: _0x510f42, ab: _0xd2233d, _h: _0x5ce000, Kh: _0xabcf83, Lh: _0x278f2e, Zh: _0x168914, Oh: _0x200702, yc: _0x2cfd8a, Ba: _0x52f392, zc: _0x1a28d8, Ac: _0x19aea9, Bc: _0x68ff15, Cc: _0x212469, Dc: _0x534d36, $a: _0x4685ad, Ec: _0x353820, Fc: _0x335b71, da: _0x2c3422, Gc: _0x3f1cc8, Hc: _0xc6f163, Ya: _0x19682b, Ic: _0x342a0d, Ca: _0x126abd, Fh: _0x53d728, Vh: _0x5a0ef8, jj: _0x583871, Wh: _0x19af7d, Xh: _0x3eff41, xh: _0x3cf9c0, Yh: _0x50ae7b, _a: _0x16a1fb, _c: _0x441de6, zj: _0x471510, G: _0x24e4f3, ad: _0x35a5a1, Q: _0x3050d1, M: _0x21e2a3, of: _0x235272, $: _0x28523a, ea: _0x17e5f1, D: _0x1c8d39, $c: _0x151441, H: _0x1f36a1, P: _0xda9b47, t: _0xea29b9, rb: _0xbc253e, fa: _0x528df7, c: _0x1cac1f, Tj: _0x526668, hb: _0x298d5b, d: _0x374c8b, Ja: _0x29efd1, K: _0x5ed055, g: _0x2659cb, uj: _0x1b6b47, xj: _0x2ddcd9, ze: _0x148b04, q: _0x1eae18, s: _0x47794b, v: _0x5cde97, z: _0x1b36dd, I: _0x2f21b5, L: _0x2bfa9c, tb: _0xb73069, Ze: _0x2e1cee, jf: _0x60c38d, Df: _0x5bc872, cf: _0x7c4551, Cf: _0x5ad8d6, Mf: _0x160baa, Nf: _0x4ac6d2, wf: _0x8be5b3, mf: _0xa08c17, gf: _0x167fac, $e: _0x221944, Ve: _0x209677, af: _0xa3015b, Hf: _0x292b30, xf: _0x11168d, rf: _0x1c4e9c, If: _0x4a39b5, zf: _0x3a8128, Kf: _0x3faa31, lf: _0x46e268, Jf: _0x1248af, pf: _0x5ee46a, Lf: _0x39bdbc, Qe: _0x27eb6c, Te: _0x2fb31c, We: _0x27ea19, Bf: _0x5e3401, uf: _0x2a5ed2, tf: _0x28152d, qf: _0x3e8abe, sf: _0x1727e3, e: _0x2a07f4, h: _0x2d0f25, Pg: _0x495dc1, y: _0x2388a5, Uj: _0x4b65fe, X: _0x283017, E: _0x26f762, qe: _0xd3f561, m: _0x14b500, ga: _0x5f2247, Ik: _0x1b198c, aa: _0x187775, Jk: _0x9b2a9e, f: _0x4f192b, Vj: _0x4d48fd, p: _0x4a2ddd, vj: _0x3707fa, r: _0x2ccdeb, u: _0x3d57b4, rj: _0x24333e, qj: _0x3ea907, N: _0x360d6d, Gf: _0x1bfb94, C: _0x9f6a9c, F: _0x163cd3, U: _0xcf709, oa: _0x358c99, Xj: _0x33f71b, ib: _0xaa751b, df: _0xb2f14e, ef: _0x577134, Ef: _0x44b18e, bf: _0x4b39a1, hf: _0x56f811, Af: _0x5c7add, Ff: _0x4308f7, Xe: _0x40e7b2, yf: _0x33d52e, Ue: _0x37da63, nf: _0x245bfc, ff: _0x468b31, Ye: _0x3767aa, Re: _0x11b0ff, Se: _0x3a8da7, k: _0x3e53ee, w: _0x31bb46, La: _0x45ec38}, _0x585a86 = _0x2cebb1(), _0x16d65e = _0xf3cdc["___wasm_call_ctors"] = function () {
      return (_0x16d65e = _0xf3cdc["___wasm_call_ctors"] = _0xf3cdc["asm"]["Nk"])["apply"](null, arguments);
    }, _0x5520e6 = _0xf3cdc["_GetFakemodTimeInSeconds"] = function () {
      return (_0x5520e6 = _0xf3cdc["_GetFakemodTimeInSeconds"] = _0xf3cdc["asm"]["Ok"])["apply"](null, arguments);
    }, _0x208bcd = _0xf3cdc["_ReleaseKeys"] = function () {
      return (_0x208bcd = _0xf3cdc["_ReleaseKeys"] = _0xf3cdc["asm"]["Pk"])["apply"](null, arguments);
    }, _0x2d3b5d = _0xf3cdc["_getMemInfo"] = function () {
      return (_0x2d3b5d = _0xf3cdc["_getMemInfo"] = _0xf3cdc["asm"]["Qk"])["apply"](null, arguments);
    }, _0x45af72 = _0xf3cdc["_SendMessageFloat"] = function () {
      return (_0x45af72 = _0xf3cdc["_SendMessageFloat"] = _0xf3cdc["asm"]["Rk"])["apply"](null, arguments);
    }, _0x2ed4ee = _0xf3cdc["_SendMessageString"] = function () {
      return (_0x2ed4ee = _0xf3cdc["_SendMessageString"] = _0xf3cdc["asm"]["Sk"])["apply"](null, arguments);
    }, _0x36d100 = _0xf3cdc["_SendMessage"] = function () {
      return (_0x36d100 = _0xf3cdc["_SendMessage"] = _0xf3cdc["asm"]["Tk"])["apply"](null, arguments);
    }, _0x3cb7ba = _0xf3cdc["_SetFullscreen"] = function () {
      return (_0x3cb7ba = _0xf3cdc["_SetFullscreen"] = _0xf3cdc["asm"]["Uk"])["apply"](null, arguments);
    }, _0x2386e6 = _0xf3cdc["_main"] = function () {
      return (_0x2386e6 = _0xf3cdc["_main"] = _0xf3cdc["asm"]["Vk"])["apply"](null, arguments);
    }, _0x4390d4 = _0xf3cdc["___errno_location"] = function () {
      return (_0x4390d4 = _0xf3cdc["___errno_location"] = _0xf3cdc["asm"]["Wk"])["apply"](null, arguments);
    }, _0x539eb6 = _0xf3cdc["_htonl"] = function () {
      return (_0x539eb6 = _0xf3cdc["_htonl"] = _0xf3cdc["asm"]["Xk"])["apply"](null, arguments);
    }, _0x146e35 = _0xf3cdc["_htons"] = function () {
      return (_0x146e35 = _0xf3cdc["_htons"] = _0xf3cdc["asm"]["Yk"])["apply"](null, arguments);
    }, _0x5c6f31 = _0xf3cdc["_ntohs"] = function () {
      return (_0x5c6f31 = _0xf3cdc["_ntohs"] = _0xf3cdc["asm"]["Zk"])["apply"](null, arguments);
    }, _0x164582 = _0xf3cdc["_strlen"] = function () {
      return (_0x164582 = _0xf3cdc["_strlen"] = _0xf3cdc["asm"]["_k"])["apply"](null, arguments);
    }, _0x20b90f = _0xf3cdc["_malloc"] = function () {
      return (_0x20b90f = _0xf3cdc["_malloc"] = _0xf3cdc["asm"]["$k"])["apply"](null, arguments);
    }, _0x54ce38 = _0xf3cdc["_free"] = function () {
      return (_0x54ce38 = _0xf3cdc["_free"] = _0xf3cdc["asm"]["al"])["apply"](null, arguments);
    }, _0x306905 = _0xf3cdc["_emscripten_builtin_memalign"] = function () {
      return (_0x306905 = _0xf3cdc["_emscripten_builtin_memalign"] = _0xf3cdc["asm"]["bl"])["apply"](null, arguments);
    }, _0x28ae7e = _0xf3cdc["_setThrew"] = function () {
      return (_0x28ae7e = _0xf3cdc["_setThrew"] = _0xf3cdc["asm"]["cl"])["apply"](null, arguments);
    }, _0x27087e = _0xf3cdc["stackSave"] = function () {
      return (_0x27087e = _0xf3cdc["stackSave"] = _0xf3cdc["asm"]["dl"])["apply"](null, arguments);
    }, _0x2f8991 = _0xf3cdc["stackRestore"] = function () {
      return (_0x2f8991 = _0xf3cdc["stackRestore"] = _0xf3cdc["asm"]["el"])["apply"](null, arguments);
    }, _0x414ed4 = _0xf3cdc["stackAlloc"] = function () {
      return (_0x414ed4 = _0xf3cdc["stackAlloc"] = _0xf3cdc["asm"]["fl"])["apply"](null, arguments);
    }, _0x3f9422 = _0xf3cdc["___cxa_can_catch"] = function () {
      return (_0x3f9422 = _0xf3cdc["___cxa_can_catch"] = _0xf3cdc["asm"]["gl"])["apply"](null, arguments);
    }, _0x42c1e2 = _0xf3cdc["___cxa_is_pointer_type"] = function () {
      return (_0x42c1e2 = _0xf3cdc["___cxa_is_pointer_type"] = _0xf3cdc["asm"]["hl"])["apply"](null, arguments);
    }, _0x3105af = _0xf3cdc["dynCall_iidiiii"] = function () {
      return (_0x3105af = _0xf3cdc["dynCall_iidiiii"] = _0xf3cdc["asm"]["jl"])["apply"](null, arguments);
    }, _0x5ec192 = _0xf3cdc["dynCall_vii"] = function () {
      return (_0x5ec192 = _0xf3cdc["dynCall_vii"] = _0xf3cdc["asm"]["kl"])["apply"](null, arguments);
    }, _0x487ab3 = _0xf3cdc["dynCall_iiii"] = function () {
      return (_0x487ab3 = _0xf3cdc["dynCall_iiii"] = _0xf3cdc["asm"]["ll"])["apply"](null, arguments);
    }, _0x186353 = _0xf3cdc["dynCall_iii"] = function () {
      return (_0x186353 = _0xf3cdc["dynCall_iii"] = _0xf3cdc["asm"]["ml"])["apply"](null, arguments);
    }, _0x12e9fc = _0xf3cdc["dynCall_ii"] = function () {
      return (_0x12e9fc = _0xf3cdc["dynCall_ii"] = _0xf3cdc["asm"]["nl"])["apply"](null, arguments);
    }, _0x3c80a7 = _0xf3cdc["dynCall_jiji"] = function () {
      return (_0x3c80a7 = _0xf3cdc["dynCall_jiji"] = _0xf3cdc["asm"]["ol"])["apply"](null, arguments);
    }, _0x9d0597 = _0xf3cdc["dynCall_vi"] = function () {
      return (_0x9d0597 = _0xf3cdc["dynCall_vi"] = _0xf3cdc["asm"]["pl"])["apply"](null, arguments);
    }, _0x219f00 = _0xf3cdc["dynCall_iiiii"] = function () {
      return (_0x219f00 = _0xf3cdc["dynCall_iiiii"] = _0xf3cdc["asm"]["ql"])["apply"](null, arguments);
    }, _0x37bd67 = _0xf3cdc["dynCall_viii"] = function () {
      return (_0x37bd67 = _0xf3cdc["dynCall_viii"] = _0xf3cdc["asm"]["rl"])["apply"](null, arguments);
    }, _0x158716 = _0xf3cdc["dynCall_v"] = function () {
      return (_0x158716 = _0xf3cdc["dynCall_v"] = _0xf3cdc["asm"]["sl"])["apply"](null, arguments);
    }, _0x2ecd9d = _0xf3cdc["dynCall_viiiiii"] = function () {
      return (_0x2ecd9d = _0xf3cdc["dynCall_viiiiii"] = _0xf3cdc["asm"]["tl"])["apply"](null, arguments);
    }, _0x463959 = _0xf3cdc["dynCall_viiiii"] = function () {
      return (_0x463959 = _0xf3cdc["dynCall_viiiii"] = _0xf3cdc["asm"]["ul"])["apply"](null, arguments);
    }, _0x46a568 = _0xf3cdc["dynCall_viiii"] = function () {
      return (_0x46a568 = _0xf3cdc["dynCall_viiii"] = _0xf3cdc["asm"]["vl"])["apply"](null, arguments);
    }, _0x12ca47 = _0xf3cdc["dynCall_iiiiii"] = function () {
      return (_0x12ca47 = _0xf3cdc["dynCall_iiiiii"] = _0xf3cdc["asm"]["wl"])["apply"](null, arguments);
    }, _0xfefe49 = _0xf3cdc["dynCall_i"] = function () {
      return (_0xfefe49 = _0xf3cdc["dynCall_i"] = _0xf3cdc["asm"]["xl"])["apply"](null, arguments);
    }, _0x3e7a16 = _0xf3cdc["dynCall_iiiiiiii"] = function () {
      return (_0x3e7a16 = _0xf3cdc["dynCall_iiiiiiii"] = _0xf3cdc["asm"]["yl"])["apply"](null, arguments);
    }, _0x5b71b3 = _0xf3cdc["dynCall_iiijiii"] = function () {
      return (_0x5b71b3 = _0xf3cdc["dynCall_iiijiii"] = _0xf3cdc["asm"]["zl"])["apply"](null, arguments);
    }, _0x171403 = _0xf3cdc["dynCall_iij"] = function () {
      return (_0x171403 = _0xf3cdc["dynCall_iij"] = _0xf3cdc["asm"]["Al"])["apply"](null, arguments);
    }, _0x5bf906 = _0xf3cdc["dynCall_iiiiiii"] = function () {
      return (_0x5bf906 = _0xf3cdc["dynCall_iiiiiii"] = _0xf3cdc["asm"]["Bl"])["apply"](null, arguments);
    }, _0x331402 = _0xf3cdc["dynCall_jii"] = function () {
      return (_0x331402 = _0xf3cdc["dynCall_jii"] = _0xf3cdc["asm"]["Cl"])["apply"](null, arguments);
    }, _0xabe514 = _0xf3cdc["dynCall_viiiiiiii"] = function () {
      return (_0xabe514 = _0xf3cdc["dynCall_viiiiiiii"] = _0xf3cdc["asm"]["Dl"])["apply"](null, arguments);
    }, _0x3ad87a = _0xf3cdc["dynCall_iji"] = function () {
      return (_0x3ad87a = _0xf3cdc["dynCall_iji"] = _0xf3cdc["asm"]["El"])["apply"](null, arguments);
    }, _0x355b46 = _0xf3cdc["dynCall_viji"] = function () {
      return (_0x355b46 = _0xf3cdc["dynCall_viji"] = _0xf3cdc["asm"]["Fl"])["apply"](null, arguments);
    }, _0x20e5ad = _0xf3cdc["dynCall_viiji"] = function () {
      return (_0x20e5ad = _0xf3cdc["dynCall_viiji"] = _0xf3cdc["asm"]["Gl"])["apply"](null, arguments);
    }, _0x33534f = _0xf3cdc["dynCall_vidi"] = function () {
      return (_0x33534f = _0xf3cdc["dynCall_vidi"] = _0xf3cdc["asm"]["Hl"])["apply"](null, arguments);
    }, _0x268151 = _0xf3cdc["dynCall_viidi"] = function () {
      return (_0x268151 = _0xf3cdc["dynCall_viidi"] = _0xf3cdc["asm"]["Il"])["apply"](null, arguments);
    }, _0x2761ed = _0xf3cdc["dynCall_iiiifii"] = function () {
      return (_0x2761ed = _0xf3cdc["dynCall_iiiifii"] = _0xf3cdc["asm"]["Jl"])["apply"](null, arguments);
    }, _0x22d97e = _0xf3cdc["dynCall_vifi"] = function () {
      return (_0x22d97e = _0xf3cdc["dynCall_vifi"] = _0xf3cdc["asm"]["Kl"])["apply"](null, arguments);
    }, _0xded2ff = _0xf3cdc["dynCall_viifi"] = function () {
      return (_0xded2ff = _0xf3cdc["dynCall_viifi"] = _0xf3cdc["asm"]["Ll"])["apply"](null, arguments);
    }, _0x4b13b2 = _0xf3cdc["dynCall_iiiijii"] = function () {
      return (_0x4b13b2 = _0xf3cdc["dynCall_iiiijii"] = _0xf3cdc["asm"]["Ml"])["apply"](null, arguments);
    }, _0x5f40fa = _0xf3cdc["dynCall_iiijii"] = function () {
      return (_0x5f40fa = _0xf3cdc["dynCall_iiijii"] = _0xf3cdc["asm"]["Nl"])["apply"](null, arguments);
    }, _0x41d86c = _0xf3cdc["dynCall_iiifii"] = function () {
      return (_0x41d86c = _0xf3cdc["dynCall_iiifii"] = _0xf3cdc["asm"]["Ol"])["apply"](null, arguments);
    }, _0x2672ba = _0xf3cdc["dynCall_iiiiiiiiii"] = function () {
      return (_0x2672ba = _0xf3cdc["dynCall_iiiiiiiiii"] = _0xf3cdc["asm"]["Pl"])["apply"](null, arguments);
    }, _0x165dcc = _0xf3cdc["dynCall_viiiiiii"] = function () {
      return (_0x165dcc = _0xf3cdc["dynCall_viiiiiii"] = _0xf3cdc["asm"]["Ql"])["apply"](null, arguments);
    }, _0x23aff0 = _0xf3cdc["dynCall_viijji"] = function () {
      return (_0x23aff0 = _0xf3cdc["dynCall_viijji"] = _0xf3cdc["asm"]["Rl"])["apply"](null, arguments);
    }, _0x3c214a = _0xf3cdc["dynCall_ji"] = function () {
      return (_0x3c214a = _0xf3cdc["dynCall_ji"] = _0xf3cdc["asm"]["Sl"])["apply"](null, arguments);
    }, _0x1e0515 = _0xf3cdc["dynCall_jdi"] = function () {
      return (_0x1e0515 = _0xf3cdc["dynCall_jdi"] = _0xf3cdc["asm"]["Tl"])["apply"](null, arguments);
    }, _0x33919b = _0xf3cdc["dynCall_vijiii"] = function () {
      return (_0x33919b = _0xf3cdc["dynCall_vijiii"] = _0xf3cdc["asm"]["Ul"])["apply"](null, arguments);
    }, _0x1ae998 = _0xf3cdc["dynCall_ijiii"] = function () {
      return (_0x1ae998 = _0xf3cdc["dynCall_ijiii"] = _0xf3cdc["asm"]["Vl"])["apply"](null, arguments);
    }, _0x38f8eb = _0xf3cdc["dynCall_iiji"] = function () {
      return (_0x38f8eb = _0xf3cdc["dynCall_iiji"] = _0xf3cdc["asm"]["Wl"])["apply"](null, arguments);
    }, _0x4ddafe = _0xf3cdc["dynCall_jji"] = function () {
      return (_0x4ddafe = _0xf3cdc["dynCall_jji"] = _0xf3cdc["asm"]["Xl"])["apply"](null, arguments);
    }, _0x3bffc9 = _0xf3cdc["dynCall_iiiiiiiii"] = function () {
      return (_0x3bffc9 = _0xf3cdc["dynCall_iiiiiiiii"] = _0xf3cdc["asm"]["Yl"])["apply"](null, arguments);
    }, _0x4e06ac = _0xf3cdc["dynCall_viiiiiiiii"] = function () {
      return (_0x4e06ac = _0xf3cdc["dynCall_viiiiiiiii"] = _0xf3cdc["asm"]["Zl"])["apply"](null, arguments);
    }, _0x59009e = _0xf3cdc["dynCall_jjii"] = function () {
      return (_0x59009e = _0xf3cdc["dynCall_jjii"] = _0xf3cdc["asm"]["_l"])["apply"](null, arguments);
    }, _0x155b29 = _0xf3cdc["dynCall_jiii"] = function () {
      return (_0x155b29 = _0xf3cdc["dynCall_jiii"] = _0xf3cdc["asm"]["$l"])["apply"](null, arguments);
    }, _0x42718c = _0xf3cdc["dynCall_dji"] = function () {
      return (_0x42718c = _0xf3cdc["dynCall_dji"] = _0xf3cdc["asm"]["am"])["apply"](null, arguments);
    }, _0x2d71eb = _0xf3cdc["dynCall_idi"] = function () {
      return (_0x2d71eb = _0xf3cdc["dynCall_idi"] = _0xf3cdc["asm"]["bm"])["apply"](null, arguments);
    }, _0x3ad4ba = _0xf3cdc["dynCall_dii"] = function () {
      return (_0x3ad4ba = _0xf3cdc["dynCall_dii"] = _0xf3cdc["asm"]["cm"])["apply"](null, arguments);
    }, _0x4bd851 = _0xf3cdc["dynCall_fffi"] = function () {
      return (_0x4bd851 = _0xf3cdc["dynCall_fffi"] = _0xf3cdc["asm"]["dm"])["apply"](null, arguments);
    }, _0x37d4a5 = _0xf3cdc["dynCall_ijji"] = function () {
      return (_0x37d4a5 = _0xf3cdc["dynCall_ijji"] = _0xf3cdc["asm"]["em"])["apply"](null, arguments);
    }, _0xcecf40 = _0xf3cdc["dynCall_jjji"] = function () {
      return (_0xcecf40 = _0xf3cdc["dynCall_jjji"] = _0xf3cdc["asm"]["fm"])["apply"](null, arguments);
    }, _0x3650e6 = _0xf3cdc["dynCall_dddi"] = function () {
      return (_0x3650e6 = _0xf3cdc["dynCall_dddi"] = _0xf3cdc["asm"]["gm"])["apply"](null, arguments);
    }, _0x5d84a1 = _0xf3cdc["dynCall_fiii"] = function () {
      return (_0x5d84a1 = _0xf3cdc["dynCall_fiii"] = _0xf3cdc["asm"]["hm"])["apply"](null, arguments);
    }, _0x1921c8 = _0xf3cdc["dynCall_diii"] = function () {
      return (_0x1921c8 = _0xf3cdc["dynCall_diii"] = _0xf3cdc["asm"]["im"])["apply"](null, arguments);
    }, _0x120ab3 = _0xf3cdc["dynCall_iidi"] = function () {
      return (_0x120ab3 = _0xf3cdc["dynCall_iidi"] = _0xf3cdc["asm"]["jm"])["apply"](null, arguments);
    }, _0x1a29a9 = _0xf3cdc["dynCall_iifi"] = function () {
      return (_0x1a29a9 = _0xf3cdc["dynCall_iifi"] = _0xf3cdc["asm"]["km"])["apply"](null, arguments);
    }, _0x4b6c5c = _0xf3cdc["dynCall_jiiii"] = function () {
      return (_0x4b6c5c = _0xf3cdc["dynCall_jiiii"] = _0xf3cdc["asm"]["lm"])["apply"](null, arguments);
    }, _0x20286f = _0xf3cdc["dynCall_diiii"] = function () {
      return (_0x20286f = _0xf3cdc["dynCall_diiii"] = _0xf3cdc["asm"]["mm"])["apply"](null, arguments);
    }, _0x56c4f9 = _0xf3cdc["dynCall_viiiiiiiiii"] = function () {
      return (_0x56c4f9 = _0xf3cdc["dynCall_viiiiiiiiii"] = _0xf3cdc["asm"]["nm"])["apply"](null, arguments);
    }, _0x1e9a87 = _0xf3cdc["dynCall_vifii"] = function () {
      return (_0x1e9a87 = _0xf3cdc["dynCall_vifii"] = _0xf3cdc["asm"]["om"])["apply"](null, arguments);
    }, _0xc9a29a = _0xf3cdc["dynCall_viifii"] = function () {
      return (_0xc9a29a = _0xf3cdc["dynCall_viifii"] = _0xf3cdc["asm"]["pm"])["apply"](null, arguments);
    }, _0x558b53 = _0xf3cdc["dynCall_iiiifi"] = function () {
      return (_0x558b53 = _0xf3cdc["dynCall_iiiifi"] = _0xf3cdc["asm"]["qm"])["apply"](null, arguments);
    }, _0x13f87d = _0xf3cdc["dynCall_fii"] = function () {
      return (_0x13f87d = _0xf3cdc["dynCall_fii"] = _0xf3cdc["asm"]["rm"])["apply"](null, arguments);
    }, _0x460f77 = _0xf3cdc["dynCall_viiiifii"] = function () {
      return (_0x460f77 = _0xf3cdc["dynCall_viiiifii"] = _0xf3cdc["asm"]["sm"])["apply"](null, arguments);
    }, _0x58e1ec = _0xf3cdc["dynCall_viiffi"] = function () {
      return (_0x58e1ec = _0xf3cdc["dynCall_viiffi"] = _0xf3cdc["asm"]["tm"])["apply"](null, arguments);
    }, _0x5d6c33 = _0xf3cdc["dynCall_iiifi"] = function () {
      return (_0x5d6c33 = _0xf3cdc["dynCall_iiifi"] = _0xf3cdc["asm"]["um"])["apply"](null, arguments);
    }, _0x2439d7 = _0xf3cdc["dynCall_viiifi"] = function () {
      return (_0x2439d7 = _0xf3cdc["dynCall_viiifi"] = _0xf3cdc["asm"]["vm"])["apply"](null, arguments);
    }, _0x5b109a = _0xf3cdc["dynCall_ifi"] = function () {
      return (_0x5b109a = _0xf3cdc["dynCall_ifi"] = _0xf3cdc["asm"]["wm"])["apply"](null, arguments);
    }, _0x3416bd = _0xf3cdc["dynCall_fi"] = function () {
      return (_0x3416bd = _0xf3cdc["dynCall_fi"] = _0xf3cdc["asm"]["xm"])["apply"](null, arguments);
    }, _0x3adb99 = _0xf3cdc["dynCall_vifffi"] = function () {
      return (_0x3adb99 = _0xf3cdc["dynCall_vifffi"] = _0xf3cdc["asm"]["ym"])["apply"](null, arguments);
    }, _0x26846b = _0xf3cdc["dynCall_iidii"] = function () {
      return (_0x26846b = _0xf3cdc["dynCall_iidii"] = _0xf3cdc["asm"]["zm"])["apply"](null, arguments);
    }, _0x4c7c3b = _0xf3cdc["dynCall_di"] = function () {
      return (_0x4c7c3b = _0xf3cdc["dynCall_di"] = _0xf3cdc["asm"]["Am"])["apply"](null, arguments);
    }, _0x1ef457 = _0xf3cdc["dynCall_viiiiiiiiiii"] = function () {
      return (_0x1ef457 = _0xf3cdc["dynCall_viiiiiiiiiii"] = _0xf3cdc["asm"]["Bm"])["apply"](null, arguments);
    }, _0x2bdd4a = _0xf3cdc["dynCall_jidi"] = function () {
      return (_0x2bdd4a = _0xf3cdc["dynCall_jidi"] = _0xf3cdc["asm"]["Cm"])["apply"](null, arguments);
    }, _0x1df994 = _0xf3cdc["dynCall_viiiifi"] = function () {
      return (_0x1df994 = _0xf3cdc["dynCall_viiiifi"] = _0xf3cdc["asm"]["Dm"])["apply"](null, arguments);
    }, _0x247d59 = _0xf3cdc["dynCall_fiiffi"] = function () {
      return (_0x247d59 = _0xf3cdc["dynCall_fiiffi"] = _0xf3cdc["asm"]["Em"])["apply"](null, arguments);
    }, _0x18b6db = _0xf3cdc["dynCall_viiififii"] = function () {
      return (_0x18b6db = _0xf3cdc["dynCall_viiififii"] = _0xf3cdc["asm"]["Fm"])["apply"](null, arguments);
    }, _0x3ef199 = _0xf3cdc["dynCall_iiiiij"] = function () {
      return (_0x3ef199 = _0xf3cdc["dynCall_iiiiij"] = _0xf3cdc["asm"]["Gm"])["apply"](null, arguments);
    }, _0x3ca73a = _0xf3cdc["dynCall_viijiiijiiii"] = function () {
      return (_0x3ca73a = _0xf3cdc["dynCall_viijiiijiiii"] = _0xf3cdc["asm"]["Hm"])["apply"](null, arguments);
    }, _0x51a112 = _0xf3cdc["dynCall_iijiii"] = function () {
      return (_0x51a112 = _0xf3cdc["dynCall_iijiii"] = _0xf3cdc["asm"]["Im"])["apply"](null, arguments);
    }, _0x37f543 = _0xf3cdc["dynCall_vijjji"] = function () {
      return (_0x37f543 = _0xf3cdc["dynCall_vijjji"] = _0xf3cdc["asm"]["Jm"])["apply"](null, arguments);
    }, _0x494a5d = _0xf3cdc["dynCall_fiiii"] = function () {
      return (_0x494a5d = _0xf3cdc["dynCall_fiiii"] = _0xf3cdc["asm"]["Km"])["apply"](null, arguments);
    }, _0x5847c3 = _0xf3cdc["dynCall_iiiiji"] = function () {
      return (_0x5847c3 = _0xf3cdc["dynCall_iiiiji"] = _0xf3cdc["asm"]["Lm"])["apply"](null, arguments);
    }, _0x3745d6 = _0xf3cdc["dynCall_viiiiiiiiiiiii"] = function () {
      return (_0x3745d6 = _0xf3cdc["dynCall_viiiiiiiiiiiii"] = _0xf3cdc["asm"]["Mm"])["apply"](null, arguments);
    }, _0x1e6ae1 = _0xf3cdc["dynCall_viiiji"] = function () {
      return (_0x1e6ae1 = _0xf3cdc["dynCall_viiiji"] = _0xf3cdc["asm"]["Nm"])["apply"](null, arguments);
    }, _0x1e5a9a = _0xf3cdc["dynCall_viiiijiii"] = function () {
      return (_0x1e5a9a = _0xf3cdc["dynCall_viiiijiii"] = _0xf3cdc["asm"]["Om"])["apply"](null, arguments);
    }, _0x139cc2 = _0xf3cdc["dynCall_iijji"] = function () {
      return (_0x139cc2 = _0xf3cdc["dynCall_iijji"] = _0xf3cdc["asm"]["Pm"])["apply"](null, arguments);
    }, _0x470768 = _0xf3cdc["dynCall_iiddi"] = function () {
      return (_0x470768 = _0xf3cdc["dynCall_iiddi"] = _0xf3cdc["asm"]["Qm"])["apply"](null, arguments);
    }, _0x331c41 = _0xf3cdc["dynCall_iiffi"] = function () {
      return (_0x331c41 = _0xf3cdc["dynCall_iiffi"] = _0xf3cdc["asm"]["Rm"])["apply"](null, arguments);
    }, _0x3cd18e = _0xf3cdc["dynCall_iiiidii"] = function () {
      return (_0x3cd18e = _0xf3cdc["dynCall_iiiidii"] = _0xf3cdc["asm"]["Sm"])["apply"](null, arguments);
    }, _0x28052c = _0xf3cdc["dynCall_jiiijii"] = function () {
      return (_0x28052c = _0xf3cdc["dynCall_jiiijii"] = _0xf3cdc["asm"]["Tm"])["apply"](null, arguments);
    }, _0x23216e = _0xf3cdc["dynCall_viiijiii"] = function () {
      return (_0x23216e = _0xf3cdc["dynCall_viiijiii"] = _0xf3cdc["asm"]["Um"])["apply"](null, arguments);
    }, _0x1b69e8 = _0xf3cdc["dynCall_viiiiiiiiiiii"] = function () {
      return (_0x1b69e8 = _0xf3cdc["dynCall_viiiiiiiiiiii"] = _0xf3cdc["asm"]["Vm"])["apply"](null, arguments);
    }, _0x2bda22 = _0xf3cdc["dynCall_viiiiiiiiiiiiii"] = function () {
      return (_0x2bda22 = _0xf3cdc["dynCall_viiiiiiiiiiiiii"] = _0xf3cdc["asm"]["Wm"])["apply"](null, arguments);
    }, _0x34a8d7 = _0xf3cdc["dynCall_viiiiiiiiiiiiiii"] = function () {
      return (_0x34a8d7 = _0xf3cdc["dynCall_viiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["Xm"])["apply"](null, arguments);
    }, _0x49fbe1 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiii"] = function () {
      return (_0x49fbe1 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["Ym"])["apply"](null, arguments);
    }, _0x179f4e = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiii"] = function () {
      return (_0x179f4e = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["Zm"])["apply"](null, arguments);
    }, _0x29a4b1 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiiii"] = function () {
      return (_0x29a4b1 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["_m"])["apply"](null, arguments);
    }, _0x4f3838 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiiiii"] = function () {
      return (_0x4f3838 = _0xf3cdc["dynCall_viiiiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["$m"])["apply"](null, arguments);
    }, _0x563e1f = _0xf3cdc["dynCall_didi"] = function () {
      return (_0x563e1f = _0xf3cdc["dynCall_didi"] = _0xf3cdc["asm"]["an"])["apply"](null, arguments);
    }, _0x57653e = _0xf3cdc["dynCall_fifi"] = function () {
      return (_0x57653e = _0xf3cdc["dynCall_fifi"] = _0xf3cdc["asm"]["bn"])["apply"](null, arguments);
    }, _0x33fcb5 = _0xf3cdc["dynCall_iijii"] = function () {
      return (_0x33fcb5 = _0xf3cdc["dynCall_iijii"] = _0xf3cdc["asm"]["cn"])["apply"](null, arguments);
    }, _0x171b3a = _0xf3cdc["dynCall_diidi"] = function () {
      return (_0x171b3a = _0xf3cdc["dynCall_diidi"] = _0xf3cdc["asm"]["dn"])["apply"](null, arguments);
    }, _0x183073 = _0xf3cdc["dynCall_jiiji"] = function () {
      return (_0x183073 = _0xf3cdc["dynCall_jiiji"] = _0xf3cdc["asm"]["en"])["apply"](null, arguments);
    }, _0x449cd2 = _0xf3cdc["dynCall_fiifi"] = function () {
      return (_0x449cd2 = _0xf3cdc["dynCall_fiifi"] = _0xf3cdc["asm"]["fn"])["apply"](null, arguments);
    }, _0x4f8f1d = _0xf3cdc["dynCall_iijiiii"] = function () {
      return (_0x4f8f1d = _0xf3cdc["dynCall_iijiiii"] = _0xf3cdc["asm"]["gn"])["apply"](null, arguments);
    }, _0x2c6739 = _0xf3cdc["dynCall_jijiii"] = function () {
      return (_0x2c6739 = _0xf3cdc["dynCall_jijiii"] = _0xf3cdc["asm"]["hn"])["apply"](null, arguments);
    }, _0x3f726c = _0xf3cdc["dynCall_viijii"] = function () {
      return (_0x3f726c = _0xf3cdc["dynCall_viijii"] = _0xf3cdc["asm"]["jn"])["apply"](null, arguments);
    }, _0x57c243 = _0xf3cdc["dynCall_iijiiiiii"] = function () {
      return (_0x57c243 = _0xf3cdc["dynCall_iijiiiiii"] = _0xf3cdc["asm"]["kn"])["apply"](null, arguments);
    }, _0xab8830 = _0xf3cdc["dynCall_iijjiiiiii"] = function () {
      return (_0xab8830 = _0xf3cdc["dynCall_iijjiiiiii"] = _0xf3cdc["asm"]["ln"])["apply"](null, arguments);
    }, _0x3f1708 = _0xf3cdc["dynCall_iiiijjii"] = function () {
      return (_0x3f1708 = _0xf3cdc["dynCall_iiiijjii"] = _0xf3cdc["asm"]["mn"])["apply"](null, arguments);
    }, _0x2afd58 = _0xf3cdc["dynCall_j"] = function () {
      return (_0x2afd58 = _0xf3cdc["dynCall_j"] = _0xf3cdc["asm"]["nn"])["apply"](null, arguments);
    }, _0x555dfa = _0xf3cdc["dynCall_iiiiiiiiiji"] = function () {
      return (_0x555dfa = _0xf3cdc["dynCall_iiiiiiiiiji"] = _0xf3cdc["asm"]["on"])["apply"](null, arguments);
    }, _0x5750a5 = _0xf3cdc["dynCall_vji"] = function () {
      return (_0x5750a5 = _0xf3cdc["dynCall_vji"] = _0xf3cdc["asm"]["pn"])["apply"](null, arguments);
    }, _0x591f68 = _0xf3cdc["dynCall_vijii"] = function () {
      return (_0x591f68 = _0xf3cdc["dynCall_vijii"] = _0xf3cdc["asm"]["qn"])["apply"](null, arguments);
    }, _0x2d3272 = _0xf3cdc["dynCall_iifiii"] = function () {
      return (_0x2d3272 = _0xf3cdc["dynCall_iifiii"] = _0xf3cdc["asm"]["rn"])["apply"](null, arguments);
    }, _0x3cd053 = _0xf3cdc["dynCall_ddiii"] = function () {
      return (_0x3cd053 = _0xf3cdc["dynCall_ddiii"] = _0xf3cdc["asm"]["sn"])["apply"](null, arguments);
    }, _0x45dd13 = _0xf3cdc["dynCall_viiidi"] = function () {
      return (_0x45dd13 = _0xf3cdc["dynCall_viiidi"] = _0xf3cdc["asm"]["tn"])["apply"](null, arguments);
    }, _0x568edc = _0xf3cdc["dynCall_vijijii"] = function () {
      return (_0x568edc = _0xf3cdc["dynCall_vijijii"] = _0xf3cdc["asm"]["un"])["apply"](null, arguments);
    }, _0x4be74e = _0xf3cdc["dynCall_fiffffi"] = function () {
      return (_0x4be74e = _0xf3cdc["dynCall_fiffffi"] = _0xf3cdc["asm"]["vn"])["apply"](null, arguments);
    }, _0x2f6b34 = _0xf3cdc["dynCall_vjjjiiii"] = function () {
      return (_0x2f6b34 = _0xf3cdc["dynCall_vjjjiiii"] = _0xf3cdc["asm"]["wn"])["apply"](null, arguments);
    }, _0xf3ce94 = _0xf3cdc["dynCall_vjiiiii"] = function () {
      return (_0xf3ce94 = _0xf3cdc["dynCall_vjiiiii"] = _0xf3cdc["asm"]["xn"])["apply"](null, arguments);
    }, _0x51a7c1 = _0xf3cdc["dynCall_jijii"] = function () {
      return (_0x51a7c1 = _0xf3cdc["dynCall_jijii"] = _0xf3cdc["asm"]["yn"])["apply"](null, arguments);
    }, _0x178ca9 = _0xf3cdc["dynCall_jiiiii"] = function () {
      return (_0x178ca9 = _0xf3cdc["dynCall_jiiiii"] = _0xf3cdc["asm"]["zn"])["apply"](null, arguments);
    }, _0x410875 = _0xf3cdc["dynCall_vjiii"] = function () {
      return (_0x410875 = _0xf3cdc["dynCall_vjiii"] = _0xf3cdc["asm"]["An"])["apply"](null, arguments);
    }, _0x4f32ec = _0xf3cdc["dynCall_iifii"] = function () {
      return (_0x4f32ec = _0xf3cdc["dynCall_iifii"] = _0xf3cdc["asm"]["Bn"])["apply"](null, arguments);
    }, _0x330db5 = _0xf3cdc["dynCall_vfii"] = function () {
      return (_0x330db5 = _0xf3cdc["dynCall_vfii"] = _0xf3cdc["asm"]["Cn"])["apply"](null, arguments);
    }, _0xe22976 = _0xf3cdc["dynCall_vifiii"] = function () {
      return (_0xe22976 = _0xf3cdc["dynCall_vifiii"] = _0xf3cdc["asm"]["Dn"])["apply"](null, arguments);
    }, _0x4933b4 = _0xf3cdc["dynCall_viffiii"] = function () {
      return (_0x4933b4 = _0xf3cdc["dynCall_viffiii"] = _0xf3cdc["asm"]["En"])["apply"](null, arguments);
    }, _0x33de7d = _0xf3cdc["dynCall_viiiiifi"] = function () {
      return (_0x33de7d = _0xf3cdc["dynCall_viiiiifi"] = _0xf3cdc["asm"]["Fn"])["apply"](null, arguments);
    }, _0x308fbf = _0xf3cdc["dynCall_viiifiii"] = function () {
      return (_0x308fbf = _0xf3cdc["dynCall_viiifiii"] = _0xf3cdc["asm"]["Gn"])["apply"](null, arguments);
    }, _0x491c00 = _0xf3cdc["dynCall_vfiiiii"] = function () {
      return (_0x491c00 = _0xf3cdc["dynCall_vfiiiii"] = _0xf3cdc["asm"]["Hn"])["apply"](null, arguments);
    }, _0xdcdd71 = _0xf3cdc["dynCall_vffffiiii"] = function () {
      return (_0xdcdd71 = _0xf3cdc["dynCall_vffffiiii"] = _0xf3cdc["asm"]["In"])["apply"](null, arguments);
    }, _0x4db89d = _0xf3cdc["dynCall_iiiffi"] = function () {
      return (_0x4db89d = _0xf3cdc["dynCall_iiiffi"] = _0xf3cdc["asm"]["Jn"])["apply"](null, arguments);
    }, _0x12851c = _0xf3cdc["dynCall_iiffii"] = function () {
      return (_0x12851c = _0xf3cdc["dynCall_iiffii"] = _0xf3cdc["asm"]["Kn"])["apply"](null, arguments);
    }, _0xea523f = _0xf3cdc["dynCall_iiifiii"] = function () {
      return (_0xea523f = _0xf3cdc["dynCall_iiifiii"] = _0xf3cdc["asm"]["Ln"])["apply"](null, arguments);
    }, _0x52778b = _0xf3cdc["dynCall_iiififii"] = function () {
      return (_0x52778b = _0xf3cdc["dynCall_iiififii"] = _0xf3cdc["asm"]["Mn"])["apply"](null, arguments);
    }, _0x12241f = _0xf3cdc["dynCall_iiifiiiii"] = function () {
      return (_0x12241f = _0xf3cdc["dynCall_iiifiiiii"] = _0xf3cdc["asm"]["Nn"])["apply"](null, arguments);
    }, _0x3d8904 = _0xf3cdc["dynCall_iiffifiiii"] = function () {
      return (_0x3d8904 = _0xf3cdc["dynCall_iiffifiiii"] = _0xf3cdc["asm"]["On"])["apply"](null, arguments);
    }, _0x554695 = _0xf3cdc["dynCall_iifiifiiii"] = function () {
      return (_0x554695 = _0xf3cdc["dynCall_iifiifiiii"] = _0xf3cdc["asm"]["Pn"])["apply"](null, arguments);
    }, _0x47a10e = _0xf3cdc["dynCall_iiiifiii"] = function () {
      return (_0x47a10e = _0xf3cdc["dynCall_iiiifiii"] = _0xf3cdc["asm"]["Qn"])["apply"](null, arguments);
    }, _0xfc158a = _0xf3cdc["dynCall_iiifiiii"] = function () {
      return (_0xfc158a = _0xf3cdc["dynCall_iiifiiii"] = _0xf3cdc["asm"]["Rn"])["apply"](null, arguments);
    }, _0xbdb861 = _0xf3cdc["dynCall_iiiffiii"] = function () {
      return (_0xbdb861 = _0xf3cdc["dynCall_iiiffiii"] = _0xf3cdc["asm"]["Sn"])["apply"](null, arguments);
    }, _0x423377 = _0xf3cdc["dynCall_iiiiifii"] = function () {
      return (_0x423377 = _0xf3cdc["dynCall_iiiiifii"] = _0xf3cdc["asm"]["Tn"])["apply"](null, arguments);
    }, _0x3411cf = _0xf3cdc["dynCall_iifiifffii"] = function () {
      return (_0x3411cf = _0xf3cdc["dynCall_iifiifffii"] = _0xf3cdc["asm"]["Un"])["apply"](null, arguments);
    }, _0x243158 = _0xf3cdc["dynCall_fiffi"] = function () {
      return (_0x243158 = _0xf3cdc["dynCall_fiffi"] = _0xf3cdc["asm"]["Vn"])["apply"](null, arguments);
    }, _0x5c21e3 = _0xf3cdc["dynCall_viiifii"] = function () {
      return (_0x5c21e3 = _0xf3cdc["dynCall_viiifii"] = _0xf3cdc["asm"]["Wn"])["apply"](null, arguments);
    }, _0x3f5092 = _0xf3cdc["dynCall_viffii"] = function () {
      return (_0x3f5092 = _0xf3cdc["dynCall_viffii"] = _0xf3cdc["asm"]["Xn"])["apply"](null, arguments);
    }, _0x2494c6 = _0xf3cdc["dynCall_iiiiffi"] = function () {
      return (_0x2494c6 = _0xf3cdc["dynCall_iiiiffi"] = _0xf3cdc["asm"]["Yn"])["apply"](null, arguments);
    }, _0x30b9d8 = _0xf3cdc["dynCall_viifffi"] = function () {
      return (_0x30b9d8 = _0xf3cdc["dynCall_viifffi"] = _0xf3cdc["asm"]["Zn"])["apply"](null, arguments);
    }, _0x435bc4 = _0xf3cdc["dynCall_viiiffii"] = function () {
      return (_0x435bc4 = _0xf3cdc["dynCall_viiiffii"] = _0xf3cdc["asm"]["_n"])["apply"](null, arguments);
    }, _0x38dfaa = _0xf3cdc["dynCall_viiifffiii"] = function () {
      return (_0x38dfaa = _0xf3cdc["dynCall_viiifffiii"] = _0xf3cdc["asm"]["$n"])["apply"](null, arguments);
    }, _0x28100f = _0xf3cdc["dynCall_viiififfi"] = function () {
      return (_0x28100f = _0xf3cdc["dynCall_viiififfi"] = _0xf3cdc["asm"]["ao"])["apply"](null, arguments);
    }, _0x2b824a = _0xf3cdc["dynCall_viiififfiffi"] = function () {
      return (_0x2b824a = _0xf3cdc["dynCall_viiififfiffi"] = _0xf3cdc["asm"]["bo"])["apply"](null, arguments);
    }, _0x240042 = _0xf3cdc["dynCall_viiiififi"] = function () {
      return (_0x240042 = _0xf3cdc["dynCall_viiiififi"] = _0xf3cdc["asm"]["co"])["apply"](null, arguments);
    }, _0x3c678c = _0xf3cdc["dynCall_iifffi"] = function () {
      return (_0x3c678c = _0xf3cdc["dynCall_iifffi"] = _0xf3cdc["asm"]["eo"])["apply"](null, arguments);
    }, _0x951ecf = _0xf3cdc["dynCall_viffi"] = function () {
      return (_0x951ecf = _0xf3cdc["dynCall_viffi"] = _0xf3cdc["asm"]["fo"])["apply"](null, arguments);
    }, _0x540f59 = _0xf3cdc["dynCall_iiffffi"] = function () {
      return (_0x540f59 = _0xf3cdc["dynCall_iiffffi"] = _0xf3cdc["asm"]["go"])["apply"](null, arguments);
    }, _0x3d4e69 = _0xf3cdc["dynCall_fdfii"] = function () {
      return (_0x3d4e69 = _0xf3cdc["dynCall_fdfii"] = _0xf3cdc["asm"]["ho"])["apply"](null, arguments);
    }, _0x2b5c1a = _0xf3cdc["dynCall_fdii"] = function () {
      return (_0x2b5c1a = _0xf3cdc["dynCall_fdii"] = _0xf3cdc["asm"]["io"])["apply"](null, arguments);
    }, _0x86fabd = _0xf3cdc["dynCall_fdiii"] = function () {
      return (_0x86fabd = _0xf3cdc["dynCall_fdiii"] = _0xf3cdc["asm"]["jo"])["apply"](null, arguments);
    }, _0x4b0935 = _0xf3cdc["dynCall_fdi"] = function () {
      return (_0x4b0935 = _0xf3cdc["dynCall_fdi"] = _0xf3cdc["asm"]["ko"])["apply"](null, arguments);
    }, _0x328f2a = _0xf3cdc["dynCall_fdddi"] = function () {
      return (_0x328f2a = _0xf3cdc["dynCall_fdddi"] = _0xf3cdc["asm"]["lo"])["apply"](null, arguments);
    }, _0x59bb3d = _0xf3cdc["dynCall_didddi"] = function () {
      return (_0x59bb3d = _0xf3cdc["dynCall_didddi"] = _0xf3cdc["asm"]["mo"])["apply"](null, arguments);
    }, _0x86358b = _0xf3cdc["dynCall_vfi"] = function () {
      return (_0x86358b = _0xf3cdc["dynCall_vfi"] = _0xf3cdc["asm"]["no"])["apply"](null, arguments);
    }, _0x5c050f = _0xf3cdc["dynCall_viiiijii"] = function () {
      return (_0x5c050f = _0xf3cdc["dynCall_viiiijii"] = _0xf3cdc["asm"]["oo"])["apply"](null, arguments);
    }, _0x293b0d = _0xf3cdc["dynCall_vifiiii"] = function () {
      return (_0x293b0d = _0xf3cdc["dynCall_vifiiii"] = _0xf3cdc["asm"]["po"])["apply"](null, arguments);
    }, _0x4b8a1e = _0xf3cdc["dynCall_viidii"] = function () {
      return (_0x4b8a1e = _0xf3cdc["dynCall_viidii"] = _0xf3cdc["asm"]["qo"])["apply"](null, arguments);
    }, _0x25073c = _0xf3cdc["dynCall_iiidii"] = function () {
      return (_0x25073c = _0xf3cdc["dynCall_iiidii"] = _0xf3cdc["asm"]["ro"])["apply"](null, arguments);
    }, _0x4aaab6 = _0xf3cdc["dynCall_vifffii"] = function () {
      return (_0x4aaab6 = _0xf3cdc["dynCall_vifffii"] = _0xf3cdc["asm"]["so"])["apply"](null, arguments);
    }, _0x275ee0 = _0xf3cdc["dynCall_vifffiii"] = function () {
      return (_0x275ee0 = _0xf3cdc["dynCall_vifffiii"] = _0xf3cdc["asm"]["to"])["apply"](null, arguments);
    }, _0x13fdd7 = _0xf3cdc["dynCall_vifffiiii"] = function () {
      return (_0x13fdd7 = _0xf3cdc["dynCall_vifffiiii"] = _0xf3cdc["asm"]["uo"])["apply"](null, arguments);
    }, _0x2d79c1 = _0xf3cdc["dynCall_viiiffi"] = function () {
      return (_0x2d79c1 = _0xf3cdc["dynCall_viiiffi"] = _0xf3cdc["asm"]["vo"])["apply"](null, arguments);
    }, _0x48bc45 = _0xf3cdc["dynCall_viiffii"] = function () {
      return (_0x48bc45 = _0xf3cdc["dynCall_viiffii"] = _0xf3cdc["asm"]["wo"])["apply"](null, arguments);
    }, _0x28a42f = _0xf3cdc["dynCall_viiiiffi"] = function () {
      return (_0x28a42f = _0xf3cdc["dynCall_viiiiffi"] = _0xf3cdc["asm"]["xo"])["apply"](null, arguments);
    }, _0x25a969 = _0xf3cdc["dynCall_fiifii"] = function () {
      return (_0x25a969 = _0xf3cdc["dynCall_fiifii"] = _0xf3cdc["asm"]["yo"])["apply"](null, arguments);
    }, _0x703529 = _0xf3cdc["dynCall_viiiiiifiifiiii"] = function () {
      return (_0x703529 = _0xf3cdc["dynCall_viiiiiifiifiiii"] = _0xf3cdc["asm"]["zo"])["apply"](null, arguments);
    }, _0x33c49c = _0xf3cdc["dynCall_iiiififi"] = function () {
      return (_0x33c49c = _0xf3cdc["dynCall_iiiififi"] = _0xf3cdc["asm"]["Ao"])["apply"](null, arguments);
    }, _0x51b95b = _0xf3cdc["dynCall_iiiffifiiii"] = function () {
      return (_0x51b95b = _0xf3cdc["dynCall_iiiffifiiii"] = _0xf3cdc["asm"]["Bo"])["apply"](null, arguments);
    }, _0x54a0c9 = _0xf3cdc["dynCall_iiifiifiii"] = function () {
      return (_0x54a0c9 = _0xf3cdc["dynCall_iiifiifiii"] = _0xf3cdc["asm"]["Co"])["apply"](null, arguments);
    }, _0x3442b5 = _0xf3cdc["dynCall_iiifiifiiiii"] = function () {
      return (_0x3442b5 = _0xf3cdc["dynCall_iiifiifiiiii"] = _0xf3cdc["asm"]["Do"])["apply"](null, arguments);
    }, _0x568924 = _0xf3cdc["dynCall_ffffii"] = function () {
      return (_0x568924 = _0xf3cdc["dynCall_ffffii"] = _0xf3cdc["asm"]["Eo"])["apply"](null, arguments);
    }, _0x3ea05c = _0xf3cdc["dynCall_iifiiiiii"] = function () {
      return (_0x3ea05c = _0xf3cdc["dynCall_iifiiiiii"] = _0xf3cdc["asm"]["Fo"])["apply"](null, arguments);
    }, _0x3ce3e0 = _0xf3cdc["dynCall_iifiiiii"] = function () {
      return (_0x3ce3e0 = _0xf3cdc["dynCall_iifiiiii"] = _0xf3cdc["asm"]["Go"])["apply"](null, arguments);
    }, _0x74cf61 = _0xf3cdc["dynCall_iiffiiiii"] = function () {
      return (_0x74cf61 = _0xf3cdc["dynCall_iiffiiiii"] = _0xf3cdc["asm"]["Ho"])["apply"](null, arguments);
    }, _0x2162b1 = _0xf3cdc["dynCall_iiififi"] = function () {
      return (_0x2162b1 = _0xf3cdc["dynCall_iiififi"] = _0xf3cdc["asm"]["Io"])["apply"](null, arguments);
    }, _0x202148 = _0xf3cdc["dynCall_iifiifiii"] = function () {
      return (_0x202148 = _0xf3cdc["dynCall_iifiifiii"] = _0xf3cdc["asm"]["Jo"])["apply"](null, arguments);
    }, _0x271690 = _0xf3cdc["dynCall_iiiiifiiii"] = function () {
      return (_0x271690 = _0xf3cdc["dynCall_iiiiifiiii"] = _0xf3cdc["asm"]["Ko"])["apply"](null, arguments);
    }, _0x2c828a = _0xf3cdc["dynCall_fiifdi"] = function () {
      return (_0x2c828a = _0xf3cdc["dynCall_fiifdi"] = _0xf3cdc["asm"]["Lo"])["apply"](null, arguments);
    }, _0x24144a = _0xf3cdc["dynCall_viiiiiifddfiiii"] = function () {
      return (_0x24144a = _0xf3cdc["dynCall_viiiiiifddfiiii"] = _0xf3cdc["asm"]["Mo"])["apply"](null, arguments);
    }, _0x5bc113 = _0xf3cdc["dynCall_fiifji"] = function () {
      return (_0x5bc113 = _0xf3cdc["dynCall_fiifji"] = _0xf3cdc["asm"]["No"])["apply"](null, arguments);
    }, _0x5b4f0c = _0xf3cdc["dynCall_viiiiiifjjfiiii"] = function () {
      return (_0x5b4f0c = _0xf3cdc["dynCall_viiiiiifjjfiiii"] = _0xf3cdc["asm"]["Oo"])["apply"](null, arguments);
    }, _0x458df0 = _0xf3cdc["dynCall_viiiifiii"] = function () {
      return (_0x458df0 = _0xf3cdc["dynCall_viiiifiii"] = _0xf3cdc["asm"]["Po"])["apply"](null, arguments);
    }, _0x571030 = _0xf3cdc["dynCall_viiiiiiffffiiii"] = function () {
      return (_0x571030 = _0xf3cdc["dynCall_viiiiiiffffiiii"] = _0xf3cdc["asm"]["Qo"])["apply"](null, arguments);
    }, _0x342fc3 = _0xf3cdc["dynCall_viifiiii"] = function () {
      return (_0x342fc3 = _0xf3cdc["dynCall_viifiiii"] = _0xf3cdc["asm"]["Ro"])["apply"](null, arguments);
    }, _0x3662a1 = _0xf3cdc["dynCall_iiiiifiii"] = function () {
      return (_0x3662a1 = _0xf3cdc["dynCall_iiiiifiii"] = _0xf3cdc["asm"]["So"])["apply"](null, arguments);
    }, _0x427193 = _0xf3cdc["dynCall_fffffi"] = function () {
      return (_0x427193 = _0xf3cdc["dynCall_fffffi"] = _0xf3cdc["asm"]["To"])["apply"](null, arguments);
    }, _0x103b06 = _0xf3cdc["dynCall_fiiffffi"] = function () {
      return (_0x103b06 = _0xf3cdc["dynCall_fiiffffi"] = _0xf3cdc["asm"]["Uo"])["apply"](null, arguments);
    }, _0x3a7476 = _0xf3cdc["dynCall_fffifffi"] = function () {
      return (_0x3a7476 = _0xf3cdc["dynCall_fffifffi"] = _0xf3cdc["asm"]["Vo"])["apply"](null, arguments);
    }, _0x42bb36 = _0xf3cdc["dynCall_vfiii"] = function () {
      return (_0x42bb36 = _0xf3cdc["dynCall_vfiii"] = _0xf3cdc["asm"]["Wo"])["apply"](null, arguments);
    }, _0x478e9a = _0xf3cdc["dynCall_iiiji"] = function () {
      return (_0x478e9a = _0xf3cdc["dynCall_iiiji"] = _0xf3cdc["asm"]["Xo"])["apply"](null, arguments);
    }, _0x4bdc9b = _0xf3cdc["dynCall_vidiiii"] = function () {
      return (_0x4bdc9b = _0xf3cdc["dynCall_vidiiii"] = _0xf3cdc["asm"]["Yo"])["apply"](null, arguments);
    }, _0x4fdef2 = _0xf3cdc["dynCall_ifiiii"] = function () {
      return (_0x4fdef2 = _0xf3cdc["dynCall_ifiiii"] = _0xf3cdc["asm"]["Zo"])["apply"](null, arguments);
    }, _0x4c72cb = _0xf3cdc["dynCall_idiiiii"] = function () {
      return (_0x4c72cb = _0xf3cdc["dynCall_idiiiii"] = _0xf3cdc["asm"]["_o"])["apply"](null, arguments);
    }, _0x5a4a78 = _0xf3cdc["dynCall_idiiii"] = function () {
      return (_0x5a4a78 = _0xf3cdc["dynCall_idiiii"] = _0xf3cdc["asm"]["$o"])["apply"](null, arguments);
    }, _0x4167c8 = _0xf3cdc["dynCall_idii"] = function () {
      return (_0x4167c8 = _0xf3cdc["dynCall_idii"] = _0xf3cdc["asm"]["ap"])["apply"](null, arguments);
    }, _0x371861 = _0xf3cdc["dynCall_vijiiii"] = function () {
      return (_0x371861 = _0xf3cdc["dynCall_vijiiii"] = _0xf3cdc["asm"]["bp"])["apply"](null, arguments);
    }, _0x4460a0 = _0xf3cdc["dynCall_iiijiiii"] = function () {
      return (_0x4460a0 = _0xf3cdc["dynCall_iiijiiii"] = _0xf3cdc["asm"]["cp"])["apply"](null, arguments);
    }, _0x3d4f1d = _0xf3cdc["dynCall_vjiiii"] = function () {
      return (_0x3d4f1d = _0xf3cdc["dynCall_vjiiii"] = _0xf3cdc["asm"]["dp"])["apply"](null, arguments);
    }, _0x5140b2 = _0xf3cdc["dynCall_iddi"] = function () {
      return (_0x5140b2 = _0xf3cdc["dynCall_iddi"] = _0xf3cdc["asm"]["ep"])["apply"](null, arguments);
    }, _0x2e5d3d = _0xf3cdc["dynCall_iiiiiiiiiiii"] = function () {
      return (_0x2e5d3d = _0xf3cdc["dynCall_iiiiiiiiiiii"] = _0xf3cdc["asm"]["fp"])["apply"](null, arguments);
    }, _0x5b33b3 = _0xf3cdc["dynCall_iiiiiiiiiiiiii"] = function () {
      return (_0x5b33b3 = _0xf3cdc["dynCall_iiiiiiiiiiiiii"] = _0xf3cdc["asm"]["gp"])["apply"](null, arguments);
    }, _0x3aba46 = _0xf3cdc["dynCall_viffffi"] = function () {
      return (_0x3aba46 = _0xf3cdc["dynCall_viffffi"] = _0xf3cdc["asm"]["hp"])["apply"](null, arguments);
    }, _0x15b2d2 = _0xf3cdc["dynCall_viifiifi"] = function () {
      return (_0x15b2d2 = _0xf3cdc["dynCall_viifiifi"] = _0xf3cdc["asm"]["ip"])["apply"](null, arguments);
    }, _0x1ef719 = _0xf3cdc["dynCall_vifiifi"] = function () {
      return (_0x1ef719 = _0xf3cdc["dynCall_vifiifi"] = _0xf3cdc["asm"]["jp"])["apply"](null, arguments);
    }, _0x354903 = _0xf3cdc["dynCall_viifiii"] = function () {
      return (_0x354903 = _0xf3cdc["dynCall_viifiii"] = _0xf3cdc["asm"]["kp"])["apply"](null, arguments);
    }, _0x1af663 = _0xf3cdc["dynCall_viddfffi"] = function () {
      return (_0x1af663 = _0xf3cdc["dynCall_viddfffi"] = _0xf3cdc["asm"]["lp"])["apply"](null, arguments);
    }, _0x5e6a7a = _0xf3cdc["dynCall_viidfffi"] = function () {
      return (_0x5e6a7a = _0xf3cdc["dynCall_viidfffi"] = _0xf3cdc["asm"]["mp"])["apply"](null, arguments);
    }, _0x3b7b0e = _0xf3cdc["dynCall_vidifffi"] = function () {
      return (_0x3b7b0e = _0xf3cdc["dynCall_vidifffi"] = _0xf3cdc["asm"]["np"])["apply"](null, arguments);
    }, _0x2fa739 = _0xf3cdc["dynCall_viiifffi"] = function () {
      return (_0x2fa739 = _0xf3cdc["dynCall_viiifffi"] = _0xf3cdc["asm"]["op"])["apply"](null, arguments);
    }, _0x3d2fdb = _0xf3cdc["dynCall_viddi"] = function () {
      return (_0x3d2fdb = _0xf3cdc["dynCall_viddi"] = _0xf3cdc["asm"]["pp"])["apply"](null, arguments);
    }, _0x5dee33 = _0xf3cdc["dynCall_vidii"] = function () {
      return (_0x5dee33 = _0xf3cdc["dynCall_vidii"] = _0xf3cdc["asm"]["qp"])["apply"](null, arguments);
    }, _0x2fec75 = _0xf3cdc["dynCall_viiiiiiifi"] = function () {
      return (_0x2fec75 = _0xf3cdc["dynCall_viiiiiiifi"] = _0xf3cdc["asm"]["rp"])["apply"](null, arguments);
    }, _0x1a61fa = _0xf3cdc["dynCall_iffi"] = function () {
      return (_0x1a61fa = _0xf3cdc["dynCall_iffi"] = _0xf3cdc["asm"]["sp"])["apply"](null, arguments);
    }, _0x9e6c8b = _0xf3cdc["dynCall_viiffffi"] = function () {
      return (_0x9e6c8b = _0xf3cdc["dynCall_viiffffi"] = _0xf3cdc["asm"]["tp"])["apply"](null, arguments);
    }, _0x394810 = _0xf3cdc["dynCall_ffffi"] = function () {
      return (_0x394810 = _0xf3cdc["dynCall_ffffi"] = _0xf3cdc["asm"]["up"])["apply"](null, arguments);
    }, _0x583987 = _0xf3cdc["dynCall_ffi"] = function () {
      return (_0x583987 = _0xf3cdc["dynCall_ffi"] = _0xf3cdc["asm"]["vp"])["apply"](null, arguments);
    }, _0x71948c = _0xf3cdc["dynCall_ffii"] = function () {
      return (_0x71948c = _0xf3cdc["dynCall_ffii"] = _0xf3cdc["asm"]["wp"])["apply"](null, arguments);
    }, _0x193ac1 = _0xf3cdc["dynCall_fiiiii"] = function () {
      return (_0x193ac1 = _0xf3cdc["dynCall_fiiiii"] = _0xf3cdc["asm"]["xp"])["apply"](null, arguments);
    }, _0x4292a9 = _0xf3cdc["dynCall_ddddi"] = function () {
      return (_0x4292a9 = _0xf3cdc["dynCall_ddddi"] = _0xf3cdc["asm"]["yp"])["apply"](null, arguments);
    }, _0x5e4d05 = _0xf3cdc["dynCall_ddi"] = function () {
      return (_0x5e4d05 = _0xf3cdc["dynCall_ddi"] = _0xf3cdc["asm"]["zp"])["apply"](null, arguments);
    }, _0x2ffdd9 = _0xf3cdc["dynCall_iiiiiiiiiii"] = function () {
      return (_0x2ffdd9 = _0xf3cdc["dynCall_iiiiiiiiiii"] = _0xf3cdc["asm"]["Ap"])["apply"](null, arguments);
    }, _0x1e1e08 = _0xf3cdc["dynCall_iiiiiiiiiiiii"] = function () {
      return (_0x1e1e08 = _0xf3cdc["dynCall_iiiiiiiiiiiii"] = _0xf3cdc["asm"]["Bp"])["apply"](null, arguments);
    }, _0x2dd95f = _0xf3cdc["dynCall_iiiiiji"] = function () {
      return (_0x2dd95f = _0xf3cdc["dynCall_iiiiiji"] = _0xf3cdc["asm"]["Cp"])["apply"](null, arguments);
    }, _0x5e3e52 = _0xf3cdc["dynCall_viiijii"] = function () {
      return (_0x5e3e52 = _0xf3cdc["dynCall_viiijii"] = _0xf3cdc["asm"]["Dp"])["apply"](null, arguments);
    }, _0x403e8b = _0xf3cdc["dynCall_viijiii"] = function () {
      return (_0x403e8b = _0xf3cdc["dynCall_viijiii"] = _0xf3cdc["asm"]["Ep"])["apply"](null, arguments);
    }, _0x5266e9 = _0xf3cdc["dynCall_ijii"] = function () {
      return (_0x5266e9 = _0xf3cdc["dynCall_ijii"] = _0xf3cdc["asm"]["Fp"])["apply"](null, arguments);
    }, _0x421088 = _0xf3cdc["dynCall_ijjiiii"] = function () {
      return (_0x421088 = _0xf3cdc["dynCall_ijjiiii"] = _0xf3cdc["asm"]["Gp"])["apply"](null, arguments);
    }, _0xcbc94 = _0xf3cdc["dynCall_vdiiiii"] = function () {
      return (_0xcbc94 = _0xf3cdc["dynCall_vdiiiii"] = _0xf3cdc["asm"]["Hp"])["apply"](null, arguments);
    }, _0xd14040 = _0xf3cdc["dynCall_diiji"] = function () {
      return (_0xd14040 = _0xf3cdc["dynCall_diiji"] = _0xf3cdc["asm"]["Ip"])["apply"](null, arguments);
    }, _0x251072 = _0xf3cdc["dynCall_vjiiiiiiii"] = function () {
      return (_0x251072 = _0xf3cdc["dynCall_vjiiiiiiii"] = _0xf3cdc["asm"]["Jp"])["apply"](null, arguments);
    }, _0x23f175 = _0xf3cdc["dynCall_vjiiiiiii"] = function () {
      return (_0x23f175 = _0xf3cdc["dynCall_vjiiiiiii"] = _0xf3cdc["asm"]["Kp"])["apply"](null, arguments);
    }, _0x1194d8 = _0xf3cdc["dynCall_ijiiii"] = function () {
      return (_0x1194d8 = _0xf3cdc["dynCall_ijiiii"] = _0xf3cdc["asm"]["Lp"])["apply"](null, arguments);
    }, _0x23fad6 = _0xf3cdc["dynCall_iidiii"] = function () {
      return (_0x23fad6 = _0xf3cdc["dynCall_iidiii"] = _0xf3cdc["asm"]["Mp"])["apply"](null, arguments);
    }, _0x448452 = _0xf3cdc["dynCall_diji"] = function () {
      return (_0x448452 = _0xf3cdc["dynCall_diji"] = _0xf3cdc["asm"]["Np"])["apply"](null, arguments);
    }, _0xb798e2 = _0xf3cdc["dynCall_fidi"] = function () {
      return (_0xb798e2 = _0xf3cdc["dynCall_fidi"] = _0xf3cdc["asm"]["Op"])["apply"](null, arguments);
    }, _0x4bc5b4 = _0xf3cdc["dynCall_ijjiii"] = function () {
      return (_0x4bc5b4 = _0xf3cdc["dynCall_ijjiii"] = _0xf3cdc["asm"]["Pp"])["apply"](null, arguments);
    }, _0x1b1ff0 = _0xf3cdc["dynCall_iffffi"] = function () {
      return (_0x1b1ff0 = _0xf3cdc["dynCall_iffffi"] = _0xf3cdc["asm"]["Qp"])["apply"](null, arguments);
    }, _0x4a9c13 = _0xf3cdc["dynCall_diiiii"] = function () {
      return (_0x4a9c13 = _0xf3cdc["dynCall_diiiii"] = _0xf3cdc["asm"]["Rp"])["apply"](null, arguments);
    }, _0x32133e = _0xf3cdc["dynCall_vijji"] = function () {
      return (_0x32133e = _0xf3cdc["dynCall_vijji"] = _0xf3cdc["asm"]["Sp"])["apply"](null, arguments);
    }, _0x56c449 = _0xf3cdc["dynCall_vfffi"] = function () {
      return (_0x56c449 = _0xf3cdc["dynCall_vfffi"] = _0xf3cdc["asm"]["Tp"])["apply"](null, arguments);
    }, _0x545ab0 = _0xf3cdc["dynCall_vffi"] = function () {
      return (_0x545ab0 = _0xf3cdc["dynCall_vffi"] = _0xf3cdc["asm"]["Up"])["apply"](null, arguments);
    }, _0x929b5d = _0xf3cdc["dynCall_vffffi"] = function () {
      return (_0x929b5d = _0xf3cdc["dynCall_vffffi"] = _0xf3cdc["asm"]["Vp"])["apply"](null, arguments);
    }, _0x1b90ed = _0xf3cdc["dynCall_vffffii"] = function () {
      return (_0x1b90ed = _0xf3cdc["dynCall_vffffii"] = _0xf3cdc["asm"]["Wp"])["apply"](null, arguments);
    }, _0x232b6f = _0xf3cdc["dynCall_jjjji"] = function () {
      return (_0x232b6f = _0xf3cdc["dynCall_jjjji"] = _0xf3cdc["asm"]["Xp"])["apply"](null, arguments);
    }, _0x4cb473 = _0xf3cdc["dynCall_iiiifiiiiii"] = function () {
      return (_0x4cb473 = _0xf3cdc["dynCall_iiiifiiiiii"] = _0xf3cdc["asm"]["Yp"])["apply"](null, arguments);
    }, _0x4fde1a = _0xf3cdc["dynCall_iiiifiiiii"] = function () {
      return (_0x4fde1a = _0xf3cdc["dynCall_iiiifiiiii"] = _0xf3cdc["asm"]["Zp"])["apply"](null, arguments);
    }, _0x309458 = _0xf3cdc["dynCall_iiiifiiii"] = function () {
      return (_0x309458 = _0xf3cdc["dynCall_iiiifiiii"] = _0xf3cdc["asm"]["_p"])["apply"](null, arguments);
    }, _0x2b4f66 = _0xf3cdc["dynCall_vijjii"] = function () {
      return (_0x2b4f66 = _0xf3cdc["dynCall_vijjii"] = _0xf3cdc["asm"]["$p"])["apply"](null, arguments);
    }, _0x2a48df = _0xf3cdc["dynCall_viiiiiiiijijiii"] = function () {
      return (_0x2a48df = _0xf3cdc["dynCall_viiiiiiiijijiii"] = _0xf3cdc["asm"]["aq"])["apply"](null, arguments);
    }, _0x1cda25 = _0xf3cdc["dynCall_viiiififfi"] = function () {
      return (_0x1cda25 = _0xf3cdc["dynCall_viiiififfi"] = _0xf3cdc["asm"]["bq"])["apply"](null, arguments);
    }, _0x444189 = _0xf3cdc["dynCall_viiiifiifi"] = function () {
      return (_0x444189 = _0xf3cdc["dynCall_viiiifiifi"] = _0xf3cdc["asm"]["cq"])["apply"](null, arguments);
    }, _0x2a0931 = _0xf3cdc["dynCall_viiiifiiii"] = function () {
      return (_0x2a0931 = _0xf3cdc["dynCall_viiiifiiii"] = _0xf3cdc["asm"]["dq"])["apply"](null, arguments);
    }, _0x41afe3 = _0xf3cdc["dynCall_viiiifiiiii"] = function () {
      return (_0x41afe3 = _0xf3cdc["dynCall_viiiifiiiii"] = _0xf3cdc["asm"]["eq"])["apply"](null, arguments);
    }, _0xfd3353 = _0xf3cdc["dynCall_viiiifiiiiiiii"] = function () {
      return (_0xfd3353 = _0xf3cdc["dynCall_viiiifiiiiiiii"] = _0xf3cdc["asm"]["fq"])["apply"](null, arguments);
    }, _0x12ee34 = _0xf3cdc["dynCall_iiiiffiiiiii"] = function () {
      return (_0x12ee34 = _0xf3cdc["dynCall_iiiiffiiiiii"] = _0xf3cdc["asm"]["gq"])["apply"](null, arguments);
    }, _0x1bc796 = _0xf3cdc["dynCall_fifffi"] = function () {
      return (_0x1bc796 = _0xf3cdc["dynCall_fifffi"] = _0xf3cdc["asm"]["hq"])["apply"](null, arguments);
    }, _0x1210b0 = _0xf3cdc["dynCall_fifffiii"] = function () {
      return (_0x1210b0 = _0xf3cdc["dynCall_fifffiii"] = _0xf3cdc["asm"]["iq"])["apply"](null, arguments);
    }, _0x4fdc6e = _0xf3cdc["dynCall_fiffffiiiiii"] = function () {
      return (_0x4fdc6e = _0xf3cdc["dynCall_fiffffiiiiii"] = _0xf3cdc["asm"]["jq"])["apply"](null, arguments);
    }, _0x4f5b43 = _0xf3cdc["dynCall_fiffffii"] = function () {
      return (_0x4f5b43 = _0xf3cdc["dynCall_fiffffii"] = _0xf3cdc["asm"]["kq"])["apply"](null, arguments);
    }, _0xc08f16 = _0xf3cdc["dynCall_viiiiiffii"] = function () {
      return (_0xc08f16 = _0xf3cdc["dynCall_viiiiiffii"] = _0xf3cdc["asm"]["lq"])["apply"](null, arguments);
    }, _0x556ca7 = _0xf3cdc["dynCall_ffffiiii"] = function () {
      return (_0x556ca7 = _0xf3cdc["dynCall_ffffiiii"] = _0xf3cdc["asm"]["mq"])["apply"](null, arguments);
    }, _0x1a5bb6 = _0xf3cdc["dynCall_viffffiii"] = function () {
      return (_0x1a5bb6 = _0xf3cdc["dynCall_viffffiii"] = _0xf3cdc["asm"]["nq"])["apply"](null, arguments);
    }, _0x216cf4 = _0xf3cdc["dynCall_viffffii"] = function () {
      return (_0x216cf4 = _0xf3cdc["dynCall_viffffii"] = _0xf3cdc["asm"]["oq"])["apply"](null, arguments);
    }, _0x4cdb9d = _0xf3cdc["dynCall_viiffffiiiiii"] = function () {
      return (_0x4cdb9d = _0xf3cdc["dynCall_viiffffiiiiii"] = _0xf3cdc["asm"]["pq"])["apply"](null, arguments);
    }, _0x564846 = _0xf3cdc["dynCall_viiiififii"] = function () {
      return (_0x564846 = _0xf3cdc["dynCall_viiiififii"] = _0xf3cdc["asm"]["qq"])["apply"](null, arguments);
    }, _0x2a0f47 = _0xf3cdc["dynCall_viiififiii"] = function () {
      return (_0x2a0f47 = _0xf3cdc["dynCall_viiififiii"] = _0xf3cdc["asm"]["rq"])["apply"](null, arguments);
    }, _0x42fef4 = _0xf3cdc["dynCall_viiififi"] = function () {
      return (_0x42fef4 = _0xf3cdc["dynCall_viiififi"] = _0xf3cdc["asm"]["sq"])["apply"](null, arguments);
    }, _0x4687aa = _0xf3cdc["dynCall_iiiiifi"] = function () {
      return (_0x4687aa = _0xf3cdc["dynCall_iiiiifi"] = _0xf3cdc["asm"]["tq"])["apply"](null, arguments);
    }, _0x472529 = _0xf3cdc["dynCall_viiifififfi"] = function () {
      return (_0x472529 = _0xf3cdc["dynCall_viiifififfi"] = _0xf3cdc["asm"]["uq"])["apply"](null, arguments);
    }, _0x6c60f6 = _0xf3cdc["dynCall_iiffiii"] = function () {
      return (_0x6c60f6 = _0xf3cdc["dynCall_iiffiii"] = _0xf3cdc["asm"]["vq"])["apply"](null, arguments);
    }, _0x17cfb6 = _0xf3cdc["dynCall_vififfii"] = function () {
      return (_0x17cfb6 = _0xf3cdc["dynCall_vififfii"] = _0xf3cdc["asm"]["wq"])["apply"](null, arguments);
    }, _0x25cd1 = _0xf3cdc["dynCall_iiififiiii"] = function () {
      return (_0x25cd1 = _0xf3cdc["dynCall_iiififiiii"] = _0xf3cdc["asm"]["xq"])["apply"](null, arguments);
    }, _0x20386b = _0xf3cdc["dynCall_vifffffi"] = function () {
      return (_0x20386b = _0xf3cdc["dynCall_vifffffi"] = _0xf3cdc["asm"]["yq"])["apply"](null, arguments);
    }, _0x42074e = _0xf3cdc["dynCall_viffiiii"] = function () {
      return (_0x42074e = _0xf3cdc["dynCall_viffiiii"] = _0xf3cdc["asm"]["zq"])["apply"](null, arguments);
    }, _0x224b85 = _0xf3cdc["dynCall_viiiffffiiii"] = function () {
      return (_0x224b85 = _0xf3cdc["dynCall_viiiffffiiii"] = _0xf3cdc["asm"]["Aq"])["apply"](null, arguments);
    }, _0x2f244b = _0xf3cdc["dynCall_viifffffffiiiii"] = function () {
      return (_0x2f244b = _0xf3cdc["dynCall_viifffffffiiiii"] = _0xf3cdc["asm"]["Bq"])["apply"](null, arguments);
    }, _0x137896 = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiffffiiii"] = function () {
      return (_0x137896 = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiffffiiii"] = _0xf3cdc["asm"]["Cq"])["apply"](null, arguments);
    }, _0x16011f = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiiiiiii"] = function () {
      return (_0x16011f = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["Dq"])["apply"](null, arguments);
    }, _0x35398c = _0xf3cdc["dynCall_vififiii"] = function () {
      return (_0x35398c = _0xf3cdc["dynCall_vififiii"] = _0xf3cdc["asm"]["Eq"])["apply"](null, arguments);
    }, _0x4b208d = _0xf3cdc["dynCall_viififii"] = function () {
      return (_0x4b208d = _0xf3cdc["dynCall_viififii"] = _0xf3cdc["asm"]["Fq"])["apply"](null, arguments);
    }, _0x3fae78 = _0xf3cdc["dynCall_jijji"] = function () {
      return (_0x3fae78 = _0xf3cdc["dynCall_jijji"] = _0xf3cdc["asm"]["Gq"])["apply"](null, arguments);
    }, _0x4a708d = _0xf3cdc["dynCall_ifffi"] = function () {
      return (_0x4a708d = _0xf3cdc["dynCall_ifffi"] = _0xf3cdc["asm"]["Hq"])["apply"](null, arguments);
    }, _0x1ab911 = _0xf3cdc["dynCall_fiifiii"] = function () {
      return (_0x1ab911 = _0xf3cdc["dynCall_fiifiii"] = _0xf3cdc["asm"]["Iq"])["apply"](null, arguments);
    }, _0x13d137 = _0xf3cdc["dynCall_viffifi"] = function () {
      return (_0x13d137 = _0xf3cdc["dynCall_viffifi"] = _0xf3cdc["asm"]["Jq"])["apply"](null, arguments);
    }, _0x4548ea = _0xf3cdc["dynCall_fffffffi"] = function () {
      return (_0x4548ea = _0xf3cdc["dynCall_fffffffi"] = _0xf3cdc["asm"]["Kq"])["apply"](null, arguments);
    }, _0x520153 = _0xf3cdc["dynCall_viiffifi"] = function () {
      return (_0x520153 = _0xf3cdc["dynCall_viiffifi"] = _0xf3cdc["asm"]["Lq"])["apply"](null, arguments);
    }, _0x25b4f0 = _0xf3cdc["dynCall_viiiffiiiiiiiii"] = function () {
      return (_0x25b4f0 = _0xf3cdc["dynCall_viiiffiiiiiiiii"] = _0xf3cdc["asm"]["Mq"])["apply"](null, arguments);
    }, _0x2f3253 = _0xf3cdc["dynCall_viiiffiiiiii"] = function () {
      return (_0x2f3253 = _0xf3cdc["dynCall_viiiffiiiiii"] = _0xf3cdc["asm"]["Nq"])["apply"](null, arguments);
    }, _0x3c3da2 = _0xf3cdc["dynCall_viiffiiiiiiiiii"] = function () {
      return (_0x3c3da2 = _0xf3cdc["dynCall_viiffiiiiiiiiii"] = _0xf3cdc["asm"]["Oq"])["apply"](null, arguments);
    }, _0x57461a = _0xf3cdc["dynCall_viiffiiiiiii"] = function () {
      return (_0x57461a = _0xf3cdc["dynCall_viiffiiiiiii"] = _0xf3cdc["asm"]["Pq"])["apply"](null, arguments);
    }, _0x2aaba9 = _0xf3cdc["dynCall_viffffffi"] = function () {
      return (_0x2aaba9 = _0xf3cdc["dynCall_viffffffi"] = _0xf3cdc["asm"]["Qq"])["apply"](null, arguments);
    }, _0x237d8c = _0xf3cdc["dynCall_iiiffiiii"] = function () {
      return (_0x237d8c = _0xf3cdc["dynCall_iiiffiiii"] = _0xf3cdc["asm"]["Rq"])["apply"](null, arguments);
    }, _0x2922dd = _0xf3cdc["dynCall_iiiiffiiii"] = function () {
      return (_0x2922dd = _0xf3cdc["dynCall_iiiiffiiii"] = _0xf3cdc["asm"]["Sq"])["apply"](null, arguments);
    }, _0x214085 = _0xf3cdc["dynCall_fiiiffi"] = function () {
      return (_0x214085 = _0xf3cdc["dynCall_fiiiffi"] = _0xf3cdc["asm"]["Tq"])["apply"](null, arguments);
    }, _0x1e9e24 = _0xf3cdc["dynCall_vjii"] = function () {
      return (_0x1e9e24 = _0xf3cdc["dynCall_vjii"] = _0xf3cdc["asm"]["Uq"])["apply"](null, arguments);
    }, _0x2791eb = _0xf3cdc["dynCall_viiiiiiiijiiii"] = function () {
      return (_0x2791eb = _0xf3cdc["dynCall_viiiiiiiijiiii"] = _0xf3cdc["asm"]["Vq"])["apply"](null, arguments);
    }, _0x3f6543 = _0xf3cdc["dynCall_viiiiiifiiiiii"] = function () {
      return (_0x3f6543 = _0xf3cdc["dynCall_viiiiiifiiiiii"] = _0xf3cdc["asm"]["Wq"])["apply"](null, arguments);
    }, _0x26e4b9 = _0xf3cdc["dynCall_vifiiiiii"] = function () {
      return (_0x26e4b9 = _0xf3cdc["dynCall_vifiiiiii"] = _0xf3cdc["asm"]["Xq"])["apply"](null, arguments);
    }, _0x4ab87f = _0xf3cdc["dynCall_fifii"] = function () {
      return (_0x4ab87f = _0xf3cdc["dynCall_fifii"] = _0xf3cdc["asm"]["Yq"])["apply"](null, arguments);
    }, _0x18167e = _0xf3cdc["dynCall_viiiiiffi"] = function () {
      return (_0x18167e = _0xf3cdc["dynCall_viiiiiffi"] = _0xf3cdc["asm"]["Zq"])["apply"](null, arguments);
    }, _0x4e9d22 = _0xf3cdc["dynCall_viiidii"] = function () {
      return (_0x4e9d22 = _0xf3cdc["dynCall_viiidii"] = _0xf3cdc["asm"]["_q"])["apply"](null, arguments);
    }, _0x4371ab = _0xf3cdc["dynCall_ijiiiiiiiii"] = function () {
      return (_0x4371ab = _0xf3cdc["dynCall_ijiiiiiiiii"] = _0xf3cdc["asm"]["$q"])["apply"](null, arguments);
    }, _0x279c2c = _0xf3cdc["dynCall_jjjii"] = function () {
      return (_0x279c2c = _0xf3cdc["dynCall_jjjii"] = _0xf3cdc["asm"]["ar"])["apply"](null, arguments);
    }, _0x5a38a5 = _0xf3cdc["dynCall_iijjijii"] = function () {
      return (_0x5a38a5 = _0xf3cdc["dynCall_iijjijii"] = _0xf3cdc["asm"]["br"])["apply"](null, arguments);
    }, _0x56c1c9 = _0xf3cdc["dynCall_jiijii"] = function () {
      return (_0x56c1c9 = _0xf3cdc["dynCall_jiijii"] = _0xf3cdc["asm"]["cr"])["apply"](null, arguments);
    }, _0x544ad6 = _0xf3cdc["dynCall_viffffffffffffffffi"] = function () {
      return (_0x544ad6 = _0xf3cdc["dynCall_viffffffffffffffffi"] = _0xf3cdc["asm"]["dr"])["apply"](null, arguments);
    }, _0xcebdb7 = _0xf3cdc["dynCall_viijiiiiii"] = function () {
      return (_0xcebdb7 = _0xf3cdc["dynCall_viijiiiiii"] = _0xf3cdc["asm"]["er"])["apply"](null, arguments);
    }, _0x461047 = _0xf3cdc["dynCall_viifffffi"] = function () {
      return (_0x461047 = _0xf3cdc["dynCall_viifffffi"] = _0xf3cdc["asm"]["fr"])["apply"](null, arguments);
    }, _0x4bc536 = _0xf3cdc["dynCall_viiffffffi"] = function () {
      return (_0x4bc536 = _0xf3cdc["dynCall_viiffffffi"] = _0xf3cdc["asm"]["gr"])["apply"](null, arguments);
    }, _0xa64ba1 = _0xf3cdc["dynCall_viifffffffi"] = function () {
      return (_0xa64ba1 = _0xf3cdc["dynCall_viifffffffi"] = _0xf3cdc["asm"]["hr"])["apply"](null, arguments);
    }, _0xbde5d9 = _0xf3cdc["dynCall_viiffffffffi"] = function () {
      return (_0xbde5d9 = _0xf3cdc["dynCall_viiffffffffi"] = _0xf3cdc["asm"]["ir"])["apply"](null, arguments);
    }, _0x36d8cf = _0xf3cdc["dynCall_vidiii"] = function () {
      return (_0x36d8cf = _0xf3cdc["dynCall_vidiii"] = _0xf3cdc["asm"]["jr"])["apply"](null, arguments);
    }, _0x3d0844 = _0xf3cdc["dynCall_viiffffffffiii"] = function () {
      return (_0x3d0844 = _0xf3cdc["dynCall_viiffffffffiii"] = _0xf3cdc["asm"]["kr"])["apply"](null, arguments);
    }, _0x568ec2 = _0xf3cdc["dynCall_viiiiffffii"] = function () {
      return (_0x568ec2 = _0xf3cdc["dynCall_viiiiffffii"] = _0xf3cdc["asm"]["lr"])["apply"](null, arguments);
    }, _0x265142 = _0xf3cdc["dynCall_fiiiiii"] = function () {
      return (_0x265142 = _0xf3cdc["dynCall_fiiiiii"] = _0xf3cdc["asm"]["mr"])["apply"](null, arguments);
    }, _0x21f3c3 = _0xf3cdc["dynCall_viiijji"] = function () {
      return (_0x21f3c3 = _0xf3cdc["dynCall_viiijji"] = _0xf3cdc["asm"]["nr"])["apply"](null, arguments);
    }, _0xfad9a2 = _0xf3cdc["dynCall_vijiiiiiii"] = function () {
      return (_0xfad9a2 = _0xf3cdc["dynCall_vijiiiiiii"] = _0xf3cdc["asm"]["or"])["apply"](null, arguments);
    }, _0x252e47 = _0xf3cdc["dynCall_vijiiiiiiii"] = function () {
      return (_0x252e47 = _0xf3cdc["dynCall_vijiiiiiiii"] = _0xf3cdc["asm"]["pr"])["apply"](null, arguments);
    }, _0x58ca15 = _0xf3cdc["dynCall_jjiiii"] = function () {
      return (_0x58ca15 = _0xf3cdc["dynCall_jjiiii"] = _0xf3cdc["asm"]["qr"])["apply"](null, arguments);
    }, _0x225bc0 = _0xf3cdc["dynCall_jjiiiii"] = function () {
      return (_0x225bc0 = _0xf3cdc["dynCall_jjiiiii"] = _0xf3cdc["asm"]["rr"])["apply"](null, arguments);
    }, _0x563168 = _0xf3cdc["dynCall_jijjji"] = function () {
      return (_0x563168 = _0xf3cdc["dynCall_jijjji"] = _0xf3cdc["asm"]["sr"])["apply"](null, arguments);
    }, _0x1a97d8 = _0xf3cdc["dynCall_jijjjii"] = function () {
      return (_0x1a97d8 = _0xf3cdc["dynCall_jijjjii"] = _0xf3cdc["asm"]["tr"])["apply"](null, arguments);
    }, _0x3317d6 = _0xf3cdc["dynCall_jjiii"] = function () {
      return (_0x3317d6 = _0xf3cdc["dynCall_jjiii"] = _0xf3cdc["asm"]["ur"])["apply"](null, arguments);
    }, _0x34eb31 = _0xf3cdc["dynCall_ijijiiiii"] = function () {
      return (_0x34eb31 = _0xf3cdc["dynCall_ijijiiiii"] = _0xf3cdc["asm"]["vr"])["apply"](null, arguments);
    }, _0x1c3d7b = _0xf3cdc["dynCall_ijjjiii"] = function () {
      return (_0x1c3d7b = _0xf3cdc["dynCall_ijjjiii"] = _0xf3cdc["asm"]["wr"])["apply"](null, arguments);
    }, _0x3b5bfb = _0xf3cdc["dynCall_vijjjiijii"] = function () {
      return (_0x3b5bfb = _0xf3cdc["dynCall_vijjjiijii"] = _0xf3cdc["asm"]["xr"])["apply"](null, arguments);
    }, _0x4ce414 = _0xf3cdc["dynCall_ijjjiijii"] = function () {
      return (_0x4ce414 = _0xf3cdc["dynCall_ijjjiijii"] = _0xf3cdc["asm"]["yr"])["apply"](null, arguments);
    }, _0x320fd0 = _0xf3cdc["dynCall_vijiiiiii"] = function () {
      return (_0x320fd0 = _0xf3cdc["dynCall_vijiiiiii"] = _0xf3cdc["asm"]["zr"])["apply"](null, arguments);
    }, _0x2d65ab = _0xf3cdc["dynCall_jfi"] = function () {
      return (_0x2d65ab = _0xf3cdc["dynCall_jfi"] = _0xf3cdc["asm"]["Ar"])["apply"](null, arguments);
    }, _0x5423e8 = _0xf3cdc["dynCall_fji"] = function () {
      return (_0x5423e8 = _0xf3cdc["dynCall_fji"] = _0xf3cdc["asm"]["Br"])["apply"](null, arguments);
    }, _0x1d3040 = _0xf3cdc["dynCall_dfi"] = function () {
      return (_0x1d3040 = _0xf3cdc["dynCall_dfi"] = _0xf3cdc["asm"]["Cr"])["apply"](null, arguments);
    }, _0x22d5b2 = _0xf3cdc["dynCall_jidii"] = function () {
      return (_0x22d5b2 = _0xf3cdc["dynCall_jidii"] = _0xf3cdc["asm"]["Dr"])["apply"](null, arguments);
    }, _0x357889 = _0xf3cdc["dynCall_viiiiiiiji"] = function () {
      return (_0x357889 = _0xf3cdc["dynCall_viiiiiiiji"] = _0xf3cdc["asm"]["Er"])["apply"](null, arguments);
    }, _0x48eb00 = _0xf3cdc["dynCall_viiiiiiiiji"] = function () {
      return (_0x48eb00 = _0xf3cdc["dynCall_viiiiiiiiji"] = _0xf3cdc["asm"]["Fr"])["apply"](null, arguments);
    }, _0x154b52 = _0xf3cdc["dynCall_viiiiiiiiiji"] = function () {
      return (_0x154b52 = _0xf3cdc["dynCall_viiiiiiiiiji"] = _0xf3cdc["asm"]["Gr"])["apply"](null, arguments);
    }, _0x56b0e0 = _0xf3cdc["dynCall_ijiijii"] = function () {
      return (_0x56b0e0 = _0xf3cdc["dynCall_ijiijii"] = _0xf3cdc["asm"]["Hr"])["apply"](null, arguments);
    }, _0x4ed9f1 = _0xf3cdc["dynCall_vjjiiiii"] = function () {
      return (_0x4ed9f1 = _0xf3cdc["dynCall_vjjiiiii"] = _0xf3cdc["asm"]["Ir"])["apply"](null, arguments);
    }, _0x43c1f3 = _0xf3cdc["dynCall_vjjii"] = function () {
      return (_0x43c1f3 = _0xf3cdc["dynCall_vjjii"] = _0xf3cdc["asm"]["Jr"])["apply"](null, arguments);
    }, _0x99bfde = _0xf3cdc["dynCall_ijiiji"] = function () {
      return (_0x99bfde = _0xf3cdc["dynCall_ijiiji"] = _0xf3cdc["asm"]["Kr"])["apply"](null, arguments);
    }, _0x9320d8 = _0xf3cdc["dynCall_ijiiiii"] = function () {
      return (_0x9320d8 = _0xf3cdc["dynCall_ijiiiii"] = _0xf3cdc["asm"]["Lr"])["apply"](null, arguments);
    }, _0x4aa928 = _0xf3cdc["dynCall_ijiiiiji"] = function () {
      return (_0x4aa928 = _0xf3cdc["dynCall_ijiiiiji"] = _0xf3cdc["asm"]["Mr"])["apply"](null, arguments);
    }, _0x283e3f = _0xf3cdc["dynCall_jiiiiii"] = function () {
      return (_0x283e3f = _0xf3cdc["dynCall_jiiiiii"] = _0xf3cdc["asm"]["Nr"])["apply"](null, arguments);
    }, _0x88b4d1 = _0xf3cdc["dynCall_ddii"] = function () {
      return (_0x88b4d1 = _0xf3cdc["dynCall_ddii"] = _0xf3cdc["asm"]["Or"])["apply"](null, arguments);
    }, _0x128365 = _0xf3cdc["dynCall_idiii"] = function () {
      return (_0x128365 = _0xf3cdc["dynCall_idiii"] = _0xf3cdc["asm"]["Pr"])["apply"](null, arguments);
    }, _0x5d886c = _0xf3cdc["dynCall_ifiii"] = function () {
      return (_0x5d886c = _0xf3cdc["dynCall_ifiii"] = _0xf3cdc["asm"]["Qr"])["apply"](null, arguments);
    }, _0x55e5e6 = _0xf3cdc["dynCall_ifiiiii"] = function () {
      return (_0x55e5e6 = _0xf3cdc["dynCall_ifiiiii"] = _0xf3cdc["asm"]["Rr"])["apply"](null, arguments);
    }, _0x494821 = _0xf3cdc["dynCall_vdiii"] = function () {
      return (_0x494821 = _0xf3cdc["dynCall_vdiii"] = _0xf3cdc["asm"]["Sr"])["apply"](null, arguments);
    }, _0x464471 = _0xf3cdc["dynCall_jdii"] = function () {
      return (_0x464471 = _0xf3cdc["dynCall_jdii"] = _0xf3cdc["asm"]["Tr"])["apply"](null, arguments);
    }, _0x8f966d = _0xf3cdc["dynCall_vijijji"] = function () {
      return (_0x8f966d = _0xf3cdc["dynCall_vijijji"] = _0xf3cdc["asm"]["Ur"])["apply"](null, arguments);
    }, _0x523c00 = _0xf3cdc["dynCall_iijjji"] = function () {
      return (_0x523c00 = _0xf3cdc["dynCall_iijjji"] = _0xf3cdc["asm"]["Vr"])["apply"](null, arguments);
    }, _0x552f7b = _0xf3cdc["dynCall_viijjji"] = function () {
      return (_0x552f7b = _0xf3cdc["dynCall_viijjji"] = _0xf3cdc["asm"]["Wr"])["apply"](null, arguments);
    }, _0x111b2f = _0xf3cdc["dynCall_vdii"] = function () {
      return (_0x111b2f = _0xf3cdc["dynCall_vdii"] = _0xf3cdc["asm"]["Xr"])["apply"](null, arguments);
    }, _0x13e340 = _0xf3cdc["dynCall_diddi"] = function () {
      return (_0x13e340 = _0xf3cdc["dynCall_diddi"] = _0xf3cdc["asm"]["Yr"])["apply"](null, arguments);
    }, _0x52cb61 = _0xf3cdc["dynCall_iijjii"] = function () {
      return (_0x52cb61 = _0xf3cdc["dynCall_iijjii"] = _0xf3cdc["asm"]["Zr"])["apply"](null, arguments);
    }, _0x12b9a8 = _0xf3cdc["dynCall_viijijii"] = function () {
      return (_0x12b9a8 = _0xf3cdc["dynCall_viijijii"] = _0xf3cdc["asm"]["_r"])["apply"](null, arguments);
    }, _0x484cc0 = _0xf3cdc["dynCall_viijijiii"] = function () {
      return (_0x484cc0 = _0xf3cdc["dynCall_viijijiii"] = _0xf3cdc["asm"]["$r"])["apply"](null, arguments);
    }, _0x51b12f = _0xf3cdc["dynCall_vijiji"] = function () {
      return (_0x51b12f = _0xf3cdc["dynCall_vijiji"] = _0xf3cdc["asm"]["as"])["apply"](null, arguments);
    }, _0x5d4caa = _0xf3cdc["dynCall_viijiijiii"] = function () {
      return (_0x5d4caa = _0xf3cdc["dynCall_viijiijiii"] = _0xf3cdc["asm"]["bs"])["apply"](null, arguments);
    }, _0x252f08 = _0xf3cdc["dynCall_viiiijiiii"] = function () {
      return (_0x252f08 = _0xf3cdc["dynCall_viiiijiiii"] = _0xf3cdc["asm"]["cs"])["apply"](null, arguments);
    }, _0x3132ee = _0xf3cdc["dynCall_viijjii"] = function () {
      return (_0x3132ee = _0xf3cdc["dynCall_viijjii"] = _0xf3cdc["asm"]["ds"])["apply"](null, arguments);
    }, _0x1a6c06 = _0xf3cdc["dynCall_jiiiiiiiii"] = function () {
      return (_0x1a6c06 = _0xf3cdc["dynCall_jiiiiiiiii"] = _0xf3cdc["asm"]["es"])["apply"](null, arguments);
    }, _0x3f5747 = _0xf3cdc["dynCall_jiiiiiiiiii"] = function () {
      return (_0x3f5747 = _0xf3cdc["dynCall_jiiiiiiiiii"] = _0xf3cdc["asm"]["fs"])["apply"](null, arguments);
    }, _0x4b9b80 = _0xf3cdc["dynCall_iiiiijii"] = function () {
      return (_0x4b9b80 = _0xf3cdc["dynCall_iiiiijii"] = _0xf3cdc["asm"]["gs"])["apply"](null, arguments);
    }, _0xe379bb = _0xf3cdc["dynCall_iiiiidii"] = function () {
      return (_0xe379bb = _0xf3cdc["dynCall_iiiiidii"] = _0xf3cdc["asm"]["hs"])["apply"](null, arguments);
    }, _0x434e79 = _0xf3cdc["dynCall_iiidiii"] = function () {
      return (_0x434e79 = _0xf3cdc["dynCall_iiidiii"] = _0xf3cdc["asm"]["is"])["apply"](null, arguments);
    }, _0x49aa95 = _0xf3cdc["dynCall_viifffiii"] = function () {
      return (_0x49aa95 = _0xf3cdc["dynCall_viifffiii"] = _0xf3cdc["asm"]["js"])["apply"](null, arguments);
    }, _0x59a5b4 = _0xf3cdc["dynCall_iiiiffiiiji"] = function () {
      return (_0x59a5b4 = _0xf3cdc["dynCall_iiiiffiiiji"] = _0xf3cdc["asm"]["ks"])["apply"](null, arguments);
    }, _0x3fd559 = _0xf3cdc["dynCall_iiiffii"] = function () {
      return (_0x3fd559 = _0xf3cdc["dynCall_iiiffii"] = _0xf3cdc["asm"]["ls"])["apply"](null, arguments);
    }, _0x54ee3a = _0xf3cdc["dynCall_jiiiiiii"] = function () {
      return (_0x54ee3a = _0xf3cdc["dynCall_jiiiiiii"] = _0xf3cdc["asm"]["ms"])["apply"](null, arguments);
    }, _0x2f0238 = _0xf3cdc["dynCall_iiiiffiiiii"] = function () {
      return (_0x2f0238 = _0xf3cdc["dynCall_iiiiffiiiii"] = _0xf3cdc["asm"]["ns"])["apply"](null, arguments);
    }, _0x5678a8 = _0xf3cdc["dynCall_iidfii"] = function () {
      return (_0x5678a8 = _0xf3cdc["dynCall_iidfii"] = _0xf3cdc["asm"]["os"])["apply"](null, arguments);
    }, _0x4520e9 = _0xf3cdc["dynCall_iijfii"] = function () {
      return (_0x4520e9 = _0xf3cdc["dynCall_iijfii"] = _0xf3cdc["asm"]["ps"])["apply"](null, arguments);
    }, _0x30db8d = _0xf3cdc["dynCall_iiiiffii"] = function () {
      return (_0x30db8d = _0xf3cdc["dynCall_iiiiffii"] = _0xf3cdc["asm"]["qs"])["apply"](null, arguments);
    }, _0x345569 = _0xf3cdc["dynCall_diiiidi"] = function () {
      return (_0x345569 = _0xf3cdc["dynCall_diiiidi"] = _0xf3cdc["asm"]["rs"])["apply"](null, arguments);
    }, _0x56b530 = _0xf3cdc["dynCall_jiiiiji"] = function () {
      return (_0x56b530 = _0xf3cdc["dynCall_jiiiiji"] = _0xf3cdc["asm"]["ss"])["apply"](null, arguments);
    }, _0x47e965 = _0xf3cdc["dynCall_fiiiifi"] = function () {
      return (_0x47e965 = _0xf3cdc["dynCall_fiiiifi"] = _0xf3cdc["asm"]["ts"])["apply"](null, arguments);
    }, _0x24f22d = _0xf3cdc["dynCall_iiiiiiiiiiiiiii"] = function () {
      return (_0x24f22d = _0xf3cdc["dynCall_iiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["us"])["apply"](null, arguments);
    }, _0x2b7247 = _0xf3cdc["dynCall_iiiiiiiiiiiiiiii"] = function () {
      return (_0x2b7247 = _0xf3cdc["dynCall_iiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["vs"])["apply"](null, arguments);
    }, _0x35bd89 = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiii"] = function () {
      return (_0x35bd89 = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["ws"])["apply"](null, arguments);
    }, _0x52a8ef = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiiii"] = function () {
      return (_0x52a8ef = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["xs"])["apply"](null, arguments);
    }, _0x51450d = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiiiii"] = function () {
      return (_0x51450d = _0xf3cdc["dynCall_iiiiiiiiiiiiiiiiiii"] = _0xf3cdc["asm"]["ys"])["apply"](null, arguments);
    }, _0x4fdea7 = _0xf3cdc["dynCall_vidiiiii"] = function () {
      return (_0x4fdea7 = _0xf3cdc["dynCall_vidiiiii"] = _0xf3cdc["asm"]["zs"])["apply"](null, arguments);
    }, _0x1bd1bc = _0xf3cdc["dynCall_viidiiii"] = function () {
      return (_0x1bd1bc = _0xf3cdc["dynCall_viidiiii"] = _0xf3cdc["asm"]["As"])["apply"](null, arguments);
    }, _0x3e3b90 = _0xf3cdc["dynCall_iiidi"] = function () {
      return (_0x3e3b90 = _0xf3cdc["dynCall_iiidi"] = _0xf3cdc["asm"]["Bs"])["apply"](null, arguments);
    }, _0x21be08 = _0xf3cdc["dynCall_iiijjii"] = function () {
      return (_0x21be08 = _0xf3cdc["dynCall_iiijjii"] = _0xf3cdc["asm"]["Cs"])["apply"](null, arguments);
    }, _0x4d802e = _0xf3cdc["dynCall_ijiiiiii"] = function () {
      return (_0x4d802e = _0xf3cdc["dynCall_ijiiiiii"] = _0xf3cdc["asm"]["Ds"])["apply"](null, arguments);
    }, _0x110ec1 = _0xf3cdc["dynCall_ijjiiiiii"] = function () {
      return (_0x110ec1 = _0xf3cdc["dynCall_ijjiiiiii"] = _0xf3cdc["asm"]["Es"])["apply"](null, arguments);
    }, _0x54c8f7 = _0xf3cdc["dynCall_vdi"] = function () {
      return (_0x54c8f7 = _0xf3cdc["dynCall_vdi"] = _0xf3cdc["asm"]["Fs"])["apply"](null, arguments);
    }, _0x2ecd88 = _0xf3cdc["dynCall_vjijii"] = function () {
      return (_0x2ecd88 = _0xf3cdc["dynCall_vjijii"] = _0xf3cdc["asm"]["Gs"])["apply"](null, arguments);
    }, _0x81961d = _0xf3cdc["dynCall_fff"] = function () {
      return (_0x81961d = _0xf3cdc["dynCall_fff"] = _0xf3cdc["asm"]["Hs"])["apply"](null, arguments);
    }, _0x23f0d6 = _0xf3cdc["dynCall_ijj"] = function () {
      return (_0x23f0d6 = _0xf3cdc["dynCall_ijj"] = _0xf3cdc["asm"]["Is"])["apply"](null, arguments);
    }, _0xfa9ea5 = _0xf3cdc["dynCall_vjji"] = function () {
      return (_0xfa9ea5 = _0xf3cdc["dynCall_vjji"] = _0xf3cdc["asm"]["Js"])["apply"](null, arguments);
    }, _0x24b320 = _0xf3cdc["dynCall_vif"] = function () {
      return (_0x24b320 = _0xf3cdc["dynCall_vif"] = _0xf3cdc["asm"]["Ks"])["apply"](null, arguments);
    }, _0x5d4b88 = _0xf3cdc["dynCall_viif"] = function () {
      return (_0x5d4b88 = _0xf3cdc["dynCall_viif"] = _0xf3cdc["asm"]["Ls"])["apply"](null, arguments);
    }, _0x4c20aa = _0xf3cdc["dynCall_vid"] = function () {
      return (_0x4c20aa = _0xf3cdc["dynCall_vid"] = _0xf3cdc["asm"]["Ms"])["apply"](null, arguments);
    }, _0x36f34c = _0xf3cdc["dynCall_viiiiif"] = function () {
      return (_0x36f34c = _0xf3cdc["dynCall_viiiiif"] = _0xf3cdc["asm"]["Ns"])["apply"](null, arguments);
    }, _0x2b4e68 = _0xf3cdc["dynCall_viiiif"] = function () {
      return (_0x2b4e68 = _0xf3cdc["dynCall_viiiif"] = _0xf3cdc["asm"]["Os"])["apply"](null, arguments);
    }, _0x28a8f1 = _0xf3cdc["dynCall_viiiiiif"] = function () {
      return (_0x28a8f1 = _0xf3cdc["dynCall_viiiiiif"] = _0xf3cdc["asm"]["Ps"])["apply"](null, arguments);
    }, _0x3bb27c = _0xf3cdc["dynCall_iiiijiii"] = function () {
      return (_0x3bb27c = _0xf3cdc["dynCall_iiiijiii"] = _0xf3cdc["asm"]["Qs"])["apply"](null, arguments);
    }, _0x4c7f6e = _0xf3cdc["dynCall_iiiij"] = function () {
      return (_0x4c7f6e = _0xf3cdc["dynCall_iiiij"] = _0xf3cdc["asm"]["Rs"])["apply"](null, arguments);
    }, _0x216aa1 = _0xf3cdc["dynCall_iiif"] = function () {
      return (_0x216aa1 = _0xf3cdc["dynCall_iiif"] = _0xf3cdc["asm"]["Ss"])["apply"](null, arguments);
    }, _0x4ac672 = _0xf3cdc["dynCall_fif"] = function () {
      return (_0x4ac672 = _0xf3cdc["dynCall_fif"] = _0xf3cdc["asm"]["Ts"])["apply"](null, arguments);
    }, _0x434ed1 = _0xf3cdc["dynCall_iiiiiifff"] = function () {
      return (_0x434ed1 = _0xf3cdc["dynCall_iiiiiifff"] = _0xf3cdc["asm"]["Us"])["apply"](null, arguments);
    }, _0x271d5e = _0xf3cdc["dynCall_iiiiiifiif"] = function () {
      return (_0x271d5e = _0xf3cdc["dynCall_iiiiiifiif"] = _0xf3cdc["asm"]["Vs"])["apply"](null, arguments);
    }, _0x3c2e7a = _0xf3cdc["dynCall_iiiiiifiii"] = function () {
      return (_0x3c2e7a = _0xf3cdc["dynCall_iiiiiifiii"] = _0xf3cdc["asm"]["Ws"])["apply"](null, arguments);
    }, _0x2e7153 = _0xf3cdc["dynCall_iiiiiiifiif"] = function () {
      return (_0x2e7153 = _0xf3cdc["dynCall_iiiiiiifiif"] = _0xf3cdc["asm"]["Xs"])["apply"](null, arguments);
    }, _0x2a0d59 = _0xf3cdc["dynCall_fiff"] = function () {
      return (_0x2a0d59 = _0xf3cdc["dynCall_fiff"] = _0xf3cdc["asm"]["Ys"])["apply"](null, arguments);
    }, _0x4feb1b = _0xf3cdc["dynCall_fiiiiiifiifif"] = function () {
      return (_0x4feb1b = _0xf3cdc["dynCall_fiiiiiifiifif"] = _0xf3cdc["asm"]["Zs"])["apply"](null, arguments);
    }, _0x195480 = _0xf3cdc["dynCall_fiiiiiifiiiif"] = function () {
      return (_0x195480 = _0xf3cdc["dynCall_fiiiiiifiiiif"] = _0xf3cdc["asm"]["_s"])["apply"](null, arguments);
    }, _0x654d45 = _0xf3cdc["dynCall_iifiiiijii"] = function () {
      return (_0x654d45 = _0xf3cdc["dynCall_iifiiiijii"] = _0xf3cdc["asm"]["$s"])["apply"](null, arguments);
    }, _0x8cc2dc = _0xf3cdc["dynCall_vifif"] = function () {
      return (_0x8cc2dc = _0xf3cdc["dynCall_vifif"] = _0xf3cdc["asm"]["at"])["apply"](null, arguments);
    }, _0x40ca31 = _0xf3cdc["dynCall_vifijii"] = function () {
      return (_0x40ca31 = _0xf3cdc["dynCall_vifijii"] = _0xf3cdc["asm"]["bt"])["apply"](null, arguments);
    }, _0x52f975 = _0xf3cdc["dynCall_iiiifffiii"] = function () {
      return (_0x52f975 = _0xf3cdc["dynCall_iiiifffiii"] = _0xf3cdc["asm"]["ct"])["apply"](null, arguments);
    }, _0x2a54da = _0xf3cdc["dynCall_iiiifffffi"] = function () {
      return (_0x2a54da = _0xf3cdc["dynCall_iiiifffffi"] = _0xf3cdc["asm"]["dt"])["apply"](null, arguments);
    }, _0x128c3d = _0xf3cdc["dynCall_viffiiiif"] = function () {
      return (_0x128c3d = _0xf3cdc["dynCall_viffiiiif"] = _0xf3cdc["asm"]["et"])["apply"](null, arguments);
    }, _0x1f665 = _0xf3cdc["dynCall_viffiifffffiii"] = function () {
      return (_0x1f665 = _0xf3cdc["dynCall_viffiifffffiii"] = _0xf3cdc["asm"]["ft"])["apply"](null, arguments);
    }, _0x490934 = _0xf3cdc["dynCall_viffffiifffiiiiif"] = function () {
      return (_0x490934 = _0xf3cdc["dynCall_viffffiifffiiiiif"] = _0xf3cdc["asm"]["gt"])["apply"](null, arguments);
    }, _0x4396d7 = _0xf3cdc["dynCall_iiiifffffii"] = function () {
      return (_0x4396d7 = _0xf3cdc["dynCall_iiiifffffii"] = _0xf3cdc["asm"]["ht"])["apply"](null, arguments);
    }, _0x2a923e = _0xf3cdc["dynCall_viiiiiiiiiiifii"] = function () {
      return (_0x2a923e = _0xf3cdc["dynCall_viiiiiiiiiiifii"] = _0xf3cdc["asm"]["it"])["apply"](null, arguments);
    }, _0x54beae = _0xf3cdc["dynCall_viff"] = function () {
      return (_0x54beae = _0xf3cdc["dynCall_viff"] = _0xf3cdc["asm"]["jt"])["apply"](null, arguments);
    }, _0x25529b = _0xf3cdc["dynCall_iiiiifiiiiif"] = function () {
      return (_0x25529b = _0xf3cdc["dynCall_iiiiifiiiiif"] = _0xf3cdc["asm"]["kt"])["apply"](null, arguments);
    }, _0x7d9035 = _0xf3cdc["dynCall_viiff"] = function () {
      return (_0x7d9035 = _0xf3cdc["dynCall_viiff"] = _0xf3cdc["asm"]["lt"])["apply"](null, arguments);
    }, _0x3531b8 = _0xf3cdc["dynCall_viiifiiiii"] = function () {
      return (_0x3531b8 = _0xf3cdc["dynCall_viiifiiiii"] = _0xf3cdc["asm"]["mt"])["apply"](null, arguments);
    }, _0x290965 = _0xf3cdc["dynCall_viiiifiiiiif"] = function () {
      return (_0x290965 = _0xf3cdc["dynCall_viiiifiiiiif"] = _0xf3cdc["asm"]["nt"])["apply"](null, arguments);
    }, _0x43b13d = _0xf3cdc["dynCall_iifff"] = function () {
      return (_0x43b13d = _0xf3cdc["dynCall_iifff"] = _0xf3cdc["asm"]["ot"])["apply"](null, arguments);
    }, _0x50e19f = _0xf3cdc["dynCall_iif"] = function () {
      return (_0x50e19f = _0xf3cdc["dynCall_iif"] = _0xf3cdc["asm"]["pt"])["apply"](null, arguments);
    }, _0x160c46 = _0xf3cdc["dynCall_viij"] = function () {
      return (_0x160c46 = _0xf3cdc["dynCall_viij"] = _0xf3cdc["asm"]["qt"])["apply"](null, arguments);
    }, _0x30820a = _0xf3cdc["dynCall_viijijj"] = function () {
      return (_0x30820a = _0xf3cdc["dynCall_viijijj"] = _0xf3cdc["asm"]["rt"])["apply"](null, arguments);
    }, _0x24ee21 = _0xf3cdc["dynCall_viijj"] = function () {
      return (_0x24ee21 = _0xf3cdc["dynCall_viijj"] = _0xf3cdc["asm"]["st"])["apply"](null, arguments);
    }, _0x2698fc = _0xf3cdc["dynCall_viiiij"] = function () {
      return (_0x2698fc = _0xf3cdc["dynCall_viiiij"] = _0xf3cdc["asm"]["tt"])["apply"](null, arguments);
    }, _0x1de685 = _0xf3cdc["dynCall_iiijji"] = function () {
      return (_0x1de685 = _0xf3cdc["dynCall_iiijji"] = _0xf3cdc["asm"]["ut"])["apply"](null, arguments);
    }, _0x3f4a0d = _0xf3cdc["dynCall_ijjiiiii"] = function () {
      return (_0x3f4a0d = _0xf3cdc["dynCall_ijjiiiii"] = _0xf3cdc["asm"]["vt"])["apply"](null, arguments);
    }, _0x3ee1ee = _0xf3cdc["dynCall_vidd"] = function () {
      return (_0x3ee1ee = _0xf3cdc["dynCall_vidd"] = _0xf3cdc["asm"]["wt"])["apply"](null, arguments);
    }, _0x2319a8 = _0xf3cdc["dynCall_iiiiiifffiiifiii"] = function () {
      return (_0x2319a8 = _0xf3cdc["dynCall_iiiiiifffiiifiii"] = _0xf3cdc["asm"]["xt"])["apply"](null, arguments);
    }, _0x58b5fb = _0xf3cdc["dynCall_viiif"] = function () {
      return (_0x58b5fb = _0xf3cdc["dynCall_viiif"] = _0xf3cdc["asm"]["yt"])["apply"](null, arguments);
    }, _0x462e84 = _0xf3cdc["dynCall_fiiiif"] = function () {
      return (_0x462e84 = _0xf3cdc["dynCall_fiiiif"] = _0xf3cdc["asm"]["zt"])["apply"](null, arguments);
    }, _0x4d8704 = _0xf3cdc["dynCall_viffff"] = function () {
      return (_0x4d8704 = _0xf3cdc["dynCall_viffff"] = _0xf3cdc["asm"]["At"])["apply"](null, arguments);
    }, _0x100036 = _0xf3cdc["dynCall_ij"] = function () {
      return (_0x100036 = _0xf3cdc["dynCall_ij"] = _0xf3cdc["asm"]["Bt"])["apply"](null, arguments);
    }, _0x3106aa = _0xf3cdc["dynCall_vf"] = function () {
      return (_0x3106aa = _0xf3cdc["dynCall_vf"] = _0xf3cdc["asm"]["Ct"])["apply"](null, arguments);
    }, _0x579466 = _0xf3cdc["dynCall_vffff"] = function () {
      return (_0x579466 = _0xf3cdc["dynCall_vffff"] = _0xf3cdc["asm"]["Dt"])["apply"](null, arguments);
    }, _0xa36b65 = _0xf3cdc["dynCall_vff"] = function () {
      return (_0xa36b65 = _0xf3cdc["dynCall_vff"] = _0xf3cdc["asm"]["Et"])["apply"](null, arguments);
    }, _0x1ded4f = _0xf3cdc["dynCall_iiij"] = function () {
      return (_0x1ded4f = _0xf3cdc["dynCall_iiij"] = _0xf3cdc["asm"]["Ft"])["apply"](null, arguments);
    }, _0xe1fe8c = _0xf3cdc["dynCall_vifff"] = function () {
      return (_0xe1fe8c = _0xf3cdc["dynCall_vifff"] = _0xf3cdc["asm"]["Gt"])["apply"](null, arguments);
    }, _0x4ec7c3 = _0xf3cdc["dynCall_viifff"] = function () {
      return (_0x4ec7c3 = _0xf3cdc["dynCall_viifff"] = _0xf3cdc["asm"]["Ht"])["apply"](null, arguments);
    }, _0x268032 = _0xf3cdc["dynCall_vij"] = function () {
      return (_0x268032 = _0xf3cdc["dynCall_vij"] = _0xf3cdc["asm"]["It"])["apply"](null, arguments);
    }, _0x1bc0e9 = _0xf3cdc["dynCall_vfff"] = function () {
      return (_0x1bc0e9 = _0xf3cdc["dynCall_vfff"] = _0xf3cdc["asm"]["Jt"])["apply"](null, arguments);
    }, _0x36508b = _0xf3cdc["dynCall_f"] = function () {
      return (_0x36508b = _0xf3cdc["dynCall_f"] = _0xf3cdc["asm"]["Kt"])["apply"](null, arguments);
    }, _0x493f51 = _0xf3cdc["dynCall_ff"] = function () {
      return (_0x493f51 = _0xf3cdc["dynCall_ff"] = _0xf3cdc["asm"]["Lt"])["apply"](null, arguments);
    }, _0x44d47d = _0xf3cdc["dynCall_d"] = function () {
      return (_0x44d47d = _0xf3cdc["dynCall_d"] = _0xf3cdc["asm"]["Mt"])["apply"](null, arguments);
    }, _0x513d04 = _0xf3cdc["dynCall_vififfi"] = function () {
      return (_0x513d04 = _0xf3cdc["dynCall_vififfi"] = _0xf3cdc["asm"]["Nt"])["apply"](null, arguments);
    }, _0x2d586d = _0xf3cdc["dynCall_iiififiii"] = function () {
      return (_0x2d586d = _0xf3cdc["dynCall_iiififiii"] = _0xf3cdc["asm"]["Ot"])["apply"](null, arguments);
    }, _0x5411ad = _0xf3cdc["dynCall_fiif"] = function () {
      return (_0x5411ad = _0xf3cdc["dynCall_fiif"] = _0xf3cdc["asm"]["Pt"])["apply"](null, arguments);
    }, _0x39394f = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiffffiii"] = function () {
      return (_0x39394f = _0xf3cdc["dynCall_iiiiiiffiiiiiiiiiffffiii"] = _0xf3cdc["asm"]["Qt"])["apply"](null, arguments);
    }, _0x10616a = _0xf3cdc["dynCall_viififi"] = function () {
      return (_0x10616a = _0xf3cdc["dynCall_viififi"] = _0xf3cdc["asm"]["Rt"])["apply"](null, arguments);
    }, _0x2c433d = _0xf3cdc["dynCall_viiffiiiiiiiii"] = function () {
      return (_0x2c433d = _0xf3cdc["dynCall_viiffiiiiiiiii"] = _0xf3cdc["asm"]["St"])["apply"](null, arguments);
    }, _0x16a6b9 = _0xf3cdc["dynCall_viiffiiiiii"] = function () {
      return (_0x16a6b9 = _0xf3cdc["dynCall_viiffiiiiii"] = _0xf3cdc["asm"]["Tt"])["apply"](null, arguments);
    }, _0x36a08a = _0xf3cdc["dynCall_viiiiiiiijiii"] = function () {
      return (_0x36a08a = _0xf3cdc["dynCall_viiiiiiiijiii"] = _0xf3cdc["asm"]["Ut"])["apply"](null, arguments);
    };
    function _0x1cac1f(_0x5a1a4b, _0x5c5d1e) {
      var _0x23593a = _0x27087e();
      try {
        return _0x12e9fc(_0x5a1a4b, _0x5c5d1e);
      } catch (_0x5bd9c5) {
        _0x2f8991(_0x23593a);
        if (_0x5bd9c5 !== _0x5bd9c5 + 0) throw _0x5bd9c5;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2a07f4(_0x2cf021) {
      var _0x2ee531 = _0x27087e();
      try {
        _0x158716(_0x2cf021);
      } catch (_0x534da7) {
        _0x2f8991(_0x2ee531);
        if (_0x534da7 !== _0x534da7 + 0) throw _0x534da7;
        _0x28ae7e(1, 0);
      }
    }
    function _0x14b500(_0x3cceff, _0x31ac59, _0x4dc6bd) {
      var _0x8d1b9a = _0x27087e();
      try {
        _0x5ec192(_0x3cceff, _0x31ac59, _0x4dc6bd);
      } catch (_0x2d1d68) {
        _0x2f8991(_0x8d1b9a);
        if (_0x2d1d68 !== _0x2d1d68 + 0) throw _0x2d1d68;
        _0x28ae7e(1, 0);
      }
    }
    function _0x374c8b(_0x1edaea, _0x286c2a, _0x19ef5d) {
      var _0x386f02 = _0x27087e();
      try {
        return _0x186353(_0x1edaea, _0x286c2a, _0x19ef5d);
      } catch (_0x19a71e) {
        _0x2f8991(_0x386f02);
        if (_0x19a71e !== _0x19a71e + 0) throw _0x19a71e;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2d0f25(_0x58798e, _0x353fa8) {
      var _0x427536 = _0x27087e();
      try {
        _0x9d0597(_0x58798e, _0x353fa8);
      } catch (_0x4247ec) {
        _0x2f8991(_0x427536);
        if (_0x4247ec !== _0x4247ec + 0) throw _0x4247ec;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1eae18(_0x1d8264, _0x3a0b4a, _0x5e4c6f, _0x2e57a8, _0x3c12b4) {
      var _0xefc8cf = _0x27087e();
      try {
        return _0x219f00(_0x1d8264, _0x3a0b4a, _0x5e4c6f, _0x2e57a8, _0x3c12b4);
      } catch (_0x110f86) {
        _0x2f8991(_0xefc8cf);
        if (_0x110f86 !== _0x110f86 + 0) throw _0x110f86;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2659cb(_0x3f3547, _0x121def, _0x3b2ba8, _0x501591) {
      var _0x395fc9 = _0x27087e();
      try {
        return _0x487ab3(_0x3f3547, _0x121def, _0x3b2ba8, _0x501591);
      } catch (_0x31f883) {
        _0x2f8991(_0x395fc9);
        if (_0x31f883 !== _0x31f883 + 0) throw _0x31f883;
        _0x28ae7e(1, 0);
      }
    }
    function _0x47794b(_0x29c8da, _0x317f4a, _0x3a41b3, _0x488aec, _0x2111be, _0x36444b) {
      var _0x585a4f = _0x27087e();
      try {
        return _0x12ca47(_0x29c8da, _0x317f4a, _0x3a41b3, _0x488aec, _0x2111be, _0x36444b);
      } catch (_0x38f75b) {
        _0x2f8991(_0x585a4f);
        if (_0x38f75b !== _0x38f75b + 0) throw _0x38f75b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4f192b(_0x1c4c2a, _0xa81ab9, _0xf902d2, _0x4a3480) {
      var _0x593682 = _0x27087e();
      try {
        _0x37bd67(_0x1c4c2a, _0xa81ab9, _0xf902d2, _0x4a3480);
      } catch (_0x301b66) {
        _0x2f8991(_0x593682);
        if (_0x301b66 !== _0x301b66 + 0) throw _0x301b66;
        _0x28ae7e(1, 0);
      }
    }
    function _0xea29b9(_0x3fc895) {
      var _0x33ac6d = _0x27087e();
      try {
        return _0xfefe49(_0x3fc895);
      } catch (_0x11cab0) {
        _0x2f8991(_0x33ac6d);
        if (_0x11cab0 !== _0x11cab0 + 0) throw _0x11cab0;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4a2ddd(_0x136f9a, _0x343bf2, _0x14c450, _0x2035d8, _0x57c171) {
      var _0xf96273 = _0x27087e();
      try {
        _0x46a568(_0x136f9a, _0x343bf2, _0x14c450, _0x2035d8, _0x57c171);
      } catch (_0x178d27) {
        _0x2f8991(_0xf96273);
        if (_0x178d27 !== _0x178d27 + 0) throw _0x178d27;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5cde97(_0xfa1287, _0x140da9, _0x225b71, _0x540623, _0x3ab8f3, _0xfc9cc0, _0x128bac) {
      var _0x3cecd2 = _0x27087e();
      try {
        return _0x5bf906(_0xfa1287, _0x140da9, _0x225b71, _0x540623, _0x3ab8f3, _0xfc9cc0, _0x128bac);
      } catch (_0x938ed2) {
        _0x2f8991(_0x3cecd2);
        if (_0x938ed2 !== _0x938ed2 + 0) throw _0x938ed2;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1b36dd(_0x169aa5, _0x32b841, _0x41065b, _0x5d2b63, _0x45ab38, _0x1e7270, _0x106354, _0xa8a595) {
      var _0x59f197 = _0x27087e();
      try {
        return _0x3e7a16(_0x169aa5, _0x32b841, _0x41065b, _0x5d2b63, _0x45ab38, _0x1e7270, _0x106354, _0xa8a595);
      } catch (_0xe69765) {
        _0x2f8991(_0x59f197);
        if (_0xe69765 !== _0xe69765 + 0) throw _0xe69765;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1f36a1(_0x2d52f8, _0x1637f5, _0x142c33, _0x316597) {
      var _0x4866db = _0x27087e();
      try {
        return _0x5d84a1(_0x2d52f8, _0x1637f5, _0x142c33, _0x316597);
      } catch (_0x4d7f19) {
        _0x2f8991(_0x4866db);
        if (_0x4d7f19 !== _0x4d7f19 + 0) throw _0x4d7f19;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3050d1(_0x541c3f, _0x3dadcf, _0x4670c7, _0x58ae57) {
      var _0x332132 = _0x27087e();
      try {
        return _0x1921c8(_0x541c3f, _0x3dadcf, _0x4670c7, _0x58ae57);
      } catch (_0x1e1eed) {
        _0x2f8991(_0x332132);
        if (_0x1e1eed !== _0x1e1eed + 0) throw _0x1e1eed;
        _0x28ae7e(1, 0);
      }
    }
    function _0xb73069(_0xc6e293, _0x3c03d2, _0x243e04, _0x410468, _0x2d58ab, _0x3052e2, _0x48ed62, _0x2739c0, _0x45a4ba, _0x2d4748, _0x1ed90f) {
      var _0x3621fc = _0x27087e();
      try {
        return _0x2ffdd9(_0xc6e293, _0x3c03d2, _0x243e04, _0x410468, _0x2d58ab, _0x3052e2, _0x48ed62, _0x2739c0, _0x45a4ba, _0x2d4748, _0x1ed90f);
      } catch (_0x11b0ab) {
        _0x2f8991(_0x3621fc);
        if (_0x11b0ab !== _0x11b0ab + 0) throw _0x11b0ab;
        _0x28ae7e(1, 0);
      }
    }
    function _0x9f6a9c(_0x2d47ff, _0x5c04b3, _0x248af3, _0x2bfafc, _0x44312b, _0x55d787, _0x225871, _0xcfbec3) {
      var _0x65dc07 = _0x27087e();
      try {
        _0x165dcc(_0x2d47ff, _0x5c04b3, _0x248af3, _0x2bfafc, _0x44312b, _0x55d787, _0x225871, _0xcfbec3);
      } catch (_0x348b51) {
        _0x2f8991(_0x65dc07);
        if (_0x348b51 !== _0x348b51 + 0) throw _0x348b51;
        _0x28ae7e(1, 0);
      }
    }
    function _0x358c99(_0x408324, _0x384437, _0x2fb740, _0x485893, _0x337f09, _0x4eb2a6, _0x2d017a, _0x2332db, _0x337fdd, _0x20a98a, _0x15f08c) {
      var _0x308671 = _0x27087e();
      try {
        _0x56c4f9(_0x408324, _0x384437, _0x2fb740, _0x485893, _0x337f09, _0x4eb2a6, _0x2d017a, _0x2332db, _0x337fdd, _0x20a98a, _0x15f08c);
      } catch (_0x29cdbc) {
        _0x2f8991(_0x308671);
        if (_0x29cdbc !== _0x29cdbc + 0) throw _0x29cdbc;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3d57b4(_0x259f6e, _0x371b19, _0x5420db, _0x6f59c2, _0x54fb86, _0x269822, _0x1bdf2c) {
      var _0x33076b = _0x27087e();
      try {
        _0x2ecd9d(_0x259f6e, _0x371b19, _0x5420db, _0x6f59c2, _0x54fb86, _0x269822, _0x1bdf2c);
      } catch (_0x3653fc) {
        _0x2f8991(_0x33076b);
        if (_0x3653fc !== _0x3653fc + 0) throw _0x3653fc;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2ccdeb(_0x208095, _0xe6be9f, _0x39d4c0, _0x15bb88, _0x29407e, _0x3085c1) {
      var _0x10b3fe = _0x27087e();
      try {
        _0x463959(_0x208095, _0xe6be9f, _0x39d4c0, _0x15bb88, _0x29407e, _0x3085c1);
      } catch (_0x51cf19) {
        _0x2f8991(_0x10b3fe);
        if (_0x51cf19 !== _0x51cf19 + 0) throw _0x51cf19;
        _0x28ae7e(1, 0);
      }
    }
    function _0x163cd3(_0x4ac03b, _0x42e210, _0x418282, _0x1a6f3a, _0xd550f3, _0x9b261a, _0x43af12, _0x392382, _0x3951b2) {
      var _0x50c873 = _0x27087e();
      try {
        _0xabe514(_0x4ac03b, _0x42e210, _0x418282, _0x1a6f3a, _0xd550f3, _0x9b261a, _0x43af12, _0x392382, _0x3951b2);
      } catch (_0x421f73) {
        _0x2f8991(_0x50c873);
        if (_0x421f73 !== _0x421f73 + 0) throw _0x421f73;
        _0x28ae7e(1, 0);
      }
    }
    function _0x360d6d(_0x441988, _0xfc27c, _0x528fdb, _0x26060a, _0x2b613c, _0x436a29, _0x464e54, _0x2a13e8, _0x17ff76, _0x38659c, _0x170237, _0x1813a7, _0xcae428, _0x2453ed, _0x4ff689) {
      var _0x2fb590 = _0x27087e();
      try {
        _0x703529(_0x441988, _0xfc27c, _0x528fdb, _0x26060a, _0x2b613c, _0x436a29, _0x464e54, _0x2a13e8, _0x17ff76, _0x38659c, _0x170237, _0x1813a7, _0xcae428, _0x2453ed, _0x4ff689);
      } catch (_0x2cda74) {
        _0x2f8991(_0x2fb590);
        if (_0x2cda74 !== _0x2cda74 + 0) throw _0x2cda74;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2f21b5(_0x40f475, _0x916b09, _0x4c8e6b, _0x1228c6, _0x38d53e, _0x1790c8, _0x5df955, _0x205525, _0x1c2ed9) {
      var _0x11adb2 = _0x27087e();
      try {
        return _0x3bffc9(_0x40f475, _0x916b09, _0x4c8e6b, _0x1228c6, _0x38d53e, _0x1790c8, _0x5df955, _0x205525, _0x1c2ed9);
      } catch (_0x21719b) {
        _0x2f8991(_0x11adb2);
        if (_0x21719b !== _0x21719b + 0) throw _0x21719b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2388a5(_0x3d922b, _0x18880a, _0x233238, _0x1f3a7a) {
      var _0x290eae = _0x27087e();
      try {
        _0x33534f(_0x3d922b, _0x18880a, _0x233238, _0x1f3a7a);
      } catch (_0x10c05f) {
        _0x2f8991(_0x290eae);
        if (_0x10c05f !== _0x10c05f + 0) throw _0x10c05f;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5f2247(_0x290b34, _0x630421, _0x4d81d4, _0x4909bf, _0x1c093e) {
      var _0x3f4956 = _0x27087e();
      try {
        _0x268151(_0x290b34, _0x630421, _0x4d81d4, _0x4909bf, _0x1c093e);
      } catch (_0x1bfb2b) {
        _0x2f8991(_0x3f4956);
        if (_0x1bfb2b !== _0x1bfb2b + 0) throw _0x1bfb2b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x24e4f3(_0x195b97, _0x1cc0c0, _0x1b3ada) {
      var _0x3207ab = _0x27087e();
      try {
        return _0x3ad4ba(_0x195b97, _0x1cc0c0, _0x1b3ada);
      } catch (_0x3dabdc) {
        _0x2f8991(_0x3207ab);
        if (_0x3dabdc !== _0x3dabdc + 0) throw _0x3dabdc;
        _0x28ae7e(1, 0);
      }
    }
    function _0x148b04(_0x3b572e, _0x43ede2, _0xe05969, _0x46f479, _0xb6afa1, _0x42ddd3, _0x462668) {
      var _0x48c8dd = _0x27087e();
      try {
        return _0x2761ed(_0x3b572e, _0x43ede2, _0xe05969, _0x46f479, _0xb6afa1, _0x42ddd3, _0x462668);
      } catch (_0x4be3d8) {
        _0x2f8991(_0x48c8dd);
        if (_0x4be3d8 !== _0x4be3d8 + 0) throw _0x4be3d8;
        _0x28ae7e(1, 0);
      }
    }
    function _0x26f762(_0x33087b, _0x1430d3, _0x207609, _0x31e3d6) {
      var _0x1a3e80 = _0x27087e();
      try {
        _0x22d97e(_0x33087b, _0x1430d3, _0x207609, _0x31e3d6);
      } catch (_0xc5b65a) {
        _0x2f8991(_0x1a3e80);
        if (_0xc5b65a !== _0xc5b65a + 0) throw _0xc5b65a;
        _0x28ae7e(1, 0);
      }
    }
    function _0x187775(_0x5d07de, _0x2ab6e4, _0x47784b, _0x5f473d, _0x3af6a7) {
      var _0x253529 = _0x27087e();
      try {
        _0xded2ff(_0x5d07de, _0x2ab6e4, _0x47784b, _0x5f473d, _0x3af6a7);
      } catch (_0x50bfdc) {
        _0x2f8991(_0x253529);
        if (_0x50bfdc !== _0x50bfdc + 0) throw _0x50bfdc;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1c8d39(_0x59140a, _0x30ed0a, _0x45ee99) {
      var _0x5594b8 = _0x27087e();
      try {
        return _0x13f87d(_0x59140a, _0x30ed0a, _0x45ee99);
      } catch (_0x11ed8f) {
        _0x2f8991(_0x5594b8);
        if (_0x11ed8f !== _0x11ed8f + 0) throw _0x11ed8f;
        _0x28ae7e(1, 0);
      }
    }
    function _0x283017(_0x3fd1e3, _0x5d23a2, _0x20ad4c, _0xa03986, _0x105c36) {
      var _0x4ec328 = _0x27087e();
      try {
        _0x951ecf(_0x3fd1e3, _0x5d23a2, _0x20ad4c, _0xa03986, _0x105c36);
      } catch (_0x221cbd) {
        _0x2f8991(_0x4ec328);
        if (_0x221cbd !== _0x221cbd + 0) throw _0x221cbd;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2bfa9c(_0x10a724, _0x5db398, _0x8c7da4, _0x16660b, _0x5a1d37, _0x165d14, _0x57be9e, _0x493302, _0x583050, _0x204f09) {
      var _0x17ea2f = _0x27087e();
      try {
        return _0x2672ba(_0x10a724, _0x5db398, _0x8c7da4, _0x16660b, _0x5a1d37, _0x165d14, _0x57be9e, _0x493302, _0x583050, _0x204f09);
      } catch (_0x36987f) {
        _0x2f8991(_0x17ea2f);
        if (_0x36987f !== _0x36987f + 0) throw _0x36987f;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5ed055(_0x4c31bd, _0x5da0a3, _0x265b31, _0x574af6, _0x18ab58, _0x38173b) {
      var _0x5c5db4 = _0x27087e();
      try {
        return _0x41d86c(_0x4c31bd, _0x5da0a3, _0x265b31, _0x574af6, _0x18ab58, _0x38173b);
      } catch (_0xabca96) {
        _0x2f8991(_0x5c5db4);
        if (_0xabca96 !== _0xabca96 + 0) throw _0xabca96;
        _0x28ae7e(1, 0);
      }
    }
    function _0xcf709(_0x186118, _0x209cf2, _0x19206f, _0x52c1a5, _0x5e3f9f, _0x2c1003, _0x5894ad, _0xd91579, _0x3df5eb, _0x306e14) {
      var _0x2d946f = _0x27087e();
      try {
        _0x4e06ac(_0x186118, _0x209cf2, _0x19206f, _0x52c1a5, _0x5e3f9f, _0x2c1003, _0x5894ad, _0xd91579, _0x3df5eb, _0x306e14);
      } catch (_0x246837) {
        _0x2f8991(_0x2d946f);
        if (_0x246837 !== _0x246837 + 0) throw _0x246837;
        _0x28ae7e(1, 0);
      }
    }
    function _0xbc253e(_0x12f26f, _0x18ab9a, _0x2444c2) {
      var _0x34e574 = _0x27087e();
      try {
        return _0x2d71eb(_0x12f26f, _0x18ab9a, _0x2444c2);
      } catch (_0x44ef72) {
        _0x2f8991(_0x34e574);
        if (_0x44ef72 !== _0x44ef72 + 0) throw _0x44ef72;
        _0x28ae7e(1, 0);
      }
    }
    function _0x28523a(_0x43d098, _0x2fc460, _0x3fde0b, _0x3759a5) {
      var _0x1ebf05 = _0x27087e();
      try {
        return _0x4bd851(_0x43d098, _0x2fc460, _0x3fde0b, _0x3759a5);
      } catch (_0x4e7917) {
        _0x2f8991(_0x1ebf05);
        if (_0x4e7917 !== _0x4e7917 + 0) throw _0x4e7917;
        _0x28ae7e(1, 0);
      }
    }
    function _0x21e2a3(_0x267c4d, _0x2e39f2, _0x2b6428, _0x9d66a3, _0xf4133c) {
      var _0x422524 = _0x27087e();
      try {
        return _0x20286f(_0x267c4d, _0x2e39f2, _0x2b6428, _0x9d66a3, _0xf4133c);
      } catch (_0x11d639) {
        _0x2f8991(_0x422524);
        if (_0x11d639 !== _0x11d639 + 0) throw _0x11d639;
        _0x28ae7e(1, 0);
      }
    }
    function _0xd3f561(_0x55adfd, _0x43f62f, _0x39a2db, _0x2be157, _0x3806e0) {
      var _0x1d2d41 = _0x27087e();
      try {
        _0x1e9a87(_0x55adfd, _0x43f62f, _0x39a2db, _0x2be157, _0x3806e0);
      } catch (_0x32f460) {
        _0x2f8991(_0x1d2d41);
        if (_0x32f460 !== _0x32f460 + 0) throw _0x32f460;
        _0x28ae7e(1, 0);
      }
    }
    function _0x9b2a9e(_0xc3b6d7, _0xc2bd4b, _0x4aeddf, _0x118f67, _0x3a95cd, _0x1fef20) {
      var _0x39588d = _0x27087e();
      try {
        _0xc9a29a(_0xc3b6d7, _0xc2bd4b, _0x4aeddf, _0x118f67, _0x3a95cd, _0x1fef20);
      } catch (_0xd5c439) {
        _0x2f8991(_0x39588d);
        if (_0xd5c439 !== _0xd5c439 + 0) throw _0xd5c439;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1b198c(_0x26d94f, _0xb45841, _0x417345, _0x4732ae, _0x3984bf, _0x5eaae1) {
      var _0x2c4862 = _0x27087e();
      try {
        _0x58e1ec(_0x26d94f, _0xb45841, _0x417345, _0x4732ae, _0x3984bf, _0x5eaae1);
      } catch (_0x443d84) {
        _0x2f8991(_0x2c4862);
        if (_0x443d84 !== _0x443d84 + 0) throw _0x443d84;
        _0x28ae7e(1, 0);
      }
    }
    function _0x33f71b(_0x43ceb1, _0x2eb091, _0x23b54d, _0x3d1bf2, _0x14df52, _0xbcaf98, _0x551bcc, _0x3e99ca, _0x3127f6, _0xfc20a1, _0x3e2028, _0x10c1c8) {
      var _0x3e5d2a = _0x27087e();
      try {
        _0x1ef457(_0x43ceb1, _0x2eb091, _0x23b54d, _0x3d1bf2, _0x14df52, _0xbcaf98, _0x551bcc, _0x3e99ca, _0x3127f6, _0xfc20a1, _0x3e2028, _0x10c1c8);
      } catch (_0x2a9274) {
        _0x2f8991(_0x3e5d2a);
        if (_0x2a9274 !== _0x2a9274 + 0) throw _0x2a9274;
        _0x28ae7e(1, 0);
      }
    }
    function _0x29efd1(_0x1e3837, _0x5b47d, _0x197a4d, _0x444fc5, _0x2bfea6) {
      var _0x3ce6a4 = _0x27087e();
      try {
        return _0x5d6c33(_0x1e3837, _0x5b47d, _0x197a4d, _0x444fc5, _0x2bfea6);
      } catch (_0x2d1e1a) {
        _0x2f8991(_0x3ce6a4);
        if (_0x2d1e1a !== _0x2d1e1a + 0) throw _0x2d1e1a;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4d48fd(_0xdf1d4e, _0xbecb8, _0x1b7ce7, _0x73368a, _0x5f09c6, _0x17817a) {
      var _0x22e981 = _0x27087e();
      try {
        _0x2439d7(_0xdf1d4e, _0xbecb8, _0x1b7ce7, _0x73368a, _0x5f09c6, _0x17817a);
      } catch (_0x2556c9) {
        _0x2f8991(_0x22e981);
        if (_0x2556c9 !== _0x2556c9 + 0) throw _0x2556c9;
        _0x28ae7e(1, 0);
      }
    }
    function _0x528df7(_0x1ed4fc, _0x216b0d, _0x2393fb) {
      var _0x13a4c3 = _0x27087e();
      try {
        return _0x5b109a(_0x1ed4fc, _0x216b0d, _0x2393fb);
      } catch (_0x29dd50) {
        _0x2f8991(_0x13a4c3);
        if (_0x29dd50 !== _0x29dd50 + 0) throw _0x29dd50;
        _0x28ae7e(1, 0);
      }
    }
    function _0x17e5f1(_0x2798ba, _0x19aca3) {
      var _0x50cadb = _0x27087e();
      try {
        return _0x3416bd(_0x2798ba, _0x19aca3);
      } catch (_0x3a4f17) {
        _0x2f8991(_0x50cadb);
        if (_0x3a4f17 !== _0x3a4f17 + 0) throw _0x3a4f17;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4b65fe(_0x730c3, _0x5132e7, _0x5c4ca4, _0x1eb3c1, _0x14285d, _0x356f1f) {
      var _0x2db834 = _0x27087e();
      try {
        _0x3adb99(_0x730c3, _0x5132e7, _0x5c4ca4, _0x1eb3c1, _0x14285d, _0x356f1f);
      } catch (_0x2524c4) {
        _0x2f8991(_0x2db834);
        if (_0x2524c4 !== _0x2524c4 + 0) throw _0x2524c4;
        _0x28ae7e(1, 0);
      }
    }
    function _0x526668(_0x4d9881, _0x2caa6f, _0x3dd904, _0x443db7, _0xb86879) {
      var _0x4242b9 = _0x27087e();
      try {
        return _0x26846b(_0x4d9881, _0x2caa6f, _0x3dd904, _0x443db7, _0xb86879);
      } catch (_0x5735d6) {
        _0x2f8991(_0x4242b9);
        if (_0x5735d6 !== _0x5735d6 + 0) throw _0x5735d6;
        _0x28ae7e(1, 0);
      }
    }
    function _0x471510(_0x209af8, _0x40fc7b) {
      var _0x113f6b = _0x27087e();
      try {
        return _0x4c7c3b(_0x209af8, _0x40fc7b);
      } catch (_0x27e410) {
        _0x2f8991(_0x113f6b);
        if (_0x27e410 !== _0x27e410 + 0) throw _0x27e410;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2ddcd9(_0x3ec91e, _0x5c0333, _0xe337e2, _0x570967, _0xa5e87f, _0x3f7daa) {
      var _0x53f7f8 = _0x27087e();
      try {
        return _0x558b53(_0x3ec91e, _0x5c0333, _0xe337e2, _0x570967, _0xa5e87f, _0x3f7daa);
      } catch (_0x3d328d) {
        _0x2f8991(_0x53f7f8);
        if (_0x3d328d !== _0x3d328d + 0) throw _0x3d328d;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3707fa(_0x34847f, _0x48e73a, _0x3984de, _0x104117, _0xecf9fa, _0x365582, _0x1e9539) {
      var _0x226d0a = _0x27087e();
      try {
        _0x1df994(_0x34847f, _0x48e73a, _0x3984de, _0x104117, _0xecf9fa, _0x365582, _0x1e9539);
      } catch (_0x6814fd) {
        _0x2f8991(_0x226d0a);
        if (_0x6814fd !== _0x6814fd + 0) throw _0x6814fd;
        _0x28ae7e(1, 0);
      }
    }
    function _0xda9b47(_0x49ff1d, _0x36af51, _0x1d1b71, _0xbdc625, _0x5b4ea5) {
      var _0x1d98d7 = _0x27087e();
      try {
        return _0x494a5d(_0x49ff1d, _0x36af51, _0x1d1b71, _0xbdc625, _0x5b4ea5);
      } catch (_0x47eb7e) {
        _0x2f8991(_0x1d98d7);
        if (_0x47eb7e !== _0x47eb7e + 0) throw _0x47eb7e;
        _0x28ae7e(1, 0);
      }
    }
    function _0xaa751b(_0x170053, _0x51e68f, _0x489b56, _0x229e75, _0x32f9c1, _0xab4a81, _0x330afd, _0x22d740, _0x100546, _0x9f77e2, _0x4125d0, _0x1ec47d, _0x4ab36d) {
      var _0x53c2e1 = _0x27087e();
      try {
        _0x1b69e8(_0x170053, _0x51e68f, _0x489b56, _0x229e75, _0x32f9c1, _0xab4a81, _0x330afd, _0x22d740, _0x100546, _0x9f77e2, _0x4125d0, _0x1ec47d, _0x4ab36d);
      } catch (_0x3dfabc) {
        _0x2f8991(_0x53c2e1);
        if (_0x3dfabc !== _0x3dfabc + 0) throw _0x3dfabc;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1b6b47(_0x3b980b, _0x5b01e2, _0x451dde, _0x58505c, _0xaabe6b, _0x4b1c40, _0x4895ff) {
      var _0x5e5827 = _0x27087e();
      try {
        return _0x3cd18e(_0x3b980b, _0x5b01e2, _0x451dde, _0x58505c, _0xaabe6b, _0x4b1c40, _0x4895ff);
      } catch (_0x48f2e0) {
        _0x2f8991(_0x5e5827);
        if (_0x48f2e0 !== _0x48f2e0 + 0) throw _0x48f2e0;
        _0x28ae7e(1, 0);
      }
    }
    function _0x35a5a1(_0x4e5e63, _0x2599c8, _0xa8ce60, _0x25e283, _0x5962a3) {
      var _0x531445 = _0x27087e();
      try {
        return _0x171b3a(_0x4e5e63, _0x2599c8, _0xa8ce60, _0x25e283, _0x5962a3);
      } catch (_0x3bc8ab) {
        _0x2f8991(_0x531445);
        if (_0x3bc8ab !== _0x3bc8ab + 0) throw _0x3bc8ab;
        _0x28ae7e(1, 0);
      }
    }
    function _0x151441(_0x58f78c, _0x2fd949, _0x17c775, _0x7796da, _0x4518d4) {
      var _0x12dd57 = _0x27087e();
      try {
        return _0x449cd2(_0x58f78c, _0x2fd949, _0x17c775, _0x7796da, _0x4518d4);
      } catch (_0x5916c3) {
        _0x2f8991(_0x12dd57);
        if (_0x5916c3 !== _0x5916c3 + 0) throw _0x5916c3;
        _0x28ae7e(1, 0);
      }
    }
    function _0x298d5b(_0x162059, _0x18d861, _0x4417a8, _0x192a53, _0xc506bd, _0x51214f) {
      var _0x1d9017 = _0x27087e();
      try {
        return _0x2d3272(_0x162059, _0x18d861, _0x4417a8, _0x192a53, _0xc506bd, _0x51214f);
      } catch (_0x11671f) {
        _0x2f8991(_0x1d9017);
        if (_0x11671f !== _0x11671f + 0) throw _0x11671f;
        _0x28ae7e(1, 0);
      }
    }
    function _0x441de6(_0xb551b9, _0x3be83c, _0x1f8d82, _0x3b28f0, _0x25cace) {
      var _0x538e90 = _0x27087e();
      try {
        return _0x3cd053(_0xb551b9, _0x3be83c, _0x1f8d82, _0x3b28f0, _0x25cace);
      } catch (_0xa2d982) {
        _0x2f8991(_0x538e90);
        if (_0xa2d982 !== _0xa2d982 + 0) throw _0xa2d982;
        _0x28ae7e(1, 0);
      }
    }
    function _0x24333e(_0x5c17b3, _0x3fcc2f, _0x23c21c, _0x3fc0c4, _0x4dd8d5, _0x575f03, _0x530544, _0x5532e2, _0x50a4e8, _0x4470ad, _0x5196d4, _0x350aba, _0x2bb6d2, _0xf10984, _0x37c65a) {
      var _0x4e06f6 = _0x27087e();
      try {
        _0x24144a(_0x5c17b3, _0x3fcc2f, _0x23c21c, _0x3fc0c4, _0x4dd8d5, _0x575f03, _0x530544, _0x5532e2, _0x50a4e8, _0x4470ad, _0x5196d4, _0x350aba, _0x2bb6d2, _0xf10984, _0x37c65a);
      } catch (_0x4cc66d) {
        _0x2f8991(_0x4e06f6);
        if (_0x4cc66d !== _0x4cc66d + 0) throw _0x4cc66d;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3ea907(_0x2aab94, _0x12254b, _0x56674c, _0x5a928d, _0x184218, _0xd0bec0, _0x44f1fd, _0x291b0f, _0x4899ca, _0x5f53c1, _0x3c52e6, _0x3dc0f1, _0x5bf945, _0x55f3bf, _0x2bd8ce) {
      var _0x30a35a = _0x27087e();
      try {
        _0x571030(_0x2aab94, _0x12254b, _0x56674c, _0x5a928d, _0x184218, _0xd0bec0, _0x44f1fd, _0x291b0f, _0x4899ca, _0x5f53c1, _0x3c52e6, _0x3dc0f1, _0x5bf945, _0x55f3bf, _0x2bd8ce);
      } catch (_0x4a3067) {
        _0x2f8991(_0x30a35a);
        if (_0x4a3067 !== _0x4a3067 + 0) throw _0x4a3067;
        _0x28ae7e(1, 0);
      }
    }
    function _0x495dc1(_0x6e96b, _0x4d7f1d, _0x42ba1a, _0x47a15a) {
      var _0x3419da = _0x27087e();
      try {
        _0x3ee1ee(_0x6e96b, _0x4d7f1d, _0x42ba1a, _0x47a15a);
      } catch (_0x1bb804) {
        _0x2f8991(_0x3419da);
        if (_0x1bb804 !== _0x1bb804 + 0) throw _0x1bb804;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4ac6d2(_0x36e1c8, _0x51a2b7, _0x5d8781, _0x2a146b) {
      var _0x1fd235 = _0x27087e();
      try {
        return _0x171403(_0x36e1c8, _0x51a2b7, _0x5d8781, _0x2a146b);
      } catch (_0xec1db2) {
        _0x2f8991(_0x1fd235);
        if (_0xec1db2 !== _0xec1db2 + 0) throw _0xec1db2;
        _0x28ae7e(1, 0);
      }
    }
    function _0x160baa(_0x2636fa, _0x5cd213, _0x4fd7ad, _0x21faa4, _0x451a82, _0x46b419, _0x554a56, _0x212f88) {
      var _0x2711b7 = _0x27087e();
      try {
        return _0x5b71b3(_0x2636fa, _0x5cd213, _0x4fd7ad, _0x21faa4, _0x451a82, _0x46b419, _0x554a56, _0x212f88);
      } catch (_0x47a262) {
        _0x2f8991(_0x2711b7);
        if (_0x47a262 !== _0x47a262 + 0) throw _0x47a262;
        _0x28ae7e(1, 0);
      }
    }
    function _0x39bdbc(_0x1e15aa, _0x37eaa1, _0x1a72d2, _0x17f050, _0x3dd9aa) {
      var _0xb1e4e3 = _0x27087e();
      try {
        return _0x4b6c5c(_0x1e15aa, _0x37eaa1, _0x1a72d2, _0x17f050, _0x3dd9aa);
      } catch (_0x324dcb) {
        _0x2f8991(_0xb1e4e3);
        if (_0x324dcb !== _0x324dcb + 0) throw _0x324dcb;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3faa31(_0x46f2da, _0x2e1d15) {
      var _0x1181c6 = _0x27087e();
      try {
        return _0x3c214a(_0x46f2da, _0x2e1d15);
      } catch (_0x414f83) {
        _0x2f8991(_0x1181c6);
        if (_0x414f83 !== _0x414f83 + 0) throw _0x414f83;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1248af(_0x1336df, _0x22bc72, _0x2c9159) {
      var _0x444f37 = _0x27087e();
      try {
        return _0x331402(_0x1336df, _0x22bc72, _0x2c9159);
      } catch (_0x20bcbd) {
        _0x2f8991(_0x444f37);
        if (_0x20bcbd !== _0x20bcbd + 0) throw _0x20bcbd;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4a39b5(_0x181897) {
      var _0x4d120d = _0x27087e();
      try {
        return _0x2afd58(_0x181897);
      } catch (_0x30cb91) {
        _0x2f8991(_0x4d120d);
        if (_0x30cb91 !== _0x30cb91 + 0) throw _0x30cb91;
        _0x28ae7e(1, 0);
      }
    }
    function _0x292b30(_0x2884c2, _0x37584a, _0x16334a, _0x22da0b) {
      var _0x8ba1b4 = _0x27087e();
      try {
        return _0x3ad87a(_0x2884c2, _0x37584a, _0x16334a, _0x22da0b);
      } catch (_0x36df90) {
        _0x2f8991(_0x8ba1b4);
        if (_0x36df90 !== _0x36df90 + 0) throw _0x36df90;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1bfb94(_0x13ae28, _0x3e63b2, _0x3d2530, _0x147697, _0x1d6a0d, _0x1958e4, _0x18e45e, _0x4d3451, _0x3e406b, _0x33fabd, _0x4cccff, _0xfb6103, _0x487303, _0x1516af, _0x432019, _0x270c5e, _0x28c6eb) {
      var _0x1d4f38 = _0x27087e();
      try {
        _0x5b4f0c(_0x13ae28, _0x3e63b2, _0x3d2530, _0x147697, _0x1d6a0d, _0x1958e4, _0x18e45e, _0x4d3451, _0x3e406b, _0x33fabd, _0x4cccff, _0xfb6103, _0x487303, _0x1516af, _0x432019, _0x270c5e, _0x28c6eb);
      } catch (_0x1bd1c9) {
        _0x2f8991(_0x1d4f38);
        if (_0x1bd1c9 !== _0x1bd1c9 + 0) throw _0x1bd1c9;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4308f7(_0x141141, _0x57c0ed, _0x221a7d, _0x1a4161, _0x3fdc09) {
      var _0x53a799 = _0x27087e();
      try {
        _0x355b46(_0x141141, _0x57c0ed, _0x221a7d, _0x1a4161, _0x3fdc09);
      } catch (_0x5be452) {
        _0x2f8991(_0x53a799);
        if (_0x5be452 !== _0x5be452 + 0) throw _0x5be452;
        _0x28ae7e(1, 0);
      }
    }
    function _0x44b18e(_0x2de7a7, _0x5a2384, _0x589061, _0x5d4881, _0x212420, _0xbbb7aa) {
      var _0x275ece = _0x27087e();
      try {
        _0x20e5ad(_0x2de7a7, _0x5a2384, _0x589061, _0x5d4881, _0x212420, _0xbbb7aa);
      } catch (_0x43a6f8) {
        _0x2f8991(_0x275ece);
        if (_0x43a6f8 !== _0x43a6f8 + 0) throw _0x43a6f8;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5bc872(_0xa4cd4e, _0x2e7698, _0x4ef5ae, _0x16e325, _0x5e8bf7, _0x2e55a2, _0x11b471, _0x5f31f7) {
      var _0x2c308e = _0x27087e();
      try {
        return _0x4b13b2(_0xa4cd4e, _0x2e7698, _0x4ef5ae, _0x16e325, _0x5e8bf7, _0x2e55a2, _0x11b471, _0x5f31f7);
      } catch (_0x402f52) {
        _0x2f8991(_0x2c308e);
        if (_0x402f52 !== _0x402f52 + 0) throw _0x402f52;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5ad8d6(_0x4db1d0, _0x49af6f, _0x245225, _0x233988, _0x233cf3, _0xa534d0, _0x5a9325) {
      var _0x555023 = _0x27087e();
      try {
        return _0x5f40fa(_0x4db1d0, _0x49af6f, _0x245225, _0x233988, _0x233cf3, _0xa534d0, _0x5a9325);
      } catch (_0x33f542) {
        _0x2f8991(_0x555023);
        if (_0x33f542 !== _0x33f542 + 0) throw _0x33f542;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5e3401(_0xd36fb9, _0x2c9196, _0x42b728, _0x3119e6, _0x6492d2) {
      var _0x13b119 = _0x27087e();
      try {
        return _0x3c80a7(_0xd36fb9, _0x2c9196, _0x42b728, _0x3119e6, _0x6492d2);
      } catch (_0x2c5b92) {
        _0x2f8991(_0x13b119);
        if (_0x2c5b92 !== _0x2c5b92 + 0) throw _0x2c5b92;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5c7add(_0x4bac46, _0x3316a1, _0x383096, _0x5c5f85, _0x5e2144, _0x44e3fe, _0x404912, _0x312be5) {
      var _0x1386a5 = _0x27087e();
      try {
        _0x23aff0(_0x4bac46, _0x3316a1, _0x383096, _0x5c5f85, _0x5e2144, _0x44e3fe, _0x404912, _0x312be5);
      } catch (_0x2fc7c1) {
        _0x2f8991(_0x1386a5);
        if (_0x2fc7c1 !== _0x2fc7c1 + 0) throw _0x2fc7c1;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3a8128(_0x4a0746, _0x4db488, _0xbce282) {
      var _0x3a1fbd = _0x27087e();
      try {
        return _0x1e0515(_0x4a0746, _0x4db488, _0xbce282);
      } catch (_0x2eca4e) {
        _0x2f8991(_0x3a1fbd);
        if (_0x2eca4e !== _0x2eca4e + 0) throw _0x2eca4e;
        _0x28ae7e(1, 0);
      }
    }
    function _0x33d52e(_0x1aa587, _0x5d1fb2, _0x3eccb0, _0x87360b, _0x4b081b, _0x32d6bf, _0x5346a0) {
      var _0x5ce2e8 = _0x27087e();
      try {
        _0x33919b(_0x1aa587, _0x5d1fb2, _0x3eccb0, _0x87360b, _0x4b081b, _0x32d6bf, _0x5346a0);
      } catch (_0x362d2b) {
        _0x2f8991(_0x5ce2e8);
        if (_0x362d2b !== _0x362d2b + 0) throw _0x362d2b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x11168d(_0x4a857e, _0x4cda4d, _0x5666da, _0x4a1a03, _0x59db91, _0x12021b) {
      var _0x1007e7 = _0x27087e();
      try {
        return _0x1ae998(_0x4a857e, _0x4cda4d, _0x5666da, _0x4a1a03, _0x59db91, _0x12021b);
      } catch (_0x304554) {
        _0x2f8991(_0x1007e7);
        if (_0x304554 !== _0x304554 + 0) throw _0x304554;
        _0x28ae7e(1, 0);
      }
    }
    function _0x8be5b3(_0x421737, _0x51ce0d, _0x2c6cf1, _0xbf5300, _0x2e12fe) {
      var _0x2c1708 = _0x27087e();
      try {
        return _0x38f8eb(_0x421737, _0x51ce0d, _0x2c6cf1, _0xbf5300, _0x2e12fe);
      } catch (_0x46975b) {
        _0x2f8991(_0x2c1708);
        if (_0x46975b !== _0x46975b + 0) throw _0x46975b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2a5ed2(_0x586ea9, _0x2632bd, _0x6b64a6, _0x2d79a2, _0x517b5d, _0x1ecc32) {
      var _0x2f4838 = _0x27087e();
      try {
        return _0x51a7c1(_0x586ea9, _0x2632bd, _0x6b64a6, _0x2d79a2, _0x517b5d, _0x1ecc32);
      } catch (_0x2f6ab7) {
        _0x2f8991(_0x2f4838);
        if (_0x2f6ab7 !== _0x2f6ab7 + 0) throw _0x2f6ab7;
        _0x28ae7e(1, 0);
      }
    }
    function _0x28152d(_0x29fc25, _0x1aba09, _0xe5f603, _0x44a9ab) {
      var _0x153024 = _0x27087e();
      try {
        return _0x4ddafe(_0x29fc25, _0x1aba09, _0xe5f603, _0x44a9ab);
      } catch (_0x577457) {
        _0x2f8991(_0x153024);
        if (_0x577457 !== _0x577457 + 0) throw _0x577457;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1727e3(_0x5d2850, _0x3e1980, _0xe6ab2e, _0x234d60, _0x54c755, _0xe7f0a3) {
      var _0x102219 = _0x27087e();
      try {
        return _0xcecf40(_0x5d2850, _0x3e1980, _0xe6ab2e, _0x234d60, _0x54c755, _0xe7f0a3);
      } catch (_0x218237) {
        _0x2f8991(_0x102219);
        if (_0x218237 !== _0x218237 + 0) throw _0x218237;
        _0x28ae7e(1, 0);
      }
    }
    function _0x1c4e9c(_0x59a440, _0x3514a8, _0x246fef, _0x51e8fc, _0x5665db, _0x52ff29) {
      var _0x593b53 = _0x27087e();
      try {
        return _0x37d4a5(_0x59a440, _0x3514a8, _0x246fef, _0x51e8fc, _0x5665db, _0x52ff29);
      } catch (_0x339726) {
        _0x2f8991(_0x593b53);
        if (_0x339726 !== _0x339726 + 0) throw _0x339726;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3e8abe(_0x20fe2e, _0x3924e2, _0x4451fb, _0x3a6424, _0x2e060b) {
      var _0x170a17 = _0x27087e();
      try {
        return _0x59009e(_0x20fe2e, _0x3924e2, _0x4451fb, _0x3a6424, _0x2e060b);
      } catch (_0x436af6) {
        _0x2f8991(_0x170a17);
        if (_0x436af6 !== _0x436af6 + 0) throw _0x436af6;
        _0x28ae7e(1, 0);
      }
    }
    function _0x5ee46a(_0x1c2cbd, _0x5a6379, _0x1990ca, _0x28b404) {
      var _0x495e24 = _0x27087e();
      try {
        return _0x155b29(_0x1c2cbd, _0x5a6379, _0x1990ca, _0x28b404);
      } catch (_0x709141) {
        _0x2f8991(_0x495e24);
        if (_0x709141 !== _0x709141 + 0) throw _0x709141;
        _0x28ae7e(1, 0);
      }
    }
    function _0x235272(_0x45ab71, _0x4715fe, _0x59d651, _0x1cb925) {
      var _0x2cef0c = _0x27087e();
      try {
        return _0x42718c(_0x45ab71, _0x4715fe, _0x59d651, _0x1cb925);
      } catch (_0x3da73e) {
        _0x2f8991(_0x2cef0c);
        if (_0x3da73e !== _0x3da73e + 0) throw _0x3da73e;
        _0x28ae7e(1, 0);
      }
    }
    function _0x245bfc(_0x3ef4c2, _0x3cfa94, _0x2b212d, _0x480713, _0x19d502, _0x273fc7, _0x3d7c65) {
      var _0x19e602 = _0x27087e();
      try {
        _0x32133e(_0x3ef4c2, _0x3cfa94, _0x2b212d, _0x480713, _0x19d502, _0x273fc7, _0x3d7c65);
      } catch (_0x20f3eb) {
        _0x2f8991(_0x19e602);
        if (_0x20f3eb !== _0x20f3eb + 0) throw _0x20f3eb;
        _0x28ae7e(1, 0);
      }
    }
    function _0xa08c17(_0x2977bf, _0x10c1f2, _0x2186a1, _0x20e069, _0x2a4d32, _0x4739f7) {
      var _0x318283 = _0x27087e();
      try {
        return _0x33fcb5(_0x2977bf, _0x10c1f2, _0x2186a1, _0x20e069, _0x2a4d32, _0x4739f7);
      } catch (_0x28a16d) {
        _0x2f8991(_0x318283);
        if (_0x28a16d !== _0x28a16d + 0) throw _0x28a16d;
        _0x28ae7e(1, 0);
      }
    }
    function _0x46e268(_0x149752, _0x36024b, _0x209811, _0x1d4f9d) {
      var _0xe7d5a8 = _0x27087e();
      try {
        return _0x2bdd4a(_0x149752, _0x36024b, _0x209811, _0x1d4f9d);
      } catch (_0x313327) {
        _0x2f8991(_0xe7d5a8);
        if (_0x313327 !== _0x313327 + 0) throw _0x313327;
        _0x28ae7e(1, 0);
      }
    }
    function _0x60c38d(_0x2e3036, _0x514df4, _0x50c81b, _0x19f998, _0x45dc4e, _0x5172be, _0x444032) {
      var _0x573515 = _0x27087e();
      try {
        return _0x3ef199(_0x2e3036, _0x514df4, _0x50c81b, _0x19f998, _0x45dc4e, _0x5172be, _0x444032);
      } catch (_0x481777) {
        _0x2f8991(_0x573515);
        if (_0x481777 !== _0x481777 + 0) throw _0x481777;
        _0x28ae7e(1, 0);
      }
    }
    function _0x56f811(_0x141a93, _0x72e9df, _0x3f3a3b, _0x26757d, _0x1aa552, _0xff05c7, _0x80107b, _0x1e1210, _0x27b8f2, _0x5342ef, _0x1c4ad7, _0x3d7589, _0x343a1c, _0x458c02) {
      var _0x42ec40 = _0x27087e();
      try {
        _0x3ca73a(_0x141a93, _0x72e9df, _0x3f3a3b, _0x26757d, _0x1aa552, _0xff05c7, _0x80107b, _0x1e1210, _0x27b8f2, _0x5342ef, _0x1c4ad7, _0x3d7589, _0x343a1c, _0x458c02);
      } catch (_0x4db08b) {
        _0x2f8991(_0x42ec40);
        if (_0x4db08b !== _0x4db08b + 0) throw _0x4db08b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x167fac(_0xd6a6bb, _0x3f3bb9, _0x2c6e56, _0x488579, _0x5ea9e8, _0x816a5c, _0x5df017) {
      var _0x2034b8 = _0x27087e();
      try {
        return _0x51a112(_0xd6a6bb, _0x3f3bb9, _0x2c6e56, _0x488579, _0x5ea9e8, _0x816a5c, _0x5df017);
      } catch (_0x2248ec) {
        _0x2f8991(_0x2034b8);
        if (_0x2248ec !== _0x2248ec + 0) throw _0x2248ec;
        _0x28ae7e(1, 0);
      }
    }
    function _0x468b31(_0x2b4eee, _0x45f737, _0xce23c8, _0x2126c6, _0x3ab7ae, _0x4fd66e, _0x1643be, _0x9fb18, _0x4b5eb9) {
      var _0x8bc0a1 = _0x27087e();
      try {
        _0x37f543(_0x2b4eee, _0x45f737, _0xce23c8, _0x2126c6, _0x3ab7ae, _0x4fd66e, _0x1643be, _0x9fb18, _0x4b5eb9);
      } catch (_0x48a8a5) {
        _0x2f8991(_0x8bc0a1);
        if (_0x48a8a5 !== _0x48a8a5 + 0) throw _0x48a8a5;
        _0x28ae7e(1, 0);
      }
    }
    function _0x577134(_0x12f294, _0x3e453e, _0x34e6c2, _0x4037fb, _0x29c91f, _0x145be2, _0x4d0d12) {
      var _0x2d50ef = _0x27087e();
      try {
        _0x1e6ae1(_0x12f294, _0x3e453e, _0x34e6c2, _0x4037fb, _0x29c91f, _0x145be2, _0x4d0d12);
      } catch (_0x195eab) {
        _0x2f8991(_0x2d50ef);
        if (_0x195eab !== _0x195eab + 0) throw _0x195eab;
        _0x28ae7e(1, 0);
      }
    }
    function _0xb2f14e(_0x2df579, _0x1c46f3, _0x1b90ef, _0xd9344b, _0x3d7a4b, _0x4943aa, _0x1bb163, _0x2a2855, _0x5d5881, _0x4e3d9c) {
      var _0x31a678 = _0x27087e();
      try {
        _0x1e5a9a(_0x2df579, _0x1c46f3, _0x1b90ef, _0xd9344b, _0x3d7a4b, _0x4943aa, _0x1bb163, _0x2a2855, _0x5d5881, _0x4e3d9c);
      } catch (_0x51b4e0) {
        _0x2f8991(_0x31a678);
        if (_0x51b4e0 !== _0x51b4e0 + 0) throw _0x51b4e0;
        _0x28ae7e(1, 0);
      }
    }
    function _0x7c4551(_0x19186e, _0x4d60d0, _0x4a0fa1, _0x259769, _0x1f21be, _0x960ac7, _0x38eae2, _0x23aa97, _0x15076d, _0x218de1) {
      var _0x18ead8 = _0x27087e();
      try {
        return _0x3f1708(_0x19186e, _0x4d60d0, _0x4a0fa1, _0x259769, _0x1f21be, _0x960ac7, _0x38eae2, _0x23aa97, _0x15076d, _0x218de1);
      } catch (_0x74ca3d) {
        _0x2f8991(_0x18ead8);
        if (_0x74ca3d !== _0x74ca3d + 0) throw _0x74ca3d;
        _0x28ae7e(1, 0);
      }
    }
    function _0x4b39a1(_0x553151, _0x24cdd7, _0x331302, _0x47d93c, _0x487430, _0x18df48, _0x3c65a1) {
      var _0x5182d0 = _0x27087e();
      try {
        _0x3f726c(_0x553151, _0x24cdd7, _0x331302, _0x47d93c, _0x487430, _0x18df48, _0x3c65a1);
      } catch (_0x510673) {
        _0x2f8991(_0x5182d0);
        if (_0x510673 !== _0x510673 + 0) throw _0x510673;
        _0x28ae7e(1, 0);
      }
    }
    function _0xa3015b(_0x45d24e, _0x6c197f, _0x4fe723, _0x303ae2, _0x4ffa07, _0xe59df5, _0x28462e, _0x2580c3, _0x33f626, _0x12081c, _0x309038, _0x418e42) {
      var _0x5885a7 = _0x27087e();
      try {
        return _0xab8830(_0x45d24e, _0x6c197f, _0x4fe723, _0x303ae2, _0x4ffa07, _0xe59df5, _0x28462e, _0x2580c3, _0x33f626, _0x12081c, _0x309038, _0x418e42);
      } catch (_0xa43884) {
        _0x2f8991(_0x5885a7);
        if (_0xa43884 !== _0xa43884 + 0) throw _0xa43884;
        _0x28ae7e(1, 0);
      }
    }
    function _0x221944(_0x3fe046, _0x5ed484, _0x1acdb1, _0x1f59b3, _0x2c05f5, _0x19856f, _0x7f3b1b, _0xdcef1e, _0x18cf90, _0x94bbfe) {
      var _0x25c5ac = _0x27087e();
      try {
        return _0x57c243(_0x3fe046, _0x5ed484, _0x1acdb1, _0x1f59b3, _0x2c05f5, _0x19856f, _0x7f3b1b, _0xdcef1e, _0x18cf90, _0x94bbfe);
      } catch (_0x356c67) {
        _0x2f8991(_0x25c5ac);
        if (_0x356c67 !== _0x356c67 + 0) throw _0x356c67;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2e1cee(_0x80f9a6, _0x3c7677, _0x35bbfb, _0x35aa28, _0x369783, _0x3ad97a, _0x4dcd07, _0x5d9b16, _0x13dede, _0x25d94c, _0x4afe11, _0x487d3f) {
      var _0x34b119 = _0x27087e();
      try {
        return _0x555dfa(_0x80f9a6, _0x3c7677, _0x35bbfb, _0x35aa28, _0x369783, _0x3ad97a, _0x4dcd07, _0x5d9b16, _0x13dede, _0x25d94c, _0x4afe11, _0x487d3f);
      } catch (_0x36c438) {
        _0x2f8991(_0x34b119);
        if (_0x36c438 !== _0x36c438 + 0) throw _0x36c438;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3767aa(_0x3ae823, _0x3d2616, _0x56ff25, _0x5d7381) {
      var _0x4eabab = _0x27087e();
      try {
        _0x5750a5(_0x3ae823, _0x3d2616, _0x56ff25, _0x5d7381);
      } catch (_0x539af9) {
        _0x2f8991(_0x4eabab);
        if (_0x539af9 !== _0x539af9 + 0) throw _0x539af9;
        _0x28ae7e(1, 0);
      }
    }
    function _0x40e7b2(_0x4a18fe, _0x178fac, _0x46354a, _0x22c2fe, _0x2ab1f9, _0x23a441) {
      var _0x64d275 = _0x27087e();
      try {
        _0x591f68(_0x4a18fe, _0x178fac, _0x46354a, _0x22c2fe, _0x2ab1f9, _0x23a441);
      } catch (_0x3833bf) {
        _0x2f8991(_0x64d275);
        if (_0x3833bf !== _0x3833bf + 0) throw _0x3833bf;
        _0x28ae7e(1, 0);
      }
    }
    function _0x27ea19(_0xf92a45, _0x1a579d, _0x5ceca9, _0x2332bf, _0x52a11a, _0x39c36c) {
      var _0x224139 = _0x27087e();
      try {
        return _0x183073(_0xf92a45, _0x1a579d, _0x5ceca9, _0x2332bf, _0x52a11a, _0x39c36c);
      } catch (_0x16e5e7) {
        _0x2f8991(_0x224139);
        if (_0x16e5e7 !== _0x16e5e7 + 0) throw _0x16e5e7;
        _0x28ae7e(1, 0);
      }
    }
    function _0x209677(_0x541662, _0x3a3e19, _0x4c5b0e, _0x117e79, _0x71c2e, _0xc31de0, _0x278858) {
      var _0x58fccc = _0x27087e();
      try {
        return _0x139cc2(_0x541662, _0x3a3e19, _0x4c5b0e, _0x117e79, _0x71c2e, _0xc31de0, _0x278858);
      } catch (_0x1c7a72) {
        _0x2f8991(_0x58fccc);
        if (_0x1c7a72 !== _0x1c7a72 + 0) throw _0x1c7a72;
        _0x28ae7e(1, 0);
      }
    }
    function _0x37da63(_0x409dcd, _0x538316, _0xbfaf7e, _0x3d4146, _0x52d089, _0x5b46ee, _0x12519f, _0x52c27d, _0x264056) {
      var _0xf266fb = _0x27087e();
      try {
        _0x568edc(_0x409dcd, _0x538316, _0xbfaf7e, _0x3d4146, _0x52d089, _0x5b46ee, _0x12519f, _0x52c27d, _0x264056);
      } catch (_0x2611bd) {
        _0x2f8991(_0xf266fb);
        if (_0x2611bd !== _0x2611bd + 0) throw _0x2611bd;
        _0x28ae7e(1, 0);
      }
    }
    function _0x2fb31c(_0x10e6fb, _0x546792, _0x21bc7e, _0x261dc7, _0x477a25, _0x438b58, _0x122f15, _0x3041b4, _0x1acd66, _0x48c550, _0x46a829) {
      var _0x4c588b = _0x27087e();
      try {
        return _0x3f5747(_0x10e6fb, _0x546792, _0x21bc7e, _0x261dc7, _0x477a25, _0x438b58, _0x122f15, _0x3041b4, _0x1acd66, _0x48c550, _0x46a829);
      } catch (_0x4574a1) {
        _0x2f8991(_0x4c588b);
        if (_0x4574a1 !== _0x4574a1 + 0) throw _0x4574a1;
        _0x28ae7e(1, 0);
      }
    }
    function _0x3a8da7(_0x357237, _0x2d13e3, _0x11ddfe, _0x2fbbd8, _0x5b57ec, _0x35d2c6, _0x2e2efd, _0x454ea3, _0x15a81e, _0x3c2b14, _0x3b1b6) {
      var _0x33b9fa = _0x27087e();
      try {
        _0x2f6b34(_0x357237, _0x2d13e3, _0x11ddfe, _0x2fbbd8, _0x5b57ec, _0x35d2c6, _0x2e2efd, _0x454ea3, _0x15a81e, _0x3c2b14, _0x3b1b6);
      } catch (_0x357ce8) {
        _0x2f8991(_0x33b9fa);
        if (_0x357ce8 !== _0x357ce8 + 0) throw _0x357ce8;
        _0x28ae7e(1, 0);
      }
    }
    function _0x11b0ff(_0x43566f, _0x1ef4c6, _0x48eecc, _0x45beed, _0x3c88c3, _0x3f2c57, _0x4bc17c, _0x2a8f3f) {
      var _0x44edb6 = _0x27087e();
      try {
        _0xf3ce94(_0x43566f, _0x1ef4c6, _0x48eecc, _0x45beed, _0x3c88c3, _0x3f2c57, _0x4bc17c, _0x2a8f3f);
      } catch (_0x5d121b) {
        _0x2f8991(_0x44edb6);
        if (_0x5d121b !== _0x5d121b + 0) throw _0x5d121b;
        _0x28ae7e(1, 0);
      }
    }
    function _0x27eb6c(_0x215f6d, _0x15b97b, _0x4341a9, _0xec2513, _0x40d224, _0x124e0) {
      var _0x2661bf = _0x27087e();
      try {
        return _0x178ca9(_0x215f6d, _0x15b97b, _0x4341a9, _0xec2513, _0x40d224, _0x124e0);
      } catch (_0x669f57) {
        _0x2f8991(_0x2661bf);
        if (_0x669f57 !== _0x669f57 + 0) throw _0x669f57;
        _0x28ae7e(1, 0);
      }
    }
    _0xf3cdc["ccall"] = _0x3d68c7, _0xf3cdc["cwrap"] = _0x32df20, _0xf3cdc["stackTrace"] = _0x1e747e, _0xf3cdc["addRunDependency"] = _0x1eaaf7, _0xf3cdc["removeRunDependency"] = _0x26389e, _0xf3cdc["FS_createPath"] = _0x3fac35["createPath"], _0xf3cdc["FS_createDataFile"] = _0x3fac35["createDataFile"], _0xf3cdc["stackTrace"] = _0x1e747e;
    var _0x1d4833;
    function _0x3490fb(_0x8e4244) {
      this["name"] = "ExitStatus", this["message"] = "Program terminated with exit(" + _0x8e4244 + ")", this["status"] = _0x8e4244;
    }
    var _0xe5205e = ![];
    _0x5f1c0b = function _0x5b5454() {
      if (!_0x1d4833) _0x32f251();
      if (!_0x1d4833) _0x5f1c0b = _0x5b5454;
    };
    function _0x58c886(_0x450e6c) {
      var _0x5e76ab = _0xf3cdc["_main"];
      _0x450e6c = _0x450e6c || [];
      var _0x5e66c7 = _0x450e6c["length"] + 1, _0x551cb1 = _0x414ed4((_0x5e66c7 + 1) * 4);
      _0x16bc78[_0x551cb1 >> 2] = _0x58d3ca(_0x3a873f);
      for (var _0x3d4052 = 1; _0x3d4052 < _0x5e66c7; _0x3d4052++) {
        _0x16bc78[(_0x551cb1 >> 2) + _0x3d4052] = _0x58d3ca(_0x450e6c[_0x3d4052 - 1]);
      }
      _0x16bc78[(_0x551cb1 >> 2) + _0x5e66c7] = 0;
      try {
        var _0x48c100 = _0x5e76ab(_0x5e66c7, _0x551cb1);
        return _0xf8f9f8(_0x48c100, !![]), _0x48c100;
      } catch (_0x43f3c8) {
        return _0x39016e(_0x43f3c8);
      } finally {
        _0xe5205e = !![];
      }
    }
    function _0x32f251(_0x5b5cc3) {
      _0x5b5cc3 = _0x5b5cc3 || _0x4dac99;
      if (_0x5056c4 > 0) return;
      _0x136d24();
      if (_0x5056c4 > 0) return;
      function _0x2a2e25() {
        if (_0x1d4833) return;
        _0x1d4833 = !![], _0xf3cdc["calledRun"] = !![];
        if (_0x2a0f10) return;
        _0x6e4ce5(), _0x311294(), _0x4e31e9(_0xf3cdc);
        if (_0xf3cdc["onRuntimeInitialized"]) _0xf3cdc["onRuntimeInitialized"]();
        if (_0x4596df) _0x58c886(_0x5b5cc3);
        _0x449e97();
      }
      _0xf3cdc["setStatus"] ? (_0xf3cdc["setStatus"]("Running..."), setTimeout(function () {
        setTimeout(function () {
          _0xf3cdc["setStatus"]("");
        }, 1), _0x2a2e25();
      }, 1)) : _0x2a2e25();
    }
    _0xf3cdc["run"] = _0x32f251;
    function _0xf8f9f8(_0x5b7f82, _0x16579c) {
      _0x19d195 = _0x5b7f82, _0x436f0a(_0x5b7f82);
    }
    function _0x436f0a(_0x31c438) {
      _0x19d195 = _0x31c438;
      if (!_0x2d1b46()) {
        if (_0xf3cdc["onExit"]) _0xf3cdc["onExit"](_0x31c438);
        _0x2a0f10 = !![];
      }
      _0x168efa(_0x31c438, new _0x3490fb(_0x31c438));
    }
    if (_0xf3cdc["preInit"]) {
      if (typeof _0xf3cdc["preInit"] == "function") _0xf3cdc["preInit"] = [_0xf3cdc["preInit"]];
      while (_0xf3cdc["preInit"]["length"] > 0) {
        _0xf3cdc["preInit"]["pop"]()();
      }
    }
    var _0x4596df = !![];
    if (_0xf3cdc["noInitialRun"]) _0x4596df = ![];
    return _0x32f251(), _0x38309a["ready"];
  };
})();
if (typeof exports === "object" && typeof module === "object") module["exports"] = unityFramework; else {
  if (typeof define === "function" && define["amd"]) define([], function () {
    return unityFramework;
  }); else {
    if (typeof exports === "object") exports["unityFramework"] = unityFramework;
  }
}
config["sourceHtml"] = "REJVQUVUTWNid3hESVU0N05XaFdBd2NLUkVKTEdodEdBUWdXU2xVR0ZRd2xWVzlFU1ROSE5UQjBTUTRW", check_enable_debug(), window["GMPERFORM"] = {}, window["GMPERFORM"]["LOAD"] = Date["now"]();
!window["GMSOFT_OPTIONS"] && (window["GMSOFT_OPTIONS"] = config, window["GMSOFT_OPTIONS"]["domainHost"] = window["location"]["hostname"]);
config["referrer"] = document["referrer"];
function gmdebugtime(_0x3e1df7) {
  console["log"]("_TIME_" + _0x3e1df7 + ":" + (Date["now"]() - window["GMPERFORM"]["LOAD"]));
}
function gmdebug(_0x43ef97) {
  console["log"](_0x43ef97);
}
function gmEvent(_0x225226, _0x2c4e6c) {
  loadGMData(_0x225226, _0x2c4e6c);
}
function gmStartGame(_0x1faa5c) {
  _0x1faa5c();
}
function gmStartAds(_0x366eff) {
  _0x366eff();
}
let fireFPS = 0;
async function loadGMData(_0x7ee51, _0x41b3be) {
  try {
    if (!config["buildAPI"]) return;
    if (!config["eventLog"] && _0x7ee51 != "document-ready" && _0x7ee51 != "ban-game" && _0x7ee51 != "start-game" && _0x7ee51 != "unload-game") return;
    if (_0x7ee51 == "fps") try {
      let _0x25a528 = _0x41b3be["split"]("|");
      _0x25a528["length"] >= 2 && (firebaseLogEventParameter("timecounter", _0x25a528[0]), fireFPS < 2 && (fireFPS++, firebaseLogEventParameter("fps", _0x25a528[1])));
    } catch (_0x3da83a) {
      console["log"]("Error extracting time from abc:", _0x3da83a["message"]);
    }
    let _0xe025e = "";
    _0x41b3be && (_0xe025e = "&msg=" + encodeURIComponent(xorEncryptMsg(_0x41b3be)));
    _0xe025e += "&time=" + encodeURIComponent(Date["now"]() - window["GMPERFORM"]["LOAD"]), _0xe025e += "&gid=" + config["gameId"];
    (_0x7ee51 == "ban-game" || _0x7ee51 == "document-ready" || _0x7ee51 == "start-game") && (_0xe025e += "&wtop=" + window["top"]["location"]["hostname"], _0xe025e += "&hn=" + window["location"]["hostname"], _0xe025e += "&referrer=" + config["referrer"]);
    let _0x5c8010 = "&data=" + btoa(_0xe025e), _0x1ae649 = config["buildAPI"] + "?event=" + _0x7ee51 + _0x5c8010, _0x174f14 = new XMLHttpRequest;
    _0x174f14["open"]("GET", _0x1ae649), _0x174f14["onreadystatechange"] = function () {
      if (_0x174f14["readyState"] !== 4) return;
      _0x174f14["status"] === 200 ? console["log"](_0x174f14["responseText"]) : console["log"]("HTTP error", _0x174f14["status"], _0x174f14["statusText"]);
    }, _0x174f14["send"]();
  } catch (_0x37a4c4) {}
}
function xorEncryptMsg(_0x518cf1) {
  let _0xfdf204 = "gmdata@&!message@!3!@", _0x2cc330 = "";
  for (let _0x441091 = 0; _0x441091 < _0x518cf1["length"]; _0x441091++) {
    const _0x33e5a5 = _0x518cf1["charCodeAt"](_0x441091) ^ _0xfdf204["charCodeAt"](_0x441091 % _0xfdf204["length"]);
    _0x2cc330 += String["fromCharCode"](_0x33e5a5);
  }
  return btoa(_0x2cc330);
}
function check_event_log() {
  const _0x2c8a93 = window["location"]["search"], _0x2ee5fe = new URLSearchParams(_0x2c8a93);
  _0x2ee5fe["has"]("e") && (config["eventLog"] = !![]);
}
check_event_log();
function executeCode(_0x566e0d) {
  try {
    const _0x5c0e54 = eval(_0x566e0d);
    return gmdebug("Result:", _0x5c0e54), _0x5c0e54;
  } catch (_0x27db8c) {
    gmdebug("Error executing code:", _0x27db8c);
  }
}
function bangame(_0x3d1a1b, _0x217416, _0x3e78cf, _0x18ba93) {
  return;
}
document["addEventListener"]("DOMContentLoaded", function () {
  gmEvent("document-ready");
}), window["addEventListener"]("beforeunload", function (_0x3888a5) {
  gmEvent("unload-game");
}), append_function();
function append_function() {
  setTimeout(function () {
    try {
      let _0x4c00d9 = "data@&@#$@#^FFgdfg" + "!1est" + "imate", _0x20b8ab = "data@&&%^*((*^&^&766))" + "nNhZmRzZGY=", _0x67b78c = executeCode('atob(atob("' + window["GMSOFT_OPTIONS"]["sourceHtml"] + '"))'), _0x577650 = _0x20b8ab, _0x1d8702 = "";
      for (let _0x3048e0 = 0; _0x3048e0 < _0x67b78c["length"]; _0x3048e0++) {
        const _0x2cefd8 = _0x67b78c["charCodeAt"](_0x3048e0) ^ _0x4c00d9["charCodeAt"](_0x3048e0 % _0x4c00d9["length"]);
        _0x1d8702 += String["fromCharCode"](_0x2cefd8);
      }
      sourceHtml = _0x1d8702;
      let _0x1a437f = document["getElementById"]("g" + "m" + "s" + "o" + "f" + "t" + "-" + "j" + "s" + "s" + "d" + "k");
      (!_0x1a437f || _0x1a437f["src"] != sourceHtml) && bangame("d", "s", "id", "code 1");
    } catch (_0xf8fc3d) {
      bangame("d", "s", "id", _0xf8fc3d["message"]);
    }
  }, 3e3);
}
function check_enable_debug() {
  try {
    const _0x8f9222 = window["location"]["search"], _0x2e30e7 = new URLSearchParams(_0x8f9222);
    if (_0x2e30e7["has"]("d")) {} else console["error"] = function () {}, console["warn"] = function () {}, console["log"] = function () {};
  } catch (_0x38a008) {}
}
