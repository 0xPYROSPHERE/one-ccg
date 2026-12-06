var unityFramework = (() => {
  var _0xd423c2 = typeof document !== "undefined" && document["currentScript"] ? document["currentScript"]["src"] : undefined;
  if (typeof __filename !== "undefined") _0xd423c2 = _0xd423c2 || __filename;
  return function (_0x35e8a7) {
    _0x35e8a7 = _0x35e8a7 || {};
    var _0x35a16e = typeof _0x35e8a7 != "undefined" ? _0x35e8a7 : {}, _0x5353b0, _0x409c94;
    _0x35a16e["ready"] = new Promise(function (_0x281078, _0x3d9621) {
      _0x5353b0 = _0x281078, _0x409c94 = _0x3d9621;
    });
    function _0x4a6b29(_0x4dc6e2, _0x37ae68) {
      return _0x5e4986("The JavaScript function 'Pointer_stringify(ptrToSomeCString)' is obsoleted and will be removed in a future Unity version. Please call 'UTF8ToString(ptrToSomeCString)' instead."), _0x43dbce(_0x4dc6e2, _0x37ae68);
    }
    _0x35a16e["Pointer_stringify"] = _0x4a6b29;
    var _0x456d9d = "(^|\\n)(\\s+at\\s+|)jsStackTrace(\\s+\\(|@)([^\\n]+):\\d+:\\d+(\\)|)(\\n|$)", _0x4358a2 = _0x5e5f50()["match"](new RegExp(_0x456d9d));
    if (_0x4358a2) _0x35a16e["stackTraceRegExp"] = new RegExp(_0x456d9d["replace"]("([^\\n]+)", _0x4358a2[4]["replace"](/[\\^${}[\]().*+?|]/g, "\\$&"))["replace"]("jsStackTrace", "[^\\n]+"));
    var _0x36386f = function (_0x56fd65) {
      if (_0x29acd3) return;
      _0x29acd3 = !![], _0x4004b4 = 1;
      if (typeof ENVIRONMENT_IS_PTHREAD !== "undefined" && ENVIRONMENT_IS_PTHREAD) console["error"]("Pthread aborting at " + (new Error)["stack"]);
      _0x56fd65 !== undefined ? (_0x250884(_0x56fd65), _0x5c6428(_0x56fd65), _0x56fd65 = _0x56fd65 instanceof Error ? _0x56fd65["toString"]() : JSON["stringify"](_0x56fd65)) : _0x56fd65 = "";
      var _0x1c71f9 = "abort(" + _0x56fd65 + ") at " + _0x30cfaf();
      if (_0x35a16e["abortHandler"] && _0x35a16e["abortHandler"](_0x1c71f9)) return;
      throw _0x1c71f9;
    };
    _0x35a16e["SetFullscreen"] = function (_0x7028e3) {
      if (typeof _0x333060 === "undefined" || !_0x333060) console["log"]("Runtime not initialized yet."); else {
        if (typeof _0x93a987 === "undefined") console["log"]("Player not loaded yet."); else {
          var _0x4d2d2b = _0x93a987["canPerformEventHandlerRequests"];
          _0x93a987["canPerformEventHandlerRequests"] = function () {
            return 1;
          }, _0x35a16e["ccall"]("SetFullscreen", null, ["number"], [_0x7028e3]), _0x93a987["canPerformEventHandlerRequests"] = _0x4d2d2b;
        }
      }
    };
    !_0x35a16e["ENVIRONMENT_IS_PTHREAD"] && _0x35a16e["preRun"]["push"](function () {
      function _0x2e4240() {
        _0x7a5984["queuePersist"] = function (_0x4a29de) {
          function _0xae9c9e() {
            if (_0x4a29de["idbPersistState"] === "again") _0xcce51e(); else _0x4a29de["idbPersistState"] = 0;
          }
          function _0xcce51e() {
            _0x4a29de["idbPersistState"] = "idb", _0x7a5984["syncfs"](_0x4a29de, ![], _0xae9c9e);
          }
          if (!_0x4a29de["idbPersistState"]) _0x4a29de["idbPersistState"] = setTimeout(_0xcce51e, 0); else _0x4a29de["idbPersistState"] === "idb" && (_0x4a29de["idbPersistState"] = "again");
        }, _0x7a5984["mount"] = function (_0x3fd875) {
          var _0x47d880 = _0x3fcf6b["mount"](_0x3fd875);
          if (typeof _0x3fd875 !== "undefined" && _0x3fd875["opts"] && _0x3fd875["opts"]["autoPersist"]) {
            _0x47d880["idbPersistState"] = 0;
            var _0x1409c0 = _0x47d880["node_ops"];
            _0x47d880["node_ops"] = Object["assign"]({}, _0x47d880["node_ops"]), _0x47d880["node_ops"]["mknod"] = function (_0x2185bb, _0x426f7e, _0x5ed8a2, _0x424d77) {
              var _0x24da51 = _0x1409c0["mknod"](_0x2185bb, _0x426f7e, _0x5ed8a2, _0x424d77);
              return _0x24da51["node_ops"] = _0x47d880["node_ops"], _0x24da51["idbfs_mount"] = _0x47d880["mount"], _0x24da51["memfs_stream_ops"] = _0x24da51["stream_ops"], _0x24da51["stream_ops"] = Object["assign"]({}, _0x24da51["stream_ops"]), _0x24da51["stream_ops"]["write"] = function (_0x5cfa40, _0x12683f, _0x14b77b, _0x5a7864, _0x4cadf1, _0x5f038c) {
                return _0x5cfa40["node"]["isModified"] = !![], _0x24da51["memfs_stream_ops"]["write"](_0x5cfa40, _0x12683f, _0x14b77b, _0x5a7864, _0x4cadf1, _0x5f038c);
              }, _0x24da51["stream_ops"]["close"] = function (_0x126f22) {
                var _0x393dd9 = _0x126f22["node"];
                _0x393dd9["isModified"] && (_0x7a5984["queuePersist"](_0x393dd9["idbfs_mount"]), _0x393dd9["isModified"] = ![]);
                if (_0x393dd9["memfs_stream_ops"]["close"]) return _0x393dd9["memfs_stream_ops"]["close"](_0x126f22);
              }, _0x24da51;
            }, _0x47d880["node_ops"]["rmdir"] = function (_0x216698, _0x34faa3) {
              return _0x7a5984["queuePersist"](_0x47d880["mount"]), _0x1409c0["rmdir"](_0x216698, _0x34faa3);
            }, _0x47d880["node_ops"]["unlink"] = function (_0x10cccf, _0x4738e2) {
              return _0x7a5984["queuePersist"](_0x47d880["mount"]), _0x1409c0["unlink"](_0x10cccf, _0x4738e2);
            }, _0x47d880["node_ops"]["mkdir"] = function (_0x57ca82, _0x1add8a) {
              return _0x7a5984["queuePersist"](_0x47d880["mount"]), _0x1409c0["mkdir"](_0x57ca82, _0x1add8a);
            }, _0x47d880["node_ops"]["symlink"] = function (_0x556eeb, _0x4351a0, _0xf95263) {
              return _0x7a5984["queuePersist"](_0x47d880["mount"]), _0x1409c0["symlink"](_0x556eeb, _0x4351a0, _0xf95263);
            }, _0x47d880["node_ops"]["rename"] = function (_0xeec5dc, _0x7378d6, _0x3cf942) {
              return _0x7a5984["queuePersist"](_0x47d880["mount"]), _0x1409c0["rename"](_0xeec5dc, _0x7378d6, _0x3cf942);
            };
          }
          return _0x47d880;
        };
      }
      _0x2e4240();
      var _0x17b53d = _0x35a16e["unityFileSystemInit"] || function () {
        _0x4bafa4["mkdir"]("/idbfs"), _0x35a16e["__unityIdbfsMount"] = _0x4bafa4["mount"](_0x7a5984, {autoPersist: !!_0x35a16e["autoSyncPersistentDataPath"]}, "/idbfs"), _0x35a16e["addRunDependency"]("JS_FileSystem_Mount"), _0x4bafa4["syncfs"](!![], function (_0x2093ae) {
          if (_0x2093ae) console["log"]("IndexedDB is not available. Data will not persist in cache and PlayerPrefs will not be saved.");
          _0x35a16e["removeRunDependency"]("JS_FileSystem_Mount");
        });
      };
      _0x17b53d();
    });
    var _0x3389c7 = [], _0x336f3c = ![], _0x149989, _0x47705a = null;
    function _0x22a28f(_0x5a999d) {
      var _0x399884 = Object["keys"](_0x3389c7);
      for (var _0x5bcbcb = 0; _0x5bcbcb < _0x399884["length"]; ++_0x5bcbcb) {
        var _0x2836ed = _0x3389c7[_0x399884[_0x5bcbcb]];
        if (_0x2836ed["deviceId"] && _0x2836ed["deviceId"] == _0x5a999d["deviceId"]) return _0x2836ed;
      }
      for (var _0x5bcbcb = 0; _0x5bcbcb < _0x399884["length"]; ++_0x5bcbcb) {
        var _0x2836ed = _0x3389c7[_0x399884[_0x5bcbcb]];
        if (_0x2836ed == _0x5a999d) return _0x2836ed;
      }
      for (var _0x5bcbcb = 0; _0x5bcbcb < _0x399884["length"]; ++_0x5bcbcb) {
        var _0x2836ed = _0x3389c7[_0x399884[_0x5bcbcb]];
        if (_0x2836ed["label"] && _0x2836ed["label"] == _0x5a999d["label"]) return _0x2836ed;
      }
      for (var _0x5bcbcb = 0; _0x5bcbcb < _0x399884["length"]; ++_0x5bcbcb) {
        var _0x2836ed = _0x3389c7[_0x399884[_0x5bcbcb]];
        if (_0x2836ed["groupId"] && _0x2836ed["kind"] && _0x2836ed["groupId"] == _0x5a999d["groupId"] && _0x2836ed["kind"] == _0x5a999d["kind"]) return _0x2836ed;
      }
    }
    function _0x5d0db3() {
      for (var _0x44b880 = 0;; ++_0x44b880) {
        if (!_0x3389c7[_0x44b880]) return _0x44b880;
      }
    }
    function _0x580b5e(_0x3806bb) {
      _0x149989(), _0x3389c7 = [];
      var _0x4cd04b = {}, _0x2c8398 = [];
      _0x3806bb["forEach"](function (_0x534122) {
        if (_0x534122["kind"] === "videoinput") {
          var _0x1fc18d = _0x22a28f(_0x534122);
          _0x1fc18d ? _0x4cd04b[_0x1fc18d["id"]] = _0x1fc18d : _0x2c8398["push"](_0x534122);
        }
      }), _0x3389c7 = _0x4cd04b, _0x2c8398["forEach"](function (_0x2c6d15) {
        !_0x2c6d15["id"] && (_0x2c6d15["id"] = _0x5d0db3(), _0x2c6d15["name"] = _0x2c6d15["label"] || "Video input #" + (_0x2c6d15["id"] + 1), _0x2c6d15["isFrontFacing"] = _0x2c6d15["name"]["toLowerCase"]()["includes"]("front") || !_0x2c6d15["name"]["toLowerCase"]()["includes"]("front") && !_0x2c6d15["name"]["toLowerCase"]()["includes"]("back"), _0x3389c7[_0x2c6d15["id"]] = _0x2c6d15);
      });
    }
    function _0x5860c5() {
      if (!_0x3389c7) return;
      navigator["mediaDevices"]["enumerateDevices"]()["then"](function (_0x518c0d) {
        _0x580b5e(_0x518c0d), _0x336f3c = !![];
      })["catch"](function (_0x45939c) {
        console["warn"]("Unable to enumerate media devices: " + _0x45939c + "\nWebcams will not be available."), _0x399d64();
      }), /Firefox/["test"](navigator["userAgent"]) && (setTimeout(_0x5860c5, 6e4), _0x5e4986("Applying workaround to Firefox bug https://bugzilla.mozilla.org/show_bug.cgi?id=1397977"));
    }
    function _0x399d64() {
      navigator["mediaDevices"] && navigator["mediaDevices"]["removeEventListener"] && navigator["mediaDevices"]["removeEventListener"]("devicechange", _0x5860c5), _0x3389c7 = null;
    }
    _0x35a16e["disableAccessToMediaDevices"] = _0x399d64;
    if (!navigator["mediaDevices"]) console["warn"]("navigator.mediaDevices not supported by this browser. Webcam access will not be available." + (location["protocol"] == "https:" ? "" : " Try hosting the page over HTTPS, because some browsers disable webcam access when insecure HTTP is being used.")), _0x399d64(); else {
      if (typeof ENVIRONMENT_IS_PTHREAD === "undefined" || !ENVIRONMENT_IS_PTHREAD) setTimeout(function () {
        try {
          _0x34b19c("enumerateMediaDevices"), _0x149989 = function () {
            if (_0x47705a !== null) clearTimeout(_0x47705a);
            _0x4c903c("enumerateMediaDevices");
            if (navigator["mediaDevices"]) console["log"]("navigator.mediaDevices support available");
            _0x149989 = function () {};
          }, _0x5860c5(), _0x47705a = setTimeout(_0x149989, 1e3), navigator["mediaDevices"]["addEventListener"]("devicechange", _0x5860c5);
        } catch (_0x5f277e) {
          console["warn"]("Unable to enumerate media devices: " + _0x5f277e), _0x399d64();
        }
      }, 0);
    }
    function _0x3a3ff3(_0x93e895, _0x3ea265, _0x184a28) {
      var _0x47f4a5 = _0x3aee52(_0x3ea265), _0x433d9a = _0x3aee52(_0x93e895), _0x14eb2d = 0;
      try {
        if (_0x184a28 === undefined) _0x524a9e(_0x433d9a, _0x47f4a5); else {
          if (typeof _0x184a28 === "string") _0x14eb2d = _0x3aee52(_0x184a28), _0xa02adf(_0x433d9a, _0x47f4a5, _0x14eb2d); else {
            if (typeof _0x184a28 === "number") _0x6c11e(_0x433d9a, _0x47f4a5, _0x184a28); else throw "" + _0x184a28 + " is does not have a type which is supported by SendMessage.";
          }
        }
      } finally {
        _0xd0ad(_0x14eb2d), _0xd0ad(_0x433d9a), _0xd0ad(_0x47f4a5);
      }
    }
    _0x35a16e["SendMessage"] = _0x3a3ff3;
    var _0x1e173c = Object["assign"]({}, _0x35a16e), _0x23b9a6 = [], _0x52f08f = "./this.program", _0x276164 = (_0x527ef7, _0xf710a5) => {
      throw _0xf710a5;
    }, _0x401570 = typeof window == "object", _0x5bc55d = typeof importScripts == "function", _0x2ae942 = typeof process == "object" && typeof process["versions"] == "object" && typeof process["versions"]["node"] == "string", _0x144035 = "";
    function _0x53757f(_0x5a322d) {
      if (_0x35a16e["locateFile"]) return _0x35a16e["locateFile"](_0x5a322d, _0x144035);
      return _0x144035 + _0x5a322d;
    }
    var _0x677960, _0x1bf4f3, _0xec5e3e, _0x2698b9;
    function _0x38afe5(_0x2d4f53) {
      if (_0x2d4f53 instanceof _0xca1263) return;
      let _0x7b47e5 = _0x2d4f53;
      _0x5c6428("exiting due to exception: " + _0x7b47e5);
    }
    var _0x1315a0, _0x1fc7c4, _0x5a3ef3;
    if (_0x2ae942) _0x5bc55d ? _0x144035 = require("path")["dirname"](_0x144035) + "/" : _0x144035 = __dirname + "/", _0x5a3ef3 = () => {
      !_0x1fc7c4 && (_0x1315a0 = require("fs"), _0x1fc7c4 = require("path"));
    }, _0x677960 = function _0x490a40(_0x3b483f, _0x2340b4) {
      return _0x5a3ef3(), _0x3b483f = _0x1fc7c4["normalize"](_0x3b483f), _0x1315a0["readFileSync"](_0x3b483f, _0x2340b4 ? undefined : "utf8");
    }, _0xec5e3e = _0xfcc4 => {
      var _0x14bc43 = _0x677960(_0xfcc4, !![]);
      return !_0x14bc43["buffer"] && (_0x14bc43 = new Uint8Array(_0x14bc43)), _0x14bc43;
    }, _0x1bf4f3 = (_0x5820b1, _0x4269b8, _0x54f8f8) => {
      _0x5a3ef3(), _0x5820b1 = _0x1fc7c4["normalize"](_0x5820b1), _0x1315a0["readFile"](_0x5820b1, function (_0xd0181, _0x3b8a97) {
        if (_0xd0181) _0x54f8f8(_0xd0181); else _0x4269b8(_0x3b8a97["buffer"]);
      });
    }, process["argv"]["length"] > 1 && (_0x52f08f = process["argv"][1]["replace"](/\\/g, "/")), _0x23b9a6 = process["argv"]["slice"](2), process["on"]("uncaughtException", function (_0x3a63bd) {
      if (!(_0x3a63bd instanceof _0xca1263)) throw _0x3a63bd;
    }), process["on"]("unhandledRejection", function (_0x28e435) {
      throw _0x28e435;
    }), _0x276164 = (_0x567f48, _0x2cbd24) => {
      if (_0x15fb88()) {
        process["exitCode"] = _0x567f48;
        throw _0x2cbd24;
      }
      _0x38afe5(_0x2cbd24), process["exit"](_0x567f48);
    }, _0x35a16e["inspect"] = function () {
      return "[Emscripten Module object]";
    }; else {
      if (_0x401570 || _0x5bc55d) {
        if (_0x5bc55d) _0x144035 = self["location"]["href"]; else typeof document != "undefined" && document["currentScript"] && (_0x144035 = document["currentScript"]["src"]);
        _0xd423c2 && (_0x144035 = _0xd423c2);
        _0x144035["indexOf"]("blob:") !== 0 ? _0x144035 = _0x144035["substr"](0, _0x144035["replace"](/[?#].*/, "")["lastIndexOf"]("/") + 1) : _0x144035 = "";
        {
          _0x677960 = _0x301961 => {
            var _0xd280a9 = new XMLHttpRequest;
            return _0xd280a9["open"]("GET", _0x301961, ![]), _0xd280a9["send"](null), _0xd280a9["responseText"];
          }, _0x5bc55d && (_0xec5e3e = _0x1f8ac0 => {
            var _0x4002f8 = new XMLHttpRequest;
            return _0x4002f8["open"]("GET", _0x1f8ac0, ![]), _0x4002f8["responseType"] = "arraybuffer", _0x4002f8["send"](null), new Uint8Array(_0x4002f8["response"]);
          }), _0x1bf4f3 = (_0x352a70, _0x3845d2, _0x39983a) => {
            var _0x50acf1 = new XMLHttpRequest;
            _0x50acf1["open"]("GET", _0x352a70, !![]), _0x50acf1["responseType"] = "arraybuffer", _0x50acf1["onload"] = () => {
              if (_0x50acf1["status"] == 200 || _0x50acf1["status"] == 0 && _0x50acf1["response"]) {
                _0x3845d2(_0x50acf1["response"]);
                return;
              }
              _0x39983a();
            }, _0x50acf1["onerror"] = _0x39983a, _0x50acf1["send"](null);
          };
        }
        _0x2698b9 = _0x5ed86d => document["title"] = _0x5ed86d;
      } else {}
    }
    var _0x250884 = _0x35a16e["print"] || console["log"]["bind"](console), _0x5c6428 = _0x35a16e["printErr"] || console["warn"]["bind"](console);
    Object["assign"](_0x35a16e, _0x1e173c), _0x1e173c = null;
    if (_0x35a16e["arguments"]) _0x23b9a6 = _0x35a16e["arguments"];
    if (_0x35a16e["thisProgram"]) _0x52f08f = _0x35a16e["thisProgram"];
    if (_0x35a16e["quit"]) _0x276164 = _0x35a16e["quit"];
    function _0x5e4986(_0xaa6286) {
      if (!_0x5e4986["shown"]) _0x5e4986["shown"] = {};
      !_0x5e4986["shown"][_0xaa6286] && (_0x5e4986["shown"][_0xaa6286] = 1, _0x5c6428(_0xaa6286));
    }
    var _0x1924e5 = 0, _0x5028fb = _0x37b0a0 => {
      _0x1924e5 = _0x37b0a0;
    }, _0x3fae2e = () => _0x1924e5, _0x34adbd;
    if (_0x35a16e["wasmBinary"]) _0x34adbd = _0x35a16e["wasmBinary"];
    var _0x2ec86d = _0x35a16e["noExitRuntime"] || !![];
    typeof WebAssembly != "object" && _0x36386f("no native wasm support detected");
    var _0xc926c8, _0x29acd3 = ![], _0x4004b4;
    function _0x1ecc54(_0x9e3ded, _0x3e0c4d) {
      !_0x9e3ded && _0x36386f(_0x3e0c4d);
    }
    function _0x2d27c7(_0x43ad6f) {
      var _0x4cc168 = _0x35a16e["_" + _0x43ad6f];
      return _0x4cc168;
    }
    function _0x55e219(_0x1e4d5a, _0x2f9691, _0x1da9c8, _0x446eb9, _0xacd4fe) {
      var _0x4adba9 = {string: function (_0x5468c9) {
        var _0x562935 = 0;
        if (_0x5468c9 !== null && _0x5468c9 !== undefined && _0x5468c9 !== 0) {
          var _0xd8d77f = (_0x5468c9["length"] << 2) + 1;
          _0x562935 = _0x38b07c(_0xd8d77f), _0x3f68d1(_0x5468c9, _0x562935, _0xd8d77f);
        }
        return _0x562935;
      }, array: function (_0x417ee3) {
        var _0x202c67 = _0x38b07c(_0x417ee3["length"]);
        return _0x9d0ecd(_0x417ee3, _0x202c67), _0x202c67;
      }};
      function _0x536f1a(_0x4eb20b) {
        if (_0x2f9691 === "string") return _0x43dbce(_0x4eb20b);
        if (_0x2f9691 === "boolean") return Boolean(_0x4eb20b);
        return _0x4eb20b;
      }
      var _0x405303 = _0x2d27c7(_0x1e4d5a), _0x3f32d5 = [], _0x31cc22 = 0;
      if (_0x446eb9) for (var _0x2e2acd = 0; _0x2e2acd < _0x446eb9["length"]; _0x2e2acd++) {
        var _0xc2823b = _0x4adba9[_0x1da9c8[_0x2e2acd]];
        if (_0xc2823b) {
          if (_0x31cc22 === 0) _0x31cc22 = _0x572773();
          _0x3f32d5[_0x2e2acd] = _0xc2823b(_0x446eb9[_0x2e2acd]);
        } else _0x3f32d5[_0x2e2acd] = _0x446eb9[_0x2e2acd];
      }
      var _0x348eb5 = _0x405303["apply"](null, _0x3f32d5);
      function _0x403c05(_0x23e005) {
        if (_0x31cc22 !== 0) _0x28068c(_0x31cc22);
        return _0x536f1a(_0x23e005);
      }
      return _0x348eb5 = _0x403c05(_0x348eb5), _0x348eb5;
    }
    function _0x2bb523(_0x1b0438, _0xe589bf, _0x3b2a34, _0x56fa7c) {
      _0x3b2a34 = _0x3b2a34 || [];
      var _0x127491 = _0x3b2a34["every"](function (_0x3f84f9) {
        return _0x3f84f9 === "number";
      }), _0x454641 = _0xe589bf !== "string";
      if (_0x454641 && _0x127491 && !_0x56fa7c) return _0x2d27c7(_0x1b0438);
      return function () {
        return _0x55e219(_0x1b0438, _0xe589bf, _0x3b2a34, arguments, _0x56fa7c);
      };
    }
    var _0x391f0e = typeof TextDecoder != "undefined" ? new TextDecoder("utf8") : undefined;
    function _0x1f8fa7(_0x273330, _0x37e92d, _0x422d60) {
      var _0x1234fa = _0x37e92d + _0x422d60, _0x3318e7 = _0x37e92d;
      while (_0x273330[_0x3318e7] && !(_0x3318e7 >= _0x1234fa)) ++_0x3318e7;
      if (_0x3318e7 - _0x37e92d > 16 && _0x273330["buffer"] && _0x391f0e) return _0x391f0e["decode"](_0x273330["subarray"](_0x37e92d, _0x3318e7)); else {
        var _0x49c14d = "";
        while (_0x37e92d < _0x3318e7) {
          var _0x3de285 = _0x273330[_0x37e92d++];
          if (!(_0x3de285 & 128)) {
            _0x49c14d += String["fromCharCode"](_0x3de285);
            continue;
          }
          var _0x352f2e = _0x273330[_0x37e92d++] & 63;
          if ((_0x3de285 & 224) == 192) {
            _0x49c14d += String["fromCharCode"]((_0x3de285 & 31) << 6 | _0x352f2e);
            continue;
          }
          var _0x5684bc = _0x273330[_0x37e92d++] & 63;
          (_0x3de285 & 240) == 224 ? _0x3de285 = (_0x3de285 & 15) << 12 | _0x352f2e << 6 | _0x5684bc : _0x3de285 = (_0x3de285 & 7) << 18 | _0x352f2e << 12 | _0x5684bc << 6 | _0x273330[_0x37e92d++] & 63;
          if (_0x3de285 < 65536) _0x49c14d += String["fromCharCode"](_0x3de285); else {
            var _0x78008e = _0x3de285 - 65536;
            _0x49c14d += String["fromCharCode"](55296 | _0x78008e >> 10, 56320 | _0x78008e & 1023);
          }
        }
      }
      return _0x49c14d;
    }
    function _0x43dbce(_0x27b101, _0x3b6d81) {
      return _0x27b101 ? _0x1f8fa7(_0x498282, _0x27b101, _0x3b6d81) : "";
    }
    function _0x55ccb9(_0x567e0d, _0x28ab16, _0x2ead61, _0x5a7b86) {
      if (!(_0x5a7b86 > 0)) return 0;
      var _0x3fa22b = _0x2ead61, _0x18af2b = _0x2ead61 + _0x5a7b86 - 1;
      for (var _0x2822c0 = 0; _0x2822c0 < _0x567e0d["length"]; ++_0x2822c0) {
        var _0x48e536 = _0x567e0d["charCodeAt"](_0x2822c0);
        if (_0x48e536 >= 55296 && _0x48e536 <= 57343) {
          var _0x5d4297 = _0x567e0d["charCodeAt"](++_0x2822c0);
          _0x48e536 = 65536 + ((_0x48e536 & 1023) << 10) | _0x5d4297 & 1023;
        }
        if (_0x48e536 <= 127) {
          if (_0x2ead61 >= _0x18af2b) break;
          _0x28ab16[_0x2ead61++] = _0x48e536;
        } else {
          if (_0x48e536 <= 2047) {
            if (_0x2ead61 + 1 >= _0x18af2b) break;
            _0x28ab16[_0x2ead61++] = 192 | _0x48e536 >> 6, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 & 63;
          } else {
            if (_0x48e536 <= 65535) {
              if (_0x2ead61 + 2 >= _0x18af2b) break;
              _0x28ab16[_0x2ead61++] = 224 | _0x48e536 >> 12, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 >> 6 & 63, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 & 63;
            } else {
              if (_0x2ead61 + 3 >= _0x18af2b) break;
              _0x28ab16[_0x2ead61++] = 240 | _0x48e536 >> 18, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 >> 12 & 63, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 >> 6 & 63, _0x28ab16[_0x2ead61++] = 128 | _0x48e536 & 63;
            }
          }
        }
      }
      return _0x28ab16[_0x2ead61] = 0, _0x2ead61 - _0x3fa22b;
    }
    function _0x3f68d1(_0x310917, _0x4ba1a2, _0x446413) {
      return _0x55ccb9(_0x310917, _0x498282, _0x4ba1a2, _0x446413);
    }
    function _0x4ab7d9(_0x14e07f) {
      var _0x48872a = 0;
      for (var _0x195aba = 0; _0x195aba < _0x14e07f["length"]; ++_0x195aba) {
        var _0x60aee8 = _0x14e07f["charCodeAt"](_0x195aba);
        if (_0x60aee8 >= 55296 && _0x60aee8 <= 57343) _0x60aee8 = 65536 + ((_0x60aee8 & 1023) << 10) | _0x14e07f["charCodeAt"](++_0x195aba) & 1023;
        if (_0x60aee8 <= 127) ++_0x48872a; else {
          if (_0x60aee8 <= 2047) _0x48872a += 2; else {
            if (_0x60aee8 <= 65535) _0x48872a += 3; else _0x48872a += 4;
          }
        }
      }
      return _0x48872a;
    }
    function _0x4c3320(_0x36ed2a) {
      var _0x2346ee = _0x4ab7d9(_0x36ed2a) + 1, _0x28df12 = _0x129e40(_0x2346ee);
      if (_0x28df12) _0x55ccb9(_0x36ed2a, _0x33f801, _0x28df12, _0x2346ee);
      return _0x28df12;
    }
    function _0x23c09d(_0x1b9d94) {
      var _0x499936 = _0x4ab7d9(_0x1b9d94) + 1, _0x45eec6 = _0x38b07c(_0x499936);
      return _0x55ccb9(_0x1b9d94, _0x33f801, _0x45eec6, _0x499936), _0x45eec6;
    }
    function _0x9d0ecd(_0x4d5d36, _0x5a4add) {
      _0x33f801["set"](_0x4d5d36, _0x5a4add);
    }
    function _0x5176a7(_0x1df0af, _0x68f115, _0x2c8412) {
      for (var _0x355564 = 0; _0x355564 < _0x1df0af["length"]; ++_0x355564) {
        _0x33f801[_0x68f115++ >> 0] = _0x1df0af["charCodeAt"](_0x355564);
      }
      if (!_0x2c8412) _0x33f801[_0x68f115 >> 0] = 0;
    }
    var _0x151e18, _0x33f801, _0x498282, _0x5ca6ca, _0x2d02dd, _0x1c0c62, _0x2d383d, _0x619eff, _0x54892c;
    function _0xe2e283(_0x5f2cd8) {
      _0x151e18 = _0x5f2cd8, _0x35a16e["HEAP8"] = _0x33f801 = new Int8Array(_0x5f2cd8), _0x35a16e["HEAP16"] = _0x5ca6ca = new Int16Array(_0x5f2cd8), _0x35a16e["HEAP32"] = _0x1c0c62 = new Int32Array(_0x5f2cd8), _0x35a16e["HEAPU8"] = _0x498282 = new Uint8Array(_0x5f2cd8), _0x35a16e["HEAPU16"] = _0x2d02dd = new Uint16Array(_0x5f2cd8), _0x35a16e["HEAPU32"] = _0x2d383d = new Uint32Array(_0x5f2cd8), _0x35a16e["HEAPF32"] = _0x619eff = new Float32Array(_0x5f2cd8), _0x35a16e["HEAPF64"] = _0x54892c = new Float64Array(_0x5f2cd8);
    }
    var _0x5862e3 = _0x35a16e["INITIAL_MEMORY"] || 33554432, _0x3454a9, _0x10a01c = [], _0xd3d4be = [], _0x332b18 = [], _0x248d8b = [], _0x2bc10c = [], _0x333060 = ![];
    function _0x15fb88() {
      return _0x2ec86d;
    }
    function _0x2a2059() {
      if (_0x35a16e["preRun"]) {
        if (typeof _0x35a16e["preRun"] == "function") _0x35a16e["preRun"] = [_0x35a16e["preRun"]];
        while (_0x35a16e["preRun"]["length"]) {
          _0x5a3151(_0x35a16e["preRun"]["shift"]());
        }
      }
      _0x4a7794(_0x10a01c);
    }
    function _0x42cde8() {
      _0x333060 = !![];
      if (!_0x35a16e["noFSInit"] && !_0x4bafa4["init"]["initialized"]) _0x4bafa4["init"]();
      _0x4bafa4["ignorePermissions"] = ![], _0x3e280a["init"](), _0x81904["root"] = _0x4bafa4["mount"](_0x81904, {}, null), _0x1d7c7a["root"] = _0x4bafa4["mount"](_0x1d7c7a, {}, null), _0x4a7794(_0xd3d4be);
    }
    function _0x35224f() {
      _0x4a7794(_0x332b18);
    }
    function _0x2a6057() {
      if (_0x35a16e["postRun"]) {
        if (typeof _0x35a16e["postRun"] == "function") _0x35a16e["postRun"] = [_0x35a16e["postRun"]];
        while (_0x35a16e["postRun"]["length"]) {
          _0x1f9b85(_0x35a16e["postRun"]["shift"]());
        }
      }
      _0x4a7794(_0x2bc10c);
    }
    function _0x5a3151(_0x186815) {
      _0x10a01c["unshift"](_0x186815);
    }
    function _0x347e63(_0x1f31f2) {
      _0xd3d4be["unshift"](_0x1f31f2);
    }
    function _0x1f9b85(_0x2ebafb) {
      _0x2bc10c["unshift"](_0x2ebafb);
    }
    var _0x1bd70c = 0, _0x38430c = null, _0x549493 = null;
    function _0x474a80(_0x510987) {
      return _0x510987;
    }
    function _0x34b19c(_0x1a6389) {
      _0x1bd70c++, _0x35a16e["monitorRunDependencies"] && _0x35a16e["monitorRunDependencies"](_0x1bd70c);
    }
    function _0x4c903c(_0x5713fb) {
      _0x1bd70c--;
      _0x35a16e["monitorRunDependencies"] && _0x35a16e["monitorRunDependencies"](_0x1bd70c);
      if (_0x1bd70c == 0) {
        _0x38430c !== null && (clearInterval(_0x38430c), _0x38430c = null);
        if (_0x549493) {
          var _0x5646b8 = _0x549493;
          _0x549493 = null, _0x5646b8();
        }
      }
    }
    _0x35a16e["preloadedImages"] = {}, _0x35a16e["preloadedAudios"] = {};
    function _0x36386f(_0xbfccaa) {
      {
        _0x35a16e["onAbort"] && _0x35a16e["onAbort"](_0xbfccaa);
      }
      _0xbfccaa = "Aborted(" + _0xbfccaa + ")", _0x5c6428(_0xbfccaa), _0x29acd3 = !![], _0x4004b4 = 1, _0xbfccaa += ". Build with -s ASSERTIONS=1 for more info.";
      var _0x52863b = new WebAssembly["RuntimeError"](_0xbfccaa);
      _0x409c94(_0x52863b);
      throw _0x52863b;
    }
    var _0x134bbf = "data:application/octet-stream;base64,";
    function _0x5a699a(_0x3efd4d) {
      return _0x3efd4d["startsWith"](_0x134bbf);
    }
    function _0x5e3df4(_0x4ae5c9) {
      return _0x4ae5c9["startsWith"]("file://");
    }
    var _0x1a2577;
    _0x1a2577 = "build.wasm";
    !_0x5a699a(_0x1a2577) && (_0x1a2577 = _0x53757f(_0x1a2577));
    function _0x458b8e(_0x204a9c) {
      try {
        if (_0x204a9c == _0x1a2577 && _0x34adbd) return new Uint8Array(_0x34adbd);
        if (_0xec5e3e) return _0xec5e3e(_0x204a9c); else throw "both async and sync fetching of the wasm failed";
      } catch (_0x3234ab) {
        _0x36386f(_0x3234ab);
      }
    }
    function _0x56869d() {
      if (!_0x34adbd && (_0x401570 || _0x5bc55d)) {
        if (typeof fetch == "function" && !_0x5e3df4(_0x1a2577)) return fetch(_0x1a2577, {credentials: "same-origin"})["then"](function (_0x455472) {
          if (!_0x455472["ok"]) throw "failed to load wasm binary file at '" + _0x1a2577 + "'";
          return _0x455472["arrayBuffer"]();
        })["catch"](function () {
          return _0x458b8e(_0x1a2577);
        }); else {
          if (_0x1bf4f3) return new Promise(function (_0x28df65, _0x5e7702) {
            _0x1bf4f3(_0x1a2577, function (_0x3d6f8b) {
              _0x28df65(new Uint8Array(_0x3d6f8b));
            }, _0x5e7702);
          });
        }
      }
      return Promise["resolve"]()["then"](function () {
        return _0x458b8e(_0x1a2577);
      });
    }
    function _0x10a79d() {
      var _0x32a02a = {a: _0x35df9f};
      function _0x41ae7b(_0x5cf313, _0x5747d3) {
        var _0x551f5a = _0x5cf313["exports"];
        _0x35a16e["asm"] = _0x551f5a, _0xc926c8 = _0x35a16e["asm"]["Wj"], _0xe2e283(_0xc926c8["buffer"]), _0x3454a9 = _0x35a16e["asm"]["sk"], _0x347e63(_0x35a16e["asm"]["Xj"]), _0x4c903c("wasm-instantiate");
      }
      _0x34b19c("wasm-instantiate");
      function _0x44cd5b(_0x2e2a4a) {
        _0x41ae7b(_0x2e2a4a["instance"]);
      }
      function _0x5ed883(_0x5043c0) {
        return _0x56869d()["then"](function (_0x38f777) {
          return WebAssembly["instantiate"](_0x38f777, _0x32a02a);
        })["then"](function (_0x2ca294) {
          return _0x2ca294;
        })["then"](_0x5043c0, function (_0x1108af) {
          _0x5c6428("failed to asynchronously prepare wasm: " + _0x1108af), _0x36386f(_0x1108af);
        });
      }
      function _0x339ee3() {
        return !_0x34adbd && typeof WebAssembly["instantiateStreaming"] == "function" && !_0x5a699a(_0x1a2577) && !_0x5e3df4(_0x1a2577) && typeof fetch == "function" ? fetch(_0x1a2577, {credentials: "same-origin"})["then"](function (_0x188b5b) {
          var _0x498a22 = WebAssembly["instantiateStreaming"](_0x188b5b, _0x32a02a);
          return _0x498a22["then"](_0x44cd5b, function (_0x5a929e) {
            return _0x5c6428("wasm streaming compile failed: " + _0x5a929e), _0x5c6428("falling back to ArrayBuffer instantiation"), _0x5ed883(_0x44cd5b);
          });
        }) : _0x5ed883(_0x44cd5b);
      }
      if (_0x35a16e["instantiateWasm"]) try {
        var _0x2b072a = _0x35a16e["instantiateWasm"](_0x32a02a, _0x41ae7b);
        return _0x2b072a;
      } catch (_0x160e8a) {
        return _0x5c6428("Module.instantiateWasm callback failed with error: " + _0x160e8a), ![];
      }
      return _0x339ee3()["catch"](_0x409c94), {};
    }
    var _0x282e67, _0x50ae5b, _0x582260 = {5594344: function () {
      return _0x35a16e["webglContextAttributes"]["premultipliedAlpha"];
    }, 5594405: function () {
      return _0x35a16e["webglContextAttributes"]["preserveDrawingBuffer"];
    }, 5594469: function () {
      return _0x35a16e["webglContextAttributes"]["powerPreference"];
    }};
    function _0x4a7794(_0x389304) {
      while (_0x389304["length"] > 0) {
        var _0x5b6828 = _0x389304["shift"]();
        if (typeof _0x5b6828 == "function") {
          _0x5b6828(_0x35a16e);
          continue;
        }
        var _0x2ed1cf = _0x5b6828["func"];
        typeof _0x2ed1cf == "number" ? _0x5b6828["arg"] === undefined ? function () {
          _0x4f0a6f["call"](null, _0x2ed1cf);
        }() : function (_0x50d3f6) {
          _0x279dc0["apply"](null, [_0x2ed1cf, _0x50d3f6]);
        }(_0x5b6828["arg"]) : _0x2ed1cf(_0x5b6828["arg"] === undefined ? null : _0x5b6828["arg"]);
      }
    }
    function _0x1a3abf(_0x17c17b) {
      var _0x31d7be = _0x572773(), _0x8ff1db = _0x17c17b();
      return _0x28068c(_0x31d7be), _0x8ff1db;
    }
    function _0x2be947(_0x5391a1) {
      return _0x5391a1;
    }
    function _0x194ff8(_0x1a70ae) {
      var _0xc3d03e = /\b_Z[\w\d_]+/g;
      return _0x1a70ae["replace"](_0xc3d03e, function (_0x4ed19d) {
        var _0x2144de = _0x2be947(_0x4ed19d);
        return _0x4ed19d === _0x2144de ? _0x4ed19d : _0x2144de + " [" + _0x4ed19d + "]";
      });
    }
    function _0x4a51e5(_0x2cb363, _0x11a91a, _0x5aa976) {
      var _0x12feed = _0x35a16e["dynCall_" + _0x2cb363];
      return _0x5aa976 && _0x5aa976["length"] ? _0x12feed["apply"](null, [_0x11a91a]["concat"](_0x5aa976)) : _0x12feed["call"](null, _0x11a91a);
    }
    function _0x160ac5(_0x21fb83, _0x2c29af, _0x184e3b) {
      return _0x4a51e5(_0x21fb83, _0x2c29af, _0x184e3b);
    }
    function _0x7dca5a(_0x24c2e5) {
      if (_0x24c2e5 instanceof _0xca1263 || _0x24c2e5 == "unwind") return _0x4004b4;
      _0x276164(1, _0x24c2e5);
    }
    function _0x5e5f50() {
      var _0x2ff2d2 = new Error;
      if (!_0x2ff2d2["stack"]) {
        try {
          throw new Error;
        } catch (_0x33db51) {
          _0x2ff2d2 = _0x33db51;
        }
        if (!_0x2ff2d2["stack"]) return "(no stack trace available)";
      }
      return _0x2ff2d2["stack"]["toString"]();
    }
    function _0x30cfaf() {
      var _0x322a61 = _0x5e5f50();
      if (_0x35a16e["extraStackTrace"]) _0x322a61 += "\n" + _0x35a16e["extraStackTrace"]();
      return _0x194ff8(_0x322a61);
    }
    function _0x3f3819(_0x4bfc95) {
      try {
        window["CrazyGames"]["SDK"]["user"]["addScore"](_0x4bfc95);
      } catch (_0x148914) {
        window["UnitySDK"]["logError"]("Error while calling addScore:", _0x148914);
      }
    }
    function _0x1e6224(_0x587ac9, _0x464b7b) {
      try {
        window["CrazyGames"]["SDK"]["analytics"]["trackOrder"](window["unityStringify"](_0x587ac9), JSON["parse"](window["unityStringify"](_0x464b7b)));
      } catch (_0x4c5889) {
        window["UnitySDK"]["logError"]("Error while calling trackOrder:", _0x4c5889);
      }
    }
    function _0x5c5d8a() {
      try {
        window["CrazyGames"]["SDK"]["game"]["clearGameContext"]();
      } catch (_0x8b0ce5) {
        window["UnitySDK"]["logError"]("Error while calling clearGameContext:", _0x8b0ce5);
      }
    }
    function _0xe5d758(_0x384535) {
      const _0x2d1ed5 = document["createElement"]("textarea");
      _0x2d1ed5["value"] = window["unityStringify"](_0x384535), document["body"]["appendChild"](_0x2d1ed5), _0x2d1ed5["select"](), _0x2d1ed5["setSelectionRange"](0, 99999), document["execCommand"]("copy"), document["body"]["removeChild"](_0x2d1ed5);
    }
    function _0x16351c() {
      try {
        window["CrazyGames"]["SDK"]["data"]["clear"]();
      } catch (_0x4c4d17) {
        window["UnitySDK"]["logError"]("Error while calling clear:", _0x4c4d17);
      }
    }
    function _0x4ced5a(_0x1f924c) {
      var _0x14a6da = null;
      try {
        _0x14a6da = window["CrazyGames"]["SDK"]["data"]["getItem"](window["unityStringify"](_0x1f924c));
      } catch (_0x34f243) {
        window["UnitySDK"]["logError"]("Error while calling getItem:", _0x34f243);
      }
      var _0x5da710 = _0x4ab7d9(_0x14a6da + "") + 1, _0x818fe4 = _0x129e40(_0x5da710);
      return _0x3f68d1(_0x14a6da, _0x818fe4, _0x5da710), _0x818fe4;
    }
    function _0x257667(_0x2b1d59) {
      var _0x235828 = null;
      try {
        _0x235828 = window["CrazyGames"]["SDK"]["data"]["getItem"](window["unityStringify"](_0x2b1d59));
      } catch (_0xda9c06) {
        window["UnitySDK"]["logError"]("Error while calling getItem:", _0xda9c06);
      }
      return _0x235828 !== null;
    }
    function _0x1b2ed7(_0x222af6) {
      try {
        window["CrazyGames"]["SDK"]["data"]["removeItem"](window["unityStringify"](_0x222af6));
      } catch (_0x1042b3) {
        window["UnitySDK"]["logError"]("Error while calling removeItem:", _0x1042b3);
      }
    }
    function _0x1bf79c(_0x39d26c, _0x400c8b) {
      try {
        window["CrazyGames"]["SDK"]["data"]["setItem"](window["unityStringify"](_0x39d26c), window["unityStringify"](_0x400c8b));
      } catch (_0x5b8562) {
        window["UnitySDK"]["logError"]("Error while calling setItem:", _0x5b8562);
      }
    }
    function _0x524a23() {
      if (window["GM_URL_DEBUG"] !== undefined) return window["GM_URL_DEBUG"] ? 1 : 0;
      var _0x1570f3 = 0;
      try {
        _0x1570f3 = new URLSearchParams(window["location"]["search"])["get"]("d") === "1" ? 1 : 0;
      } catch (_0xcf66bb) {
        try {
          _0x1570f3 = /[?&]d=1(&|$)/["test"](window["location"]["search"]) ? 1 : 0;
        } catch (_0x311879) {
          _0x1570f3 = 0;
        }
      }
      return window["GM_URL_DEBUG"] = _0x1570f3 === 1, _0x1570f3;
    }
    function _0xeeb921() {
      var _0x1b8a10 = window["wgUnityObjectName"] || "WeeGooAdManager";
      try {
        var _0x5f4b10 = window[preroll["config"]["loaderObjectName"]];
        _0x5f4b10["log"]("WGSDK: Getting WeeGoo InGame Ad");
        var _0x44cd2c = _0x5f4b10["refetchAd"]();
        if (_0x44cd2c === ![]) {
          var _0x5538fc = "unknown";
          try {
            _0x5538fc = (_0x5f4b10["lastOutcome"]() || {})["reason"] || _0x5538fc;
          } catch (_0x54dcbe) {}
          if (_0x524a23()) console["log"]("WGSDK: refetchAd refused: " + _0x5538fc);
          setTimeout(function () {
            _0x3a3ff3(_0x1b8a10, "OnAdFetchFailedMethod");
          }, 0);
        }
      } catch (_0x3906c7) {
        if (_0x524a23()) console["error"]("WGSDK: FetchAd failed: " + _0x3906c7);
        setTimeout(function () {
          _0x3a3ff3(_0x1b8a10, "OnAdFetchFailedMethod");
        }, 0);
      }
    }
    function _0x4769c1(_0x31bb9d) {
      var _0x3eb307 = {adStarted: function () {
        _0x3a3ff3("GMSDKAdvertisement", "JSLibCallback_AdStarted");
      }, adFinished: function () {
        _0x3a3ff3("GMSDKAdvertisement", "JSLibCallback_AdFinished");
      }, adError: function (_0x38017f) {
        _0x3a3ff3("GMSDKAdvertisement", "JSLibCallback_AdError", JSON["stringify"](_0x38017f));
      }}, _0x25444e = {reward: [{image: "https://cdn2.1games.io/file/game/cowboy-safari/cowboy-safari.mp4", url: "https://1games.io/cowboy-safari"}, {image: "https://cdn2.1games.io/file/game/undead-corridor/undead-corridor.mp4", url: "https://1games.io/undead-corridor"}, {image: "https://1games.io/data/file/game/ragdoll-playground/ragdoll-playground.mp4", url: "https://1games.io/ragdoll-playground"}]}, _0x179e05 = window["GMSOFT_GMADS_INFO"];
      (!_0x179e05 || !_0x179e05["reward"] || !_0x179e05["reward"]["length"]) && (console["warn"]("GMRequestAd: window.GMSOFT_GMADS_INFO is missing or empty, using default ads"), _0x179e05 = _0x25444e);
      var _0x5d22ff = _0x179e05["reward"], _0x513537 = _0x5d22ff[Math["floor"](Math["random"]() * _0x5d22ff["length"])];
      try {
        var _0x430f14 = document["createElement"]("div");
        _0x430f14["id"] = "gm-ad-overlay", _0x430f14["style"]["cssText"] = "\n          position: fixed;\n          top: 0;\n          left: 0;\n          width: 100%;\n          height: 100%;\n          background: rgba(0, 0, 0, 0.9);\n          z-index: 9999;\n          display: flex;\n          justify-content: center;\n          align-items: center;\n          flex-direction: column;\n        ";
        var _0x4c78fb = document["createElement"]("div");
        _0x4c78fb["style"]["cssText"] = "\n          position: relative;\n          max-width: 90%;\n          max-height: 80%;\n          background: #000;\n          border-radius: 8px;\n          overflow: hidden;\n        ";
        var _0x44ad6c = document["createElement"]("video");
        _0x44ad6c["src"] = _0x513537["image"], _0x44ad6c["style"]["cssText"] = "\n          width: 100%;\n          height: 100%;\n          display: block;\n        ", _0x44ad6c["autoplay"] = !![], _0x44ad6c["muted"] = !![], _0x44ad6c["preload"] = "auto";
        var _0x38d5d6 = document["createElement"]("button");
        _0x38d5d6["innerHTML"] = "Skip (5)", _0x38d5d6["disabled"] = !![], _0x38d5d6["style"]["cssText"] = "\n          position: absolute;\n          top: 10px;\n          right: 10px;\n          background: rgba(0, 0, 0, 0.8);\n          color: white;\n          border: 1px solid #666;\n          border-radius: 6px;\n          padding: 10px 16px;\n          cursor: pointer;\n          font-size: 16px;\n          font-weight: bold;\n          z-index: 10001;\n          box-shadow: 0 2px 8px rgba(0,0,0,0.3);\n        ", _0x38d5d6["disabled"] = !![], _0x38d5d6["style"]["opacity"] = "0.5";
        var _0x2d558e = document["createElement"]("div");
        _0x2d558e["style"]["cssText"] = "\n          position: absolute;\n          bottom: 0;\n          left: 0;\n          width: 100%;\n          height: 6px;\n          background: rgba(255, 255, 255, 0.3);\n          z-index: 10001;\n        ";
        var _0x3c4842 = document["createElement"]("div");
        _0x3c4842["style"]["cssText"] = "\n          height: 100%;\n          width: 0%;\n          background: linear-gradient(90deg, #ff6b6b, #4ecdc4);\n          transition: width 0.1s ease;\n        ";
        var _0xa105f9 = 5, _0x1cf975 = setInterval(function () {
          _0xa105f9--, _0xa105f9 > 0 ? _0x38d5d6["innerHTML"] = "Skip (" + _0xa105f9 + ")" : (_0x38d5d6["innerHTML"] = "Skip", _0x38d5d6["disabled"] = ![], _0x38d5d6["style"]["opacity"] = "1", _0x38d5d6["style"]["cursor"] = "pointer", clearInterval(_0x1cf975));
        }, 1e3);
        function _0x3107f6() {
          _0x430f14 && _0x430f14["parentNode"] && _0x430f14["parentNode"]["removeChild"](_0x430f14), clearInterval(_0x1cf975), _0x3eb307["adFinished"]();
        }
        function _0x5eb071() {
          window["open"](_0x513537["url"], "_blank");
        }
        function _0x14545c() {
          if (_0x44ad6c["duration"] && _0x44ad6c["currentTime"]) {
            var _0x49cb28 = _0x44ad6c["currentTime"] / _0x44ad6c["duration"] * 100;
            _0x3c4842["style"]["width"] = _0x49cb28 + "%";
          }
        }
        _0x44ad6c["addEventListener"]("loadstart", function () {
          _0x3eb307["adStarted"]();
        }), _0x44ad6c["addEventListener"]("timeupdate", function () {
          _0x14545c();
        }), _0x44ad6c["addEventListener"]("ended", function () {
          _0x3107f6();
        }), _0x44ad6c["addEventListener"]("error", function (_0x27a9e9) {
          var _0x4e4842 = {message: "Video load error", code: _0x27a9e9["target"]["error"] ? _0x27a9e9["target"]["error"]["code"] : "unknown"};
          _0x3eb307["adError"](_0x4e4842), _0x3107f6();
        }), _0x44ad6c["addEventListener"]("click", function () {
          _0x5eb071();
        }), _0x38d5d6["addEventListener"]("click", function () {
          !_0x38d5d6["disabled"] && _0x3107f6();
        }), _0x44ad6c["addEventListener"]("contextmenu", function (_0x5144e5) {
          _0x5144e5["preventDefault"]();
        }), _0x2d558e["appendChild"](_0x3c4842), _0x4c78fb["appendChild"](_0x44ad6c), _0x4c78fb["appendChild"](_0x38d5d6), _0x4c78fb["appendChild"](_0x2d558e), _0x430f14["appendChild"](_0x4c78fb), document["body"]["appendChild"](_0x430f14), _0x44ad6c["play"]()["catch"](function (_0x4f5aae) {
          console["error"]("Video play error:", _0x4f5aae), _0x3eb307["adError"]({message: "Cannot play video", details: _0x4f5aae["message"]}), _0x3107f6();
        });
      } catch (_0x137cba) {
        console["error"]("Ad overlay creation error:", _0x137cba), _0x3eb307["adError"]({message: "Failed to create ad overlay", details: _0x137cba["message"]});
      }
    }
    function _0x1b48df(_0x37660a, _0x5d9204) {
      var _0x33ff82 = _0x43dbce(_0x37660a), _0x7fe096 = _0x43dbce(_0x5d9204);
      if (!window["GMDualSlot"]) {
        _0x3a3ff3(_0x7fe096, "OnGMSDKResult", JSON["stringify"]({id: _0x33ff82, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["deleteProgress"]()["then"](function (_0x39ceb6) {
        _0x3a3ff3(_0x7fe096, "OnGMSDKResult", JSON["stringify"]({id: _0x33ff82, ok: !![], data: JSON["stringify"](_0x39ceb6)}));
      })["catch"](function (_0x49ac33) {
        _0x3a3ff3(_0x7fe096, "OnGMSDKResult", JSON["stringify"]({id: _0x33ff82, ok: ![], error: _0x49ac33["error"] || _0x49ac33["message"] || String(_0x49ac33), code: _0x49ac33["code"] || ""}));
      });
    }
    function _0x24e057() {
      var _0x4c5334 = "desktop";
      try {
        if (window["GMGameSDK"] && typeof window["GMGameSDK"]["getDeviceType"] === "function") _0x4c5334 = window["GMGameSDK"]["getDeviceType"]();
      } catch (_0x33eb7c) {}
      var _0x1a64e4 = _0x129e40(_0x4c5334["length"] + 1);
      return _0x3f68d1(_0x4c5334, _0x1a64e4, _0x4c5334["length"] + 1), _0x1a64e4;
    }
    function _0xd0bd7f(_0x5a0acf, _0x5439f7) {
      var _0x534b95 = _0x43dbce(_0x5a0acf), _0x18bef1 = _0x43dbce(_0x5439f7);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x18bef1, "OnGMSDKResult", JSON["stringify"]({id: _0x534b95, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMGameSDK"]["getMyProfile"]()["then"](function (_0x5d011e) {
        _0x3a3ff3(_0x18bef1, "OnGMSDKResult", JSON["stringify"]({id: _0x534b95, ok: !![], data: JSON["stringify"](_0x5d011e)}));
      })["catch"](function (_0x1310c6) {
        _0x3a3ff3(_0x18bef1, "OnGMSDKResult", JSON["stringify"]({id: _0x534b95, ok: ![], error: _0x1310c6["error"] || _0x1310c6["message"] || String(_0x1310c6), code: _0x1310c6["code"] || ""}));
      });
    }
    function _0x26a49c() {
      if (!window["GMGameSDK"]) {
        var _0x52ccc4 = _0x129e40(1);
        return _0x498282[_0x52ccc4] = 0, _0x52ccc4;
      }
      var _0x39d5a6 = window["GMGameSDK"]["getPlayerId"]() || "", _0x19042b = _0x129e40(_0x39d5a6["length"] + 1);
      return _0x3f68d1(_0x39d5a6, _0x19042b, _0x39d5a6["length"] + 1), _0x19042b;
    }
    function _0xb00657() {
      if (!window["GMGameSDK"]) {
        var _0x462f49 = _0x129e40(1);
        return _0x498282[_0x462f49] = 0, _0x462f49;
      }
      var _0x43b530 = window["GMGameSDK"]["getPreviousIdentity"](), _0x226a6c = _0x43b530 ? JSON["stringify"](_0x43b530) : "", _0x20ae24 = _0x129e40(_0x226a6c["length"] + 1);
      return _0x3f68d1(_0x226a6c, _0x20ae24, _0x226a6c["length"] + 1), _0x20ae24;
    }
    function _0x41e081(_0xdf885e, _0x226356, _0x338ba7, _0xd9043c) {
      var _0x1b1d49 = _0x43dbce(_0xdf885e), _0x36c967 = _0x43dbce(_0x338ba7), _0x1027cd = _0x43dbce(_0xd9043c), _0x420ab4 = {};
      try {
        _0x420ab4 = _0x36c967 ? JSON["parse"](_0x36c967) : {};
      } catch (_0x46143c) {}
      window["GMIframe"] && typeof window["GMIframe"]["replyToParent"] === "function" && window["GMIframe"]["replyToParent"](_0x1b1d49, _0x226356 !== 0, _0x420ab4, _0x1027cd || null);
    }
    function _0x51a7a0() {
      if (!window["GMGameSDK"]) return 0;
      return window["GMGameSDK"]["isSignedIn"]() ? 1 : 0;
    }
    function _0x4b84ff() {
      if (!window["GMGameSDK"]) return 0;
      return window["GMGameSDK"]["isTokenExpired"]() ? 1 : 0;
    }
    function _0x5b06d9(_0x9763fc, _0xbffc76, _0x5aa28f, _0x17ac9d) {
      var _0x27c943 = _0x43dbce(_0x9763fc), _0x14d51e = _0x43dbce(_0x5aa28f), _0x57c771 = _0x43dbce(_0x17ac9d), _0x32e481 = _0x43dbce(_0xbffc76);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x57c771, "OnGMSDKResult", JSON["stringify"]({id: _0x14d51e, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x299138;
      try {
        _0x299138 = _0x32e481 ? JSON["parse"](_0x32e481) : {};
      } catch (_0x56fe40) {
        _0x3a3ff3(_0x57c771, "OnGMSDKResult", JSON["stringify"]({id: _0x14d51e, ok: ![], error: "invalid json: " + _0x56fe40["message"]}));
        return;
      }
      var _0x30c2ed = window["GMGameSDK"]["leaderboard"](_0x27c943);
      _0x30c2ed["getMyScore"](_0x299138)["then"](function (_0x53743a) {
        _0x3a3ff3(_0x57c771, "OnGMSDKResult", JSON["stringify"]({id: _0x14d51e, ok: !![], data: JSON["stringify"](_0x53743a)}));
      })["catch"](function (_0x55508e) {
        _0x3a3ff3(_0x57c771, "OnGMSDKResult", JSON["stringify"]({id: _0x14d51e, ok: ![], error: _0x55508e["error"] || _0x55508e["message"] || String(_0x55508e), code: _0x55508e["code"] || ""}));
      });
    }
    function _0x5431af(_0x240c8e, _0x251874, _0xd3176d, _0x4b241e) {
      var _0x33949f = _0x43dbce(_0x240c8e), _0x4b0506 = _0x43dbce(_0xd3176d), _0x5eee61 = _0x43dbce(_0x4b241e), _0x21132b = _0x43dbce(_0x251874);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x5eee61, "OnGMSDKResult", JSON["stringify"]({id: _0x4b0506, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x596157;
      try {
        _0x596157 = _0x21132b ? JSON["parse"](_0x21132b) : {};
      } catch (_0x1ad02e) {
        _0x3a3ff3(_0x5eee61, "OnGMSDKResult", JSON["stringify"]({id: _0x4b0506, ok: ![], error: "invalid json: " + _0x1ad02e["message"]}));
        return;
      }
      var _0x37f0a1 = window["GMGameSDK"]["leaderboard"](_0x33949f);
      _0x37f0a1["getTopScores"](_0x596157)["then"](function (_0x1fb0cf) {
        _0x3a3ff3(_0x5eee61, "OnGMSDKResult", JSON["stringify"]({id: _0x4b0506, ok: !![], data: JSON["stringify"](_0x1fb0cf)}));
      })["catch"](function (_0x17ba2c) {
        _0x3a3ff3(_0x5eee61, "OnGMSDKResult", JSON["stringify"]({id: _0x4b0506, ok: ![], error: _0x17ba2c["error"] || _0x17ba2c["message"] || String(_0x17ba2c), code: _0x17ba2c["code"] || ""}));
      });
    }
    function _0x352cf6(_0x417d4d, _0x13effe, _0x40cc0b, _0x14f503, _0x5cc2fa) {
      var _0x25057e = _0x43dbce(_0x417d4d), _0x1f63de = _0x43dbce(_0x14f503), _0x1cafb8 = _0x43dbce(_0x5cc2fa), _0x21545d = _0x43dbce(_0x40cc0b);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x1cafb8, "OnGMSDKResult", JSON["stringify"]({id: _0x1f63de, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x965b90;
      try {
        _0x965b90 = _0x21545d ? JSON["parse"](_0x21545d) : {};
      } catch (_0x243222) {
        _0x3a3ff3(_0x1cafb8, "OnGMSDKResult", JSON["stringify"]({id: _0x1f63de, ok: ![], error: "invalid json: " + _0x243222["message"]}));
        return;
      }
      var _0x1e96b9 = window["GMGameSDK"]["leaderboard"](_0x25057e);
      _0x1e96b9["submitScore"](_0x13effe, _0x965b90)["then"](function (_0x1d633a) {
        _0x3a3ff3(_0x1cafb8, "OnGMSDKResult", JSON["stringify"]({id: _0x1f63de, ok: !![], data: JSON["stringify"](_0x1d633a)}));
      })["catch"](function (_0x1fe881) {
        _0x3a3ff3(_0x1cafb8, "OnGMSDKResult", JSON["stringify"]({id: _0x1f63de, ok: ![], error: _0x1fe881["error"] || _0x1fe881["message"] || String(_0x1fe881), code: _0x1fe881["code"] || ""}));
      });
    }
    function _0x4dbfa8(_0x1e91a6, _0x142987) {
      var _0x53125f = _0x43dbce(_0x1e91a6), _0x383722 = _0x43dbce(_0x142987);
      if (!window["GMDualSlot"]) {
        _0x3a3ff3(_0x383722, "OnGMSDKResult", JSON["stringify"]({id: _0x53125f, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["loadProgress"]()["then"](function (_0x19b977) {
        _0x3a3ff3(_0x383722, "OnGMSDKResult", JSON["stringify"]({id: _0x53125f, ok: !![], data: JSON["stringify"](_0x19b977)}));
      })["catch"](function (_0x4d7e5c) {
        _0x3a3ff3(_0x383722, "OnGMSDKResult", JSON["stringify"]({id: _0x53125f, ok: ![], error: _0x4d7e5c["error"] || _0x4d7e5c["message"] || String(_0x4d7e5c), code: _0x4d7e5c["code"] || ""}));
      });
    }
    function _0x55db5c(_0x170808) {
      var _0x1b8a3f = _0x43dbce(_0x170808);
      try {
        localStorage["removeItem"](_0x1b8a3f);
      } catch (_0x10f9d4) {}
    }
    function _0x163aa6(_0x338088) {
      var _0x6d451a = _0x43dbce(_0x338088);
      try {
        var _0x2584dd = localStorage["getItem"](_0x6d451a) || "";
      } catch (_0xf14018) {
        _0x2584dd = "";
      }
      var _0x3869ec = _0x129e40(_0x2584dd["length"] + 1);
      return _0x3f68d1(_0x2584dd, _0x3869ec, _0x2584dd["length"] + 1), _0x3869ec;
    }
    function _0x4e3052(_0x3e9a90, _0x16cca3) {
      var _0xa7d4ab = _0x43dbce(_0x3e9a90), _0x15fe0b = _0x43dbce(_0x16cca3);
      try {
        localStorage["setItem"](_0xa7d4ab, _0x15fe0b);
      } catch (_0x1a3403) {}
    }
    function _0x275d6a(_0x240728, _0x35fb75) {
      var _0x27ea18 = _0x43dbce(_0x240728), _0x25ec63 = _0x43dbce(_0x35fb75);
      if (!window["GMDualSlot"]) {
        _0x3a3ff3(_0x25ec63, "OnGMSDKResult", JSON["stringify"]({id: _0x27ea18, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["onLogout"]()["then"](function (_0x5a01ce) {
        _0x3a3ff3(_0x25ec63, "OnGMSDKResult", JSON["stringify"]({id: _0x27ea18, ok: !![], data: JSON["stringify"](_0x5a01ce)}));
      })["catch"](function (_0x2dcf96) {
        _0x3a3ff3(_0x25ec63, "OnGMSDKResult", JSON["stringify"]({id: _0x27ea18, ok: ![], error: _0x2dcf96["error"] || _0x2dcf96["message"] || String(_0x2dcf96), code: _0x2dcf96["code"] || ""}));
      });
    }
    function _0x45ceb4(_0x1cb36f, _0x10abde) {
      var _0x3a4427 = _0x43dbce(_0x1cb36f), _0xb9deb9 = _0x43dbce(_0x10abde);
      if (!window["GMDualSlot"]) {
        _0x3a3ff3(_0xb9deb9, "OnGMSDKResult", JSON["stringify"]({id: _0x3a4427, ok: ![], error: "SDK not loaded"}));
        return;
      }
      window["GMDualSlot"]["onAppStart"]()["then"](function (_0x4471ab) {
        _0x3a3ff3(_0xb9deb9, "OnGMSDKResult", JSON["stringify"]({id: _0x3a4427, ok: !![], data: _0x4471ab == null ? "" : JSON["stringify"](_0x4471ab)}));
      })["catch"](function (_0x24839a) {
        _0x3a3ff3(_0xb9deb9, "OnGMSDKResult", JSON["stringify"]({id: _0x3a4427, ok: ![], error: _0x24839a["error"] || _0x24839a["message"] || String(_0x24839a), code: _0x24839a["code"] || ""}));
      });
    }
    function _0x5f17bd(_0x4439be, _0x32cd03, _0x56d0ec) {
      var _0x30332a = _0x43dbce(_0x4439be), _0x3b793b = _0x43dbce(_0x32cd03), _0x4bdea6 = _0x43dbce(_0x56d0ec);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x4bdea6, "OnGMSDKResult", JSON["stringify"]({id: _0x3b793b, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0xe98722 = _0x30332a ? JSON["parse"](_0x30332a) : {};
      window["GMGameSDK"]["refreshSession"](_0xe98722)["then"](function (_0x4f4c04) {
        _0x3a3ff3(_0x4bdea6, "OnGMSDKResult", JSON["stringify"]({id: _0x3b793b, ok: !![], data: JSON["stringify"](_0x4f4c04)}));
      })["catch"](function (_0x243a5d) {
        _0x3a3ff3(_0x4bdea6, "OnGMSDKResult", JSON["stringify"]({id: _0x3b793b, ok: ![], error: _0x243a5d["error"] || _0x243a5d["message"] || String(_0x243a5d), code: _0x243a5d["code"] || ""}));
      });
    }
    function _0x4804b2(_0x31a3ee, _0x56e3fd, _0x5d9f19) {
      var _0x3d845f = _0x43dbce(_0x56e3fd), _0x385dff = _0x43dbce(_0x5d9f19);
      if (!window["GMDualSlot"]) {
        _0x3a3ff3(_0x385dff, "OnGMSDKResult", JSON["stringify"]({id: _0x3d845f, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x4d5cae = _0x43dbce(_0x31a3ee), _0xcaf00;
      try {
        _0xcaf00 = _0x4d5cae ? JSON["parse"](_0x4d5cae) : {};
      } catch (_0x4c17bc) {
        _0x3a3ff3(_0x385dff, "OnGMSDKResult", JSON["stringify"]({id: _0x3d845f, ok: ![], error: "invalid json: " + _0x4c17bc["message"]}));
        return;
      }
      window["GMDualSlot"]["saveProgress"](_0xcaf00)["then"](function (_0x24ddc5) {
        _0x3a3ff3(_0x385dff, "OnGMSDKResult", JSON["stringify"]({id: _0x3d845f, ok: !![], data: JSON["stringify"](_0x24ddc5)}));
      })["catch"](function (_0x163ca4) {
        _0x3a3ff3(_0x385dff, "OnGMSDKResult", JSON["stringify"]({id: _0x3d845f, ok: ![], error: _0x163ca4["error"] || _0x163ca4["message"] || String(_0x163ca4), code: _0x163ca4["code"] || ""}));
      });
    }
    function _0x3eaf32(_0x368769) {
      var _0x1ba4fe = _0x43dbce(_0x368769), _0x2a9ebd = window["GMGameSDK"];
      if (_0x2a9ebd && _0x1ba4fe) {
        _0x2a9ebd["_playerToken"] = _0x1ba4fe;
        try {
          localStorage["setItem"]("gm_player_token", _0x1ba4fe);
        } catch (_0x5d260a) {}
      }
    }
    function _0x2ab51d(_0x457b56, _0x3a0de3, _0x1108ed) {
      var _0xb148d4 = _0x43dbce(_0x457b56), _0x33076d = _0x43dbce(_0x3a0de3), _0x3f01bf = _0x43dbce(_0x1108ed);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0x3f01bf, "OnGMSDKResult", JSON["stringify"]({id: _0x33076d, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x58e23a = _0xb148d4 ? JSON["parse"](_0xb148d4) : {};
      window["GMGameSDK"]["signInAnonymously"](_0x58e23a)["then"](function (_0x30041e) {
        _0x3a3ff3(_0x3f01bf, "OnGMSDKResult", JSON["stringify"]({id: _0x33076d, ok: !![], data: JSON["stringify"](_0x30041e)}));
      })["catch"](function (_0x52571b) {
        _0x3a3ff3(_0x3f01bf, "OnGMSDKResult", JSON["stringify"]({id: _0x33076d, ok: ![], error: _0x52571b["error"] || _0x52571b["message"] || String(_0x52571b), code: _0x52571b["code"] || ""}));
      });
    }
    function _0x40b00a(_0x41506a, _0x132313, _0x266c03) {
      var _0x14c087 = _0x43dbce(_0x132313), _0xd5717b = _0x43dbce(_0x266c03);
      if (!window["GMGameSDK"]) {
        _0x3a3ff3(_0xd5717b, "OnGMSDKResult", JSON["stringify"]({id: _0x14c087, ok: ![], error: "SDK not loaded"}));
        return;
      }
      var _0x4c97cf = _0x43dbce(_0x41506a), _0x26a9bf;
      try {
        _0x26a9bf = _0x4c97cf ? JSON["parse"](_0x4c97cf) : {};
      } catch (_0xf070df) {
        _0x3a3ff3(_0xd5717b, "OnGMSDKResult", JSON["stringify"]({id: _0x14c087, ok: ![], error: "invalid json: " + _0xf070df["message"]}));
        return;
      }
      window["GMGameSDK"]["updateMyProfile"](_0x26a9bf)["then"](function (_0x327294) {
        _0x3a3ff3(_0xd5717b, "OnGMSDKResult", JSON["stringify"]({id: _0x14c087, ok: !![], data: JSON["stringify"](_0x327294)}));
      })["catch"](function (_0x21e8cf) {
        _0x3a3ff3(_0xd5717b, "OnGMSDKResult", JSON["stringify"]({id: _0x14c087, ok: ![], error: _0x21e8cf["error"] || _0x21e8cf["message"] || String(_0x21e8cf), code: _0x21e8cf["code"] || ""}));
      });
    }
    function _0x199623() {
      var _0xa74f33 = window["GMSoftCrazyUser"] || (window["GMSoftCrazyUser"] = {});
      if (!_0xa74f33["promise"]) _0xa74f33["promise"] = window["CrazyGames"]["SDK"]["user"]["getUser"](); else _0x524a23() && console["log"]("[GMSoft] GM_CrazyGetUser: reusing the page's getUser result");
      var _0xed84b9 = _0xa74f33["promise"];
      _0xed84b9["then"](function (_0x3eea8e) {
        _0x3a3ff3("GmSoft", "OnCrazyUser", _0x3eea8e ? JSON["stringify"](_0x3eea8e) : "null");
      })["catch"](function (_0x2170f7) {
        if (_0xa74f33["promise"] === _0xed84b9) _0xa74f33["promise"] = null;
        console["error"]("[GMSoft] CrazyGames getUser failed", _0x2170f7), _0x3a3ff3("GmSoft", "OnCrazyUser", "null");
      });
    }
    function _0x29befa() {
      var _0xb10986 = window["adblock"];
      return _0xb10986 === 1 || _0xb10986 === 2 ? _0xb10986 : 0;
    }
    function _0x2287b5() {
      var _0x35cbab = ((window["GMSOFT_ADS_INFO"] || {})["gd_game_key"] || window["GMSOFT_GD_KEY"] || "") + "", _0x2bdcbb = _0x4ab7d9(_0x35cbab) + 1, _0x2374a6 = _0x129e40(_0x2bdcbb);
      return _0x3f68d1(_0x35cbab, _0x2374a6, _0x2bdcbb), _0x2374a6;
    }
    function _0x3f4d64() {
      var _0x18ef97 = (window["GMSOFT_SDKTYPE"] || "gm") + "", _0x5f351c = _0x4ab7d9(_0x18ef97) + 1, _0x5941ae = _0x129e40(_0x5f351c);
      return _0x3f68d1(_0x18ef97, _0x5941ae, _0x5f351c), _0x5941ae;
    }
    function _0xc645f4() {
      var _0x4a4879 = (window["GMSOFT_SIGNED"] || "") + "", _0x12f9f5 = _0x4ab7d9(_0x4a4879) + 1, _0x4bb674 = _0x129e40(_0x12f9f5);
      return _0x3f68d1(_0x4a4879, _0x4bb674, _0x12f9f5), _0x4bb674;
    }
    function _0x3d1795() {
      let _0x59a427 = document["location"]["hostname"];
      _0x3a3ff3("GmSoft", "SetUnityHostName", _0x59a427), _0x3a3ff3("GmSoft", "SetSDKType", window["GMSOFT_SDKTYPE"]);
    }
    function _0x53e2ec() {
      if (_0x524a23()) console["log"]("GM_SDK_StartGame");
      try {
        gmStartGame(function () {
          _0x3a3ff3("GmSoft", "SetGameInfoParam", JSON["stringify"](window["GMSOFT_GAME_INFO"] || {}));
        });
      } catch (_0x476064) {
        console["error"]("Error JS 12", _0x476064);
      }
      try {
        gmStartAds(function () {
          _0x3a3ff3("GmSoft", "SetAdParam", JSON["stringify"](window["GMSOFT_ADS_INFO"] || {}));
        });
      } catch (_0x3f7fd1) {
        console["error"]("Error JS 20", _0x3f7fd1);
      }
    }
    function _0x12f422(_0x3ac422) {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Sending game event"), window[preroll["config"]["loaderObjectName"]]["GameEvent"](_0x3ac422);
      } catch (_0x7b7789) {
        if (_0x524a23()) console["error"]("No WeeGooAFG implementation found!");
      }
    }
    function _0x2fa7fd() {
      try {
        window["CrazyGames"]["SDK"]["game"]["gameplayStart"]();
      } catch (_0x427343) {
        window["UnitySDK"]["logError"]("Error while calling gameplayStart:", _0x427343);
      }
    }
    function _0x19b742() {
      try {
        window["CrazyGames"]["SDK"]["game"]["gameplayStop"]();
      } catch (_0x1e162a) {
        window["UnitySDK"]["logError"]("Error while calling gameplayStop:", _0x1e162a);
      }
    }
    function _0x464398() {
      var _0x10a6b7 = window["CrazyGames"]["SDK"]["environment"], _0x24cc6d = _0x4ab7d9(_0x10a6b7) + 1, _0x4c5557 = _0x129e40(_0x24cc6d);
      return _0x3f68d1(_0x10a6b7, _0x4c5557, _0x24cc6d), _0x4c5557;
    }
    function _0x3333be() {
      var _0xb9f916 = JSON["stringify"](window["CrazyGames"]["SDK"]["game"]["settings"]), _0xe632bb = _0x4ab7d9(_0xb9f916) + 1, _0x36debd = _0x129e40(_0xe632bb);
      return _0x3f68d1(_0xb9f916, _0x36debd, _0xe632bb), _0x36debd;
    }
    function _0x476f54(_0xf48a3b) {
      var _0x481896 = new URLSearchParams(window["location"]["search"]), _0x178ce7 = _0x481896["get"](window["unityStringify"](_0xf48a3b));
      _0x178ce7 === null && (_0x178ce7 = "");
      var _0x1d3c2e = _0x4ab7d9(_0x178ce7) + 1, _0x32cb1c = _0x129e40(_0x1d3c2e);
      return _0x3f68d1(_0x178ce7, _0x32cb1c, _0x1d3c2e), _0x32cb1c;
    }
    function _0x32e59b() {
      var _0x59d6fe = window["CrazyGames"]["SDK"]["game"]["inviteParams"], _0x55d922 = JSON["stringify"](null);
      if (_0x59d6fe !== null) {
        var _0x182149 = Object["keys"](_0x59d6fe)["map"](function (_0x1cc694) {
          return {key: _0x1cc694, value: _0x59d6fe[_0x1cc694]};
        });
        _0x55d922 = JSON["stringify"]({entries: _0x182149});
      }
      var _0x1ba199 = _0x4ab7d9(_0x55d922) + 1, _0x589683 = _0x129e40(_0x1ba199);
      return _0x3f68d1(_0x55d922, _0x589683, _0x1ba199), _0x589683;
    }
    function _0x472901(_0xf12ae3, _0x1ecf5a) {
      performance["memory"] ? (_0x54892c[_0xf12ae3 >> 3] = performance["memory"]["totalJSHeapSize"], _0x54892c[_0x1ecf5a >> 3] = performance["memory"]["usedJSHeapSize"]) : (_0x54892c[_0xf12ae3 >> 3] = NaN, _0x54892c[_0x1ecf5a >> 3] = NaN);
    }
    function _0x21f5a6() {
      var _0x1e08d8 = JSON["stringify"](window["CrazyGames"]["SDK"]["user"]["systemInfo"]), _0x3de612 = _0x4ab7d9(_0x1e08d8) + 1, _0x450f7f = _0x129e40(_0x3de612);
      return _0x3f68d1(_0x1e08d8, _0x450f7f, _0x3de612), _0x450f7f;
    }
    function _0x5b7d23() {
      window["CrazyGames"]["SDK"]["user"]["getUser"]()["then"](function (_0x1af122) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetUser", JSON["stringify"]({userJson: JSON["stringify"](_0x1af122)}));
      })["catch"](function (_0x1d27f5) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetUser", JSON["stringify"]({errorJson: JSON["stringify"](_0x1d27f5)}));
      });
    }
    function _0x26c715() {
      window["CrazyGames"]["SDK"]["user"]["getUserToken"]()["then"](function (_0x4c6c43) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetUserToken", JSON["stringify"]({token: _0x4c6c43}));
      })["catch"](function (_0x5acc59) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetUserToken", JSON["stringify"]({errorJson: JSON["stringify"](_0x5acc59)}));
      });
    }
    function _0x37c9b5() {
      window["CrazyGames"]["SDK"]["user"]["getXsollaUserToken"]()["then"](function (_0x41e7e1) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetXsollaUserToken", JSON["stringify"]({token: _0x41e7e1}));
      })["catch"](function (_0x56b043) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_GetXsollaUserToken", JSON["stringify"]({errorJson: JSON["stringify"](_0x56b043)}));
      });
    }
    function _0x354912() {}
    function _0xdc20e9() {
      var _0x32661c = window["GM_H5_REWARD"];
      if (typeof afg === "undefined" || !afg["ready"]) {
        if (_0x524a23()) console["log"]("[H5 Ads] preload: AFG is not ready");
        _0x3a3ff3("H5Adverisement", "PreloadRewardedVideoCallback", 0);
        return;
      }
      if (_0x32661c["requested"]) {
        if (_0x524a23()) console["log"]("[H5 Ads] preload: a reward placement is still pending");
        return;
      }
      _0x32661c["requested"] = !![], _0x32661c["showFn"] = null, _0x32661c["showCalled"] = ![], _0x32661c["adShown"] = ![], _0x32661c["resolved"] = ![];
      if (_0x524a23()) console["log"]("[H5 Ads] preload: requesting reward placement");
      afg["adBreak"]({type: "reward", name: "reward ads", beforeReward: function (_0x480393) {
        window["GM_H5_REWARD"]["showFn"] = _0x480393;
        if (_0x524a23()) console["log"]("[H5 Ads] before reward: ad prepared");
        _0x3a3ff3("H5Adverisement", "PreloadRewardedVideoCallback", 1);
      }, beforeAd: function () {
        window["GM_H5_REWARD"]["adShown"] = !![];
        if (_0x524a23()) console["log"]("[H5 Ads] before ad: reward ad starts");
        _0x3a3ff3("H5Adverisement", "PauseGameCallback");
      }, adViewed: function () {
        var _0x1ae33a = window["GM_H5_REWARD"];
        _0x1ae33a["showFn"] = null, _0x1ae33a["adShown"] = !![], _0x1ae33a["resolved"] = !![];
        if (_0x524a23()) console["log"]("[H5 Ads] ad viewed");
        _0x3a3ff3("H5Adverisement", "RewardedVideoSuccessCallback");
      }, adDismissed: function () {
        var _0x18c5d6 = window["GM_H5_REWARD"];
        _0x18c5d6["showFn"] = null, _0x18c5d6["resolved"] = !![];
        if (_0x524a23()) console["log"]("[H5 Ads] ad dismissed");
        _0x3a3ff3("H5Adverisement", "RewardedVideoFailureCallback");
      }, adBreakDone: function (_0x4a7516) {
        var _0x36b4ae = window["GM_H5_REWARD"], _0x4099fc = _0x4a7516 && _0x4a7516["breakStatus"] ? _0x4a7516["breakStatus"] : "unknown", _0x3bbcc3 = _0x36b4ae["adShown"], _0x471bea = _0x36b4ae["showCalled"], _0x85e4a5 = _0x36b4ae["resolved"];
        _0x36b4ae["requested"] = ![], _0x36b4ae["showFn"] = null, _0x36b4ae["showCalled"] = ![], _0x36b4ae["adShown"] = ![], _0x36b4ae["resolved"] = ![];
        if (_0x524a23()) console["log"]("[H5 Ads] reward break done: " + _0x4099fc);
        _0x3a3ff3("H5Adverisement", "PreloadRewardedVideoCallback", 0);
        if (_0x3bbcc3) _0x3a3ff3("H5Adverisement", "ResumeGameCallback"); else {
          if (_0x471bea && !_0x85e4a5) {
            if (_0x524a23()) console["log"]("[H5 Ads] reward break done without an ad");
            _0x3a3ff3("H5Adverisement", "RewardedVideoFailureCallback");
          }
        }
      }});
    }
    function _0x5321e3() {
      if (typeof afg === "undefined" || !afg["ready"]) {
        if (_0x524a23()) console["log"]("[H5 Ads] no interstitial ads: AFG is not ready");
        _0x3a3ff3("H5Adverisement", "ResumeGameCallback");
        return;
      }
      afg["adBreak"]({type: "next", name: "next", beforeAd: function () {
        if (afg["onBeforeAd"]) afg["onBeforeAd"]();
        if (_0x524a23()) console["log"]("[H5 Ads] Before ad");
        _0x3a3ff3("H5Adverisement", "PauseGameCallback");
      }, adBreakDone: function () {
        if (afg["onAfterAd"]) afg["onAfterAd"]();
        if (_0x524a23()) console["log"]("[H5 Ads] Ad break done");
        _0x3a3ff3("H5Adverisement", "ResumeGameCallback");
      }});
    }
    function _0x17fd7f() {
      var _0x2b3192 = window["GM_H5_REWARD"];
      if (!_0x2b3192 || !_0x2b3192["showFn"]) {
        if (_0x524a23()) console["log"]("[H5 Ads] show reward: no ad is prepared");
        _0x3a3ff3("H5Adverisement", "PreloadRewardedVideoCallback", 0), _0x3a3ff3("H5Adverisement", "RewardedVideoFailureCallback");
        return;
      }
      var _0x5e9087 = _0x2b3192["showFn"];
      _0x2b3192["showFn"] = null, _0x2b3192["showCalled"] = !![], _0x5e9087();
    }
    function _0x118e24() {
      try {
        window["CrazyGames"]["SDK"]["game"]["happytime"]();
      } catch (_0x48bf84) {
        window["UnitySDK"]["logError"]("Error while calling happytime:", _0x48bf84);
      }
    }
    function _0x4e4967() {
      try {
        window["CrazyGames"]["SDK"]["game"]["hideInviteButton"]();
      } catch (_0x146c2b) {
        window["UnitySDK"]["logError"]("Error while calling hideInviteButton:", _0x146c2b);
      }
    }
    function _0x1eee2b(_0x545636) {
      typeof _0x43dbce !== "undefined" ? window["unityStringify"] = _0x43dbce : window["unityStringify"] = _0x4a6b29;
      window["UnitySDK"] = {version: window["unityStringify"](_0x545636), enableDebug: window["location"]["href"]["includes"]("sdk_debug=true"), pointerLockElement: undefined, unlockPointer: function () {
        this["pointerLockElement"] = document["pointerLockElement"] || null, this["pointerLockElement"] && document["exitPointerLock"] && (document["exitPointerLock"](), this["enableDebug"] && this["log"]("Pointer lock released from", this["pointerLockElement"]));
      }, lockPointer: function () {
        this["pointerLockElement"] && this["pointerLockElement"]["requestPointerLock"] && (this["pointerLockElement"]["requestPointerLock"](), this["enableDebug"] && this["log"]("Pointer lock requested on", this["pointerLockElement"]));
      }, logError: function () {
        var _0x55a117 = Array["prototype"]["slice"]["call"](arguments);
        _0x55a117["unshift"]("[JsLib]"), console["error"]["apply"](console, _0x55a117);
      }, log: function () {
        var _0x1588ab = Array["prototype"]["slice"]["call"](arguments);
        _0x1588ab["unshift"]("[JsLib]"), console["log"]["apply"](console, _0x1588ab);
      }, joinRoomListener: function (_0x45ba36) {
        var _0xf71016 = Object["keys"](_0x45ba36)["map"](function (_0xaa8015) {
          return {key: _0xaa8015, value: _0x45ba36[_0xaa8015]};
        }), _0x2967b3 = JSON["stringify"]({entries: _0xf71016});
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_JoinRoomListener", _0x2967b3);
      }};
      var _0x3e4adf = {wrapper: {engine: "unity", sdkVersion: window["unityStringify"](_0x545636)}}, _0x50c779 = document["createElement"]("script");
      _0x50c779["src"] = "https://sdk.crazygames.com/crazygames-sdk-v3.js", document["head"]["appendChild"](_0x50c779), _0x50c779["addEventListener"]("load", function () {
        window["CrazyGames"]["SDK"]["init"](_0x3e4adf)["then"](function () {
          _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_Init"), window["CrazyGames"]["SDK"]["ad"]["hasAdblock"]()["then"](function (_0x5346b8) {
            _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdblockDetectionResult", _0x5346b8 ? 1 : 0);
          })["catch"](function (_0x31d407) {
            window["UnitySDK"]["logError"]("Error while checking adblock:", _0x31d407), _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdblockDetectionResult", 0);
          }), window["CrazyGames"]["SDK"]["game"]["addSettingsChangeListener"](function (_0x52b912) {
            _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_SettingsChangeListener", JSON["stringify"](_0x52b912));
          }), window["CrazyGames"]["SDK"]["ad"]["addAdblockPopupListener"](function (_0x20937f) {
            _0x20937f === "open" && window["UnitySDK"]["unlockPointer"]();
          });
        });
      });
    }
    function _0x3b85d6() {
      return window["CrazyGames"]["SDK"]["user"]["isUserAccountAvailable"];
    }
    var _0x36c6ea = null, _0xf5da85 = 0;
    function _0x45bad1() {
      return _0x36c6ea && _0x36c6ea["activated"] || _0xf5da85 != 0;
    }
    var _0x423f29 = 1, _0x7b608b = {x: 0, y: 0, z: 0};
    function _0x54ed36() {
      _0x7b608b = {x: _0x36c6ea["x"] * _0x423f29, y: _0x36c6ea["y"] * _0x423f29, z: _0x36c6ea["z"] * _0x423f29};
      if (_0xf5da85 != 0) _0x100ebd(_0xf5da85, _0x7b608b["x"], _0x7b608b["y"], _0x7b608b["z"]);
    }
    var _0x8630c0 = 0, _0x29e0d4 = 0, _0xdd97be = 0, _0x3977e1 = 0, _0x487de4 = 0;
    function _0x27d710(_0x13f388, _0x5a1d26) {
      var _0x356293 = {x: _0x13f388["x"] - _0x5a1d26["x"], y: _0x13f388["y"] - _0x5a1d26["y"], z: _0x13f388["z"] - _0x5a1d26["z"]}, _0x4c3d35 = _0x356293["x"] * _0x356293["x"] + _0x356293["y"] * _0x356293["y"] + _0x356293["z"] * _0x356293["z"], _0x2ab85e = {x: _0x13f388["x"] + _0x5a1d26["x"], y: _0x13f388["y"] + _0x5a1d26["y"], z: _0x13f388["z"] + _0x5a1d26["z"]}, _0x37bf3f = _0x2ab85e["x"] * _0x2ab85e["x"] + _0x2ab85e["y"] * _0x2ab85e["y"] + _0x2ab85e["z"] * _0x2ab85e["z"];
      return _0x4c3d35 <= _0x37bf3f ? _0x356293 : _0x2ab85e;
    }
    function _0x197ac6(_0x3cca83) {
      var _0x41ac9c = {x: _0x3cca83["accelerationIncludingGravity"]["x"] * _0x423f29, y: _0x3cca83["accelerationIncludingGravity"]["y"] * _0x423f29, z: _0x3cca83["accelerationIncludingGravity"]["z"] * _0x423f29};
      if (_0xf5da85 != 0) _0x100ebd(_0xf5da85, _0x41ac9c["x"], _0x41ac9c["y"], _0x41ac9c["z"]);
      var _0x588884 = {x: _0x3cca83["acceleration"]["x"] * _0x423f29, y: _0x3cca83["acceleration"]["y"] * _0x423f29, z: _0x3cca83["acceleration"]["z"] * _0x423f29};
      if (_0xdd97be != 0) _0x100ebd(_0xdd97be, _0x588884["x"], _0x588884["y"], _0x588884["z"]);
      if (_0x3977e1 != 0) {
        var _0x11d58e = _0x27d710(_0x41ac9c, _0x588884);
        _0x100ebd(_0x3977e1, _0x11d58e["x"], _0x11d58e["y"], _0x11d58e["z"]);
      }
      if (_0x487de4 != 0) {
        var _0x58a4d3 = Math["PI"] / 180;
        _0x100ebd(_0x487de4, _0x3cca83["rotationRate"]["alpha"] * _0x58a4d3, _0x3cca83["rotationRate"]["beta"] * _0x58a4d3, _0x3cca83["rotationRate"]["gamma"] * _0x58a4d3);
      }
    }
    var _0x5f406d = 0;
    function _0xad0566(_0x18f178) {
      _0x18f178 & 1 && (typeof DeviceOrientationEvent["requestPermission"] === "function" && DeviceOrientationEvent["requestPermission"]()["then"](function (_0x41fcee) {
        _0x41fcee === "granted" ? _0x5f406d &= ~1 : _0x5e4986("DeviceOrientationEvent permission not granted");
      })["catch"](function (_0xcb31a) {
        _0x5e4986(_0xcb31a), _0x5f406d |= 1;
      })), _0x18f178 & 2 && (typeof DeviceMotionEvent["requestPermission"] === "function" && DeviceMotionEvent["requestPermission"]()["then"](function (_0x5e1a07) {
        _0x5e1a07 === "granted" ? _0x5f406d &= ~2 : _0x5e4986("DeviceMotionEvent permission not granted");
      })["catch"](function (_0x12fdab) {
        _0x5e4986(_0x12fdab), _0x5f406d |= 2;
      }));
    }
    function _0x4acd8b() {
      _0xf5da85 == 0 && _0xdd97be == 0 && _0x3977e1 == 0 && _0x487de4 == 0 && (_0xad0566(2), window["addEventListener"]("devicemotion", _0x197ac6));
    }
    function _0x6bd535() {
      var _0x31a2dc = 9.80665;
      _0x423f29 = /(iPhone|iPad|Macintosh)/i["test"](navigator["userAgent"]) ? 1 / _0x31a2dc : -1 / _0x31a2dc;
    }
    function _0xfb2b3b(_0x546f86, _0x589d39) {
      _0x6bd535();
      if (typeof Accelerometer === "undefined") {
        _0x4acd8b();
        if (_0x546f86 != 0) _0xf5da85 = _0x546f86;
        return;
      }
      if (_0x546f86 != 0) _0xf5da85 = _0x546f86;
      function _0x57ed56(_0x2af8fc) {
        _0x36c6ea = new Accelerometer({frequency: _0x2af8fc, referenceFrame: "device"}), _0x36c6ea["addEventListener"]("reading", _0x54ed36), _0x36c6ea["addEventListener"]("error", function (_0x370938) {
          _0x5e4986(_0x370938["error"] ? _0x370938["error"] : _0x370938);
        }), _0x36c6ea["start"](), _0x29e0d4 = _0x2af8fc;
      }
      if (_0x36c6ea) _0x29e0d4 != _0x589d39 && (_0x36c6ea["stop"](), _0x36c6ea["removeEventListener"]("reading", _0x54ed36), _0x57ed56(_0x589d39)); else _0x8630c0 != 0 ? _0x8630c0 = _0x589d39 : (_0x8630c0 = _0x589d39, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x57bd28) {
        _0x57bd28["state"] === "granted" ? _0x57ed56(_0x8630c0) : _0x5e4986("No permission to use Accelerometer."), _0x8630c0 = 0;
      }));
    }
    function _0x2cf9ee() {
      _0xf5da85 == 0 && _0xdd97be == 0 && _0x3977e1 == 0 && _0x487de4 == 0 && window["removeEventListener"]("devicemotion", _0x3d55ca);
    }
    function _0x21e98a() {
      if (_0x36c6ea) (typeof GravitySensor !== "undefined" || _0x3977e1 == 0) && (_0x36c6ea["stop"](), _0x36c6ea["removeEventListener"]("reading", _0x54ed36), _0x36c6ea = null), _0xf5da85 = 0, _0x29e0d4 = 0; else _0xf5da85 != 0 && (_0xf5da85 = 0, _0x2cf9ee());
    }
    var _0x173f21 = 0;
    function _0x1ddb1f(_0x39ca72) {
      if (!_0x173f21) try {
        (function () {
          _0x4f0a6f["call"](null, _0x39ca72);
        }());
      } catch (_0x2e3b9d) {
        _0x173f21 = 1, console["error"]("Uncaught exception from main loop:"), console["error"](_0x2e3b9d), console["error"]("Halting program.");
        if (_0x35a16e["errorHandler"]) _0x35a16e["errorHandler"](_0x2e3b9d);
        throw _0x2e3b9d;
      }
    }
    function _0x291d14(_0x435785, _0x1afb60) {
      var _0x11ed0d = "";
      for (var _0x35c3ba = 0; _0x35c3ba < _0x1afb60; _0x35c3ba++) _0x11ed0d += String["fromCharCode"](_0x498282[_0x435785 + _0x35c3ba]);
      _0x35a16e["canvas"]["style"]["cursor"] = "url(data:image/cur;base64," + btoa(_0x11ed0d) + "),default";
    }
    function _0x107256(_0x2dc507) {
      _0x35a16e["canvas"]["style"]["cursor"] = _0x2dc507 ? "default" : "none";
    }
    function _0x33a2d0(_0x11c1e6) {
      if (typeof window["CSS"] !== "undefined" && typeof window["CSS"]["escape"] !== "undefined") return window["CSS"]["escape"](_0x11c1e6);
      return _0x11c1e6["replace"](/(#|\.|\+|\[|\]|\(|\)|\{|\})/g, "\\$1");
    }
    function _0x588f9b() {
      var _0x23756b = _0x35a16e["canvas"] ? _0x35a16e["canvas"]["id"] : "unity-canvas";
      return "#" + _0x33a2d0(_0x23756b);
    }
    function _0x1dd080(_0x1574e1, _0x53579b, _0x1899db, _0xc788ae) {
      var _0x2c477a = document["querySelector"](_0x588f9b()), _0x369621 = _0x2c477a && _0x2c477a["getBoundingClientRect"]();
      _0x2d383d[_0x1899db >> 2] = _0x1574e1 - (_0x369621 ? _0x369621["left"] : 0), _0x2d383d[_0xc788ae >> 2] = _0x53579b - (_0x369621 ? _0x369621["top"] : 0);
    }
    function _0x3aee52(_0x4585e5) {
      var _0x33b18c = _0x4ab7d9(_0x4585e5) + 1, _0x81b48f = _0x129e40(_0x33b18c);
      return _0x3f68d1(_0x4585e5, _0x81b48f, _0x33b18c), _0x81b48f;
    }
    function _0x4343a6() {
      var _0x41f1c2 = _0x588f9b();
      return _0x4343a6["selector"] != _0x41f1c2 && (_0xd0ad(_0x4343a6["ptr"]), _0x4343a6["ptr"] = _0x3aee52(_0x41f1c2), _0x4343a6["selector"] = _0x41f1c2), _0x4343a6["ptr"];
    }
    function _0x3e9fab(_0x5e3dda) {
      var _0x26dc58 = _0x43dbce(_0x5e3dda);
      try {
        eval(_0x26dc58);
      } catch (_0x1efc2c) {
        console["error"](_0x1efc2c);
      }
    }
    function _0x3b7dee(_0x3f9768) {
      var _0x385d9d = _0x43dbce(_0x3f9768);
      window["open"](_0x385d9d, "_blank", "");
    }
    function _0x708afb() {}
    function _0x978fbb() {
      _0x7a5984["queuePersist"](_0x35a16e["__unityIdbfsMount"]["mount"]), !window["warnedAboutManualFilesystemSyncGettingDeprecated"] && (window["warnedAboutManualFilesystemSyncGettingDeprecated"] = !![], !_0x35a16e["autoSyncPersistentDataPath"] && console["warn"]("Manual synchronization of Unity Application.persistentDataPath via JS_FileSystem_Sync() is deprecated and will be later removed in a future Unity version. The persistent data directory will be automatically synchronized instead on file modification. Pass config.autoSyncPersistentDataPath = true; to configuration in createUnityInstance() to opt in to the new behavior."));
    }
    var _0x3000ba = null;
    function _0x33941b() {
      return typeof GravitySensor !== "undefined" ? _0x3000ba && _0x3000ba["activated"] : _0x3977e1 != 0;
    }
    function _0x4c896c() {
      if (_0x3977e1 != 0) _0x100ebd(_0x3977e1, _0x3000ba["x"] * _0x423f29, _0x3000ba["y"] * _0x423f29, _0x3000ba["z"] * _0x423f29);
    }
    var _0x58b045 = 0, _0x2b706b = null;
    function _0x49dbf4() {
      var _0x491c6f = {x: _0x2b706b["x"] * _0x423f29, y: _0x2b706b["y"] * _0x423f29, z: _0x2b706b["z"] * _0x423f29};
      if (_0xdd97be != 0) _0x100ebd(_0xdd97be, _0x491c6f["x"], _0x491c6f["y"], _0x491c6f["z"]);
      if (_0x3977e1 != 0 && typeof GravitySensor === "undefined") {
        var _0x4b8c9c = _0x27d710(_0x7b608b, _0x491c6f);
        _0x100ebd(_0x3977e1, _0x4b8c9c["x"], _0x4b8c9c["y"], _0x4b8c9c["z"]);
      }
    }
    var _0x920be3 = 0, _0x5b5f2f = 0;
    function _0x55bc99(_0x3a2603, _0x3a88e9) {
      _0x6bd535();
      if (typeof LinearAccelerationSensor === "undefined") {
        _0x4acd8b();
        if (_0x3a2603 != 0) _0xdd97be = _0x3a2603;
        return;
      }
      if (_0x3a2603 != 0) _0xdd97be = _0x3a2603;
      function _0x3820b5(_0x5193a0) {
        _0x2b706b = new LinearAccelerationSensor({frequency: _0x5193a0, referenceFrame: "device"}), _0x2b706b["addEventListener"]("reading", _0x49dbf4), _0x2b706b["addEventListener"]("error", function (_0x4946d7) {
          _0x5e4986(_0x4946d7["error"] ? _0x4946d7["error"] : _0x4946d7);
        }), _0x2b706b["start"](), _0x5b5f2f = _0x5193a0;
      }
      if (_0x2b706b) _0x5b5f2f != _0x3a88e9 && (_0x2b706b["stop"](), _0x2b706b["removeEventListener"]("reading", _0x49dbf4), _0x3820b5(_0x3a88e9)); else _0x920be3 != 0 ? _0x920be3 = _0x3a88e9 : (_0x920be3 = _0x3a88e9, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x28c3f8) {
        _0x28c3f8["state"] === "granted" ? _0x3820b5(_0x920be3) : _0x5e4986("No permission to use LinearAccelerationSensor."), _0x920be3 = 0;
      }));
    }
    function _0x5e1492(_0x161eab, _0x4ff553) {
      if (typeof GravitySensor === "undefined") {
        _0xfb2b3b(0, Math["max"](_0x4ff553, _0x29e0d4)), _0x55bc99(0, Math["max"](_0x4ff553, _0x5b5f2f)), _0x3977e1 = _0x161eab;
        return;
      }
      _0x6bd535(), _0x3977e1 = _0x161eab;
      function _0x538e7d(_0x56626e) {
        _0x3000ba = new GravitySensor({frequency: _0x56626e, referenceFrame: "device"}), _0x3000ba["addEventListener"]("reading", _0x4c896c), _0x3000ba["addEventListener"]("error", function (_0x1ed2ab) {
          _0x5e4986(_0x1ed2ab["error"] ? _0x1ed2ab["error"] : _0x1ed2ab);
        }), _0x3000ba["start"]();
      }
      if (_0x3000ba) _0x3000ba["stop"](), _0x3000ba["removeEventListener"]("reading", _0x4c896c), _0x538e7d(_0x4ff553); else _0x58b045 != 0 ? _0x58b045 = _0x4ff553 : (_0x58b045 = _0x4ff553, navigator["permissions"]["query"]({name: "accelerometer"})["then"](function (_0x320266) {
        _0x320266["state"] === "granted" ? _0x538e7d(_0x58b045) : _0x5e4986("No permission to use GravitySensor."), _0x58b045 = 0;
      }));
    }
    function _0x427b68() {
      if (_0x2b706b) (typeof GravitySensor !== "undefined" || _0x3977e1 == 0) && (_0x2b706b["stop"](), _0x2b706b["removeEventListener"]("reading", _0x49dbf4), _0x2b706b = null), _0xdd97be = 0, _0x5b5f2f = 0; else _0xdd97be != 0 && (_0xdd97be = 0, _0x2cf9ee());
    }
    function _0x546d0f() {
      _0x3977e1 = 0;
      if (typeof GravitySensor === "undefined") {
        if (_0xf5da85 == 0) _0x21e98a();
        if (_0xdd97be == 0) _0x427b68();
        return;
      }
      _0x3000ba && (_0x3000ba["stop"](), _0x3000ba["removeEventListener"]("reading", _0x4c896c), _0x3000ba = null);
    }
    function _0x331690(_0x325a8a) {
      try {
        (function () {
          _0x4f0a6f["call"](null, _0x325a8a);
        }());
      } catch (_0x106864) {
        console["warn"](_0x106864);
      }
    }
    var _0x5b816d = null;
    function _0x4f9fca() {
      return _0x5b816d && _0x5b816d["activated"] || _0x487de4 != 0;
    }
    function _0x3d0531() {
      if (_0x487de4 != 0) _0x100ebd(_0x487de4, _0x5b816d["x"], _0x5b816d["y"], _0x5b816d["z"]);
    }
    var _0x53636a = 0;
    function _0x12036b(_0x538363, _0x1faebe) {
      if (typeof Gyroscope === "undefined") {
        _0x4acd8b(), _0x487de4 = _0x538363;
        return;
      }
      _0x487de4 = _0x538363;
      function _0x1a1c90(_0x19c15e) {
        _0x5b816d = new Gyroscope({frequency: _0x19c15e, referenceFrame: "device"}), _0x5b816d["addEventListener"]("reading", _0x3d0531), _0x5b816d["addEventListener"]("error", function (_0x29a8a1) {
          _0x5e4986(_0x29a8a1["error"] ? _0x29a8a1["error"] : _0x29a8a1);
        }), _0x5b816d["start"]();
      }
      if (_0x5b816d) _0x5b816d["stop"](), _0x5b816d["removeEventListener"]("reading", _0x3d0531), _0x1a1c90(_0x1faebe); else _0x53636a != 0 ? _0x53636a = _0x1faebe : (_0x53636a = _0x1faebe, navigator["permissions"]["query"]({name: "gyroscope"})["then"](function (_0x63a4ed) {
        _0x63a4ed["state"] === "granted" ? _0x1a1c90(_0x53636a) : _0x5e4986("No permission to use Gyroscope."), _0x53636a = 0;
      }));
    }
    function _0xc12775() {
      if (_0x5b816d) _0x5b816d["stop"](), _0x5b816d["removeEventListener"]("reading", _0x3d0531), _0x5b816d = null, _0x487de4 = 0; else _0x487de4 != 0 && (_0x487de4 = 0, _0x2cf9ee());
    }
    function _0x5eaca3() {
      const _0xb7b26c = function (_0x1c3cf0) {
        if (_0x1c3cf0["target"]["localName"] !== "canvas") _0x3fa0b3();
      };
      document["addEventListener"]("contextmenu", _0xb7b26c), _0x35a16e["deinitializers"]["push"](function () {
        document["removeEventListener"]("contextmenu", _0xb7b26c);
      });
    }
    function _0x74d6de() {
      return _0x2b706b && _0x2b706b["activated"] || _0xdd97be != 0;
    }
    function _0x436806(_0x91e4f0, _0x296dcb) {
      var _0x133d6a = _0x43dbce(_0x91e4f0);
      if (typeof dump == "function") dump(_0x133d6a);
      switch (_0x296dcb) {
        case 0:
        case 1:
        case 4:
          console["error"](_0x133d6a);
          return;
        case 2:
          console["warn"](_0x133d6a);
          return;
        case 3:
        case 5:
          console["log"](_0x133d6a);
          return;
        default:
          console["error"]("Unknown console message type!"), console["error"](_0x133d6a);
      }
    }
    function _0x347626(_0x3d0d1a, _0x19d4df) {
      var _0x2c164a = _0x30cfaf();
      if (_0x3d0d1a) _0x3f68d1(_0x2c164a, _0x3d0d1a, _0x19d4df);
      return _0x4ab7d9(_0x2c164a);
    }
    var _0x537897 = null, _0x479d74 = null, _0x243fa3 = null, _0x4e9f6b = ![];
    function _0x17634d() {
      return _0x4e9f6b;
    }
    function _0x24c8aa() {
      var _0x225dd3 = 0, _0x4295da = 1;
      if (!_0x243fa3) return _0x4295da;
      return _0x225dd3;
    }
    function _0xa99ba3(_0x5f4d4d, _0xbd7ad2) {
      var _0x2a2071 = _0x243fa3 && _0x243fa3["input"] ? _0x243fa3["input"]["value"] : _0x479d74 ? _0x479d74 : "";
      if (_0x5f4d4d) _0x3f68d1(_0x2a2071, _0x5f4d4d, _0xbd7ad2);
      return _0x4ab7d9(_0x2a2071);
    }
    function _0x48166d(_0x385ad5, _0x122a5f) {
      if (!_0x243fa3) {
        _0x1c0c62[_0x385ad5 >> 2] = 0, _0x1c0c62[_0x122a5f >> 2] = 0;
        return;
      }
      _0x1c0c62[_0x385ad5 >> 2] = _0x243fa3["input"]["selectionStart"], _0x1c0c62[_0x122a5f >> 2] = _0x243fa3["input"]["selectionEnd"] - _0x243fa3["input"]["selectionStart"];
    }
    function _0x393f1d(_0x5e22fc) {
      if (_0x537897) return;
      _0x4e9f6b = !![];
      function _0x1bacfc() {
        _0x243fa3 && _0x243fa3["input"] && (_0x479d74 = _0x243fa3["input"]["value"], _0x243fa3["input"] = null, _0x243fa3["parentNode"] && _0x243fa3["parentNode"] && _0x243fa3["parentNode"]["removeChild"](_0x243fa3)), _0x243fa3 = null, _0x537897 = null, setTimeout(function () {
          _0x4e9f6b = ![];
        }, 100);
      }
      if (_0x5e22fc) {
        var _0x3ca6aa = 200;
        _0x537897 = setTimeout(_0x1bacfc, _0x3ca6aa);
      } else _0x1bacfc();
    }
    function _0x3ecffc(_0x3c61fd) {
      if (!_0x243fa3) return;
      _0x243fa3["input"]["maxLength"] = _0x3c61fd;
    }
    function _0x51e780(_0x245f2c) {
      if (!_0x243fa3) return;
      _0x245f2c = _0x43dbce(_0x245f2c), _0x243fa3["input"]["value"] = _0x245f2c;
    }
    function _0x1a28f5(_0x240ca6, _0x30f6b8) {
      if (!_0x243fa3) return;
      _0x243fa3["input"]["type"] === "number" ? (_0x243fa3["input"]["type"] = "text", _0x243fa3["input"]["setSelectionRange"](_0x240ca6, _0x240ca6 + _0x30f6b8), _0x243fa3["input"]["type"] = "number") : _0x243fa3["input"]["setSelectionRange"](_0x240ca6, _0x240ca6 + _0x30f6b8);
    }
    function _0x4c6168(_0x59d0ef, _0x5b1e51, _0x4c809d, _0x2b1e69, _0x29ed3a, _0x140ef7, _0x29bf33, _0x3c4efe) {
      _0x537897 && (clearTimeout(_0x537897), _0x537897 = null);
      _0x59d0ef = _0x43dbce(_0x59d0ef), _0x479d74 = _0x59d0ef, _0x29bf33 = _0x43dbce(_0x29bf33);
      var _0x2abf74 = document["body"], _0x401981 = !!_0x243fa3, _0x33d8f9, _0x2065f1 = 2, _0x127634 = 3, _0x4f8ed3 = 4, _0x4d4855 = 5, _0x21ad7f = 7;
      if (!_0x29ed3a) switch (_0x5b1e51) {
        case _0x21ad7f:
          _0x33d8f9 = "email";
          break;
        case _0x127634:
          _0x33d8f9 = "url";
          break;
        case _0x2065f1:
        case _0x4f8ed3:
        case _0x4d4855:
          _0x33d8f9 = "number";
          break;
        default:
          _0x33d8f9 = "text";
          break;
      } else _0x33d8f9 = "password";
      if (_0x401981) {
        if (_0x243fa3["multiline"] != _0x2b1e69) {
          _0x393f1d(![]);
          return;
        }
      }
      var _0x9b32df = _0x243fa3 || document["createElement"]("div");
      !_0x401981 && (_0x9b32df["style"] = "width:100%; position:fixed; bottom:0px; margin:0px; padding:0px; left:0px; border: 1px solid #000; border-radius: 5px; background-color:#fff; font-size:14pt;", _0x2abf74["appendChild"](_0x9b32df), _0x243fa3 = _0x9b32df);
      var _0x3400cb = _0x401981 ? _0x243fa3["input"] : document["createElement"](_0x2b1e69 ? "textarea" : "input");
      _0x243fa3["multiline"] = _0x2b1e69, _0x243fa3["secure"] = _0x29ed3a, _0x243fa3["keyboardType"] = _0x5b1e51, _0x243fa3["inputType"] = _0x33d8f9, _0x3400cb["type"] = _0x33d8f9, _0x3400cb["style"] = "width:calc(100% - 85px); " + (_0x2b1e69 ? "height:100px;" : "") + "vertical-align:top; border-radius: 5px; outline:none; cursor:default; resize:none; border:0px; padding:10px 0px 10px 10px;", _0x3400cb["spellcheck"] = _0x4c809d ? !![] : ![], _0x3400cb["maxLength"] = _0x3c4efe > 0 ? _0x3c4efe : 524288, _0x3400cb["value"] = _0x59d0ef, _0x3400cb["placeholder"] = _0x29bf33;
      !_0x401981 && (_0x9b32df["appendChild"](_0x3400cb), _0x9b32df["input"] = _0x3400cb);
      if (!_0x401981) {
        var _0x326c05 = document["createElement"]("button");
        _0x326c05["innerText"] = "OK", _0x326c05["style"] = "border:0; position:absolute; left:calc(100% - 75px); top:0px; width:75px; height:100%; margin:0; padding:0; border-radius: 5px; background-color:#fff", _0x326c05["addEventListener"]("touchend", function () {
          _0x393f1d(!![]);
        }), _0x9b32df["appendChild"](_0x326c05), _0x9b32df["okButton"] = _0x326c05, _0x3400cb["addEventListener"]("keyup", function (_0x741ce8) {
          if (_0x3400cb["parentNode"]["multiline"]) return;
          (_0x741ce8["code"] == "Enter" || _0x741ce8["which"] == 13 || _0x741ce8["keyCode"] == 13) && _0x393f1d(!![]);
        }), _0x3400cb["addEventListener"]("blur", function (_0x517cbe) {
          _0x393f1d(!![]), _0x517cbe["stopPropagation"](), _0x517cbe["preventDefault"]();
        }), _0x3400cb["select"](), _0x3400cb["focus"]();
      } else _0x3400cb["select"]();
    }
    var _0x256ee2 = null, _0xbb2863 = 0;
    function _0x1e9aa9() {
      return _0x256ee2 && _0x256ee2["activated"] || _0xbb2863 != 0;
    }
    function _0x4b6940() {
      if (_0xbb2863 != 0) _0x37a9aa(_0xbb2863, _0x256ee2["quaternion"][0], _0x256ee2["quaternion"][1], _0x256ee2["quaternion"][2], _0x256ee2["quaternion"][3]);
    }
    var _0x4797b8 = 0;
    function _0x3d55ca(_0x4039b9) {
      if (_0xbb2863) {
        var _0x463cd1 = Math["PI"] / 180, _0x11196d = _0x4039b9["beta"] * _0x463cd1, _0x146ed0 = _0x4039b9["gamma"] * _0x463cd1, _0x52df39 = _0x4039b9["alpha"] * _0x463cd1, _0x6fe28e = Math["cos"](_0x11196d / 2), _0xe2ee0c = Math["sin"](_0x11196d / 2), _0x3afe82 = Math["cos"](_0x146ed0 / 2), _0x278586 = Math["sin"](_0x146ed0 / 2), _0x153eee = Math["cos"](_0x52df39 / 2), _0x56c54c = Math["sin"](_0x52df39 / 2), _0x368537 = _0xe2ee0c * _0x3afe82 * _0x153eee - _0x6fe28e * _0x278586 * _0x56c54c, _0x30746f = _0x6fe28e * _0x278586 * _0x153eee + _0xe2ee0c * _0x3afe82 * _0x56c54c, _0x1876b0 = _0x6fe28e * _0x3afe82 * _0x56c54c + _0xe2ee0c * _0x278586 * _0x153eee, _0x47bba0 = _0x6fe28e * _0x3afe82 * _0x153eee - _0xe2ee0c * _0x278586 * _0x56c54c;
        _0x37a9aa(_0xbb2863, _0x368537, _0x30746f, _0x1876b0, _0x47bba0);
      }
    }
    function _0x2f6636(_0x20228b, _0x2eed54) {
      if (typeof RelativeOrientationSensor === "undefined") {
        _0xbb2863 == 0 && (_0xbb2863 = _0x20228b, _0xad0566(1), window["addEventListener"]("deviceorientation", _0x3d55ca));
        return;
      }
      _0xbb2863 = _0x20228b;
      function _0x2152a9(_0xaf098a) {
        _0x256ee2 = new RelativeOrientationSensor({frequency: _0xaf098a, referenceFrame: "device"}), _0x256ee2["addEventListener"]("reading", _0x4b6940), _0x256ee2["addEventListener"]("error", function (_0x5986fa) {
          _0x5e4986(_0x5986fa["error"] ? _0x5986fa["error"] : _0x5986fa);
        }), _0x256ee2["start"]();
      }
      if (_0x256ee2) _0x256ee2["stop"](), _0x256ee2["removeEventListener"]("reading", _0x4b6940), _0x2152a9(_0x2eed54); else _0x4797b8 != 0 ? _0x4797b8 = _0x2eed54 : (_0x4797b8 = _0x2eed54, Promise["all"]([navigator["permissions"]["query"]({name: "accelerometer"}), navigator["permissions"]["query"]({name: "gyroscope"})])["then"](function (_0x4b205d) {
        _0x4b205d["every"](function (_0x27b1b3) {
          return _0x27b1b3["state"] === "granted";
        }) ? _0x2152a9(_0x4797b8) : _0x5e4986("No permissions to use RelativeOrientationSensor."), _0x4797b8 = 0;
      }));
    }
    function _0x59b317() {
      if (_0x256ee2) _0x256ee2["stop"](), _0x256ee2["removeEventListener"]("reading", _0x4b6940), _0x256ee2 = null; else _0xbb2863 != 0 && window["removeEventListener"]("deviceorientation", _0x3d55ca);
      _0xbb2863 = 0;
    }
    function _0x556fdf() {
      if (_0x5f406d == 0) return;
      _0xad0566(_0x5f406d);
    }
    function _0x2883eb() {
      _0x35a16e["QuitCleanup"]();
    }
    var _0x46658a = 0;
    function _0x36a782() {
      if (_0x46658a) _0x5ea464(_0x46658a, window["innerWidth"], window["innerHeight"], screen["orientation"] ? screen["orientation"]["angle"] : window["orientation"]);
    }
    function _0x4104fe() {
      _0x46658a = 0, window["removeEventListener"]("resize", _0x36a782), screen["orientation"] && screen["orientation"]["removeEventListener"]("change", _0x36a782);
    }
    function _0x594bd6(_0x4b32b7) {
      !_0x46658a && (screen["orientation"] && screen["orientation"]["addEventListener"]("change", _0x36a782), window["addEventListener"]("resize", _0x36a782), _0x46658a = _0x4b32b7, setTimeout(_0x36a782, 0));
    }
    var _0x68e436 = -1, _0x3b0331 = -1, _0x29785e = -1;
    function _0x484913(_0x2fbd65) {
      if (!screen["orientation"] || !screen["orientation"]["lock"]) return;
      function _0x393e98() {
        _0x3b0331 = _0x68e436;
        var _0x1f80f7 = ["any", 0, "landscape", "portrait", "portrait-primary", "portrait-secondary", "landscape-primary", "landscape-secondary"], _0xad6cfb = _0x1f80f7[_0x3b0331];
        screen["orientation"]["lock"](_0xad6cfb)["then"](function () {
          _0x68e436 != _0x3b0331 ? _0x29785e = setTimeout(_0x393e98, 0) : _0x29785e = -1;
        })["catch"](function (_0x4cdbf9) {
          _0x5e4986(_0x4cdbf9), _0x29785e = -1;
        });
      }
      _0x68e436 = _0x2fbd65, _0x29785e == -1 && _0x2fbd65 != _0x3b0331 && (_0x29785e = setTimeout(_0x393e98, 0));
    }
    var _0x5da873 = {audioInstanceIdCounter: 0, audioInstances: {}, audioContext: null, audioWebEnabled: 0, audioCache: [], pendingAudioSources: {}, FAKEMOD_SAMPLERATE: 44100, audioContextSuspendedTime: 0, audioContextResumeOffset: 0, contextIsRunning: ![], soundsPendingContextResume: []};
    function _0x270269(_0x3fb25d) {
      _0x3fb25d["estimatePlaybackPosition"] = function () {
        var _0x253db7 = (_0x5da873["audioContext"]["currentTime"] - _0x3fb25d["playbackStartTime"]) * _0x3fb25d["playbackRate"]["value"];
        return _0x3fb25d["loop"] && _0x253db7 >= _0x3fb25d["loopStart"] && (_0x253db7 = (_0x253db7 - _0x3fb25d["loopStart"]) % (_0x3fb25d["loopEnd"] - _0x3fb25d["loopStart"]) + _0x3fb25d["loopStart"]), _0x253db7;
      }, _0x3fb25d["setPitch"] = function (_0x58ab7f) {
        var _0x51472f = _0x3fb25d["estimatePlaybackPosition"]();
        _0x51472f >= 0 && (_0x3fb25d["playbackStartTime"] = _0x5da873["audioContext"]["currentTime"] - _0x51472f / _0x58ab7f);
        if (_0x3fb25d["playbackRate"]["value"] !== _0x58ab7f) _0x3fb25d["playbackRate"]["value"] = _0x58ab7f;
      };
    }
    function _0x5bb7ab(_0x1e5df9, _0x1fff41) {
      var _0x45b491 = {buffer: _0x1e5df9, error: _0x1fff41};
      return _0x45b491["release"] = function () {}, _0x45b491["getLength"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get length of sound which is not loaded yet."), 0;
        return this["buffer"]["length"];
      }, _0x45b491["getData"] = function (_0x30260e, _0xb9712a) {
        if (!this["buffer"]) return console["log"]("Trying to get data of sound which is not loaded."), 0;
        var _0x2a1390 = _0x30260e >> 2, _0x306010 = _0x619eff["subarray"](_0x2a1390, _0x2a1390 + (_0xb9712a >> 2)), _0x39b7d3 = Math["floor"]((_0xb9712a >> 2) / this["buffer"]["numberOfChannels"]), _0x17b98f = Math["min"](this["buffer"]["length"], _0x39b7d3);
        for (var _0x10d131 = 0; _0x10d131 < this["buffer"]["numberOfChannels"]; _0x10d131++) {
          var _0x57ae70 = this["buffer"]["getChannelData"](_0x10d131)["subarray"](0, _0x17b98f);
          _0x306010["set"](_0x57ae70, _0x10d131 * _0x17b98f);
        }
        return _0x17b98f * this["buffer"]["numberOfChannels"] * 4;
      }, _0x45b491["getNumberOfChannels"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get metadata of sound which is not loaded."), 0;
        return this["buffer"]["numberOfChannels"];
      }, _0x45b491["getFrequency"] = function () {
        if (!this["buffer"]) return console["log"]("Trying to get metadata of sound which is not loaded."), 0;
        return this["buffer"]["sampleRate"];
      }, _0x45b491["createSourceNode"] = function () {
        !this["buffer"] && console["log"]("Trying to play sound which is not loaded.");
        var _0x1f4822 = _0x5da873["audioContext"]["createBufferSource"]();
        return _0x1f4822["buffer"] = this["buffer"], _0x270269(_0x1f4822), _0x1f4822;
      }, _0x45b491;
    }
    function _0x54c706(_0x5568cc, _0xb4b6f5) {
      var _0x283b5a = {callback: _0x5568cc, userData: _0xb4b6f5, source: null, gain: _0x5da873["audioContext"]["createGain"](), panner: _0x5da873["audioContext"]["createPanner"](), spatialBlendDryGain: _0x5da873["audioContext"]["createGain"](), spatialBlendWetGain: _0x5da873["audioContext"]["createGain"](), spatialBlendLevel: 0, loop: ![], loopStart: 0, loopEnd: 0, pitch: 1};
      return _0x283b5a["panner"]["rolloffFactor"] = 0, _0x283b5a["release"] = function () {
        this["disconnectSource"](), this["gain"]["disconnect"](), this["panner"]["disconnect"]();
      }, _0x283b5a["playSoundClip"] = function (_0x442c30, _0x4632e4, _0x2821a6) {
        try {
          var _0x10fb6e = this;
          this["source"] = _0x442c30["createSourceNode"](), this["configurePanningNodes"](), this["setSpatialBlendLevel"](this["spatialBlendLevel"]), this["source"]["onended"] = function () {
            _0x10fb6e["source"]["isStopped"] = !![], _0x10fb6e["disconnectSource"](), _0x10fb6e["callback"] && _0x160ac5("vi", _0x10fb6e["callback"], [_0x10fb6e["userData"]]);
          }, this["source"]["loop"] = this["loop"], this["source"]["loopStart"] = this["loopStart"], this["source"]["loopEnd"] = this["loopEnd"], this["source"]["start"](_0x4632e4, _0x2821a6), this["source"]["playbackStartTime"] = _0x4632e4 - _0x2821a6 / this["source"]["playbackRate"]["value"], this["source"]["setPitch"](this["pitch"]);
        } catch (_0x184ae8) {
          console["error"]("Channel.playSoundClip error. Exception: " + _0x184ae8);
        }
      }, _0x283b5a["stop"] = function (_0x1e1b60) {
        if (!this["source"]) return;
        try {
          _0x283b5a["source"]["stop"](_0x5da873["audioContext"]["currentTime"] + _0x1e1b60);
        } catch (_0x336c13) {}
        _0x1e1b60 == 0 && this["disconnectSource"]();
      }, _0x283b5a["isPaused"] = function () {
        if (!this["source"]) return !![];
        if (this["source"]["isPausedMockNode"]) return !![];
        if (this["source"]["mediaElement"]) return this["source"]["mediaElement"]["paused"] || this["source"]["pauseRequested"];
        return ![];
      }, _0x283b5a["pause"] = function () {
        if (!this["source"] || this["source"]["isPausedMockNode"]) return;
        if (this["source"]["mediaElement"]) {
          this["source"]["_pauseMediaElement"]();
          return;
        }
        var _0x148eb9 = {isPausedMockNode: !![], buffer: this["source"]["buffer"], loop: this["source"]["loop"], loopStart: this["source"]["loopStart"], loopEnd: this["source"]["loopEnd"], playbackRate: this["source"]["playbackRate"]["value"], scheduledStopTime: undefined, playbackPausedAtPosition: this["source"]["estimatePlaybackPosition"](), setPitch: function (_0x1e4e1f) {
          this["playbackRate"] = _0x1e4e1f;
        }, stop: function (_0x46ea5e) {
          this["scheduledStopTime"] = _0x46ea5e;
        }};
        this["stop"](0), this["disconnectSource"](), this["source"] = _0x148eb9;
      }, _0x283b5a["resume"] = function (_0x21916d = 0) {
        if (this["source"] && this["source"]["mediaElement"]) {
          this["source"]["start"](undefined, this["source"]["currentTime"]);
          return;
        }
        if (!this["source"] || !this["source"]["isPausedMockNode"]) return;
        var _0x3fe0cf = this["source"], _0x59e085 = _0x5da873["audioContext"]["currentTime"];
        if (_0x3fe0cf["playbackPausedAtPosition"] < 0) _0x59e085 -= _0x3fe0cf["playbackPausedAtPosition"];
        var _0x417dc3 = _0x5bb7ab(_0x3fe0cf["buffer"], ![]);
        this["playSoundClip"](_0x417dc3, _0x59e085, Math["max"](0, _0x3fe0cf["playbackPausedAtPosition"]) + _0x21916d), this["source"]["loop"] = _0x3fe0cf["loop"], this["source"]["loopStart"] = _0x3fe0cf["loopStart"], this["source"]["loopEnd"] = _0x3fe0cf["loopEnd"], this["source"]["setPitch"](_0x3fe0cf["playbackRate"]);
        if (typeof _0x3fe0cf["scheduledStopTime"] !== "undefined") {
          var _0x4e560d = Math["max"](_0x3fe0cf["scheduledStopTime"] - _0x5da873["audioContext"]["currentTime"], 0);
          this["stop"](_0x4e560d);
        }
      }, _0x283b5a["setLoop"] = function (_0x36fd28) {
        this["loop"] = _0x36fd28;
        if (!this["source"] || this["source"]["loop"] == _0x36fd28) return;
        this["source"]["loop"] = _0x36fd28;
      }, _0x283b5a["setLoopPoints"] = function (_0xc4fb46, _0xdd84ea) {
        this["loopStart"] = _0xc4fb46, this["loopEnd"] = _0xdd84ea;
        if (!this["source"]) return;
        this["source"]["loopStart"] !== _0xc4fb46 && (this["source"]["loopStart"] = _0xc4fb46), this["source"]["loopEnd"] !== _0xdd84ea && (this["source"]["loopEnd"] = _0xdd84ea);
      }, _0x283b5a["set3D"] = function (_0x3e4042) {
        this["spatialBlendLevel"] != _0x3e4042 && this["setSpatialBlendLevel"](_0x3e4042);
      }, _0x283b5a["setPitch"] = function (_0x2b8463) {
        this["pitch"] = _0x2b8463;
        if (!this["source"]) return;
        this["source"]["setPitch"](_0x2b8463);
      }, _0x283b5a["setVolume"] = function (_0x1a3e88) {
        if (this["gain"]["gain"]["value"] == _0x1a3e88) return;
        this["gain"]["gain"]["value"] = _0x1a3e88;
      }, _0x283b5a["setPosition"] = function (_0x3eda98, _0x42b673, _0x46b338) {
        var _0x2587ca = this["panner"];
        if (_0x2587ca["positionX"]) {
          if (_0x2587ca["positionX"]["value"] !== _0x3eda98) _0x2587ca["positionX"]["value"] = _0x3eda98;
          if (_0x2587ca["positionY"]["value"] !== _0x42b673) _0x2587ca["positionY"]["value"] = _0x42b673;
          if (_0x2587ca["positionZ"]["value"] !== _0x46b338) _0x2587ca["positionZ"]["value"] = _0x46b338;
        } else (_0x2587ca["_x"] !== _0x3eda98 || _0x2587ca["_y"] !== _0x42b673 || _0x2587ca["_z"] !== _0x46b338) && (_0x2587ca["setPosition"](_0x3eda98, _0x42b673, _0x46b338), _0x2587ca["_x"] = _0x3eda98, _0x2587ca["_y"] = _0x42b673, _0x2587ca["_z"] = _0x46b338);
      }, _0x283b5a["disconnectSource"] = function () {
        if (!this["source"] || this["source"]["isPausedMockNode"]) return;
        this["source"]["mediaElement"] && this["source"]["_pauseMediaElement"](), this["source"]["onended"] = null, this["source"]["disconnect"](), delete this["source"];
      }, _0x283b5a["setSpatialBlendLevel"] = function (_0xb90db7) {
        var _0x385e97 = this["source"] && !this["source"]["isPausedMockNode"], _0x590b9c = this["spatialBlendLevel"] > 0 && _0xb90db7 == 0 || this["spatialBlendLevel"] == 0 && _0xb90db7 > 0, _0x394253 = _0x385e97 && _0x590b9c;
        this["spatialBlendWetGain"]["gain"]["value"] = _0xb90db7, this["spatialBlendDryGain"]["gain"]["value"] = 1 - _0xb90db7, this["spatialBlendLevel"] = _0xb90db7;
        if (_0x394253) this["configurePanningNodes"]();
      }, _0x283b5a["configurePanningNodes"] = function () {
        if (!this["source"]) return;
        this["source"]["disconnect"](), this["spatialBlendDryGain"]["disconnect"](), this["spatialBlendWetGain"]["disconnect"](), this["panner"]["disconnect"](), this["gain"]["disconnect"](), this["spatialBlendLevel"] > 0 ? (this["source"]["connect"](this["spatialBlendDryGain"]), this["spatialBlendDryGain"]["connect"](this["gain"]), this["source"]["connect"](this["spatialBlendWetGain"]), this["spatialBlendWetGain"]["connect"](this["panner"]), this["panner"]["connect"](this["gain"])) : this["source"]["connect"](this["gain"]), this["gain"]["connect"](_0x5da873["audioContext"]["destination"]);
      }, _0x283b5a["isStopped"] = function () {
        if (!this["source"]) return !![];
        if (this["source"]["mediaElement"]) return this["source"]["isStopped"];
        return ![];
      }, _0x283b5a;
    }
    function _0x5f41f9(_0x474cbe, _0x162138) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      return _0x5da873["audioInstances"][++_0x5da873["audioInstanceIdCounter"]] = _0x54c706(_0x474cbe, _0x162138), _0x5da873["audioInstanceIdCounter"];
    }
    function _0x495e0c(_0x436791) {
      if (_0x5da873["audioWebEnabled"] == 0) return _0x5da873["FAKEMOD_SAMPLERATE"];
      var _0x130958 = _0x5da873["audioInstances"][_0x436791];
      if (!_0x130958) return _0x5da873["FAKEMOD_SAMPLERATE"];
      var _0x309dc0 = _0x130958["buffer"] ? _0x130958["buffer"] : _0x130958["source"] ? _0x130958["source"]["buffer"] : 0;
      if (!_0x309dc0) return _0x5da873["FAKEMOD_SAMPLERATE"];
      return _0x309dc0["sampleRate"];
    }
    function _0x4ff94a() {
      if (_0x5da873["audioWebEnabled"] == 0) return _0x5da873["FAKEMOD_SAMPLERATE"];
      return _0x5da873["audioContext"]["sampleRate"];
    }
    function _0x3b9ec2(_0x2827f6) {
      if (_0x5da873["audioWebEnabled"] == 0) return 0;
      var _0x412278 = _0x5da873["audioInstances"][_0x2827f6];
      if (!_0x412278) return 0;
      return _0x412278["getLength"]();
    }
    function _0x18ea54(_0x2c7767) {
      if (_0x5da873["audioWebEnabled"] == 0) return 2;
      var _0x4a392b = _0x5da873["audioInstances"][_0x2c7767];
      if (_0x4a392b["error"]) return 2;
      if (_0x4a392b["buffer"] || _0x4a392b["url"]) return 0;
      return 1;
    }
    function _0x56279b() {
      try {
        window["AudioContext"] = window["AudioContext"] || window["webkitAudioContext"], _0x5da873["audioContext"] = new AudioContext, _0x5da873["audioContextSuspendedTime"] = _0x48e8fb(), _0x5da873["audioContextResumeOffset"] = 0, _0x5da873["audioContext"]["onstatechange"] = () => {
          var _0x48fb6f = _0x5da873["audioContext"]["state"];
          if (_0x48fb6f === "running") {
            _0x5da873["contextIsRunning"] = !![];
            var _0x12cd74 = _0x48e8fb();
            _0x5da873["audioContextResumeOffset"] = _0x12cd74 - _0x5da873["audioContextSuspendedTime"], console["log"]("Audio context resumed after " + _0x5da873["audioContextResumeOffset"]["toFixed"](3) + " seconds.");
            var _0x10c748 = _0x5da873["soundsPendingContextResume"]["pop"]();
            while (_0x10c748 !== undefined) {
              if (_0x10c748["channel"]["source"]) _0x10c748["channel"]["resume"](_0x10c748["offset"] + _0x5da873["audioContextResumeOffset"]); else {
                var _0x8d8b38 = 0;
                if (_0x12cd74 > _0x10c748["startTime"]) _0x8d8b38 = _0x12cd74 - _0x10c748["startTime"];
                _0x10c748["channel"]["playSoundClip"](_0x10c748["clip"], _0x10c748["startTime"], _0x10c748["offset"] + _0x8d8b38);
              }
              _0x10c748 = _0x5da873["soundsPendingContextResume"]["pop"]();
            }
          } else _0x5da873["contextIsRunning"] = ![], console["log"]("Audio context suspended."), _0x5da873["audioContextSuspendedTime"] = _0x48e8fb(), Object["values"](_0x5da873["audioInstances"])["forEach"](_0x62a313 => {
            _0x62a313["source"] != null && (!_0x62a313["isPaused"]() && (_0x62a313["pause"](), _0x5da873["soundsPendingContextResume"]["push"]({channel: _0x62a313, clip: null, startTime: null, offset: _0x62a313["source"]["playbackPausedAtPosition"]})));
          });
        };
        var _0x396545 = function () {
          if (_0x5da873["audioContext"]["state"] === "suspended") _0x5da873["audioContext"]["resume"]()["catch"](function (_0x3b67fe) {
            console["warn"]("Could not resume audio context. Exception: " + _0x3b67fe);
          }); else _0x35a16e["clearInterval"](_0x4ed500);
        }, _0x4ed500 = _0x35a16e["setInterval"](_0x396545, 400);
        _0x5da873["audioWebEnabled"] = 1;
        var _0x5b5b0c = function () {
          try {
            _0x5da873["audioContext"]["state"] !== "running" && _0x5da873["audioContext"]["state"] !== "closed" && _0x5da873["audioContext"]["resume"]()["catch"](function (_0x1218ae) {
              console["warn"]("Could not resume audio context. Exception: " + _0x1218ae);
            });
            var _0x2f52e4 = 20;
            while (_0x5da873["audioCache"]["length"] < _0x2f52e4) {
              var _0x36d771 = new Audio;
              _0x36d771["autoplay"] = ![], _0x5da873["audioCache"]["push"](_0x36d771);
            }
          } catch (_0x2cae2d) {}
        };
        window["addEventListener"]("mousedown", _0x5b5b0c), window["addEventListener"]("touchstart", _0x5b5b0c), _0x35a16e["deinitializers"]["push"](function () {
          window["removeEventListener"]("mousedown", _0x5b5b0c), window["removeEventListener"]("touchstart", _0x5b5b0c);
        });
      } catch (_0x378443) {
        alert("Web Audio API is not supported in this browser");
      }
    }
    function _0x2fbd61(_0x144ca1) {
      var _0x554401 = _0x5bb7ab(null, ![]);
      return _0x5da873["audioContext"]["decodeAudioData"](_0x144ca1, function (_0x229dc0) {
        _0x554401["buffer"] = _0x229dc0;
      }, function (_0x1be6bc) {
        _0x554401["error"] = !![], console["log"]("Decode error: " + _0x1be6bc);
      }), _0x554401;
    }
    function _0x14186e(_0x22c52a) {
      switch (_0x22c52a) {
        case 13:
          return "audio/mpeg";
        case 20:
          return "audio/wav";
        default:
          return "audio/mp4";
      }
    }
    function _0x4d9254(_0x5ee8a9, _0x48f431) {
      var _0x26882b = _0x14186e(_0x48f431), _0x4fbb7c = new Blob([_0x5ee8a9], {type: _0x26882b}), _0x1f8c58 = {url: URL["createObjectURL"](_0x4fbb7c), error: ![], mediaElement: new Audio};
      return _0x1f8c58["mediaElement"]["preload"] = "metadata", _0x1f8c58["mediaElement"]["src"] = _0x1f8c58["url"], _0x1f8c58["release"] = function () {
        if (!this["mediaElement"]) return;
        this["mediaElement"]["src"] = "", URL["revokeObjectURL"](this["url"]), delete this["mediaElement"], delete this["url"];
      }, _0x1f8c58["getLength"] = function () {
        return this["mediaElement"]["duration"] * 44100;
      }, _0x1f8c58["getData"] = function (_0x5baf12, _0x290b89) {
        return console["warn"]("getData() is not supported for compressed sound."), 0;
      }, _0x1f8c58["getNumberOfChannels"] = function () {
        return console["warn"]("getNumberOfChannels() is not supported for compressed sound."), 0;
      }, _0x1f8c58["getFrequency"] = function () {
        return console["warn"]("getFrequency() is not supported for compressed sound."), 0;
      }, _0x1f8c58["createSourceNode"] = function () {
        var _0x2f28a2 = this, _0x142241 = _0x5da873["audioCache"]["length"] ? _0x5da873["audioCache"]["pop"]() : new Audio;
        _0x142241["preload"] = "metadata", _0x142241["src"] = this["url"];
        var _0x478d53 = _0x5da873["audioContext"]["createMediaElementSource"](_0x142241);
        return Object["defineProperty"](_0x478d53, "loop", {get: function () {
          return _0x478d53["mediaElement"]["loop"];
        }, set: function (_0x2b5716) {
          if (_0x478d53["mediaElement"]["loop"] !== _0x2b5716) _0x478d53["mediaElement"]["loop"] = _0x2b5716;
        }}), _0x478d53["playbackRate"] = {}, Object["defineProperty"](_0x478d53["playbackRate"], "value", {get: function () {
          return _0x478d53["mediaElement"]["playbackRate"];
        }, set: function (_0x52cde3) {
          if (_0x478d53["mediaElement"]["playbackRate"] !== _0x52cde3) _0x478d53["mediaElement"]["playbackRate"] = _0x52cde3;
        }}), Object["defineProperty"](_0x478d53, "currentTime", {get: function () {
          return _0x478d53["mediaElement"]["currentTime"];
        }, set: function (_0x4ca57b) {
          if (_0x478d53["mediaElement"]["currentTime"] !== _0x4ca57b) _0x478d53["mediaElement"]["currentTime"] = _0x4ca57b;
        }}), Object["defineProperty"](_0x478d53, "mute", {get: function () {
          return _0x478d53["mediaElement"]["mute"];
        }, set: function (_0x358373) {
          if (_0x478d53["mediaElement"]["mute"] !== _0x358373) _0x478d53["mediaElement"]["mute"] = _0x358373;
        }}), Object["defineProperty"](_0x478d53, "onended", {get: function () {
          return _0x478d53["mediaElement"]["onended"];
        }, set: function (_0x2f9ddd) {
          _0x478d53["mediaElement"]["onended"] = _0x2f9ddd;
        }}), _0x478d53["playPromise"] = null, _0x478d53["playTimeout"] = null, _0x478d53["pauseRequested"] = ![], _0x478d53["isStopped"] = ![], _0x478d53["_pauseMediaElement"] = function () {
          _0x478d53["playPromise"] || _0x478d53["playTimeout"] ? _0x478d53["pauseRequested"] = !![] : _0x478d53["mediaElement"]["pause"]();
        }, _0x478d53["_startPlayback"] = function (_0x5a45da) {
          if (_0x478d53["playPromise"] || _0x478d53["playTimeout"]) {
            _0x478d53["mediaElement"]["currentTime"] = _0x5a45da, _0x478d53["pauseRequested"] = ![];
            return;
          }
          _0x478d53["mediaElement"]["currentTime"] = _0x5a45da, _0x478d53["playPromise"] = _0x478d53["mediaElement"]["play"](), _0x478d53["playPromise"] && _0x478d53["playPromise"]["then"](function () {
            _0x478d53["pauseRequested"] && (_0x478d53["mediaElement"]["pause"](), _0x478d53["pauseRequested"] = ![]), _0x478d53["playPromise"] = null;
          })["catch"](function (_0x4ffc9c) {
            _0x478d53["playPromise"] = null;
            if (_0x4ffc9c["name"] !== "NotAllowedError") throw _0x4ffc9c;
          });
        }, _0x478d53["start"] = function (_0x1ad382, _0x1b2d4f) {
          typeof _0x1ad382 === "undefined" && (_0x1ad382 = _0x5da873["audioContext"]["currentTime"]);
          typeof _0x1b2d4f === "undefined" && (_0x1b2d4f = 0);
          var _0x125c8b = 4, _0x2312dc = (_0x1ad382 - _0x5da873["audioContext"]["currentTime"]) * 1e3;
          _0x2312dc > _0x125c8b ? _0x478d53["playTimeout"] = setTimeout(function () {
            _0x478d53["playTimeout"] = null, _0x478d53["_startPlayback"](_0x1b2d4f);
          }, _0x2312dc) : _0x478d53["_startPlayback"](_0x1b2d4f);
        }, _0x478d53["stop"] = function (_0x1fa474) {
          typeof _0x1fa474 === "undefined" && (_0x1fa474 = _0x5da873["audioContext"]["currentTime"]);
          var _0x38f507 = 4, _0xbf3f28 = (_0x1fa474 - _0x5da873["audioContext"]["currentTime"]) * 1e3;
          _0xbf3f28 > _0x38f507 ? setTimeout(function () {
            _0x478d53["_pauseMediaElement"](), _0x478d53["isStopped"] = !![];
          }, _0xbf3f28) : (_0x478d53["_pauseMediaElement"](), _0x478d53["isStopped"] = !![]);
        }, _0x270269(_0x478d53), _0x478d53;
      }, _0x1f8c58;
    }
    function _0x4a854e(_0x553d31, _0x593f4d, _0xc20940, _0x29596e) {
      if (_0x5da873["audioWebEnabled"] == 0) return 0;
      var _0x1bb605 = _0x498282["buffer"]["slice"](_0x553d31, _0x553d31 + _0x593f4d);
      if (_0x593f4d < 131072) _0xc20940 = 1;
      var _0x44eb30;
      return _0xc20940 ? _0x44eb30 = _0x2fbd61(_0x1bb605) : _0x44eb30 = _0x4d9254(_0x1bb605, _0x29596e), _0x5da873["audioInstances"][++_0x5da873["audioInstanceIdCounter"]] = _0x44eb30, _0x5da873["audioInstanceIdCounter"];
    }
    function _0xcad739(_0x24803c, _0x57af1a, _0x1a1318, _0x4b1d03) {
      var _0x2b0634 = _0x5da873["audioContext"]["createBuffer"](_0x24803c, _0x57af1a, _0x1a1318);
      for (var _0x59bdc5 = 0; _0x59bdc5 < _0x24803c; _0x59bdc5++) {
        var _0x4b69d2 = (_0x4b1d03 >> 2) + _0x57af1a * _0x59bdc5, _0x46f974 = _0x2b0634["copyToChannel"] || function (_0x3a595f, _0x3a87f0, _0x4718cc) {
          var _0x483518 = _0x3a595f["subarray"](0, Math["min"](_0x3a595f["length"], this["length"] - (_0x4718cc | 0)));
          this["getChannelData"](_0x3a87f0 | 0)["set"](_0x483518, _0x4718cc | 0);
        };
        _0x46f974["apply"](_0x2b0634, [_0x619eff["subarray"](_0x4b69d2, _0x4b69d2 + _0x57af1a), _0x59bdc5, 0]);
      }
      return _0x5bb7ab(_0x2b0634, ![]);
    }
    function _0x9a6b36(_0x32ace6, _0x36223c, _0x377a64, _0x41b73f) {
      if (_0x5da873["audioWebEnabled"] == 0) return 0;
      var _0x196b17 = _0xcad739(_0x32ace6, _0x36223c, _0x377a64, _0x41b73f);
      return _0x5da873["audioInstances"][++_0x5da873["audioInstanceIdCounter"]] = _0x196b17, _0x5da873["audioInstanceIdCounter"];
    }
    function _0xd4922c(_0x37f53c, _0x4920c0, _0x30a60c, _0x4e7163) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      _0x4efd5e(_0x4920c0, 0);
      var _0x1a8d7b = _0x5da873["audioInstances"][_0x37f53c], _0x5cab00 = _0x5da873["audioInstances"][_0x4920c0];
      if (!_0x1a8d7b) {
        console["log"]("Trying to play sound which is not loaded.");
        return;
      }
      try {
        _0x5da873["contextIsRunning"] ? _0x5cab00["playSoundClip"](_0x1a8d7b, _0x5da873["audioContext"]["currentTime"] + _0x4e7163, _0x30a60c) : _0x5da873["soundsPendingContextResume"]["push"]({channel: _0x5cab00, clip: _0x1a8d7b, startTime: _0x5da873["audioContext"]["currentTime"] + _0x4e7163, offset: _0x30a60c});
      } catch (_0x3e5164) {
        console["error"]("playSoundClip error. Exception: " + _0x3e5164);
      }
    }
    function _0x130864(_0x853fb3) {
      var _0x1db85a = _0x5da873["audioInstances"][_0x853fb3];
      _0x1db85a && _0x1db85a["release"](), delete _0x5da873["audioInstances"][_0x853fb3];
    }
    function _0x986805() {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      if (_0x5da873["audioContext"]["state"] === "suspended") _0x5da873["audioContext"]["resume"]()["catch"](function (_0x58ae54) {
        console["warn"]("Could not resume audio context. Exception: " + _0x58ae54);
      });
    }
    function _0x4023b0(_0x2df1c5, _0x41e27c) {
      var _0x22f674 = _0x5da873["audioInstances"][_0x2df1c5];
      _0x22f674["set3D"](_0x41e27c);
    }
    function _0x5a789d(_0x1903d4, _0xa43b46, _0x3631cb, _0x5b721b, _0x4c954a, _0x1bb6e6) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      _0x1903d4 = -_0x1903d4, _0xa43b46 = -_0xa43b46, _0x3631cb = -_0x3631cb;
      var _0x4dd9df = _0x5da873["audioContext"]["listener"];
      if (_0x4dd9df["forwardX"]) {
        if (_0x4dd9df["forwardX"]["value"] !== _0x1903d4) _0x4dd9df["forwardX"]["value"] = _0x1903d4;
        if (_0x4dd9df["forwardY"]["value"] !== _0xa43b46) _0x4dd9df["forwardY"]["value"] = _0xa43b46;
        if (_0x4dd9df["forwardZ"]["value"] !== _0x3631cb) _0x4dd9df["forwardZ"]["value"] = _0x3631cb;
        if (_0x4dd9df["upX"]["value"] !== _0x5b721b) _0x4dd9df["upX"]["value"] = _0x5b721b;
        if (_0x4dd9df["upY"]["value"] !== _0x4c954a) _0x4dd9df["upY"]["value"] = _0x4c954a;
        if (_0x4dd9df["upZ"]["value"] !== _0x1bb6e6) _0x4dd9df["upZ"]["value"] = _0x1bb6e6;
      } else (_0x4dd9df["_forwardX"] !== _0x1903d4 || _0x4dd9df["_forwardY"] !== _0xa43b46 || _0x4dd9df["_forwardZ"] !== _0x3631cb || _0x4dd9df["_upX"] !== _0x5b721b || _0x4dd9df["_upY"] !== _0x4c954a || _0x4dd9df["_upZ"] !== _0x1bb6e6) && (_0x4dd9df["setOrientation"](_0x1903d4, _0xa43b46, _0x3631cb, _0x5b721b, _0x4c954a, _0x1bb6e6), _0x4dd9df["_forwardX"] = _0x1903d4, _0x4dd9df["_forwardY"] = _0xa43b46, _0x4dd9df["_forwardZ"] = _0x3631cb, _0x4dd9df["_upX"] = _0x5b721b, _0x4dd9df["_upY"] = _0x4c954a, _0x4dd9df["_upZ"] = _0x1bb6e6);
    }
    function _0x299446(_0x2f9ea, _0x58e1f3, _0xe13890) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x374aac = _0x5da873["audioContext"]["listener"];
      if (_0x374aac["positionX"]) {
        if (_0x374aac["positionX"]["value"] !== _0x2f9ea) _0x374aac["positionX"]["value"] = _0x2f9ea;
        if (_0x374aac["positionY"]["value"] !== _0x58e1f3) _0x374aac["positionY"]["value"] = _0x58e1f3;
        if (_0x374aac["positionZ"]["value"] !== _0xe13890) _0x374aac["positionZ"]["value"] = _0xe13890;
      } else (_0x374aac["_positionX"] !== _0x2f9ea || _0x374aac["_positionY"] !== _0x58e1f3 || _0x374aac["_positionZ"] !== _0xe13890) && (_0x374aac["setPosition"](_0x2f9ea, _0x58e1f3, _0xe13890), _0x374aac["_positionX"] = _0x2f9ea, _0x374aac["_positionY"] = _0x58e1f3, _0x374aac["_positionZ"] = _0xe13890);
    }
    function _0x3f2088(_0x5e3d7d, _0x227385) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x1381fd = _0x5da873["audioInstances"][_0x5e3d7d];
      _0x1381fd["setLoop"](_0x227385);
    }
    function _0x1b2160(_0x13c9c, _0x41990c, _0x514ac7) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x4d33c9 = _0x5da873["audioInstances"][_0x13c9c];
      _0x4d33c9["setLoopPoints"](_0x41990c, _0x514ac7);
    }
    function _0x5a40a4(_0x2cdf7a, _0x3255c5) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x50c526 = _0x5da873["audioInstances"][_0x2cdf7a];
      if (_0x3255c5 != _0x50c526["isPaused"]()) {
        if (_0x3255c5) _0x50c526["pause"](); else _0x50c526["resume"]();
      }
    }
    function _0x471eb4(_0x288525, _0x3150d9) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      try {
        var _0x57450d = _0x5da873["audioInstances"][_0x288525];
        _0x57450d["setPitch"](_0x3150d9);
      } catch (_0x4f0294) {
        console["error"]("JS_Sound_SetPitch(channel=" + _0x288525 + ", pitch=" + _0x3150d9 + ") threw an exception: " + _0x4f0294);
      }
    }
    function _0x4576b6(_0x40d8fc, _0x42a492, _0x2503ff, _0xb54bf0) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x2249b8 = _0x5da873["audioInstances"][_0x40d8fc];
      _0x2249b8["setPosition"](_0x42a492, _0x2503ff, _0xb54bf0);
    }
    function _0x5bbec2(_0x261928, _0x52e6a5) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      try {
        var _0x2bc6b7 = _0x5da873["audioInstances"][_0x261928];
        _0x2bc6b7["setVolume"](_0x52e6a5);
      } catch (_0x185847) {
        console["error"]("JS_Sound_SetVolume(channel=" + _0x261928 + ", volume=" + _0x52e6a5 + ") threw an exception: " + _0x185847);
      }
    }
    function _0x4efd5e(_0x3fca25, _0x5605c6) {
      if (_0x5da873["audioWebEnabled"] == 0) return;
      var _0x31723a = _0x5da873["audioInstances"][_0x3fca25];
      _0x31723a["stop"](_0x5605c6);
    }
    function _0x2269b6(_0x2fa574, _0x8a5dc5, _0x4ba04c) {
      var _0x25c55f = _0x43dbce(_0x2fa574), _0x58dddf = _0x25c55f == "#canvas" ? _0x35a16e["canvas"] : document["querySelector"](_0x25c55f), _0x1f1259 = 0, _0x36e47f = 0;
      if (_0x58dddf) {
        var _0x3c6e88 = _0x58dddf["getBoundingClientRect"]();
        _0x1f1259 = _0x3c6e88["width"], _0x36e47f = _0x3c6e88["height"];
      }
      _0x54892c[_0x8a5dc5 >> 3] = _0x1f1259, _0x54892c[_0x4ba04c >> 3] = _0x36e47f;
    }
    function _0x28e85b(_0x335150, _0x3e5e91) {
      if (_0x335150) _0x3f68d1("https://dashmetry.1games.io/", _0x335150, _0x3e5e91);
      return _0x4ab7d9("https://dashmetry.1games.io/");
    }
    function _0x438d34(_0x2a4152, _0xf29184) {
      var _0x2f181b = _0x35a16e["SystemInfo"]["gpu"];
      if (_0x2a4152) _0x3f68d1(_0x2f181b, _0x2a4152, _0xf29184);
      return _0x4ab7d9(_0x2f181b);
    }
    function _0x21c119(_0x566db0, _0x3bc8ae) {
      var _0x3fdb05 = _0x35a16e["SystemInfo"]["language"];
      if (_0x566db0) _0x3f68d1(_0x3fdb05, _0x566db0, _0x3bc8ae);
      return _0x4ab7d9(_0x3fdb05);
    }
    function _0x5b6b7b() {
      return _0x35a16e["matchWebGLToCanvasSize"] || _0x35a16e["matchWebGLToCanvasSize"] === undefined;
    }
    function _0x1cf74f() {
      return _0x498282["length"] / (1024 * 1024);
    }
    function _0x1102bc(_0x3ba601, _0x125ece) {
      var _0x1d7ea4 = _0x35a16e["SystemInfo"]["os"] + " " + _0x35a16e["SystemInfo"]["osVersion"];
      if (_0x3ba601) _0x3f68d1(_0x1d7ea4, _0x3ba601, _0x125ece);
      return _0x4ab7d9(_0x1d7ea4);
    }
    function _0x17e282() {
      return _0x35a16e["matchWebGLToCanvasSize"] == ![] ? 1 : _0x35a16e["devicePixelRatio"] || window["devicePixelRatio"] || 1;
    }
    function _0xc66f33(_0x2a3eb4, _0x42df94) {
      _0x54892c[_0x2a3eb4 >> 3] = _0x35a16e["SystemInfo"]["width"], _0x54892c[_0x42df94 >> 3] = _0x35a16e["SystemInfo"]["height"];
    }
    function _0x3d2c43(_0x538047, _0x3fb6b9) {
      if (_0x538047) _0x3f68d1(_0x35a16e["streamingAssetsUrl"], _0x538047, _0x3fb6b9);
      return _0x4ab7d9(_0x35a16e["streamingAssetsUrl"]);
    }
    function _0x49199f() {
      var _0x40197b = _0x3621ae["getExtension"]("WEBGL_compressed_texture_astc");
      if (_0x40197b && _0x40197b["getSupportedProfiles"]) return _0x40197b["getSupportedProfiles"]()["includes"]("hdr");
      return ![];
    }
    function _0x456373() {
      return _0x35a16e["SystemInfo"]["hasCursorLock"];
    }
    function _0x524203() {
      return _0x35a16e["SystemInfo"]["hasFullscreen"];
    }
    function _0x3b3d6d() {
      return _0x35a16e["SystemInfo"]["hasWebGL"];
    }
    function _0x153a7c() {
      return _0x35a16e["SystemInfo"]["mobile"];
    }
    function _0x5a27c7() {
      return !!_0x35a16e["shouldQuit"];
    }
    var _0x3b2bfb = {requests: {}, responses: {}, abortControllers: {}, timer: {}, nextRequestId: 1};
    function _0x13d652(_0x128c01) {
      var _0x4b0881 = _0x3b2bfb["abortControllers"][_0x128c01];
      if (!_0x4b0881 || _0x4b0881["signal"]["aborted"]) return;
      _0x4b0881["abort"]();
    }
    function _0x2a6c77(_0x3e562f, _0x422c29) {
      var _0x567ad2 = _0x43dbce(_0x3e562f), _0x32fcd0 = _0x43dbce(_0x422c29), _0x39562b = new AbortController, _0x538791 = {url: _0x567ad2, init: {method: _0x32fcd0, signal: _0x39562b["signal"], headers: {}, enableStreamingDownload: !![]}, tempBuffer: null, tempBufferSize: 0};
      return _0x3b2bfb["abortControllers"][_0x3b2bfb["nextRequestId"]] = _0x39562b, _0x3b2bfb["requests"][_0x3b2bfb["nextRequestId"]] = _0x538791, _0x3b2bfb["nextRequestId"]++;
    }
    function _0x494fb1(_0x4daa7a) {
      var _0x3ce6ff = _0x3b2bfb["responses"][_0x4daa7a];
      if (!_0x3ce6ff) return "";
      if (_0x3ce6ff["headerString"]) return _0x3ce6ff["headerString"];
      var _0xcb86b4 = "", _0x391ac0 = _0x3ce6ff["headers"]["entries"]();
      for (var _0x7aad93 = _0x391ac0["next"](); !_0x7aad93["done"]; _0x7aad93 = _0x391ac0["next"]()) {
        _0xcb86b4 += _0x7aad93["value"][0] + ": " + _0x7aad93["value"][1] + "\r\n";
      }
      return _0x3ce6ff["headerString"] = _0xcb86b4, _0xcb86b4;
    }
    function _0x429bfc(_0x323dd9, _0x410f1d, _0x1c9f24, _0x276ef5, _0x4ed2ef) {
      var _0xe08fbf = _0x3b2bfb["responses"][_0x323dd9];
      if (!_0xe08fbf) {
        _0x3f68d1("", _0x410f1d, _0x1c9f24), _0x3f68d1("", _0x276ef5, _0x4ed2ef);
        return;
      }
      if (_0x410f1d) {
        var _0xdf5f62 = _0x494fb1(_0x323dd9);
        _0x3f68d1(_0xdf5f62, _0x410f1d, _0x1c9f24);
      }
      _0x276ef5 && _0x3f68d1(_0xe08fbf["url"], _0x276ef5, _0x4ed2ef);
    }
    function _0x4cf0e2(_0x5514e1, _0xcf511e) {
      var _0x1ea76c = _0x3b2bfb["responses"][_0x5514e1];
      if (!_0x1ea76c) {
        _0x2d383d[_0xcf511e >> 2] = 0, _0x2d383d[(_0xcf511e >> 2) + 1] = 0;
        return;
      }
      var _0x3bbe01 = _0x494fb1(_0x5514e1);
      _0x2d383d[_0xcf511e >> 2] = _0x4ab7d9(_0x3bbe01), _0x2d383d[(_0xcf511e >> 2) + 1] = _0x4ab7d9(_0x1ea76c["url"]);
    }
    function _0x410ad5(_0x5685d1) {
      _0x3b2bfb["timer"][_0x5685d1] && clearTimeout(_0x3b2bfb["timer"][_0x5685d1]), delete _0x3b2bfb["requests"][_0x5685d1], delete _0x3b2bfb["responses"][_0x5685d1], delete _0x3b2bfb["abortControllers"][_0x5685d1], delete _0x3b2bfb["timer"][_0x5685d1];
    }
    function _0x23af29(_0x5241b4, _0x47e159, _0x5edc06, _0x3c057e, _0x59a5d7, _0x2135c6) {
      var _0x322db3 = _0x3b2bfb["requests"][_0x5241b4], _0x48c91d = _0x3b2bfb["abortControllers"][_0x5241b4];
      function _0x5b5bb7(_0x5cbd56) {
        if (!_0x322db3["tempBuffer"]) {
          const _0x26a38d = Math["max"](_0x5cbd56, 1024);
          _0x322db3["tempBuffer"] = _0x129e40(_0x26a38d), _0x322db3["tempBufferSize"] = _0x26a38d;
        }
        return _0x322db3["tempBufferSize"] < _0x5cbd56 && (_0xd0ad(_0x322db3["tempBuffer"]), _0x322db3["tempBuffer"] = _0x129e40(_0x5cbd56), _0x322db3["tempBufferSize"] = _0x5cbd56), _0x322db3["tempBuffer"];
      }
      function _0x1977f2() {
        _0x3b2bfb["timer"][_0x5241b4] && (clearTimeout(_0x3b2bfb["timer"][_0x5241b4]), delete _0x3b2bfb["timer"][_0x5241b4]);
      }
      function _0x369964(_0x5b91d0, _0xa7f8c1) {
        _0x1977f2();
        if (!_0x59a5d7) return;
        var _0x35f5ee = 0;
        if (_0x322db3["init"]["enableStreamingDownload"]) _0x160ac5("viiiiii", _0x59a5d7, [_0x3c057e, _0x5b91d0["status"], 0, _0xa7f8c1["length"], 0, _0x35f5ee]); else {
          if (_0xa7f8c1["length"] != 0) {
            var _0x3b173b = _0x129e40(_0xa7f8c1["length"]);
            _0x498282["set"](_0xa7f8c1, _0x3b173b), _0x160ac5("viiiiii", _0x59a5d7, [_0x3c057e, _0x5b91d0["status"], _0x3b173b, _0xa7f8c1["length"], 0, _0x35f5ee]);
          } else _0x160ac5("viiiiii", _0x59a5d7, [_0x3c057e, _0x5b91d0["status"], 0, 0, 0, _0x35f5ee]);
        }
        _0x322db3["tempBuffer"] && _0xd0ad(_0x322db3["tempBuffer"]);
      }
      function _0x30f0f4(_0x33a3e9, _0x462d92) {
        _0x1977f2();
        if (!_0x59a5d7) return;
        var _0x4321d5 = _0x4ab7d9(_0x33a3e9) + 1, _0x4f61c4 = _0x129e40(_0x4321d5);
        _0x3f68d1(_0x33a3e9, _0x4f61c4, _0x4321d5), _0x160ac5("viiiiii", _0x59a5d7, [_0x3c057e, 500, 0, 0, _0x4f61c4, _0x462d92]), _0xd0ad(_0x4f61c4), _0x322db3["tempBuffer"] && _0xd0ad(_0x322db3["tempBuffer"]);
      }
      function _0x9f7311(_0x51e32c) {
        if (!_0x2135c6 || !_0x51e32c["lengthComputable"]) return;
        var _0x23bf2e = _0x51e32c["response"];
        _0x3b2bfb["responses"][_0x5241b4] = _0x23bf2e;
        if (_0x51e32c["chunk"]) {
          var _0x2ac2d5 = _0x5b5bb7(_0x51e32c["chunk"]["length"]);
          _0x498282["set"](_0x51e32c["chunk"], _0x2ac2d5), _0x160ac5("viiiiii", _0x2135c6, [_0x3c057e, _0x23bf2e["status"], _0x51e32c["loaded"], _0x51e32c["total"], _0x2ac2d5, _0x51e32c["chunk"]["length"]]);
        } else _0x160ac5("viiiiii", _0x2135c6, [_0x3c057e, _0x23bf2e["status"], _0x51e32c["loaded"], _0x51e32c["total"], 0, 0]);
      }
      try {
        if (_0x5edc06 > 0) {
          var _0xfd8e6b = _0x498282["subarray"](_0x47e159, _0x47e159 + _0x5edc06);
          _0x322db3["init"]["body"] = new Blob([_0xfd8e6b]);
        }
        _0x322db3["timeout"] && (_0x3b2bfb["timer"][_0x5241b4] = setTimeout(function () {
          _0x322db3["isTimedOut"] = !![], _0x48c91d["abort"]();
        }, _0x322db3["timeout"]));
        var _0x39c6a7 = _0x35a16e["fetchWithProgress"];
        _0x322db3["init"]["onProgress"] = _0x9f7311, _0x35a16e["companyName"] && _0x35a16e["productName"] && _0x35a16e["cachedFetch"] && (_0x39c6a7 = _0x35a16e["cachedFetch"], _0x322db3["init"]["companyName"] = _0x35a16e["companyName"], _0x322db3["init"]["productName"] = _0x35a16e["productName"], _0x322db3["init"]["productVersion"] = _0x35a16e["productVersion"], _0x322db3["init"]["control"] = _0x35a16e["cacheControl"](_0x322db3["url"])), _0x39c6a7(_0x322db3["url"], _0x322db3["init"])["then"](function (_0x36c3d0) {
          _0x3b2bfb["responses"][_0x5241b4] = _0x36c3d0, _0x369964(_0x36c3d0, _0x36c3d0["parsedBody"]);
        })["catch"](function (_0x1fac4b) {
          var _0x4e7e17 = 2, _0xfd976 = 17, _0x20d7bb = 14;
          if (_0x322db3["isTimedOut"]) _0x30f0f4("Connection timed out.", _0x20d7bb); else _0x48c91d["signal"]["aborted"] ? _0x30f0f4("Aborted.", _0xfd976) : _0x30f0f4(_0x1fac4b["message"], _0x4e7e17);
        });
      } catch (_0x32d0f4) {
        var _0x21cda7 = 2;
        _0x30f0f4(_0x32d0f4["message"], _0x21cda7);
      }
    }
    function _0x1cee62(_0x456179, _0x3f1873) {
      var _0x4d83b1 = _0x3b2bfb["requests"][_0x456179];
      if (!_0x4d83b1) return;
      _0x4d83b1["init"]["redirect"] = _0x3f1873 === 0 ? "error" : "follow";
    }
    function _0x5e264f(_0xa9833e, _0x550641, _0x4fd2de) {
      var _0x3f49ad = _0x3b2bfb["requests"][_0xa9833e];
      if (!_0x3f49ad) return;
      var _0x449c46 = _0x43dbce(_0x550641), _0x164262 = _0x43dbce(_0x4fd2de);
      _0x3f49ad["init"]["headers"][_0x449c46] = _0x164262;
    }
    function _0x1584a7(_0x4ee42d, _0x753fd9) {
      var _0x56023c = _0x3b2bfb["requests"][_0x4ee42d];
      if (!_0x56023c) return;
      _0x56023c["timeout"] = _0x753fd9;
    }
    function _0x556874() {
      try {
        window["CrazyGames"]["SDK"]["game"]["leftRoom"]();
      } catch (_0x207c0c) {
        window["UnitySDK"]["logError"]("Error while calling leftRoom:", _0x207c0c);
      }
    }
    function _0x496fb9(_0x4df161, _0x358a1f) {
      _0x4df161 = parseInt(_0x4df161), _0x358a1f = parseInt(_0x358a1f), window["CrazyGames"]["SDK"]["user"]["listFriends"]({page: _0x4df161, size: _0x358a1f})["then"](function (_0x498eb2) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ListFriends", JSON["stringify"]({friendsPageJson: JSON["stringify"](_0x498eb2)}));
      })["catch"](function (_0x2f664e) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ListFriends", JSON["stringify"]({errorJson: JSON["stringify"](_0x2f664e)}));
      });
    }
    function _0x575fd9(_0x5c2264) {
      var _0xe4e9e1 = _0x43dbce(_0x5c2264);
      firebaseLogEvent(_0xe4e9e1);
    }
    function _0x4baddb(_0x18cdbb, _0xa5be51) {
      var _0x591134 = _0x43dbce(_0x18cdbb), _0x580e95 = JSON["parse"](_0x43dbce(_0xa5be51));
      firebaseLogEventParameter(_0x591134, _0x580e95);
    }
    function _0x1f653a(_0x40bb47) {
      window["wgUnityInstance"] = _0x35a16e, window["wgUnityObjectName"] = _0x40bb47;
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: WeeGoo InGame Ad, pinging."), window[preroll["config"]["loaderObjectName"]]["ping"](_0x40bb47);
      } catch (_0xc64580) {
        if (window["GMSOFT_ADS_INFO"]["ads_debug"] == "yes") {
          if (_0x524a23()) console["log"]("WGSDK: No production WGSDK resources found, loading development resources.");
          var _0x30c931 = document["createElement"]("script");
          _0x30c931["addEventListener"]("load", function (_0x1f195c) {
            var _0x147502 = document["createElement"]("script");
            _0x147502["addEventListener"]("load", function (_0x3222ef) {
              if (_0x524a23()) console["log"]("WGSDK: Development resources loaded.");
              _0x1079a4(_0x40bb47, !![]);
            }["bind"](this)), document["getElementsByTagName"]("head")[0]["appendChild"](_0x147502), _0x147502["src"] = window["GMSOFT_ADS_INFO"]["wgLibrary"] || "https://afg.wgplayer.com/wgplayer.com/js/RkQDh8KWt62VoH09FPNYqA/2357995679/wgAds.js";
          }["bind"](this)), document["getElementsByTagName"]("head")[0]["appendChild"](_0x30c931), _0x30c931["src"] = window["GMSOFT_ADS_INFO"]["wgConf"] || "https://afg.wgplayer.com/wgplayer.com/wgAds.iframe.conf.js";
        }
      }
    }
    function _0x1079a4(_0x3b7d50, _0x165878) {
      var _0x1687d1;
      _0x165878 === !![] ? _0x1687d1 = _0x3b7d50 : _0x1687d1 = _0x43dbce(_0x3b7d50), setTimeout(function () {
        _0x1f653a(_0x1687d1);
      }, 250);
    }
    function _0x4aedf0(_0x37b642) {
      var _0x28de05 = window["unityStringify"](_0x37b642);
      try {
        window["CrazyGames"]["SDK"]["ad"]["prefetchAd"](_0x28de05);
      } catch (_0x8d518d) {
        window["UnitySDK"]["logError"]("Error while prefetching ad:", _0x8d518d);
      }
    }
    function _0x491373() {
      try {
        var _0x13a32d = window[preroll["config"]["loaderObjectName"]];
        _0x13a32d["log"]("WGSDK: Requesting a new reward ad.");
        var _0xb09c7c = _0x13a32d["requestReward"]();
        if (_0xb09c7c && _0xb09c7c["started"] === ![]) {
          if (_0x524a23()) console["log"]("WGSDK: requestReward refused: " + _0xb09c7c["reason"] + (_0xb09c7c["waitSeconds"] != null ? " (retry in " + _0xb09c7c["waitSeconds"] + "s)" : ""));
        }
      } catch (_0x16a86f) {
        if (_0x524a23()) console["error"]("WGSDK: RefetchReward failed: " + _0x16a86f);
      }
    }
    function _0x32ecdf() {
      window["CrazyGames"]["SDK"]["user"]["addAuthListener"](function (_0x20a7ac) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AuthListener", JSON["stringify"]({userJson: JSON["stringify"](_0x20a7ac)}));
      });
    }
    function _0x43021e() {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Game controls registered."), window[window["preroll"]["config"]["loaderObjectName"]]["registerGameControls"](_0x35a16e);
      } catch (_0x358c7b) {
        if (_0x524a23()) console["error"]("WGSDK: Can not register game controls.");
        setTimeout(function () {
          _0x43021e();
        }, 250);
      }
    }
    function _0x9e7e5e() {
      window["CrazyGames"]["SDK"]["game"]["addJoinRoomListener"](window["UnitySDK"]["joinRoomListener"]);
    }
    function _0x4aadc9() {
      try {
        window[preroll["config"]["loaderObjectName"]]["log"]("WGSDK: Reward callbacks registered."), window[window["preroll"]["config"]["loaderObjectName"]]["registerRewardCallbacks"]({onReady: "OnReadyMethod", onSuccess: "OnSuccessMethod", onFail: "OnFailMethod", onClose: "OnCloseMethod"});
      } catch (_0x3ec552) {
        if (_0x524a23()) console["error"]("WGSDK: Can not register reward ad callbacks.");
        _0x41259a();
      }
    }
    function _0x41259a() {
      setTimeout(function () {
        _0x4aadc9();
      }, 250);
    }
    function _0x351fcf() {
      window["CrazyGames"]["SDK"]["game"]["removeJoinRoomListener"](window["UnitySDK"]["joinRoomListener"]);
    }
    function _0x3f3ea4(_0x280215) {
      var _0x1ed5e2 = window["unityStringify"](_0x280215), _0x362482 = {adStarted: function () {
        window["UnitySDK"]["unlockPointer"](), _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdStarted");
      }, adFinished: function () {
        window["UnitySDK"]["lockPointer"](), _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdFinished");
      }, adError: function (_0x3ebbfe) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdError", JSON["stringify"](_0x3ebbfe)), _0x3ebbfe && _0x3ebbfe["code"] === "adblock" && window["UnitySDK"]["lockPointer"]();
      }};
      window["CrazyGames"]["SDK"]["ad"]["requestAd"](_0x1ed5e2, _0x362482)["catch"](function (_0x9d095b) {
        window["UnitySDK"]["logError"]("Error while requesting ad:", _0x9d095b), _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_AdError", JSON["stringify"]({code: "unknown", message: _0x9d095b["message"] || "Unknown error"}));
      });
    }
    function _0x5bd814(_0x4af445) {
      var _0x170b6f = JSON["parse"](window["unityStringify"](_0x4af445));
      try {
        window["CrazyGames"]["SDK"]["banner"]["requestOverlayBanners"](_0x170b6f, function (_0x3827ad, _0x3d6fcc, _0x189c59) {});
      } catch (_0xfe7a7f) {
        window["UnitySDK"]["logError"]("Error while requesting banners:", _0xfe7a7f);
      }
    }
    function _0x3d5f2a(_0x44d86f) {
      var _0x5339f2 = JSON["parse"](window["unityStringify"](_0x44d86f)), _0x587fb8 = "";
      try {
        _0x587fb8 = window["CrazyGames"]["SDK"]["game"]["inviteLink"](_0x5339f2);
      } catch (_0x5946e3) {
        window["UnitySDK"]["logError"]("Error while requesting invite url:", _0x5946e3);
      }
      var _0x56b571 = _0x4ab7d9(_0x587fb8) + 1, _0x20ef75 = _0x129e40(_0x56b571);
      return _0x3f68d1(_0x587fb8, _0x20ef75, _0x56b571), _0x20ef75;
    }
    function _0x5890c9(_0x56d043) {
      _0x56d043 = _0x43dbce(_0x56d043), window["GD_OPTIONS"] = {debug: ![], gameId: _0x56d043, onEvent: function (_0x31c27f) {
        switch (_0x31c27f["name"]) {
          case "SDK_GAME_START":
            _0x3a3ff3("GameDistribution", "ResumeGameCallback");
            break;
          case "SDK_GAME_PAUSE":
            _0x3a3ff3("GameDistribution", "PauseGameCallback");
            break;
          case "SDK_REWARDED_WATCH_COMPLETE":
            _0x3a3ff3("GameDistribution", "RewardedCompleteCallback");
            break;
          case "SDK_ERROR":
            if (_0x524a23()) console["error"]("GD: SDK_ERROR " + (_0x31c27f["message"] || ""));
            _0x3a3ff3("GameDistribution", "ResumeGameCallback");
            break;
          default:
            _0x3a3ff3("GameDistribution", "EventCallback", _0x31c27f["name"]);
        }
      }}, function (_0x4e1ff1, _0x13097b, _0x31de57) {
        var _0x39f2df, _0x281ce0 = _0x4e1ff1["getElementsByTagName"](_0x13097b)[0];
        if (_0x4e1ff1["getElementById"](_0x31de57)) return;
        _0x39f2df = _0x4e1ff1["createElement"](_0x13097b), _0x39f2df["id"] = _0x31de57, _0x39f2df["src"] = "//html5.api.gamedistribution.com/main.min.js", _0x281ce0["parentNode"]["insertBefore"](_0x39f2df, _0x281ce0);
      }(document, "script", "gamedistribution-jssdk");
    }
    function _0x3c05a4() {
      typeof gdsdk !== "undefined" && typeof gdsdk["preloadAd"] !== "undefined" && gdsdk["preloadAd"](gdsdk["AdType"]["Rewarded"])["then"](function (_0x272197) {
        _0x3a3ff3("GameDistribution", "PreloadRewardedVideoCallback", 1);
      })["catch"](function (_0x2edf80) {
        _0x3a3ff3("GameDistribution", "PreloadRewardedVideoCallback", 0);
      });
    }
    function _0x3a2c4a(_0x294e2c) {
      _0x294e2c = _0x43dbce(_0x294e2c), typeof gdsdk !== "undefined" && typeof gdsdk["sendEvent"] !== "undefined" && typeof _0x294e2c !== "undefined" && gdsdk["sendEvent"](_0x294e2c)["then"](function (_0x3da4fe) {
        if (_0x524a23()) console["log"]("Game event post message sent Succesfully...");
      })["catch"](function (_0x6f1704) {
        if (_0x524a23()) console["error"](_0x6f1704["message"]);
      });
    }
    function _0x186643(_0x5d92fb) {
      if (typeof gdsdk !== "undefined" && typeof gdsdk["showAd"] !== "undefined") _0x5d92fb = _0x43dbce(_0x5d92fb) || gdsdk["AdType"]["Interstitial"], gdsdk["showAd"](_0x5d92fb)["then"](function (_0x4aca1d) {
        if (_0x5d92fb !== gdsdk["AdType"]["Rewarded"]) return;
        var _0x4157dc = _0x4aca1d && _0x4aca1d["args"] && _0x4aca1d["args"]["success"] === ![];
        if (_0x4157dc) {
          if (_0x524a23()) console["error"]("GD: rewarded ad did not play, no reward granted.");
        }
        _0x3a3ff3("GameDistribution", _0x4157dc ? "RewardedVideoFailureCallback" : "RewardedVideoSuccessCallback");
      })["catch"](function (_0x436adb) {
        _0x5d92fb === gdsdk["AdType"]["Rewarded"] && _0x3a3ff3("GameDistribution", "RewardedVideoFailureCallback");
      }); else {
        var _0x1e4332 = _0x43dbce(_0x5d92fb);
        if (_0x524a23()) console["error"]("GD: SDK missing, no ad served. Releasing the game.");
        _0x1e4332 === "rewarded" ? _0x3a3ff3("GameDistribution", "RewardedVideoFailureCallback") : _0x3a3ff3("GameDistribution", "ResumeGameCallback");
      }
    }
    function _0x3ed4c3() {
      var _0x2d75a8 = window["__srTouchHidden"] || 0;
      return window["__srTouchHidden"] = 0, _0x2d75a8;
    }
    function _0x51eda7() {
      return window["devicePixelRatio"] || 1;
    }
    function _0x454824() {
      try {
        var _0x4f08cd = typeof _0x35a16e !== "undefined" && _0x35a16e["canvas"] ? _0x35a16e["canvas"] : document["querySelector"]("#unity-canvas") || document["querySelector"]("canvas");
        if (_0x4f08cd) {
          var _0x4c1fc6 = _0x4f08cd["style"];
          _0x4c1fc6["touchAction"] = "none", _0x4c1fc6["userSelect"] = "none", _0x4c1fc6["webkitUserSelect"] = "none", _0x4c1fc6["webkitTouchCallout"] = "none", _0x4c1fc6["webkitTapHighlightColor"] = "rgba(0,0,0,0)";
        }
        typeof window["__srTouchHidden"] === "undefined" && (window["__srTouchHidden"] = 0, document["addEventListener"]("visibilitychange", function () {
          document["hidden"] && window["__srTouchHidden"]++;
        }));
      } catch (_0x55b4a9) {}
    }
    function _0x396ae7(_0x446e19) {
      var _0x4bc0ee = JSON["parse"](window["unityStringify"](_0x446e19));
      try {
        window["CrazyGames"]["SDK"]["game"]["setGameContext"](_0x4bc0ee);
      } catch (_0x51e282) {
        window["UnitySDK"]["logError"]("Error while calling setGameContext:", _0x51e282);
      }
    }
    function _0x588a87() {
      window["CrazyGames"]["SDK"]["user"]["showAccountLinkPrompt"]()["then"](function (_0x31edaf) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ShowAccountLinkPrompt", JSON["stringify"]({linkAccountResponseStr: JSON["stringify"](_0x31edaf)}));
      })["catch"](function (_0x2e9e9e) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ShowAccountLinkPrompt", JSON["stringify"]({errorJson: JSON["stringify"](_0x2e9e9e)}));
      });
    }
    function _0x4270dd() {
      window["CrazyGames"]["SDK"]["user"]["showAuthPrompt"]()["then"](function (_0x2d2ab7) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ShowAuthPrompt", JSON["stringify"]({userJson: JSON["stringify"](_0x2d2ab7)}));
      })["catch"](function (_0x2e4176) {
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_ShowAuthPrompt", JSON["stringify"]({errorJson: JSON["stringify"](_0x2e4176)}));
      });
    }
    function _0x359d79(_0x29b9bf) {
      var _0x4bbd9f = JSON["parse"](window["unityStringify"](_0x29b9bf)), _0x1adf23 = "";
      try {
        _0x1adf23 = window["CrazyGames"]["SDK"]["game"]["showInviteButton"](_0x4bbd9f);
      } catch (_0x2bf78a) {
        window["UnitySDK"]["logError"]("Error while showing invite button:", _0x2bf78a);
      }
      var _0x319c68 = _0x4ab7d9(_0x1adf23) + 1, _0x451e4b = _0x129e40(_0x319c68);
      return _0x3f68d1(_0x1adf23, _0x451e4b, _0x319c68), _0x451e4b;
    }
    function _0x539d13() {
      try {
        window[preroll["config"]["loaderObjectName"]]["showRewardAd"]();
      } catch (_0x44b930) {
        if (_0x524a23()) console["error"]("WGSDK: ShowRewardAdCallback failed: " + _0x44b930);
        var _0x3593dc = window["wgUnityObjectName"] || "WeeGooAdManager";
        setTimeout(function () {
          _0x3a3ff3(_0x3593dc, "OnFailMethod");
        }, 0);
      }
    }
    function _0x5c68e0(_0x581572) {
      try {
        window["CrazyGames"]["SDK"]["store"]["buyItem"](window["unityStringify"](_0x581572))["then"](function (_0x2a2ca5) {
          _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({purchaseResultJson: JSON["stringify"](_0x2a2ca5)}));
        })["catch"](function (_0x3ea682) {
          _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({errorJson: JSON["stringify"](_0x3ea682)}));
        });
      } catch (_0x2e75d1) {
        window["UnitySDK"]["logError"]("Error while calling buyItem:", _0x2e75d1);
        var _0x1c6192 = {code: "unexpectedError", message: _0x2e75d1["message"] || "Unknown error"};
        _0x3a3ff3("CrazySDKSingleton", "JSLibCallback_StoreBuyItem", JSON["stringify"]({errorJson: JSON["stringify"](_0x1c6192)}));
      }
    }
    function _0x3c20e5(_0x99c36f) {
      try {
        window["CrazyGames"]["SDK"]["store"]["setSandbox"](_0x99c36f === 1);
      } catch (_0xb0e8c2) {
        window["UnitySDK"]["logError"]("Error while calling setSandbox:", _0xb0e8c2);
      }
    }
    function _0x4e46cd(_0x2bd51d) {
      try {
        var _0x24b259 = {encryptedScore: window["unityStringify"](_0x2bd51d)};
        window["CrazyGames"]["SDK"]["user"]["submitScore"](_0x24b259);
      } catch (_0x461bd6) {
        window["UnitySDK"]["logError"]("Error while calling submitScore:", _0x461bd6);
      }
    }
    function _0x24dfe5(_0x173aa6, _0x560e74) {
      try {
        var _0x2e56e7 = {encryptedScore: window["unityStringify"](_0x173aa6), score: _0x560e74};
        window["CrazyGames"]["SDK"]["user"]["submitScore"](_0x2e56e7);
      } catch (_0x4c4c6e) {
        window["UnitySDK"]["logError"]("Error while calling submitScore:", _0x4c4c6e);
      }
    }
    function _0x3dc4a1() {
      try {
        window["CrazyGames"]["SDK"]["data"]["syncUnityGameData"]();
      } catch (_0x4d1e00) {
        window["UnitySDK"]["logError"]("Error while calling syncUnityGameData:", _0x4d1e00);
      }
    }
    function _0x2b608f(_0x1b1da0) {
      var _0xf49df4 = JSON["parse"](window["unityStringify"](_0x1b1da0));
      try {
        window["CrazyGames"]["SDK"]["game"]["updateRoom"](_0xf49df4);
      } catch (_0x54e765) {
        window["UnitySDK"]["logError"]("Error while updating room:", _0x54e765);
      }
    }
    function _0x43ce8b(_0x363afd) {
      return _0x129e40(_0x363afd + 16) + 16;
    }
    function _0x35b9d1(_0x5d685e) {
      this["excPtr"] = _0x5d685e, this["ptr"] = _0x5d685e - 16, this["set_type"] = function (_0x162054) {
        _0x1c0c62[this["ptr"] + 4 >> 2] = _0x162054;
      }, this["get_type"] = function () {
        return _0x1c0c62[this["ptr"] + 4 >> 2];
      }, this["set_destructor"] = function (_0x509063) {
        _0x1c0c62[this["ptr"] + 8 >> 2] = _0x509063;
      }, this["get_destructor"] = function () {
        return _0x1c0c62[this["ptr"] + 8 >> 2];
      }, this["set_refcount"] = function (_0x55cae8) {
        _0x1c0c62[this["ptr"] >> 2] = _0x55cae8;
      }, this["set_caught"] = function (_0x56bf89) {
        _0x56bf89 = _0x56bf89 ? 1 : 0, _0x33f801[this["ptr"] + 12 >> 0] = _0x56bf89;
      }, this["get_caught"] = function () {
        return _0x33f801[this["ptr"] + 12 >> 0] != 0;
      }, this["set_rethrown"] = function (_0x2930c3) {
        _0x2930c3 = _0x2930c3 ? 1 : 0, _0x33f801[this["ptr"] + 13 >> 0] = _0x2930c3;
      }, this["get_rethrown"] = function () {
        return _0x33f801[this["ptr"] + 13 >> 0] != 0;
      }, this["init"] = function (_0x10f273, _0x336c34) {
        this["set_type"](_0x10f273), this["set_destructor"](_0x336c34), this["set_refcount"](0), this["set_caught"](![]), this["set_rethrown"](![]);
      }, this["add_ref"] = function () {
        var _0x5e2717 = _0x1c0c62[this["ptr"] >> 2];
        _0x1c0c62[this["ptr"] >> 2] = _0x5e2717 + 1;
      }, this["release_ref"] = function () {
        var _0x9b9296 = _0x1c0c62[this["ptr"] >> 2];
        return _0x1c0c62[this["ptr"] >> 2] = _0x9b9296 - 1, _0x9b9296 === 1;
      };
    }
    function _0x3e0c45(_0x4d2c84) {
      this["free"] = function () {
        _0xd0ad(this["ptr"]), this["ptr"] = 0;
      }, this["set_base_ptr"] = function (_0x44f800) {
        _0x1c0c62[this["ptr"] >> 2] = _0x44f800;
      }, this["get_base_ptr"] = function () {
        return _0x1c0c62[this["ptr"] >> 2];
      }, this["set_adjusted_ptr"] = function (_0x79b6b8) {
        _0x1c0c62[this["ptr"] + 4 >> 2] = _0x79b6b8;
      }, this["get_adjusted_ptr_addr"] = function () {
        return this["ptr"] + 4;
      }, this["get_adjusted_ptr"] = function () {
        return _0x1c0c62[this["ptr"] + 4 >> 2];
      }, this["get_exception_ptr"] = function () {
        var _0x1f1c09 = _0x26a8f5(this["get_exception_info"]()["get_type"]());
        if (_0x1f1c09) return _0x1c0c62[this["get_base_ptr"]() >> 2];
        var _0x53fbcb = this["get_adjusted_ptr"]();
        if (_0x53fbcb !== 0) return _0x53fbcb;
        return this["get_base_ptr"]();
      }, this["get_exception_info"] = function () {
        return new _0x35b9d1(this["get_base_ptr"]());
      }, _0x4d2c84 === undefined ? (this["ptr"] = _0x129e40(8), this["set_adjusted_ptr"](0)) : this["ptr"] = _0x4d2c84;
    }
    var _0x292261 = [];
    function _0x9905e(_0x1a997a) {
      _0x1a997a["add_ref"]();
    }
    var _0x39c2ff = 0;
    function _0x3591dd(_0xf02bfa) {
      var _0x20cdc1 = new _0x3e0c45(_0xf02bfa), _0xb80ad5 = _0x20cdc1["get_exception_info"]();
      return !_0xb80ad5["get_caught"]() && (_0xb80ad5["set_caught"](!![]), _0x39c2ff--), _0xb80ad5["set_rethrown"](![]), _0x292261["push"](_0x20cdc1), _0x9905e(_0xb80ad5), _0x20cdc1["get_exception_ptr"]();
    }
    var _0x89afb2 = 0;
    function _0x2bad97(_0x2ac7a4) {
      return _0xd0ad(new _0x35b9d1(_0x2ac7a4)["ptr"]);
    }
    function _0x442984(_0xfc4eb3) {
      if (_0xfc4eb3["release_ref"]() && !_0xfc4eb3["get_rethrown"]()) {
        var _0x418c2e = _0xfc4eb3["get_destructor"]();
        _0x418c2e && function (_0x1025e7) {
          return _0x4f5e53["apply"](null, [_0x418c2e, _0x1025e7]);
        }(_0xfc4eb3["excPtr"]), _0x2bad97(_0xfc4eb3["excPtr"]);
      }
    }
    function _0x564f74() {
      _0x1b1208(0);
      var _0x2c1d1c = _0x292261["pop"]();
      _0x442984(_0x2c1d1c["get_exception_info"]()), _0x2c1d1c["free"](), _0x89afb2 = 0;
    }
    function _0x504f9d(_0x3a927c) {
      var _0x2eb18c = new _0x3e0c45(_0x3a927c), _0x5329ef = _0x2eb18c["get_base_ptr"]();
      !_0x89afb2 && (_0x89afb2 = _0x5329ef);
      _0x2eb18c["free"]();
      throw _0x5329ef;
    }
    function _0x13427f() {
      var _0x2afc92 = _0x89afb2;
      if (!_0x2afc92) return _0x5028fb(0), 0 | 0;
      var _0x4ae81e = new _0x35b9d1(_0x2afc92), _0x3c99fe = _0x4ae81e["get_type"](), _0x3c6b58 = new _0x3e0c45;
      _0x3c6b58["set_base_ptr"](_0x2afc92), _0x3c6b58["set_adjusted_ptr"](_0x2afc92);
      if (!_0x3c99fe) return _0x5028fb(0), _0x3c6b58["ptr"] | 0;
      var _0x11ad86 = Array["prototype"]["slice"]["call"](arguments);
      for (var _0xc994d9 = 0; _0xc994d9 < _0x11ad86["length"]; _0xc994d9++) {
        var _0x113a41 = _0x11ad86[_0xc994d9];
        if (_0x113a41 === 0 || _0x113a41 === _0x3c99fe) break;
        if (_0x194500(_0x113a41, _0x3c99fe, _0x3c6b58["get_adjusted_ptr_addr"]())) return _0x5028fb(_0x113a41), _0x3c6b58["ptr"] | 0;
      }
      return _0x5028fb(_0x3c99fe), _0x3c6b58["ptr"] | 0;
    }
    function _0x43ca78() {
      var _0x2fc286 = _0x89afb2;
      if (!_0x2fc286) return _0x5028fb(0), 0 | 0;
      var _0x5e81be = new _0x35b9d1(_0x2fc286), _0x3ca9a1 = _0x5e81be["get_type"](), _0x33334a = new _0x3e0c45;
      _0x33334a["set_base_ptr"](_0x2fc286), _0x33334a["set_adjusted_ptr"](_0x2fc286);
      if (!_0x3ca9a1) return _0x5028fb(0), _0x33334a["ptr"] | 0;
      var _0x1e4e3c = Array["prototype"]["slice"]["call"](arguments);
      for (var _0x1f5af6 = 0; _0x1f5af6 < _0x1e4e3c["length"]; _0x1f5af6++) {
        var _0x225ddb = _0x1e4e3c[_0x1f5af6];
        if (_0x225ddb === 0 || _0x225ddb === _0x3ca9a1) break;
        if (_0x194500(_0x225ddb, _0x3ca9a1, _0x33334a["get_adjusted_ptr_addr"]())) return _0x5028fb(_0x225ddb), _0x33334a["ptr"] | 0;
      }
      return _0x5028fb(_0x3ca9a1), _0x33334a["ptr"] | 0;
    }
    function _0x36bb99() {
      var _0xa9944 = _0x89afb2;
      if (!_0xa9944) return _0x5028fb(0), 0 | 0;
      var _0x467bc6 = new _0x35b9d1(_0xa9944), _0x447846 = _0x467bc6["get_type"](), _0x516451 = new _0x3e0c45;
      _0x516451["set_base_ptr"](_0xa9944), _0x516451["set_adjusted_ptr"](_0xa9944);
      if (!_0x447846) return _0x5028fb(0), _0x516451["ptr"] | 0;
      var _0x2bbf6b = Array["prototype"]["slice"]["call"](arguments);
      for (var _0x18ce24 = 0; _0x18ce24 < _0x2bbf6b["length"]; _0x18ce24++) {
        var _0x5d6be8 = _0x2bbf6b[_0x18ce24];
        if (_0x5d6be8 === 0 || _0x5d6be8 === _0x447846) break;
        if (_0x194500(_0x5d6be8, _0x447846, _0x516451["get_adjusted_ptr_addr"]())) return _0x5028fb(_0x5d6be8), _0x516451["ptr"] | 0;
      }
      return _0x5028fb(_0x447846), _0x516451["ptr"] | 0;
    }
    function _0x102bb7() {
      var _0x4d6ad9 = _0x292261["pop"]();
      !_0x4d6ad9 && _0x36386f("no exception to throw");
      var _0x1b3549 = _0x4d6ad9["get_exception_info"](), _0x163c9e = _0x4d6ad9["get_base_ptr"]();
      !_0x1b3549["get_rethrown"]() ? (_0x292261["push"](_0x4d6ad9), _0x1b3549["set_rethrown"](!![]), _0x1b3549["set_caught"](![]), _0x39c2ff++) : _0x4d6ad9["free"]();
      _0x89afb2 = _0x163c9e;
      throw _0x163c9e;
    }
    function _0x27229c(_0x3a7a10, _0x35e7c0, _0x148b6e) {
      var _0xf626df = new _0x35b9d1(_0x3a7a10);
      _0xf626df["init"](_0x35e7c0, _0x148b6e), _0x89afb2 = _0x3a7a10, _0x39c2ff++;
      throw _0x3a7a10;
    }
    var _0xaacee2 = {splitPath: function (_0xa14333) {
      var _0x3ecb76 = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
      return _0x3ecb76["exec"](_0xa14333)["slice"](1);
    }, normalizeArray: function (_0x4f76cb, _0x2ac81f) {
      var _0x368b65 = 0;
      for (var _0x56cfee = _0x4f76cb["length"] - 1; _0x56cfee >= 0; _0x56cfee--) {
        var _0x3d0ade = _0x4f76cb[_0x56cfee];
        if (_0x3d0ade === ".") _0x4f76cb["splice"](_0x56cfee, 1); else {
          if (_0x3d0ade === "..") _0x4f76cb["splice"](_0x56cfee, 1), _0x368b65++; else _0x368b65 && (_0x4f76cb["splice"](_0x56cfee, 1), _0x368b65--);
        }
      }
      if (_0x2ac81f) for (; _0x368b65; _0x368b65--) {
        _0x4f76cb["unshift"]("..");
      }
      return _0x4f76cb;
    }, normalize: function (_0x5f100f) {
      var _0x4c62d8 = _0x5f100f["charAt"](0) === "/", _0x384645 = _0x5f100f["substr"](-1) === "/";
      return _0x5f100f = _0xaacee2["normalizeArray"](_0x5f100f["split"]("/")["filter"](function (_0x201cc7) {
        return !!_0x201cc7;
      }), !_0x4c62d8)["join"]("/"), !_0x5f100f && !_0x4c62d8 && (_0x5f100f = "."), _0x5f100f && _0x384645 && (_0x5f100f += "/"), (_0x4c62d8 ? "/" : "") + _0x5f100f;
    }, dirname: function (_0x34ba7a) {
      var _0x3e35d2 = _0xaacee2["splitPath"](_0x34ba7a), _0x5376d2 = _0x3e35d2[0], _0x26d75f = _0x3e35d2[1];
      if (!_0x5376d2 && !_0x26d75f) return ".";
      return _0x26d75f && (_0x26d75f = _0x26d75f["substr"](0, _0x26d75f["length"] - 1)), _0x5376d2 + _0x26d75f;
    }, basename: function (_0x7e963b) {
      if (_0x7e963b === "/") return "/";
      _0x7e963b = _0xaacee2["normalize"](_0x7e963b), _0x7e963b = _0x7e963b["replace"](/\/$/, "");
      var _0x2a0374 = _0x7e963b["lastIndexOf"]("/");
      if (_0x2a0374 === -1) return _0x7e963b;
      return _0x7e963b["substr"](_0x2a0374 + 1);
    }, extname: function (_0x1d128b) {
      return _0xaacee2["splitPath"](_0x1d128b)[3];
    }, join: function () {
      var _0x46394a = Array["prototype"]["slice"]["call"](arguments, 0);
      return _0xaacee2["normalize"](_0x46394a["join"]("/"));
    }, join2: function (_0x823f78, _0x411cc9) {
      return _0xaacee2["normalize"](_0x823f78 + "/" + _0x411cc9);
    }};
    function _0x1cfdb5() {
      if (typeof crypto == "object" && typeof crypto["getRandomValues"] == "function") {
        var _0x1e134d = new Uint8Array(1);
        return function () {
          return crypto["getRandomValues"](_0x1e134d), _0x1e134d[0];
        };
      } else {
        if (_0x2ae942) try {
          var _0x1ce619 = require("crypto");
          return function () {
            return _0x1ce619["randomBytes"](1)[0];
          };
        } catch (_0x118230) {}
      }
      return function () {
        _0x36386f("randomDevice");
      };
    }
    var _0x572ab1 = {resolve: function () {
      var _0x3ed808 = "", _0x12e552 = ![];
      for (var _0x45a7fd = arguments["length"] - 1; _0x45a7fd >= -1 && !_0x12e552; _0x45a7fd--) {
        var _0x47bebc = _0x45a7fd >= 0 ? arguments[_0x45a7fd] : _0x4bafa4["cwd"]();
        if (typeof _0x47bebc != "string") throw new TypeError("Arguments to path.resolve must be strings"); else {
          if (!_0x47bebc) return "";
        }
        _0x3ed808 = _0x47bebc + "/" + _0x3ed808, _0x12e552 = _0x47bebc["charAt"](0) === "/";
      }
      return _0x3ed808 = _0xaacee2["normalizeArray"](_0x3ed808["split"]("/")["filter"](function (_0x560dee) {
        return !!_0x560dee;
      }), !_0x12e552)["join"]("/"), (_0x12e552 ? "/" : "") + _0x3ed808 || ".";
    }, relative: function (_0x3d9073, _0x486d9c) {
      _0x3d9073 = _0x572ab1["resolve"](_0x3d9073)["substr"](1), _0x486d9c = _0x572ab1["resolve"](_0x486d9c)["substr"](1);
      function _0x553bd1(_0x1185ab) {
        var _0x27c1e6 = 0;
        for (; _0x27c1e6 < _0x1185ab["length"]; _0x27c1e6++) {
          if (_0x1185ab[_0x27c1e6] !== "") break;
        }
        var _0x22982c = _0x1185ab["length"] - 1;
        for (; _0x22982c >= 0; _0x22982c--) {
          if (_0x1185ab[_0x22982c] !== "") break;
        }
        if (_0x27c1e6 > _0x22982c) return [];
        return _0x1185ab["slice"](_0x27c1e6, _0x22982c - _0x27c1e6 + 1);
      }
      var _0x3eb0ed = _0x553bd1(_0x3d9073["split"]("/")), _0x366ac6 = _0x553bd1(_0x486d9c["split"]("/")), _0x2770db = Math["min"](_0x3eb0ed["length"], _0x366ac6["length"]), _0x35649d = _0x2770db;
      for (var _0xb1570 = 0; _0xb1570 < _0x2770db; _0xb1570++) {
        if (_0x3eb0ed[_0xb1570] !== _0x366ac6[_0xb1570]) {
          _0x35649d = _0xb1570;
          break;
        }
      }
      var _0x2d9649 = [];
      for (var _0xb1570 = _0x35649d; _0xb1570 < _0x3eb0ed["length"]; _0xb1570++) {
        _0x2d9649["push"]("..");
      }
      return _0x2d9649 = _0x2d9649["concat"](_0x366ac6["slice"](_0x35649d)), _0x2d9649["join"]("/");
    }}, _0x3e280a = {ttys: [], init: function () {}, shutdown: function () {}, register: function (_0x11127e, _0x3a6037) {
      _0x3e280a["ttys"][_0x11127e] = {input: [], output: [], ops: _0x3a6037}, _0x4bafa4["registerDevice"](_0x11127e, _0x3e280a["stream_ops"]);
    }, stream_ops: {open: function (_0x3081bb) {
      var _0x3e608e = _0x3e280a["ttys"][_0x3081bb["node"]["rdev"]];
      if (!_0x3e608e) throw new _0x4bafa4["ErrnoError"](43);
      _0x3081bb["tty"] = _0x3e608e, _0x3081bb["seekable"] = ![];
    }, close: function (_0x3c13ef) {
      _0x3c13ef["tty"]["ops"]["flush"](_0x3c13ef["tty"]);
    }, flush: function (_0x28542d) {
      _0x28542d["tty"]["ops"]["flush"](_0x28542d["tty"]);
    }, read: function (_0x27c604, _0x6e5ee9, _0x1a009b, _0x2ea5a3, _0x41ebde) {
      if (!_0x27c604["tty"] || !_0x27c604["tty"]["ops"]["get_char"]) throw new _0x4bafa4["ErrnoError"](60);
      var _0x94a200 = 0;
      for (var _0x4fd160 = 0; _0x4fd160 < _0x2ea5a3; _0x4fd160++) {
        var _0x4fb83c;
        try {
          _0x4fb83c = _0x27c604["tty"]["ops"]["get_char"](_0x27c604["tty"]);
        } catch (_0x2277c6) {
          throw new _0x4bafa4["ErrnoError"](29);
        }
        if (_0x4fb83c === undefined && _0x94a200 === 0) throw new _0x4bafa4["ErrnoError"](6);
        if (_0x4fb83c === null || _0x4fb83c === undefined) break;
        _0x94a200++, _0x6e5ee9[_0x1a009b + _0x4fd160] = _0x4fb83c;
      }
      return _0x94a200 && (_0x27c604["node"]["timestamp"] = Date["now"]()), _0x94a200;
    }, write: function (_0x1837ce, _0x3ebcb9, _0x519734, _0x3f7df7, _0x5b7006) {
      if (!_0x1837ce["tty"] || !_0x1837ce["tty"]["ops"]["put_char"]) throw new _0x4bafa4["ErrnoError"](60);
      try {
        for (var _0x4dba1e = 0; _0x4dba1e < _0x3f7df7; _0x4dba1e++) {
          _0x1837ce["tty"]["ops"]["put_char"](_0x1837ce["tty"], _0x3ebcb9[_0x519734 + _0x4dba1e]);
        }
      } catch (_0x25f840) {
        throw new _0x4bafa4["ErrnoError"](29);
      }
      return _0x3f7df7 && (_0x1837ce["node"]["timestamp"] = Date["now"]()), _0x4dba1e;
    }}, default_tty_ops: {get_char: function (_0x46f943) {
      if (!_0x46f943["input"]["length"]) {
        var _0x44a4d0 = null;
        if (_0x2ae942) {
          var _0x387f43 = 256, _0x3a6567 = Buffer["alloc"](_0x387f43), _0x259b62 = 0;
          try {
            _0x259b62 = _0x1315a0["readSync"](process["stdin"]["fd"], _0x3a6567, 0, _0x387f43, -1);
          } catch (_0x51f190) {
            if (_0x51f190["toString"]()["includes"]("EOF")) _0x259b62 = 0; else throw _0x51f190;
          }
          _0x259b62 > 0 ? _0x44a4d0 = _0x3a6567["slice"](0, _0x259b62)["toString"]("utf-8") : _0x44a4d0 = null;
        } else {
          if (typeof window != "undefined" && typeof window["prompt"] == "function") _0x44a4d0 = window["prompt"]("Input: "), _0x44a4d0 !== null && (_0x44a4d0 += "\n"); else typeof readline == "function" && (_0x44a4d0 = readline(), _0x44a4d0 !== null && (_0x44a4d0 += "\n"));
        }
        if (!_0x44a4d0) return null;
        _0x46f943["input"] = _0x26f58d(_0x44a4d0, !![]);
      }
      return _0x46f943["input"]["shift"]();
    }, put_char: function (_0x16f917, _0x5be8fb) {
      if (_0x5be8fb === null || _0x5be8fb === 10) _0x250884(_0x1f8fa7(_0x16f917["output"], 0)), _0x16f917["output"] = []; else {
        if (_0x5be8fb != 0) _0x16f917["output"]["push"](_0x5be8fb);
      }
    }, flush: function (_0xa32526) {
      _0xa32526["output"] && _0xa32526["output"]["length"] > 0 && (_0x250884(_0x1f8fa7(_0xa32526["output"], 0)), _0xa32526["output"] = []);
    }}, default_tty1_ops: {put_char: function (_0xf4ee38, _0x1c0382) {
      if (_0x1c0382 === null || _0x1c0382 === 10) _0x5c6428(_0x1f8fa7(_0xf4ee38["output"], 0)), _0xf4ee38["output"] = []; else {
        if (_0x1c0382 != 0) _0xf4ee38["output"]["push"](_0x1c0382);
      }
    }, flush: function (_0xf41271) {
      _0xf41271["output"] && _0xf41271["output"]["length"] > 0 && (_0x5c6428(_0x1f8fa7(_0xf41271["output"], 0)), _0xf41271["output"] = []);
    }}};
    function _0x5a9268(_0x32487f, _0x2db972) {
      _0x498282["fill"](0, _0x32487f, _0x32487f + _0x2db972);
    }
    function _0x5514a0(_0x3d9683, _0x1dc4bb) {
      return Math["ceil"](_0x3d9683 / _0x1dc4bb) * _0x1dc4bb;
    }
    function _0x4eb3ae(_0x428730) {
      _0x428730 = _0x5514a0(_0x428730, 65536);
      var _0x3b71dd = _0x25ddc9(65536, _0x428730);
      if (!_0x3b71dd) return 0;
      return _0x5a9268(_0x3b71dd, _0x428730), _0x3b71dd;
    }
    var _0x3fcf6b = {ops_table: null, mount: function (_0x3aedb7) {
      return _0x3fcf6b["createNode"](null, "/", 16384 | 511, 0);
    }, createNode: function (_0x133642, _0x45865e, _0x19c820, _0x2646e2) {
      if (_0x4bafa4["isBlkdev"](_0x19c820) || _0x4bafa4["isFIFO"](_0x19c820)) throw new _0x4bafa4["ErrnoError"](63);
      !_0x3fcf6b["ops_table"] && (_0x3fcf6b["ops_table"] = {dir: {node: {getattr: _0x3fcf6b["node_ops"]["getattr"], setattr: _0x3fcf6b["node_ops"]["setattr"], lookup: _0x3fcf6b["node_ops"]["lookup"], mknod: _0x3fcf6b["node_ops"]["mknod"], rename: _0x3fcf6b["node_ops"]["rename"], unlink: _0x3fcf6b["node_ops"]["unlink"], rmdir: _0x3fcf6b["node_ops"]["rmdir"], readdir: _0x3fcf6b["node_ops"]["readdir"], symlink: _0x3fcf6b["node_ops"]["symlink"]}, stream: {llseek: _0x3fcf6b["stream_ops"]["llseek"]}}, file: {node: {getattr: _0x3fcf6b["node_ops"]["getattr"], setattr: _0x3fcf6b["node_ops"]["setattr"]}, stream: {llseek: _0x3fcf6b["stream_ops"]["llseek"], read: _0x3fcf6b["stream_ops"]["read"], write: _0x3fcf6b["stream_ops"]["write"], allocate: _0x3fcf6b["stream_ops"]["allocate"], mmap: _0x3fcf6b["stream_ops"]["mmap"], msync: _0x3fcf6b["stream_ops"]["msync"]}}, link: {node: {getattr: _0x3fcf6b["node_ops"]["getattr"], setattr: _0x3fcf6b["node_ops"]["setattr"], readlink: _0x3fcf6b["node_ops"]["readlink"]}, stream: {}}, chrdev: {node: {getattr: _0x3fcf6b["node_ops"]["getattr"], setattr: _0x3fcf6b["node_ops"]["setattr"]}, stream: _0x4bafa4["chrdev_stream_ops"]}});
      var _0x59956f = _0x4bafa4["createNode"](_0x133642, _0x45865e, _0x19c820, _0x2646e2);
      if (_0x4bafa4["isDir"](_0x59956f["mode"])) _0x59956f["node_ops"] = _0x3fcf6b["ops_table"]["dir"]["node"], _0x59956f["stream_ops"] = _0x3fcf6b["ops_table"]["dir"]["stream"], _0x59956f["contents"] = {}; else {
        if (_0x4bafa4["isFile"](_0x59956f["mode"])) _0x59956f["node_ops"] = _0x3fcf6b["ops_table"]["file"]["node"], _0x59956f["stream_ops"] = _0x3fcf6b["ops_table"]["file"]["stream"], _0x59956f["usedBytes"] = 0, _0x59956f["contents"] = null; else {
          if (_0x4bafa4["isLink"](_0x59956f["mode"])) _0x59956f["node_ops"] = _0x3fcf6b["ops_table"]["link"]["node"], _0x59956f["stream_ops"] = _0x3fcf6b["ops_table"]["link"]["stream"]; else _0x4bafa4["isChrdev"](_0x59956f["mode"]) && (_0x59956f["node_ops"] = _0x3fcf6b["ops_table"]["chrdev"]["node"], _0x59956f["stream_ops"] = _0x3fcf6b["ops_table"]["chrdev"]["stream"]);
        }
      }
      return _0x59956f["timestamp"] = Date["now"](), _0x133642 && (_0x133642["contents"][_0x45865e] = _0x59956f, _0x133642["timestamp"] = _0x59956f["timestamp"]), _0x59956f;
    }, getFileDataAsTypedArray: function (_0x467983) {
      if (!_0x467983["contents"]) return new Uint8Array(0);
      if (_0x467983["contents"]["subarray"]) return _0x467983["contents"]["subarray"](0, _0x467983["usedBytes"]);
      return new Uint8Array(_0x467983["contents"]);
    }, expandFileStorage: function (_0x5eb054, _0x1a9f9a) {
      var _0x1a33b2 = _0x5eb054["contents"] ? _0x5eb054["contents"]["length"] : 0;
      if (_0x1a33b2 >= _0x1a9f9a) return;
      var _0x4f6364 = 1024 * 1024;
      _0x1a9f9a = Math["max"](_0x1a9f9a, _0x1a33b2 * (_0x1a33b2 < _0x4f6364 ? 2 : 1.125) >>> 0);
      if (_0x1a33b2 != 0) _0x1a9f9a = Math["max"](_0x1a9f9a, 256);
      var _0x5509a3 = _0x5eb054["contents"];
      _0x5eb054["contents"] = new Uint8Array(_0x1a9f9a);
      if (_0x5eb054["usedBytes"] > 0) _0x5eb054["contents"]["set"](_0x5509a3["subarray"](0, _0x5eb054["usedBytes"]), 0);
    }, resizeFileStorage: function (_0x1f6969, _0x3f7730) {
      if (_0x1f6969["usedBytes"] == _0x3f7730) return;
      if (_0x3f7730 == 0) _0x1f6969["contents"] = null, _0x1f6969["usedBytes"] = 0; else {
        var _0x58b5a0 = _0x1f6969["contents"];
        _0x1f6969["contents"] = new Uint8Array(_0x3f7730), _0x58b5a0 && _0x1f6969["contents"]["set"](_0x58b5a0["subarray"](0, Math["min"](_0x3f7730, _0x1f6969["usedBytes"]))), _0x1f6969["usedBytes"] = _0x3f7730;
      }
    }, node_ops: {getattr: function (_0x17b533) {
      var _0x2cd9cc = {};
      _0x2cd9cc["dev"] = _0x4bafa4["isChrdev"](_0x17b533["mode"]) ? _0x17b533["id"] : 1, _0x2cd9cc["ino"] = _0x17b533["id"], _0x2cd9cc["mode"] = _0x17b533["mode"], _0x2cd9cc["nlink"] = 1, _0x2cd9cc["uid"] = 0, _0x2cd9cc["gid"] = 0, _0x2cd9cc["rdev"] = _0x17b533["rdev"];
      if (_0x4bafa4["isDir"](_0x17b533["mode"])) _0x2cd9cc["size"] = 4096; else {
        if (_0x4bafa4["isFile"](_0x17b533["mode"])) _0x2cd9cc["size"] = _0x17b533["usedBytes"]; else _0x4bafa4["isLink"](_0x17b533["mode"]) ? _0x2cd9cc["size"] = _0x17b533["link"]["length"] : _0x2cd9cc["size"] = 0;
      }
      return _0x2cd9cc["atime"] = new Date(_0x17b533["timestamp"]), _0x2cd9cc["mtime"] = new Date(_0x17b533["timestamp"]), _0x2cd9cc["ctime"] = new Date(_0x17b533["timestamp"]), _0x2cd9cc["blksize"] = 4096, _0x2cd9cc["blocks"] = Math["ceil"](_0x2cd9cc["size"] / _0x2cd9cc["blksize"]), _0x2cd9cc;
    }, setattr: function (_0x313f78, _0xbec13e) {
      _0xbec13e["mode"] !== undefined && (_0x313f78["mode"] = _0xbec13e["mode"]), _0xbec13e["timestamp"] !== undefined && (_0x313f78["timestamp"] = _0xbec13e["timestamp"]), _0xbec13e["size"] !== undefined && _0x3fcf6b["resizeFileStorage"](_0x313f78, _0xbec13e["size"]);
    }, lookup: function (_0x3487fd, _0x4b50b2) {
      throw _0x4bafa4["genericErrors"][44];
    }, mknod: function (_0xbb4162, _0x1965a9, _0x5a5025, _0x2ff84e) {
      return _0x3fcf6b["createNode"](_0xbb4162, _0x1965a9, _0x5a5025, _0x2ff84e);
    }, rename: function (_0xdc2c64, _0x31bd04, _0x44a83f) {
      if (_0x4bafa4["isDir"](_0xdc2c64["mode"])) {
        var _0x578a2a;
        try {
          _0x578a2a = _0x4bafa4["lookupNode"](_0x31bd04, _0x44a83f);
        } catch (_0x16ce77) {}
        if (_0x578a2a) for (var _0x493ae8 in _0x578a2a["contents"]) {
          throw new _0x4bafa4["ErrnoError"](55);
        }
      }
      delete _0xdc2c64["parent"]["contents"][_0xdc2c64["name"]], _0xdc2c64["parent"]["timestamp"] = Date["now"](), _0xdc2c64["name"] = _0x44a83f, _0x31bd04["contents"][_0x44a83f] = _0xdc2c64, _0x31bd04["timestamp"] = _0xdc2c64["parent"]["timestamp"], _0xdc2c64["parent"] = _0x31bd04;
    }, unlink: function (_0x103319, _0x5e968b) {
      delete _0x103319["contents"][_0x5e968b], _0x103319["timestamp"] = Date["now"]();
    }, rmdir: function (_0xb15c9c, _0x5123b0) {
      var _0x35649f = _0x4bafa4["lookupNode"](_0xb15c9c, _0x5123b0);
      for (var _0x3d829b in _0x35649f["contents"]) {
        throw new _0x4bafa4["ErrnoError"](55);
      }
      delete _0xb15c9c["contents"][_0x5123b0], _0xb15c9c["timestamp"] = Date["now"]();
    }, readdir: function (_0x560882) {
      var _0x3ef60e = [".", ".."];
      for (var _0x515ff6 in _0x560882["contents"]) {
        if (!_0x560882["contents"]["hasOwnProperty"](_0x515ff6)) continue;
        _0x3ef60e["push"](_0x515ff6);
      }
      return _0x3ef60e;
    }, symlink: function (_0x2506fd, _0x27554e, _0x13d92e) {
      var _0x2c0637 = _0x3fcf6b["createNode"](_0x2506fd, _0x27554e, 511 | 40960, 0);
      return _0x2c0637["link"] = _0x13d92e, _0x2c0637;
    }, readlink: function (_0x1aa4a4) {
      if (!_0x4bafa4["isLink"](_0x1aa4a4["mode"])) throw new _0x4bafa4["ErrnoError"](28);
      return _0x1aa4a4["link"];
    }}, stream_ops: {read: function (_0x22e234, _0x53b52d, _0x1bf683, _0x46b700, _0x281728) {
      var _0x33d490 = _0x22e234["node"]["contents"];
      if (_0x281728 >= _0x22e234["node"]["usedBytes"]) return 0;
      var _0x452806 = Math["min"](_0x22e234["node"]["usedBytes"] - _0x281728, _0x46b700);
      if (_0x452806 > 8 && _0x33d490["subarray"]) _0x53b52d["set"](_0x33d490["subarray"](_0x281728, _0x281728 + _0x452806), _0x1bf683); else {
        for (var _0x13e5c7 = 0; _0x13e5c7 < _0x452806; _0x13e5c7++) _0x53b52d[_0x1bf683 + _0x13e5c7] = _0x33d490[_0x281728 + _0x13e5c7];
      }
      return _0x452806;
    }, write: function (_0x460fc8, _0xf72e57, _0x4d40dd, _0x23be69, _0x27cdd8, _0x1bc8ca) {
      _0xf72e57["buffer"] === _0x33f801["buffer"] && (_0x1bc8ca = ![]);
      if (!_0x23be69) return 0;
      var _0x256ee7 = _0x460fc8["node"];
      _0x256ee7["timestamp"] = Date["now"]();
      if (_0xf72e57["subarray"] && (!_0x256ee7["contents"] || _0x256ee7["contents"]["subarray"])) {
        if (_0x1bc8ca) return _0x256ee7["contents"] = _0xf72e57["subarray"](_0x4d40dd, _0x4d40dd + _0x23be69), _0x256ee7["usedBytes"] = _0x23be69, _0x23be69; else {
          if (_0x256ee7["usedBytes"] === 0 && _0x27cdd8 === 0) return _0x256ee7["contents"] = _0xf72e57["slice"](_0x4d40dd, _0x4d40dd + _0x23be69), _0x256ee7["usedBytes"] = _0x23be69, _0x23be69; else {
            if (_0x27cdd8 + _0x23be69 <= _0x256ee7["usedBytes"]) return _0x256ee7["contents"]["set"](_0xf72e57["subarray"](_0x4d40dd, _0x4d40dd + _0x23be69), _0x27cdd8), _0x23be69;
          }
        }
      }
      _0x3fcf6b["expandFileStorage"](_0x256ee7, _0x27cdd8 + _0x23be69);
      if (_0x256ee7["contents"]["subarray"] && _0xf72e57["subarray"]) _0x256ee7["contents"]["set"](_0xf72e57["subarray"](_0x4d40dd, _0x4d40dd + _0x23be69), _0x27cdd8); else for (var _0x2d36ec = 0; _0x2d36ec < _0x23be69; _0x2d36ec++) {
        _0x256ee7["contents"][_0x27cdd8 + _0x2d36ec] = _0xf72e57[_0x4d40dd + _0x2d36ec];
      }
      return _0x256ee7["usedBytes"] = Math["max"](_0x256ee7["usedBytes"], _0x27cdd8 + _0x23be69), _0x23be69;
    }, llseek: function (_0x169a4b, _0x1cb709, _0x38ee78) {
      var _0x33119f = _0x1cb709;
      if (_0x38ee78 === 1) _0x33119f += _0x169a4b["position"]; else _0x38ee78 === 2 && (_0x4bafa4["isFile"](_0x169a4b["node"]["mode"]) && (_0x33119f += _0x169a4b["node"]["usedBytes"]));
      if (_0x33119f < 0) throw new _0x4bafa4["ErrnoError"](28);
      return _0x33119f;
    }, allocate: function (_0x293224, _0x147ff4, _0x48365b) {
      _0x3fcf6b["expandFileStorage"](_0x293224["node"], _0x147ff4 + _0x48365b), _0x293224["node"]["usedBytes"] = Math["max"](_0x293224["node"]["usedBytes"], _0x147ff4 + _0x48365b);
    }, mmap: function (_0x546f43, _0x36436f, _0xc27ca8, _0x5a14e5, _0x2607c5, _0x4a4401) {
      if (_0x36436f !== 0) throw new _0x4bafa4["ErrnoError"](28);
      if (!_0x4bafa4["isFile"](_0x546f43["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](43);
      var _0x34e42c, _0x326905, _0xce6f7e = _0x546f43["node"]["contents"];
      if (!(_0x4a4401 & 2) && _0xce6f7e["buffer"] === _0x151e18) _0x326905 = ![], _0x34e42c = _0xce6f7e["byteOffset"]; else {
        (_0x5a14e5 > 0 || _0x5a14e5 + _0xc27ca8 < _0xce6f7e["length"]) && (_0xce6f7e["subarray"] ? _0xce6f7e = _0xce6f7e["subarray"](_0x5a14e5, _0x5a14e5 + _0xc27ca8) : _0xce6f7e = Array["prototype"]["slice"]["call"](_0xce6f7e, _0x5a14e5, _0x5a14e5 + _0xc27ca8));
        _0x326905 = !![], _0x34e42c = _0x4eb3ae(_0xc27ca8);
        if (!_0x34e42c) throw new _0x4bafa4["ErrnoError"](48);
        _0x33f801["set"](_0xce6f7e, _0x34e42c);
      }
      return {ptr: _0x34e42c, allocated: _0x326905};
    }, msync: function (_0x5bd768, _0x51a9e9, _0xf5c65d, _0x443929, _0xeb8898) {
      if (!_0x4bafa4["isFile"](_0x5bd768["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](43);
      if (_0xeb8898 & 2) return 0;
      var _0x4e42f4 = _0x3fcf6b["stream_ops"]["write"](_0x5bd768, _0x51a9e9, 0, _0x443929, _0xf5c65d, ![]);
      return 0;
    }}};
    function _0x255e0a(_0x33ee85, _0x3a21ee, _0x559c13, _0x135aa4) {
      var _0x2a5147 = !_0x135aa4 ? _0x474a80("al " + _0x33ee85) : "";
      _0x1bf4f3(_0x33ee85, function (_0x480f17) {
        _0x1ecc54(_0x480f17, 'Loading data file "' + _0x33ee85 + '" failed (no arrayBuffer).'), _0x3a21ee(new Uint8Array(_0x480f17));
        if (_0x2a5147) _0x4c903c(_0x2a5147);
      }, function (_0x1b722d) {
        if (_0x559c13) _0x559c13(); else throw 'Loading data file "' + _0x33ee85 + '" failed.';
      });
      if (_0x2a5147) _0x34b19c(_0x2a5147);
    }
    var _0x7a5984 = {dbs: {}, indexedDB: () => {
      if (typeof indexedDB != "undefined") return indexedDB;
      var _0x1090c2 = null;
      if (typeof window == "object") _0x1090c2 = window["indexedDB"] || window["mozIndexedDB"] || window["webkitIndexedDB"] || window["msIndexedDB"];
      return _0x1ecc54(_0x1090c2, "IDBFS used, but indexedDB not supported"), _0x1090c2;
    }, DB_VERSION: 21, DB_STORE_NAME: "FILE_DATA", mount: function (_0x217608) {
      return _0x3fcf6b["mount"]["apply"](null, arguments);
    }, syncfs: (_0x11ab66, _0x475195, _0x3cc359) => {
      _0x7a5984["getLocalSet"](_0x11ab66, (_0x1fe144, _0x2cb48f) => {
        if (_0x1fe144) return _0x3cc359(_0x1fe144);
        _0x7a5984["getRemoteSet"](_0x11ab66, (_0x47d267, _0x30223e) => {
          if (_0x47d267) return _0x3cc359(_0x47d267);
          var _0x4a8ea7 = _0x475195 ? _0x30223e : _0x2cb48f, _0x4f5d56 = _0x475195 ? _0x2cb48f : _0x30223e;
          _0x7a5984["reconcile"](_0x4a8ea7, _0x4f5d56, _0x3cc359);
        });
      });
    }, getDB: (_0x20bcbe, _0x5e3ddf) => {
      var _0x44bd39 = _0x7a5984["dbs"][_0x20bcbe];
      if (_0x44bd39) return _0x5e3ddf(null, _0x44bd39);
      var _0x3e8769;
      try {
        _0x3e8769 = _0x7a5984["indexedDB"]()["open"](_0x20bcbe, _0x7a5984["DB_VERSION"]);
      } catch (_0x47daa4) {
        return _0x5e3ddf(_0x47daa4);
      }
      if (!_0x3e8769) return _0x5e3ddf("Unable to connect to IndexedDB");
      _0x3e8769["onupgradeneeded"] = _0x4ffc77 => {
        var _0x2c6cd4 = _0x4ffc77["target"]["result"], _0x2c0b74 = _0x4ffc77["target"]["transaction"], _0x169b35;
        _0x2c6cd4["objectStoreNames"]["contains"](_0x7a5984["DB_STORE_NAME"]) ? _0x169b35 = _0x2c0b74["objectStore"](_0x7a5984["DB_STORE_NAME"]) : _0x169b35 = _0x2c6cd4["createObjectStore"](_0x7a5984["DB_STORE_NAME"]), !_0x169b35["indexNames"]["contains"]("timestamp") && _0x169b35["createIndex"]("timestamp", "timestamp", {unique: ![]});
      }, _0x3e8769["onsuccess"] = () => {
        _0x44bd39 = _0x3e8769["result"], _0x7a5984["dbs"][_0x20bcbe] = _0x44bd39, _0x5e3ddf(null, _0x44bd39);
      }, _0x3e8769["onerror"] = _0x49f6f7 => {
        _0x5e3ddf(this["error"]), _0x49f6f7["preventDefault"]();
      };
    }, getLocalSet: (_0x135756, _0xa5a59a) => {
      var _0x4fa2ba = {};
      function _0x29af20(_0x5ea1e4) {
        return _0x5ea1e4 !== "." && _0x5ea1e4 !== "..";
      }
      function _0x46335e(_0x41ff66) {
        return _0x3cae62 => {
          return _0xaacee2["join2"](_0x41ff66, _0x3cae62);
        };
      }
      var _0xe16493 = _0x4bafa4["readdir"](_0x135756["mountpoint"])["filter"](_0x29af20)["map"](_0x46335e(_0x135756["mountpoint"]));
      while (_0xe16493["length"]) {
        var _0x135b5f = _0xe16493["pop"](), _0xb04a6a;
        try {
          _0xb04a6a = _0x4bafa4["stat"](_0x135b5f);
        } catch (_0x1ee714) {
          return _0xa5a59a(_0x1ee714);
        }
        _0x4bafa4["isDir"](_0xb04a6a["mode"]) && _0xe16493["push"]["apply"](_0xe16493, _0x4bafa4["readdir"](_0x135b5f)["filter"](_0x29af20)["map"](_0x46335e(_0x135b5f))), _0x4fa2ba[_0x135b5f] = {timestamp: _0xb04a6a["mtime"]};
      }
      return _0xa5a59a(null, {type: "local", entries: _0x4fa2ba});
    }, getRemoteSet: (_0x1357a1, _0x426fc8) => {
      var _0x563539 = {};
      _0x7a5984["getDB"](_0x1357a1["mountpoint"], (_0x3adbfe, _0x32344b) => {
        if (_0x3adbfe) return _0x426fc8(_0x3adbfe);
        try {
          var _0x34564a = _0x32344b["transaction"]([_0x7a5984["DB_STORE_NAME"]], "readonly");
          _0x34564a["onerror"] = _0x13c0d5 => {
            _0x426fc8(this["error"]), _0x13c0d5["preventDefault"]();
          };
          var _0x53e279 = _0x34564a["objectStore"](_0x7a5984["DB_STORE_NAME"]), _0x9f90fa = _0x53e279["index"]("timestamp");
          _0x9f90fa["openKeyCursor"]()["onsuccess"] = _0x2f5836 => {
            var _0x1d7dbd = _0x2f5836["target"]["result"];
            if (!_0x1d7dbd) return _0x426fc8(null, {type: "remote", db: _0x32344b, entries: _0x563539});
            _0x563539[_0x1d7dbd["primaryKey"]] = {timestamp: _0x1d7dbd["key"]}, _0x1d7dbd["continue"]();
          };
        } catch (_0x4bd69a) {
          return _0x426fc8(_0x4bd69a);
        }
      });
    }, loadLocalEntry: (_0x119487, _0x5cd8f9) => {
      var _0x2aae59, _0x50457e;
      try {
        var _0x421a5c = _0x4bafa4["lookupPath"](_0x119487);
        _0x50457e = _0x421a5c["node"], _0x2aae59 = _0x4bafa4["stat"](_0x119487);
      } catch (_0x95238a) {
        return _0x5cd8f9(_0x95238a);
      }
      if (_0x4bafa4["isDir"](_0x2aae59["mode"])) return _0x5cd8f9(null, {timestamp: _0x2aae59["mtime"], mode: _0x2aae59["mode"]}); else return _0x4bafa4["isFile"](_0x2aae59["mode"]) ? (_0x50457e["contents"] = _0x3fcf6b["getFileDataAsTypedArray"](_0x50457e), _0x5cd8f9(null, {timestamp: _0x2aae59["mtime"], mode: _0x2aae59["mode"], contents: _0x50457e["contents"]})) : _0x5cd8f9(new Error("node type not supported"));
    }, storeLocalEntry: (_0x36c95b, _0x20910a, _0x258a55) => {
      try {
        if (_0x4bafa4["isDir"](_0x20910a["mode"])) _0x4bafa4["mkdirTree"](_0x36c95b, _0x20910a["mode"]); else {
          if (_0x4bafa4["isFile"](_0x20910a["mode"])) _0x4bafa4["writeFile"](_0x36c95b, _0x20910a["contents"], {canOwn: !![]}); else return _0x258a55(new Error("node type not supported"));
        }
        _0x4bafa4["chmod"](_0x36c95b, _0x20910a["mode"]), _0x4bafa4["utime"](_0x36c95b, _0x20910a["timestamp"], _0x20910a["timestamp"]);
      } catch (_0x18e6e5) {
        return _0x258a55(_0x18e6e5);
      }
      _0x258a55(null);
    }, removeLocalEntry: (_0xf41209, _0x7f16bd) => {
      try {
        var _0x4d8a67 = _0x4bafa4["lookupPath"](_0xf41209), _0xf5489b = _0x4bafa4["stat"](_0xf41209);
        if (_0x4bafa4["isDir"](_0xf5489b["mode"])) _0x4bafa4["rmdir"](_0xf41209); else _0x4bafa4["isFile"](_0xf5489b["mode"]) && _0x4bafa4["unlink"](_0xf41209);
      } catch (_0x322699) {
        return _0x7f16bd(_0x322699);
      }
      _0x7f16bd(null);
    }, loadRemoteEntry: (_0xebf94b, _0x1d3652, _0x9ef193) => {
      var _0x22004f = _0xebf94b["get"](_0x1d3652);
      _0x22004f["onsuccess"] = _0x1fa6f2 => {
        _0x9ef193(null, _0x1fa6f2["target"]["result"]);
      }, _0x22004f["onerror"] = _0x4824ff => {
        _0x9ef193(this["error"]), _0x4824ff["preventDefault"]();
      };
    }, storeRemoteEntry: (_0x544670, _0x302d4c, _0x53732d, _0x5ae0ae) => {
      try {
        var _0x2fb53d = _0x544670["put"](_0x53732d, _0x302d4c);
      } catch (_0x5d5207) {
        _0x5ae0ae(_0x5d5207);
        return;
      }
      _0x2fb53d["onsuccess"] = () => {
        _0x5ae0ae(null);
      }, _0x2fb53d["onerror"] = _0x3a70cd => {
        _0x5ae0ae(this["error"]), _0x3a70cd["preventDefault"]();
      };
    }, removeRemoteEntry: (_0x294d5a, _0x1a0bd4, _0xd5d250) => {
      var _0x10fc46 = _0x294d5a["delete"](_0x1a0bd4);
      _0x10fc46["onsuccess"] = () => {
        _0xd5d250(null);
      }, _0x10fc46["onerror"] = _0x3622c3 => {
        _0xd5d250(this["error"]), _0x3622c3["preventDefault"]();
      };
    }, reconcile: (_0x11c3a2, _0x2d8c5b, _0x5007a7) => {
      var _0x4c0d14 = 0, _0x2958c6 = [];
      Object["keys"](_0x11c3a2["entries"])["forEach"](function (_0x1167ba) {
        var _0x3c4bb8 = _0x11c3a2["entries"][_0x1167ba], _0xf8e832 = _0x2d8c5b["entries"][_0x1167ba];
        (!_0xf8e832 || _0x3c4bb8["timestamp"]["getTime"]() != _0xf8e832["timestamp"]["getTime"]()) && (_0x2958c6["push"](_0x1167ba), _0x4c0d14++);
      });
      var _0x3c8b68 = [];
      Object["keys"](_0x2d8c5b["entries"])["forEach"](function (_0x4fa6f7) {
        !_0x11c3a2["entries"][_0x4fa6f7] && (_0x3c8b68["push"](_0x4fa6f7), _0x4c0d14++);
      });
      if (!_0x4c0d14) return _0x5007a7(null);
      var _0x4c5ef7 = ![], _0x295afa = _0x11c3a2["type"] === "remote" ? _0x11c3a2["db"] : _0x2d8c5b["db"], _0x2c7c60 = _0x295afa["transaction"]([_0x7a5984["DB_STORE_NAME"]], "readwrite"), _0x2397b5 = _0x2c7c60["objectStore"](_0x7a5984["DB_STORE_NAME"]);
      function _0x584164(_0x1cee41) {
        if (_0x1cee41 && !_0x4c5ef7) return _0x4c5ef7 = !![], _0x5007a7(_0x1cee41);
      }
      _0x2c7c60["onerror"] = _0x1050f4 => {
        _0x584164(this["error"]), _0x1050f4["preventDefault"]();
      }, _0x2c7c60["oncomplete"] = _0x3ecf1d => {
        !_0x4c5ef7 && _0x5007a7(null);
      }, _0x2958c6["sort"]()["forEach"](_0x3c20e7 => {
        _0x2d8c5b["type"] === "local" ? _0x7a5984["loadRemoteEntry"](_0x2397b5, _0x3c20e7, (_0x22285b, _0x397f6f) => {
          if (_0x22285b) return _0x584164(_0x22285b);
          _0x7a5984["storeLocalEntry"](_0x3c20e7, _0x397f6f, _0x584164);
        }) : _0x7a5984["loadLocalEntry"](_0x3c20e7, (_0x5d76f4, _0xfa0f26) => {
          if (_0x5d76f4) return _0x584164(_0x5d76f4);
          _0x7a5984["storeRemoteEntry"](_0x2397b5, _0x3c20e7, _0xfa0f26, _0x584164);
        });
      }), _0x3c8b68["sort"]()["reverse"]()["forEach"](_0x44be10 => {
        _0x2d8c5b["type"] === "local" ? _0x7a5984["removeLocalEntry"](_0x44be10, _0x584164) : _0x7a5984["removeRemoteEntry"](_0x2397b5, _0x44be10, _0x584164);
      });
    }}, _0x4bafa4 = {root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: null, currentPath: "/", initialized: ![], ignorePermissions: !![], ErrnoError: null, genericErrors: {}, filesystems: null, syncFSRequests: 0, lookupPath: (_0x2cd37d, _0x597ea9 = {}) => {
      _0x2cd37d = _0x572ab1["resolve"](_0x4bafa4["cwd"](), _0x2cd37d);
      if (!_0x2cd37d) return {path: "", node: null};
      var _0x15aade = {follow_mount: !![], recurse_count: 0};
      _0x597ea9 = Object["assign"](_0x15aade, _0x597ea9);
      if (_0x597ea9["recurse_count"] > 8) throw new _0x4bafa4["ErrnoError"](32);
      var _0x1d0dd5 = _0xaacee2["normalizeArray"](_0x2cd37d["split"]("/")["filter"](_0x10c7f2 => !!_0x10c7f2), ![]), _0x4c44d6 = _0x4bafa4["root"], _0x3e47d6 = "/";
      for (var _0x16d92b = 0; _0x16d92b < _0x1d0dd5["length"]; _0x16d92b++) {
        var _0x4546ad = _0x16d92b === _0x1d0dd5["length"] - 1;
        if (_0x4546ad && _0x597ea9["parent"]) break;
        _0x4c44d6 = _0x4bafa4["lookupNode"](_0x4c44d6, _0x1d0dd5[_0x16d92b]), _0x3e47d6 = _0xaacee2["join2"](_0x3e47d6, _0x1d0dd5[_0x16d92b]);
        _0x4bafa4["isMountpoint"](_0x4c44d6) && ((!_0x4546ad || _0x4546ad && _0x597ea9["follow_mount"]) && (_0x4c44d6 = _0x4c44d6["mounted"]["root"]));
        if (!_0x4546ad || _0x597ea9["follow"]) {
          var _0x71957d = 0;
          while (_0x4bafa4["isLink"](_0x4c44d6["mode"])) {
            var _0x3899d3 = _0x4bafa4["readlink"](_0x3e47d6);
            _0x3e47d6 = _0x572ab1["resolve"](_0xaacee2["dirname"](_0x3e47d6), _0x3899d3);
            var _0x362ec9 = _0x4bafa4["lookupPath"](_0x3e47d6, {recurse_count: _0x597ea9["recurse_count"] + 1});
            _0x4c44d6 = _0x362ec9["node"];
            if (_0x71957d++ > 40) throw new _0x4bafa4["ErrnoError"](32);
          }
        }
      }
      return {path: _0x3e47d6, node: _0x4c44d6};
    }, getPath: _0x3cbe4 => {
      var _0x339d2c;
      while (!![]) {
        if (_0x4bafa4["isRoot"](_0x3cbe4)) {
          var _0x275104 = _0x3cbe4["mount"]["mountpoint"];
          if (!_0x339d2c) return _0x275104;
          return _0x275104[_0x275104["length"] - 1] !== "/" ? _0x275104 + "/" + _0x339d2c : _0x275104 + _0x339d2c;
        }
        _0x339d2c = _0x339d2c ? _0x3cbe4["name"] + "/" + _0x339d2c : _0x3cbe4["name"], _0x3cbe4 = _0x3cbe4["parent"];
      }
    }, hashName: (_0x57f93f, _0x3a1da6) => {
      var _0x5155d5 = 0;
      for (var _0x349bf8 = 0; _0x349bf8 < _0x3a1da6["length"]; _0x349bf8++) {
        _0x5155d5 = (_0x5155d5 << 5) - _0x5155d5 + _0x3a1da6["charCodeAt"](_0x349bf8) | 0;
      }
      return (_0x57f93f + _0x5155d5 >>> 0) % _0x4bafa4["nameTable"]["length"];
    }, hashAddNode: _0x47c356 => {
      var _0x24dc5a = _0x4bafa4["hashName"](_0x47c356["parent"]["id"], _0x47c356["name"]);
      _0x47c356["name_next"] = _0x4bafa4["nameTable"][_0x24dc5a], _0x4bafa4["nameTable"][_0x24dc5a] = _0x47c356;
    }, hashRemoveNode: _0x5042a3 => {
      var _0x2d7649 = _0x4bafa4["hashName"](_0x5042a3["parent"]["id"], _0x5042a3["name"]);
      if (_0x4bafa4["nameTable"][_0x2d7649] === _0x5042a3) _0x4bafa4["nameTable"][_0x2d7649] = _0x5042a3["name_next"]; else {
        var _0x586573 = _0x4bafa4["nameTable"][_0x2d7649];
        while (_0x586573) {
          if (_0x586573["name_next"] === _0x5042a3) {
            _0x586573["name_next"] = _0x5042a3["name_next"];
            break;
          }
          _0x586573 = _0x586573["name_next"];
        }
      }
    }, lookupNode: (_0x1b003d, _0x1aa590) => {
      var _0x44ba29 = _0x4bafa4["mayLookup"](_0x1b003d);
      if (_0x44ba29) throw new _0x4bafa4["ErrnoError"](_0x44ba29, _0x1b003d);
      var _0x4ade3e = _0x4bafa4["hashName"](_0x1b003d["id"], _0x1aa590);
      for (var _0x186d31 = _0x4bafa4["nameTable"][_0x4ade3e]; _0x186d31; _0x186d31 = _0x186d31["name_next"]) {
        var _0x1da795 = _0x186d31["name"];
        if (_0x186d31["parent"]["id"] === _0x1b003d["id"] && _0x1da795 === _0x1aa590) return _0x186d31;
      }
      return _0x4bafa4["lookup"](_0x1b003d, _0x1aa590);
    }, createNode: (_0x37a7e1, _0x3211b1, _0x2da9f9, _0x23873c) => {
      var _0x15a06e = new _0x4bafa4["FSNode"](_0x37a7e1, _0x3211b1, _0x2da9f9, _0x23873c);
      return _0x4bafa4["hashAddNode"](_0x15a06e), _0x15a06e;
    }, destroyNode: _0x516546 => {
      _0x4bafa4["hashRemoveNode"](_0x516546);
    }, isRoot: _0x3ff92b => {
      return _0x3ff92b === _0x3ff92b["parent"];
    }, isMountpoint: _0x5d37f2 => {
      return !!_0x5d37f2["mounted"];
    }, isFile: _0x1ccab9 => {
      return (_0x1ccab9 & 61440) === 32768;
    }, isDir: _0x523d3a => {
      return (_0x523d3a & 61440) === 16384;
    }, isLink: _0xbe5636 => {
      return (_0xbe5636 & 61440) === 40960;
    }, isChrdev: _0x2c9a7e => {
      return (_0x2c9a7e & 61440) === 8192;
    }, isBlkdev: _0x3063f5 => {
      return (_0x3063f5 & 61440) === 24576;
    }, isFIFO: _0x351423 => {
      return (_0x351423 & 61440) === 4096;
    }, isSocket: _0x3a08f6 => {
      return (_0x3a08f6 & 49152) === 49152;
    }, flagModes: {r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090}, modeStringToFlags: _0x2da047 => {
      var _0x3cb7db = _0x4bafa4["flagModes"][_0x2da047];
      if (typeof _0x3cb7db == "undefined") throw new Error("Unknown file open mode: " + _0x2da047);
      return _0x3cb7db;
    }, flagsToPermissionString: _0x3471c4 => {
      var _0x248627 = ["r", "w", "rw"][_0x3471c4 & 3];
      return _0x3471c4 & 512 && (_0x248627 += "w"), _0x248627;
    }, nodePermissions: (_0x225f60, _0x1a4a61) => {
      if (_0x4bafa4["ignorePermissions"]) return 0;
      if (_0x1a4a61["includes"]("r") && !(_0x225f60["mode"] & 292)) return 2; else {
        if (_0x1a4a61["includes"]("w") && !(_0x225f60["mode"] & 146)) return 2; else {
          if (_0x1a4a61["includes"]("x") && !(_0x225f60["mode"] & 73)) return 2;
        }
      }
      return 0;
    }, mayLookup: _0x5150a6 => {
      var _0x17922f = _0x4bafa4["nodePermissions"](_0x5150a6, "x");
      if (_0x17922f) return _0x17922f;
      if (!_0x5150a6["node_ops"]["lookup"]) return 2;
      return 0;
    }, mayCreate: (_0x2596d0, _0x5087d2) => {
      try {
        var _0x1583c2 = _0x4bafa4["lookupNode"](_0x2596d0, _0x5087d2);
        return 20;
      } catch (_0x3e7b5d) {}
      return _0x4bafa4["nodePermissions"](_0x2596d0, "wx");
    }, mayDelete: (_0x21a7dd, _0x5eb7a5, _0x4a8956) => {
      var _0x54e69c;
      try {
        _0x54e69c = _0x4bafa4["lookupNode"](_0x21a7dd, _0x5eb7a5);
      } catch (_0x1c2109) {
        return _0x1c2109["errno"];
      }
      var _0x50259c = _0x4bafa4["nodePermissions"](_0x21a7dd, "wx");
      if (_0x50259c) return _0x50259c;
      if (_0x4a8956) {
        if (!_0x4bafa4["isDir"](_0x54e69c["mode"])) return 54;
        if (_0x4bafa4["isRoot"](_0x54e69c) || _0x4bafa4["getPath"](_0x54e69c) === _0x4bafa4["cwd"]()) return 10;
      } else {
        if (_0x4bafa4["isDir"](_0x54e69c["mode"])) return 31;
      }
      return 0;
    }, mayOpen: (_0x11d682, _0x341845) => {
      if (!_0x11d682) return 44;
      if (_0x4bafa4["isLink"](_0x11d682["mode"])) return 32; else {
        if (_0x4bafa4["isDir"](_0x11d682["mode"])) {
          if (_0x4bafa4["flagsToPermissionString"](_0x341845) !== "r" || _0x341845 & 512) return 31;
        }
      }
      return _0x4bafa4["nodePermissions"](_0x11d682, _0x4bafa4["flagsToPermissionString"](_0x341845));
    }, MAX_OPEN_FDS: 4096, nextfd: (_0xfcdcbe = 0, _0x588f55 = _0x4bafa4["MAX_OPEN_FDS"]) => {
      for (var _0x2477eb = _0xfcdcbe; _0x2477eb <= _0x588f55; _0x2477eb++) {
        if (!_0x4bafa4["streams"][_0x2477eb]) return _0x2477eb;
      }
      throw new _0x4bafa4["ErrnoError"](33);
    }, getStream: _0x145753 => _0x4bafa4["streams"][_0x145753], createStream: (_0x47e8da, _0x4dce0f, _0x5d82a7) => {
      !_0x4bafa4["FSStream"] && (_0x4bafa4["FSStream"] = function () {}, _0x4bafa4["FSStream"]["prototype"] = {object: {get: function () {
        return this["node"];
      }, set: function (_0x59b649) {
        this["node"] = _0x59b649;
      }}, isRead: {get: function () {
        return (this["flags"] & 2097155) !== 1;
      }}, isWrite: {get: function () {
        return (this["flags"] & 2097155) !== 0;
      }}, isAppend: {get: function () {
        return this["flags"] & 1024;
      }}});
      _0x47e8da = Object["assign"](new _0x4bafa4["FSStream"], _0x47e8da);
      var _0x1d0493 = _0x4bafa4["nextfd"](_0x4dce0f, _0x5d82a7);
      return _0x47e8da["fd"] = _0x1d0493, _0x4bafa4["streams"][_0x1d0493] = _0x47e8da, _0x47e8da;
    }, closeStream: _0x543579 => {
      _0x4bafa4["streams"][_0x543579] = null;
    }, chrdev_stream_ops: {open: _0x537284 => {
      var _0x59aadb = _0x4bafa4["getDevice"](_0x537284["node"]["rdev"]);
      _0x537284["stream_ops"] = _0x59aadb["stream_ops"], _0x537284["stream_ops"]["open"] && _0x537284["stream_ops"]["open"](_0x537284);
    }, llseek: () => {
      throw new _0x4bafa4["ErrnoError"](70);
    }}, major: _0x2cfb78 => _0x2cfb78 >> 8, minor: _0x1c8eb0 => _0x1c8eb0 & 255, makedev: (_0x417170, _0x5960c3) => _0x417170 << 8 | _0x5960c3, registerDevice: (_0x358e78, _0x3c76b9) => {
      _0x4bafa4["devices"][_0x358e78] = {stream_ops: _0x3c76b9};
    }, getDevice: _0x35f3c5 => _0x4bafa4["devices"][_0x35f3c5], getMounts: _0x2085e3 => {
      var _0x234319 = [], _0x9c07c1 = [_0x2085e3];
      while (_0x9c07c1["length"]) {
        var _0x4a720d = _0x9c07c1["pop"]();
        _0x234319["push"](_0x4a720d), _0x9c07c1["push"]["apply"](_0x9c07c1, _0x4a720d["mounts"]);
      }
      return _0x234319;
    }, syncfs: (_0x161bc5, _0x2a3ba4) => {
      typeof _0x161bc5 == "function" && (_0x2a3ba4 = _0x161bc5, _0x161bc5 = ![]);
      _0x4bafa4["syncFSRequests"]++;
      _0x4bafa4["syncFSRequests"] > 1 && _0x5c6428("warning: " + _0x4bafa4["syncFSRequests"] + " FS.syncfs operations in flight at once, probably just doing extra work");
      var _0x234dce = _0x4bafa4["getMounts"](_0x4bafa4["root"]["mount"]), _0x3ac994 = 0;
      function _0x148ddc(_0x254d84) {
        return _0x4bafa4["syncFSRequests"]--, _0x2a3ba4(_0x254d84);
      }
      function _0x507663(_0x1db0a4) {
        if (_0x1db0a4) {
          if (!_0x507663["errored"]) return _0x507663["errored"] = !![], _0x148ddc(_0x1db0a4);
          return;
        }
        ++_0x3ac994 >= _0x234dce["length"] && _0x148ddc(null);
      }
      _0x234dce["forEach"](_0xb7dd9b => {
        if (!_0xb7dd9b["type"]["syncfs"]) return _0x507663(null);
        _0xb7dd9b["type"]["syncfs"](_0xb7dd9b, _0x161bc5, _0x507663);
      });
    }, mount: (_0x3b48a5, _0xebbf86, _0x507480) => {
      var _0x88c43c = _0x507480 === "/", _0x19e3c5 = !_0x507480, _0x15f7e3;
      if (_0x88c43c && _0x4bafa4["root"]) throw new _0x4bafa4["ErrnoError"](10); else {
        if (!_0x88c43c && !_0x19e3c5) {
          var _0x43605c = _0x4bafa4["lookupPath"](_0x507480, {follow_mount: ![]});
          _0x507480 = _0x43605c["path"], _0x15f7e3 = _0x43605c["node"];
          if (_0x4bafa4["isMountpoint"](_0x15f7e3)) throw new _0x4bafa4["ErrnoError"](10);
          if (!_0x4bafa4["isDir"](_0x15f7e3["mode"])) throw new _0x4bafa4["ErrnoError"](54);
        }
      }
      var _0x16747c = {type: _0x3b48a5, opts: _0xebbf86, mountpoint: _0x507480, mounts: []}, _0x3c4c15 = _0x3b48a5["mount"](_0x16747c);
      _0x3c4c15["mount"] = _0x16747c, _0x16747c["root"] = _0x3c4c15;
      if (_0x88c43c) _0x4bafa4["root"] = _0x3c4c15; else _0x15f7e3 && (_0x15f7e3["mounted"] = _0x16747c, _0x15f7e3["mount"] && _0x15f7e3["mount"]["mounts"]["push"](_0x16747c));
      return _0x3c4c15;
    }, unmount: _0x5c50ba => {
      var _0xf9b11a = _0x4bafa4["lookupPath"](_0x5c50ba, {follow_mount: ![]});
      if (!_0x4bafa4["isMountpoint"](_0xf9b11a["node"])) throw new _0x4bafa4["ErrnoError"](28);
      var _0x40dd74 = _0xf9b11a["node"], _0x5b6d02 = _0x40dd74["mounted"], _0x1b7e16 = _0x4bafa4["getMounts"](_0x5b6d02);
      Object["keys"](_0x4bafa4["nameTable"])["forEach"](_0x4e3d29 => {
        var _0x2b91ef = _0x4bafa4["nameTable"][_0x4e3d29];
        while (_0x2b91ef) {
          var _0x99a956 = _0x2b91ef["name_next"];
          _0x1b7e16["includes"](_0x2b91ef["mount"]) && _0x4bafa4["destroyNode"](_0x2b91ef), _0x2b91ef = _0x99a956;
        }
      }), _0x40dd74["mounted"] = null;
      var _0x1053cb = _0x40dd74["mount"]["mounts"]["indexOf"](_0x5b6d02);
      _0x40dd74["mount"]["mounts"]["splice"](_0x1053cb, 1);
    }, lookup: (_0x223bf5, _0x2df553) => {
      return _0x223bf5["node_ops"]["lookup"](_0x223bf5, _0x2df553);
    }, mknod: (_0x412df7, _0x47ac0e, _0x3020b8) => {
      var _0x18df30 = _0x4bafa4["lookupPath"](_0x412df7, {parent: !![]}), _0x16a8bc = _0x18df30["node"], _0x4884ea = _0xaacee2["basename"](_0x412df7);
      if (!_0x4884ea || _0x4884ea === "." || _0x4884ea === "..") throw new _0x4bafa4["ErrnoError"](28);
      var _0x59925a = _0x4bafa4["mayCreate"](_0x16a8bc, _0x4884ea);
      if (_0x59925a) throw new _0x4bafa4["ErrnoError"](_0x59925a);
      if (!_0x16a8bc["node_ops"]["mknod"]) throw new _0x4bafa4["ErrnoError"](63);
      return _0x16a8bc["node_ops"]["mknod"](_0x16a8bc, _0x4884ea, _0x47ac0e, _0x3020b8);
    }, create: (_0x5d8341, _0x4af919) => {
      return _0x4af919 = _0x4af919 !== undefined ? _0x4af919 : 438, _0x4af919 &= 4095, _0x4af919 |= 32768, _0x4bafa4["mknod"](_0x5d8341, _0x4af919, 0);
    }, mkdir: (_0x97cb65, _0x777fe5) => {
      return _0x777fe5 = _0x777fe5 !== undefined ? _0x777fe5 : 511, _0x777fe5 &= 511 | 512, _0x777fe5 |= 16384, _0x4bafa4["mknod"](_0x97cb65, _0x777fe5, 0);
    }, mkdirTree: (_0x48ae92, _0xfe4b91) => {
      var _0x1c113c = _0x48ae92["split"]("/"), _0x554cc0 = "";
      for (var _0x4b04c3 = 0; _0x4b04c3 < _0x1c113c["length"]; ++_0x4b04c3) {
        if (!_0x1c113c[_0x4b04c3]) continue;
        _0x554cc0 += "/" + _0x1c113c[_0x4b04c3];
        try {
          _0x4bafa4["mkdir"](_0x554cc0, _0xfe4b91);
        } catch (_0x9c0179) {
          if (_0x9c0179["errno"] != 20) throw _0x9c0179;
        }
      }
    }, mkdev: (_0x2b0f51, _0x3ee94f, _0x5e84dd) => {
      return typeof _0x5e84dd == "undefined" && (_0x5e84dd = _0x3ee94f, _0x3ee94f = 438), _0x3ee94f |= 8192, _0x4bafa4["mknod"](_0x2b0f51, _0x3ee94f, _0x5e84dd);
    }, symlink: (_0x2bff41, _0x1754de) => {
      if (!_0x572ab1["resolve"](_0x2bff41)) throw new _0x4bafa4["ErrnoError"](44);
      var _0x527dcc = _0x4bafa4["lookupPath"](_0x1754de, {parent: !![]}), _0x4ade95 = _0x527dcc["node"];
      if (!_0x4ade95) throw new _0x4bafa4["ErrnoError"](44);
      var _0x20d10b = _0xaacee2["basename"](_0x1754de), _0x5c3f27 = _0x4bafa4["mayCreate"](_0x4ade95, _0x20d10b);
      if (_0x5c3f27) throw new _0x4bafa4["ErrnoError"](_0x5c3f27);
      if (!_0x4ade95["node_ops"]["symlink"]) throw new _0x4bafa4["ErrnoError"](63);
      return _0x4ade95["node_ops"]["symlink"](_0x4ade95, _0x20d10b, _0x2bff41);
    }, rename: (_0x462b43, _0x46858f) => {
      var _0x3eeff5 = _0xaacee2["dirname"](_0x462b43), _0x4257d2 = _0xaacee2["dirname"](_0x46858f), _0x163ad6 = _0xaacee2["basename"](_0x462b43), _0x84cb28 = _0xaacee2["basename"](_0x46858f), _0x2f3ccd, _0x3b0715, _0x3c7c92;
      _0x2f3ccd = _0x4bafa4["lookupPath"](_0x462b43, {parent: !![]}), _0x3b0715 = _0x2f3ccd["node"], _0x2f3ccd = _0x4bafa4["lookupPath"](_0x46858f, {parent: !![]}), _0x3c7c92 = _0x2f3ccd["node"];
      if (!_0x3b0715 || !_0x3c7c92) throw new _0x4bafa4["ErrnoError"](44);
      if (_0x3b0715["mount"] !== _0x3c7c92["mount"]) throw new _0x4bafa4["ErrnoError"](75);
      var _0x671455 = _0x4bafa4["lookupNode"](_0x3b0715, _0x163ad6), _0x473957 = _0x572ab1["relative"](_0x462b43, _0x4257d2);
      if (_0x473957["charAt"](0) !== ".") throw new _0x4bafa4["ErrnoError"](28);
      _0x473957 = _0x572ab1["relative"](_0x46858f, _0x3eeff5);
      if (_0x473957["charAt"](0) !== ".") throw new _0x4bafa4["ErrnoError"](55);
      var _0x31e7a6;
      try {
        _0x31e7a6 = _0x4bafa4["lookupNode"](_0x3c7c92, _0x84cb28);
      } catch (_0x5f0c7c) {}
      if (_0x671455 === _0x31e7a6) return;
      var _0x2eaa39 = _0x4bafa4["isDir"](_0x671455["mode"]), _0x3ab048 = _0x4bafa4["mayDelete"](_0x3b0715, _0x163ad6, _0x2eaa39);
      if (_0x3ab048) throw new _0x4bafa4["ErrnoError"](_0x3ab048);
      _0x3ab048 = _0x31e7a6 ? _0x4bafa4["mayDelete"](_0x3c7c92, _0x84cb28, _0x2eaa39) : _0x4bafa4["mayCreate"](_0x3c7c92, _0x84cb28);
      if (_0x3ab048) throw new _0x4bafa4["ErrnoError"](_0x3ab048);
      if (!_0x3b0715["node_ops"]["rename"]) throw new _0x4bafa4["ErrnoError"](63);
      if (_0x4bafa4["isMountpoint"](_0x671455) || _0x31e7a6 && _0x4bafa4["isMountpoint"](_0x31e7a6)) throw new _0x4bafa4["ErrnoError"](10);
      if (_0x3c7c92 !== _0x3b0715) {
        _0x3ab048 = _0x4bafa4["nodePermissions"](_0x3b0715, "w");
        if (_0x3ab048) throw new _0x4bafa4["ErrnoError"](_0x3ab048);
      }
      _0x4bafa4["hashRemoveNode"](_0x671455);
      try {
        _0x3b0715["node_ops"]["rename"](_0x671455, _0x3c7c92, _0x84cb28);
      } catch (_0x5c2846) {
        throw _0x5c2846;
      } finally {
        _0x4bafa4["hashAddNode"](_0x671455);
      }
    }, rmdir: _0x587000 => {
      var _0x2a5b66 = _0x4bafa4["lookupPath"](_0x587000, {parent: !![]}), _0x10689d = _0x2a5b66["node"], _0xf243c = _0xaacee2["basename"](_0x587000), _0x29514c = _0x4bafa4["lookupNode"](_0x10689d, _0xf243c), _0xcef12b = _0x4bafa4["mayDelete"](_0x10689d, _0xf243c, !![]);
      if (_0xcef12b) throw new _0x4bafa4["ErrnoError"](_0xcef12b);
      if (!_0x10689d["node_ops"]["rmdir"]) throw new _0x4bafa4["ErrnoError"](63);
      if (_0x4bafa4["isMountpoint"](_0x29514c)) throw new _0x4bafa4["ErrnoError"](10);
      _0x10689d["node_ops"]["rmdir"](_0x10689d, _0xf243c), _0x4bafa4["destroyNode"](_0x29514c);
    }, readdir: _0x18cdb6 => {
      var _0x1e1d34 = _0x4bafa4["lookupPath"](_0x18cdb6, {follow: !![]}), _0x3f0bc5 = _0x1e1d34["node"];
      if (!_0x3f0bc5["node_ops"]["readdir"]) throw new _0x4bafa4["ErrnoError"](54);
      return _0x3f0bc5["node_ops"]["readdir"](_0x3f0bc5);
    }, unlink: _0x23a58f => {
      var _0x399780 = _0x4bafa4["lookupPath"](_0x23a58f, {parent: !![]}), _0x100ac4 = _0x399780["node"];
      if (!_0x100ac4) throw new _0x4bafa4["ErrnoError"](44);
      var _0x2d4aef = _0xaacee2["basename"](_0x23a58f), _0x57e82e = _0x4bafa4["lookupNode"](_0x100ac4, _0x2d4aef), _0x3c31fb = _0x4bafa4["mayDelete"](_0x100ac4, _0x2d4aef, ![]);
      if (_0x3c31fb) throw new _0x4bafa4["ErrnoError"](_0x3c31fb);
      if (!_0x100ac4["node_ops"]["unlink"]) throw new _0x4bafa4["ErrnoError"](63);
      if (_0x4bafa4["isMountpoint"](_0x57e82e)) throw new _0x4bafa4["ErrnoError"](10);
      _0x100ac4["node_ops"]["unlink"](_0x100ac4, _0x2d4aef), _0x4bafa4["destroyNode"](_0x57e82e);
    }, readlink: _0x3562d => {
      var _0x5e856e = _0x4bafa4["lookupPath"](_0x3562d), _0x1c9d22 = _0x5e856e["node"];
      if (!_0x1c9d22) throw new _0x4bafa4["ErrnoError"](44);
      if (!_0x1c9d22["node_ops"]["readlink"]) throw new _0x4bafa4["ErrnoError"](28);
      return _0x572ab1["resolve"](_0x4bafa4["getPath"](_0x1c9d22["parent"]), _0x1c9d22["node_ops"]["readlink"](_0x1c9d22));
    }, stat: (_0x2ebaac, _0x1b2478) => {
      var _0x24dfab = _0x4bafa4["lookupPath"](_0x2ebaac, {follow: !_0x1b2478}), _0x53480d = _0x24dfab["node"];
      if (!_0x53480d) throw new _0x4bafa4["ErrnoError"](44);
      if (!_0x53480d["node_ops"]["getattr"]) throw new _0x4bafa4["ErrnoError"](63);
      return _0x53480d["node_ops"]["getattr"](_0x53480d);
    }, lstat: _0x57303e => {
      return _0x4bafa4["stat"](_0x57303e, !![]);
    }, chmod: (_0x295277, _0x300f58, _0x40e1a6) => {
      var _0x28145d;
      if (typeof _0x295277 == "string") {
        var _0x5f4705 = _0x4bafa4["lookupPath"](_0x295277, {follow: !_0x40e1a6});
        _0x28145d = _0x5f4705["node"];
      } else _0x28145d = _0x295277;
      if (!_0x28145d["node_ops"]["setattr"]) throw new _0x4bafa4["ErrnoError"](63);
      _0x28145d["node_ops"]["setattr"](_0x28145d, {mode: _0x300f58 & 4095 | _0x28145d["mode"] & ~4095, timestamp: Date["now"]()});
    }, lchmod: (_0xcd0439, _0x57bf66) => {
      _0x4bafa4["chmod"](_0xcd0439, _0x57bf66, !![]);
    }, fchmod: (_0x486bc5, _0x44db67) => {
      var _0x4dd45c = _0x4bafa4["getStream"](_0x486bc5);
      if (!_0x4dd45c) throw new _0x4bafa4["ErrnoError"](8);
      _0x4bafa4["chmod"](_0x4dd45c["node"], _0x44db67);
    }, chown: (_0x1756af, _0x212dff, _0x5d1c83, _0x49a0c7) => {
      var _0xab0494;
      if (typeof _0x1756af == "string") {
        var _0x3624b6 = _0x4bafa4["lookupPath"](_0x1756af, {follow: !_0x49a0c7});
        _0xab0494 = _0x3624b6["node"];
      } else _0xab0494 = _0x1756af;
      if (!_0xab0494["node_ops"]["setattr"]) throw new _0x4bafa4["ErrnoError"](63);
      _0xab0494["node_ops"]["setattr"](_0xab0494, {timestamp: Date["now"]()});
    }, lchown: (_0x98d36c, _0x544969, _0x1bc41a) => {
      _0x4bafa4["chown"](_0x98d36c, _0x544969, _0x1bc41a, !![]);
    }, fchown: (_0x5ea8ba, _0x574ccf, _0xcc054b) => {
      var _0x54a117 = _0x4bafa4["getStream"](_0x5ea8ba);
      if (!_0x54a117) throw new _0x4bafa4["ErrnoError"](8);
      _0x4bafa4["chown"](_0x54a117["node"], _0x574ccf, _0xcc054b);
    }, truncate: (_0x14d0cd, _0x49c708) => {
      if (_0x49c708 < 0) throw new _0x4bafa4["ErrnoError"](28);
      var _0x363d1d;
      if (typeof _0x14d0cd == "string") {
        var _0x33a624 = _0x4bafa4["lookupPath"](_0x14d0cd, {follow: !![]});
        _0x363d1d = _0x33a624["node"];
      } else _0x363d1d = _0x14d0cd;
      if (!_0x363d1d["node_ops"]["setattr"]) throw new _0x4bafa4["ErrnoError"](63);
      if (_0x4bafa4["isDir"](_0x363d1d["mode"])) throw new _0x4bafa4["ErrnoError"](31);
      if (!_0x4bafa4["isFile"](_0x363d1d["mode"])) throw new _0x4bafa4["ErrnoError"](28);
      var _0x2745f1 = _0x4bafa4["nodePermissions"](_0x363d1d, "w");
      if (_0x2745f1) throw new _0x4bafa4["ErrnoError"](_0x2745f1);
      _0x363d1d["node_ops"]["setattr"](_0x363d1d, {size: _0x49c708, timestamp: Date["now"]()});
    }, ftruncate: (_0x685cab, _0x341a14) => {
      var _0x1a8551 = _0x4bafa4["getStream"](_0x685cab);
      if (!_0x1a8551) throw new _0x4bafa4["ErrnoError"](8);
      if ((_0x1a8551["flags"] & 2097155) === 0) throw new _0x4bafa4["ErrnoError"](28);
      _0x4bafa4["truncate"](_0x1a8551["node"], _0x341a14);
    }, utime: (_0x35127c, _0x4737c2, _0x22a24f) => {
      var _0x90ca96 = _0x4bafa4["lookupPath"](_0x35127c, {follow: !![]}), _0x25463b = _0x90ca96["node"];
      _0x25463b["node_ops"]["setattr"](_0x25463b, {timestamp: Math["max"](_0x4737c2, _0x22a24f)});
    }, open: (_0x507742, _0x4baee4, _0x5c9824, _0x3867ee, _0xf764bd) => {
      if (_0x507742 === "") throw new _0x4bafa4["ErrnoError"](44);
      _0x4baee4 = typeof _0x4baee4 == "string" ? _0x4bafa4["modeStringToFlags"](_0x4baee4) : _0x4baee4, _0x5c9824 = typeof _0x5c9824 == "undefined" ? 438 : _0x5c9824;
      _0x4baee4 & 64 ? _0x5c9824 = _0x5c9824 & 4095 | 32768 : _0x5c9824 = 0;
      var _0x3949fe;
      if (typeof _0x507742 == "object") _0x3949fe = _0x507742; else {
        _0x507742 = _0xaacee2["normalize"](_0x507742);
        try {
          var _0x378fce = _0x4bafa4["lookupPath"](_0x507742, {follow: !(_0x4baee4 & 131072)});
          _0x3949fe = _0x378fce["node"];
        } catch (_0x389c0d) {}
      }
      var _0x5606fa = ![];
      if (_0x4baee4 & 64) {
        if (_0x3949fe) {
          if (_0x4baee4 & 128) throw new _0x4bafa4["ErrnoError"](20);
        } else _0x3949fe = _0x4bafa4["mknod"](_0x507742, _0x5c9824, 0), _0x5606fa = !![];
      }
      if (!_0x3949fe) throw new _0x4bafa4["ErrnoError"](44);
      _0x4bafa4["isChrdev"](_0x3949fe["mode"]) && (_0x4baee4 &= ~512);
      if (_0x4baee4 & 65536 && !_0x4bafa4["isDir"](_0x3949fe["mode"])) throw new _0x4bafa4["ErrnoError"](54);
      if (!_0x5606fa) {
        var _0x39f5f9 = _0x4bafa4["mayOpen"](_0x3949fe, _0x4baee4);
        if (_0x39f5f9) throw new _0x4bafa4["ErrnoError"](_0x39f5f9);
      }
      _0x4baee4 & 512 && _0x4bafa4["truncate"](_0x3949fe, 0);
      _0x4baee4 &= ~(128 | 512 | 131072);
      var _0x51c9e9 = _0x4bafa4["createStream"]({node: _0x3949fe, path: _0x4bafa4["getPath"](_0x3949fe), flags: _0x4baee4, seekable: !![], position: 0, stream_ops: _0x3949fe["stream_ops"], ungotten: [], error: ![]}, _0x3867ee, _0xf764bd);
      _0x51c9e9["stream_ops"]["open"] && _0x51c9e9["stream_ops"]["open"](_0x51c9e9);
      if (_0x35a16e["logReadFiles"] && !(_0x4baee4 & 1)) {
        if (!_0x4bafa4["readFiles"]) _0x4bafa4["readFiles"] = {};
        !(_0x507742 in _0x4bafa4["readFiles"]) && (_0x4bafa4["readFiles"][_0x507742] = 1);
      }
      return _0x51c9e9;
    }, close: _0x4f5a24 => {
      if (_0x4bafa4["isClosed"](_0x4f5a24)) throw new _0x4bafa4["ErrnoError"](8);
      if (_0x4f5a24["getdents"]) _0x4f5a24["getdents"] = null;
      try {
        _0x4f5a24["stream_ops"]["close"] && _0x4f5a24["stream_ops"]["close"](_0x4f5a24);
      } catch (_0x42e851) {
        throw _0x42e851;
      } finally {
        _0x4bafa4["closeStream"](_0x4f5a24["fd"]);
      }
      _0x4f5a24["fd"] = null;
    }, isClosed: _0x3aca06 => {
      return _0x3aca06["fd"] === null;
    }, llseek: (_0x422fcc, _0x2f5c3d, _0x59cfdb) => {
      if (_0x4bafa4["isClosed"](_0x422fcc)) throw new _0x4bafa4["ErrnoError"](8);
      if (!_0x422fcc["seekable"] || !_0x422fcc["stream_ops"]["llseek"]) throw new _0x4bafa4["ErrnoError"](70);
      if (_0x59cfdb != 0 && _0x59cfdb != 1 && _0x59cfdb != 2) throw new _0x4bafa4["ErrnoError"](28);
      return _0x422fcc["position"] = _0x422fcc["stream_ops"]["llseek"](_0x422fcc, _0x2f5c3d, _0x59cfdb), _0x422fcc["ungotten"] = [], _0x422fcc["position"];
    }, read: (_0xb25a58, _0x47d955, _0xa2994d, _0x582147, _0x54ebcb) => {
      if (_0x582147 < 0 || _0x54ebcb < 0) throw new _0x4bafa4["ErrnoError"](28);
      if (_0x4bafa4["isClosed"](_0xb25a58)) throw new _0x4bafa4["ErrnoError"](8);
      if ((_0xb25a58["flags"] & 2097155) === 1) throw new _0x4bafa4["ErrnoError"](8);
      if (_0x4bafa4["isDir"](_0xb25a58["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](31);
      if (!_0xb25a58["stream_ops"]["read"]) throw new _0x4bafa4["ErrnoError"](28);
      var _0x586183 = typeof _0x54ebcb != "undefined";
      if (!_0x586183) _0x54ebcb = _0xb25a58["position"]; else {
        if (!_0xb25a58["seekable"]) throw new _0x4bafa4["ErrnoError"](70);
      }
      var _0x11db01 = _0xb25a58["stream_ops"]["read"](_0xb25a58, _0x47d955, _0xa2994d, _0x582147, _0x54ebcb);
      if (!_0x586183) _0xb25a58["position"] += _0x11db01;
      return _0x11db01;
    }, write: (_0x13fd2a, _0x376177, _0x42a5c2, _0x3acb72, _0x1149e4, _0x2dca4f) => {
      if (_0x3acb72 < 0 || _0x1149e4 < 0) throw new _0x4bafa4["ErrnoError"](28);
      if (_0x4bafa4["isClosed"](_0x13fd2a)) throw new _0x4bafa4["ErrnoError"](8);
      if ((_0x13fd2a["flags"] & 2097155) === 0) throw new _0x4bafa4["ErrnoError"](8);
      if (_0x4bafa4["isDir"](_0x13fd2a["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](31);
      if (!_0x13fd2a["stream_ops"]["write"]) throw new _0x4bafa4["ErrnoError"](28);
      _0x13fd2a["seekable"] && _0x13fd2a["flags"] & 1024 && _0x4bafa4["llseek"](_0x13fd2a, 0, 2);
      var _0x3135d6 = typeof _0x1149e4 != "undefined";
      if (!_0x3135d6) _0x1149e4 = _0x13fd2a["position"]; else {
        if (!_0x13fd2a["seekable"]) throw new _0x4bafa4["ErrnoError"](70);
      }
      var _0x3e58c5 = _0x13fd2a["stream_ops"]["write"](_0x13fd2a, _0x376177, _0x42a5c2, _0x3acb72, _0x1149e4, _0x2dca4f);
      if (!_0x3135d6) _0x13fd2a["position"] += _0x3e58c5;
      return _0x3e58c5;
    }, allocate: (_0x246545, _0x192461, _0x1054b8) => {
      if (_0x4bafa4["isClosed"](_0x246545)) throw new _0x4bafa4["ErrnoError"](8);
      if (_0x192461 < 0 || _0x1054b8 <= 0) throw new _0x4bafa4["ErrnoError"](28);
      if ((_0x246545["flags"] & 2097155) === 0) throw new _0x4bafa4["ErrnoError"](8);
      if (!_0x4bafa4["isFile"](_0x246545["node"]["mode"]) && !_0x4bafa4["isDir"](_0x246545["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](43);
      if (!_0x246545["stream_ops"]["allocate"]) throw new _0x4bafa4["ErrnoError"](138);
      _0x246545["stream_ops"]["allocate"](_0x246545, _0x192461, _0x1054b8);
    }, mmap: (_0x5e3bf5, _0x267635, _0x52a01a, _0x29c017, _0xb5da56, _0x10ba80) => {
      if ((_0xb5da56 & 2) !== 0 && (_0x10ba80 & 2) === 0 && (_0x5e3bf5["flags"] & 2097155) !== 2) throw new _0x4bafa4["ErrnoError"](2);
      if ((_0x5e3bf5["flags"] & 2097155) === 1) throw new _0x4bafa4["ErrnoError"](2);
      if (!_0x5e3bf5["stream_ops"]["mmap"]) throw new _0x4bafa4["ErrnoError"](43);
      return _0x5e3bf5["stream_ops"]["mmap"](_0x5e3bf5, _0x267635, _0x52a01a, _0x29c017, _0xb5da56, _0x10ba80);
    }, msync: (_0x41d603, _0x161316, _0x2278f9, _0x13460e, _0x5942ea) => {
      if (!_0x41d603 || !_0x41d603["stream_ops"]["msync"]) return 0;
      return _0x41d603["stream_ops"]["msync"](_0x41d603, _0x161316, _0x2278f9, _0x13460e, _0x5942ea);
    }, munmap: _0x5567af => 0, ioctl: (_0x1e557c, _0x5817dd, _0xae6857) => {
      if (!_0x1e557c["stream_ops"]["ioctl"]) throw new _0x4bafa4["ErrnoError"](59);
      return _0x1e557c["stream_ops"]["ioctl"](_0x1e557c, _0x5817dd, _0xae6857);
    }, readFile: (_0x1ae4a1, _0x24bdf5 = {}) => {
      _0x24bdf5["flags"] = _0x24bdf5["flags"] || 0, _0x24bdf5["encoding"] = _0x24bdf5["encoding"] || "binary";
      if (_0x24bdf5["encoding"] !== "utf8" && _0x24bdf5["encoding"] !== "binary") throw new Error('Invalid encoding type "' + _0x24bdf5["encoding"] + '"');
      var _0x8a2115, _0x528485 = _0x4bafa4["open"](_0x1ae4a1, _0x24bdf5["flags"]), _0x2f366c = _0x4bafa4["stat"](_0x1ae4a1), _0x1dd6e3 = _0x2f366c["size"], _0x2fd1f8 = new Uint8Array(_0x1dd6e3);
      _0x4bafa4["read"](_0x528485, _0x2fd1f8, 0, _0x1dd6e3, 0);
      if (_0x24bdf5["encoding"] === "utf8") _0x8a2115 = _0x1f8fa7(_0x2fd1f8, 0); else _0x24bdf5["encoding"] === "binary" && (_0x8a2115 = _0x2fd1f8);
      return _0x4bafa4["close"](_0x528485), _0x8a2115;
    }, writeFile: (_0x34cd64, _0x3b23c8, _0x3df347 = {}) => {
      _0x3df347["flags"] = _0x3df347["flags"] || 577;
      var _0x258ba9 = _0x4bafa4["open"](_0x34cd64, _0x3df347["flags"], _0x3df347["mode"]);
      if (typeof _0x3b23c8 == "string") {
        var _0x5ba722 = new Uint8Array(_0x4ab7d9(_0x3b23c8) + 1), _0x38d229 = _0x55ccb9(_0x3b23c8, _0x5ba722, 0, _0x5ba722["length"]);
        _0x4bafa4["write"](_0x258ba9, _0x5ba722, 0, _0x38d229, undefined, _0x3df347["canOwn"]);
      } else {
        if (ArrayBuffer["isView"](_0x3b23c8)) _0x4bafa4["write"](_0x258ba9, _0x3b23c8, 0, _0x3b23c8["byteLength"], undefined, _0x3df347["canOwn"]); else throw new Error("Unsupported data type");
      }
      _0x4bafa4["close"](_0x258ba9);
    }, cwd: () => _0x4bafa4["currentPath"], chdir: _0x5cf0dd => {
      var _0x152374 = _0x4bafa4["lookupPath"](_0x5cf0dd, {follow: !![]});
      if (_0x152374["node"] === null) throw new _0x4bafa4["ErrnoError"](44);
      if (!_0x4bafa4["isDir"](_0x152374["node"]["mode"])) throw new _0x4bafa4["ErrnoError"](54);
      var _0x227420 = _0x4bafa4["nodePermissions"](_0x152374["node"], "x");
      if (_0x227420) throw new _0x4bafa4["ErrnoError"](_0x227420);
      _0x4bafa4["currentPath"] = _0x152374["path"];
    }, createDefaultDirectories: () => {
      _0x4bafa4["mkdir"]("/tmp"), _0x4bafa4["mkdir"]("/home"), _0x4bafa4["mkdir"]("/home/web_user");
    }, createDefaultDevices: () => {
      _0x4bafa4["mkdir"]("/dev"), _0x4bafa4["registerDevice"](_0x4bafa4["makedev"](1, 3), {read: () => 0, write: (_0x428f0d, _0x599063, _0xf8ca78, _0x4a2c0a, _0x4cd24c) => _0x4a2c0a}), _0x4bafa4["mkdev"]("/dev/null", _0x4bafa4["makedev"](1, 3)), _0x3e280a["register"](_0x4bafa4["makedev"](5, 0), _0x3e280a["default_tty_ops"]), _0x3e280a["register"](_0x4bafa4["makedev"](6, 0), _0x3e280a["default_tty1_ops"]), _0x4bafa4["mkdev"]("/dev/tty", _0x4bafa4["makedev"](5, 0)), _0x4bafa4["mkdev"]("/dev/tty1", _0x4bafa4["makedev"](6, 0));
      var _0x27559b = _0x1cfdb5();
      _0x4bafa4["createDevice"]("/dev", "random", _0x27559b), _0x4bafa4["createDevice"]("/dev", "urandom", _0x27559b), _0x4bafa4["mkdir"]("/dev/shm"), _0x4bafa4["mkdir"]("/dev/shm/tmp");
    }, createSpecialDirectories: () => {
      _0x4bafa4["mkdir"]("/proc");
      var _0x4cca94 = _0x4bafa4["mkdir"]("/proc/self");
      _0x4bafa4["mkdir"]("/proc/self/fd"), _0x4bafa4["mount"]({mount: () => {
        var _0x14f678 = _0x4bafa4["createNode"](_0x4cca94, "fd", 16384 | 511, 73);
        return _0x14f678["node_ops"] = {lookup: (_0x2a4408, _0x12b1b5) => {
          var _0x55ddfe = +_0x12b1b5, _0x4aae04 = _0x4bafa4["getStream"](_0x55ddfe);
          if (!_0x4aae04) throw new _0x4bafa4["ErrnoError"](8);
          var _0x3df2de = {parent: null, mount: {mountpoint: "fake"}, node_ops: {readlink: () => _0x4aae04["path"]}};
          return _0x3df2de["parent"] = _0x3df2de, _0x3df2de;
        }}, _0x14f678;
      }}, {}, "/proc/self/fd");
    }, createStandardStreams: () => {
      _0x35a16e["stdin"] ? _0x4bafa4["createDevice"]("/dev", "stdin", _0x35a16e["stdin"]) : _0x4bafa4["symlink"]("/dev/tty", "/dev/stdin");
      _0x35a16e["stdout"] ? _0x4bafa4["createDevice"]("/dev", "stdout", null, _0x35a16e["stdout"]) : _0x4bafa4["symlink"]("/dev/tty", "/dev/stdout");
      _0x35a16e["stderr"] ? _0x4bafa4["createDevice"]("/dev", "stderr", null, _0x35a16e["stderr"]) : _0x4bafa4["symlink"]("/dev/tty1", "/dev/stderr");
      var _0x13020a = _0x4bafa4["open"]("/dev/stdin", 0), _0x4f2097 = _0x4bafa4["open"]("/dev/stdout", 1), _0xb1ced7 = _0x4bafa4["open"]("/dev/stderr", 1);
    }, ensureErrnoError: () => {
      if (_0x4bafa4["ErrnoError"]) return;
      _0x4bafa4["ErrnoError"] = function _0x1c723a(_0x29bb30, _0x3a8276) {
        this["node"] = _0x3a8276, this["setErrno"] = function (_0xeeb45f) {
          this["errno"] = _0xeeb45f;
        }, this["setErrno"](_0x29bb30), this["message"] = "FS error";
      }, _0x4bafa4["ErrnoError"]["prototype"] = new Error, _0x4bafa4["ErrnoError"]["prototype"]["constructor"] = _0x4bafa4["ErrnoError"], [44]["forEach"](_0x15b4a3 => {
        _0x4bafa4["genericErrors"][_0x15b4a3] = new _0x4bafa4["ErrnoError"](_0x15b4a3), _0x4bafa4["genericErrors"][_0x15b4a3]["stack"] = "<generic error, no stack>";
      });
    }, staticInit: () => {
      _0x4bafa4["ensureErrnoError"](), _0x4bafa4["nameTable"] = new Array(4096), _0x4bafa4["mount"](_0x3fcf6b, {}, "/"), _0x4bafa4["createDefaultDirectories"](), _0x4bafa4["createDefaultDevices"](), _0x4bafa4["createSpecialDirectories"](), _0x4bafa4["filesystems"] = {MEMFS: _0x3fcf6b, IDBFS: _0x7a5984};
    }, init: (_0x3dcf62, _0x22b651, _0x34be83) => {
      _0x4bafa4["init"]["initialized"] = !![], _0x4bafa4["ensureErrnoError"](), _0x35a16e["stdin"] = _0x3dcf62 || _0x35a16e["stdin"], _0x35a16e["stdout"] = _0x22b651 || _0x35a16e["stdout"], _0x35a16e["stderr"] = _0x34be83 || _0x35a16e["stderr"], _0x4bafa4["createStandardStreams"]();
    }, quit: () => {
      _0x4bafa4["init"]["initialized"] = ![];
      for (var _0xf6a0a1 = 0; _0xf6a0a1 < _0x4bafa4["streams"]["length"]; _0xf6a0a1++) {
        var _0x7d484b = _0x4bafa4["streams"][_0xf6a0a1];
        if (!_0x7d484b) continue;
        _0x4bafa4["close"](_0x7d484b);
      }
    }, getMode: (_0x88981a, _0x259c7e) => {
      var _0x662fa2 = 0;
      if (_0x88981a) _0x662fa2 |= 292 | 73;
      if (_0x259c7e) _0x662fa2 |= 146;
      return _0x662fa2;
    }, findObject: (_0x5d8b0c, _0x213e3f) => {
      var _0x4a91f1 = _0x4bafa4["analyzePath"](_0x5d8b0c, _0x213e3f);
      return _0x4a91f1["exists"] ? _0x4a91f1["object"] : null;
    }, analyzePath: (_0x1d3c93, _0x30aaa1) => {
      try {
        var _0x46b73d = _0x4bafa4["lookupPath"](_0x1d3c93, {follow: !_0x30aaa1});
        _0x1d3c93 = _0x46b73d["path"];
      } catch (_0x1091e9) {}
      var _0xcf063b = {isRoot: ![], exists: ![], error: 0, name: null, path: null, object: null, parentExists: ![], parentPath: null, parentObject: null};
      try {
        var _0x46b73d = _0x4bafa4["lookupPath"](_0x1d3c93, {parent: !![]});
        _0xcf063b["parentExists"] = !![], _0xcf063b["parentPath"] = _0x46b73d["path"], _0xcf063b["parentObject"] = _0x46b73d["node"], _0xcf063b["name"] = _0xaacee2["basename"](_0x1d3c93), _0x46b73d = _0x4bafa4["lookupPath"](_0x1d3c93, {follow: !_0x30aaa1}), _0xcf063b["exists"] = !![], _0xcf063b["path"] = _0x46b73d["path"], _0xcf063b["object"] = _0x46b73d["node"], _0xcf063b["name"] = _0x46b73d["node"]["name"], _0xcf063b["isRoot"] = _0x46b73d["path"] === "/";
      } catch (_0x148af8) {
        _0xcf063b["error"] = _0x148af8["errno"];
      }
      return _0xcf063b;
    }, createPath: (_0x3bca59, _0x50630d, _0x389fdc, _0x1ef7db) => {
      _0x3bca59 = typeof _0x3bca59 == "string" ? _0x3bca59 : _0x4bafa4["getPath"](_0x3bca59);
      var _0x8c21f5 = _0x50630d["split"]("/")["reverse"]();
      while (_0x8c21f5["length"]) {
        var _0x359931 = _0x8c21f5["pop"]();
        if (!_0x359931) continue;
        var _0x21c5a1 = _0xaacee2["join2"](_0x3bca59, _0x359931);
        try {
          _0x4bafa4["mkdir"](_0x21c5a1);
        } catch (_0x15a711) {}
        _0x3bca59 = _0x21c5a1;
      }
      return _0x21c5a1;
    }, createFile: (_0x591b6f, _0x2b155b, _0x1ea1fa, _0x3f723e, _0xf5f10f) => {
      var _0x378047 = _0xaacee2["join2"](typeof _0x591b6f == "string" ? _0x591b6f : _0x4bafa4["getPath"](_0x591b6f), _0x2b155b), _0x5732d2 = _0x4bafa4["getMode"](_0x3f723e, _0xf5f10f);
      return _0x4bafa4["create"](_0x378047, _0x5732d2);
    }, createDataFile: (_0x20dfcc, _0x10b3e7, _0x4c0882, _0x22e9ec, _0x5b3894, _0x2e1ef1) => {
      var _0x1f4702 = _0x10b3e7;
      _0x20dfcc && (_0x20dfcc = typeof _0x20dfcc == "string" ? _0x20dfcc : _0x4bafa4["getPath"](_0x20dfcc), _0x1f4702 = _0x10b3e7 ? _0xaacee2["join2"](_0x20dfcc, _0x10b3e7) : _0x20dfcc);
      var _0x16725d = _0x4bafa4["getMode"](_0x22e9ec, _0x5b3894), _0x47c2b3 = _0x4bafa4["create"](_0x1f4702, _0x16725d);
      if (_0x4c0882) {
        if (typeof _0x4c0882 == "string") {
          var _0x4247a4 = new Array(_0x4c0882["length"]);
          for (var _0x28c059 = 0, _0x3e1cd7 = _0x4c0882["length"]; _0x28c059 < _0x3e1cd7; ++_0x28c059) _0x4247a4[_0x28c059] = _0x4c0882["charCodeAt"](_0x28c059);
          _0x4c0882 = _0x4247a4;
        }
        _0x4bafa4["chmod"](_0x47c2b3, _0x16725d | 146);
        var _0x22317a = _0x4bafa4["open"](_0x47c2b3, 577);
        _0x4bafa4["write"](_0x22317a, _0x4c0882, 0, _0x4c0882["length"], 0, _0x2e1ef1), _0x4bafa4["close"](_0x22317a), _0x4bafa4["chmod"](_0x47c2b3, _0x16725d);
      }
      return _0x47c2b3;
    }, createDevice: (_0x50b031, _0x52b161, _0x34c27d, _0x7b574) => {
      var _0x152cac = _0xaacee2["join2"](typeof _0x50b031 == "string" ? _0x50b031 : _0x4bafa4["getPath"](_0x50b031), _0x52b161), _0x20942e = _0x4bafa4["getMode"](!!_0x34c27d, !!_0x7b574);
      if (!_0x4bafa4["createDevice"]["major"]) _0x4bafa4["createDevice"]["major"] = 64;
      var _0x3a52ce = _0x4bafa4["makedev"](_0x4bafa4["createDevice"]["major"]++, 0);
      return _0x4bafa4["registerDevice"](_0x3a52ce, {open: _0x199890 => {
        _0x199890["seekable"] = ![];
      }, close: _0x58a2da => {
        _0x7b574 && _0x7b574["buffer"] && _0x7b574["buffer"]["length"] && _0x7b574(10);
      }, read: (_0x29dd58, _0x3ce76d, _0x334ab0, _0x37c3d3, _0x39f014) => {
        var _0x39ec26 = 0;
        for (var _0x2dd059 = 0; _0x2dd059 < _0x37c3d3; _0x2dd059++) {
          var _0x5c9881;
          try {
            _0x5c9881 = _0x34c27d();
          } catch (_0x3bb8af) {
            throw new _0x4bafa4["ErrnoError"](29);
          }
          if (_0x5c9881 === undefined && _0x39ec26 === 0) throw new _0x4bafa4["ErrnoError"](6);
          if (_0x5c9881 === null || _0x5c9881 === undefined) break;
          _0x39ec26++, _0x3ce76d[_0x334ab0 + _0x2dd059] = _0x5c9881;
        }
        return _0x39ec26 && (_0x29dd58["node"]["timestamp"] = Date["now"]()), _0x39ec26;
      }, write: (_0x3d5798, _0x855f5b, _0x158407, _0x10bb59, _0x5d88e0) => {
        for (var _0x24d90c = 0; _0x24d90c < _0x10bb59; _0x24d90c++) {
          try {
            _0x7b574(_0x855f5b[_0x158407 + _0x24d90c]);
          } catch (_0x3a9318) {
            throw new _0x4bafa4["ErrnoError"](29);
          }
        }
        return _0x10bb59 && (_0x3d5798["node"]["timestamp"] = Date["now"]()), _0x24d90c;
      }}), _0x4bafa4["mkdev"](_0x152cac, _0x20942e, _0x3a52ce);
    }, forceLoadFile: _0x2f38a4 => {
      if (_0x2f38a4["isDevice"] || _0x2f38a4["isFolder"] || _0x2f38a4["link"] || _0x2f38a4["contents"]) return !![];
      if (typeof XMLHttpRequest != "undefined") throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread."); else {
        if (_0x677960) try {
          _0x2f38a4["contents"] = _0x26f58d(_0x677960(_0x2f38a4["url"]), !![]), _0x2f38a4["usedBytes"] = _0x2f38a4["contents"]["length"];
        } catch (_0x32eaa5) {
          throw new _0x4bafa4["ErrnoError"](29);
        } else throw new Error("Cannot load without read() or XMLHttpRequest.");
      }
    }, createLazyFile: (_0x1e5c95, _0x50b43b, _0x2112f9, _0x2da1bf, _0x3a0391) => {
      function _0x509ad3() {
        this["lengthKnown"] = ![], this["chunks"] = [];
      }
      _0x509ad3["prototype"]["get"] = function _0x3fc291(_0x1eb0ad) {
        if (_0x1eb0ad > this["length"] - 1 || _0x1eb0ad < 0) return undefined;
        var _0x296307 = _0x1eb0ad % this["chunkSize"], _0x427a1a = _0x1eb0ad / this["chunkSize"] | 0;
        return this["getter"](_0x427a1a)[_0x296307];
      }, _0x509ad3["prototype"]["setDataGetter"] = function _0x6d3b64(_0x3b6e7a) {
        this["getter"] = _0x3b6e7a;
      }, _0x509ad3["prototype"]["cacheLength"] = function _0x13d43d() {
        var _0xd2d5c2 = new XMLHttpRequest;
        _0xd2d5c2["open"]("HEAD", _0x2112f9, ![]), _0xd2d5c2["send"](null);
        if (!(_0xd2d5c2["status"] >= 200 && _0xd2d5c2["status"] < 300 || _0xd2d5c2["status"] === 304)) throw new Error("Couldn't load " + _0x2112f9 + ". Status: " + _0xd2d5c2["status"]);
        var _0x19e575 = Number(_0xd2d5c2["getResponseHeader"]("Content-length")), _0x1494af, _0x2c237d = (_0x1494af = _0xd2d5c2["getResponseHeader"]("Accept-Ranges")) && _0x1494af === "bytes", _0x359d83 = (_0x1494af = _0xd2d5c2["getResponseHeader"]("Content-Encoding")) && _0x1494af === "gzip", _0x1ea73c = 1024 * 1024;
        if (!_0x2c237d) _0x1ea73c = _0x19e575;
        var _0x1a2aee = (_0x221fa0, _0x3a350f) => {
          if (_0x221fa0 > _0x3a350f) throw new Error("invalid range (" + _0x221fa0 + ", " + _0x3a350f + ") or no bytes requested!");
          if (_0x3a350f > _0x19e575 - 1) throw new Error("only " + _0x19e575 + " bytes available! programmer error!");
          var _0x1a3b49 = new XMLHttpRequest;
          _0x1a3b49["open"]("GET", _0x2112f9, ![]);
          if (_0x19e575 !== _0x1ea73c) _0x1a3b49["setRequestHeader"]("Range", "bytes=" + _0x221fa0 + "-" + _0x3a350f);
          _0x1a3b49["responseType"] = "arraybuffer";
          _0x1a3b49["overrideMimeType"] && _0x1a3b49["overrideMimeType"]("text/plain; charset=x-user-defined");
          _0x1a3b49["send"](null);
          if (!(_0x1a3b49["status"] >= 200 && _0x1a3b49["status"] < 300 || _0x1a3b49["status"] === 304)) throw new Error("Couldn't load " + _0x2112f9 + ". Status: " + _0x1a3b49["status"]);
          return _0x1a3b49["response"] !== undefined ? new Uint8Array(_0x1a3b49["response"] || []) : _0x26f58d(_0x1a3b49["responseText"] || "", !![]);
        }, _0xa75175 = this;
        _0xa75175["setDataGetter"](_0x54c70a => {
          var _0x1f6b9f = _0x54c70a * _0x1ea73c, _0x4d845a = (_0x54c70a + 1) * _0x1ea73c - 1;
          _0x4d845a = Math["min"](_0x4d845a, _0x19e575 - 1);
          typeof _0xa75175["chunks"][_0x54c70a] == "undefined" && (_0xa75175["chunks"][_0x54c70a] = _0x1a2aee(_0x1f6b9f, _0x4d845a));
          if (typeof _0xa75175["chunks"][_0x54c70a] == "undefined") throw new Error("doXHR failed!");
          return _0xa75175["chunks"][_0x54c70a];
        }), (_0x359d83 || !_0x19e575) && (_0x1ea73c = _0x19e575 = 1, _0x19e575 = this["getter"](0)["length"], _0x1ea73c = _0x19e575, _0x250884("LazyFiles on gzip forces download of the whole file when length is accessed")), this["_length"] = _0x19e575, this["_chunkSize"] = _0x1ea73c, this["lengthKnown"] = !![];
      };
      if (typeof XMLHttpRequest != "undefined") {
        if (!_0x5bc55d) throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
        var _0x17846e = new _0x509ad3;
        Object["defineProperties"](_0x17846e, {length: {get: function () {
          return !this["lengthKnown"] && this["cacheLength"](), this["_length"];
        }}, chunkSize: {get: function () {
          return !this["lengthKnown"] && this["cacheLength"](), this["_chunkSize"];
        }}});
        var _0x368b24 = {isDevice: ![], contents: _0x17846e};
      } else var _0x368b24 = {isDevice: ![], url: _0x2112f9};
      var _0x40dcc7 = _0x4bafa4["createFile"](_0x1e5c95, _0x50b43b, _0x368b24, _0x2da1bf, _0x3a0391);
      if (_0x368b24["contents"]) _0x40dcc7["contents"] = _0x368b24["contents"]; else _0x368b24["url"] && (_0x40dcc7["contents"] = null, _0x40dcc7["url"] = _0x368b24["url"]);
      Object["defineProperties"](_0x40dcc7, {usedBytes: {get: function () {
        return this["contents"]["length"];
      }}});
      var _0x23a463 = {}, _0x2c1618 = Object["keys"](_0x40dcc7["stream_ops"]);
      return _0x2c1618["forEach"](_0x20caa3 => {
        var _0xfc3bd = _0x40dcc7["stream_ops"][_0x20caa3];
        _0x23a463[_0x20caa3] = function _0x58e704() {
          return _0x4bafa4["forceLoadFile"](_0x40dcc7), _0xfc3bd["apply"](null, arguments);
        };
      }), _0x23a463["read"] = (_0x21be71, _0x3cc170, _0x11fbed, _0x5d9912, _0x5c92c2) => {
        _0x4bafa4["forceLoadFile"](_0x40dcc7);
        var _0x910be3 = _0x21be71["node"]["contents"];
        if (_0x5c92c2 >= _0x910be3["length"]) return 0;
        var _0x2b2129 = Math["min"](_0x910be3["length"] - _0x5c92c2, _0x5d9912);
        if (_0x910be3["slice"]) for (var _0x230145 = 0; _0x230145 < _0x2b2129; _0x230145++) {
          _0x3cc170[_0x11fbed + _0x230145] = _0x910be3[_0x5c92c2 + _0x230145];
        } else for (var _0x230145 = 0; _0x230145 < _0x2b2129; _0x230145++) {
          _0x3cc170[_0x11fbed + _0x230145] = _0x910be3["get"](_0x5c92c2 + _0x230145);
        }
        return _0x2b2129;
      }, _0x40dcc7["stream_ops"] = _0x23a463, _0x40dcc7;
    }, createPreloadedFile: (_0x30484a, _0x4df21c, _0x3c89a6, _0x1f64ef, _0x2d41bd, _0x3a166a, _0x457c20, _0x43f225, _0x347f66, _0x52e019) => {
      var _0xa0580 = _0x4df21c ? _0x572ab1["resolve"](_0xaacee2["join2"](_0x30484a, _0x4df21c)) : _0x30484a, _0x18645d = _0x474a80("cp " + _0xa0580);
      function _0x344875(_0x20ed60) {
        function _0x30730a(_0x36b27b) {
          if (_0x52e019) _0x52e019();
          !_0x43f225 && _0x4bafa4["createDataFile"](_0x30484a, _0x4df21c, _0x36b27b, _0x1f64ef, _0x2d41bd, _0x347f66);
          if (_0x3a166a) _0x3a166a();
          _0x4c903c(_0x18645d);
        }
        if (_0x5640fb["handledByPreloadPlugin"](_0x20ed60, _0xa0580, _0x30730a, () => {
          if (_0x457c20) _0x457c20();
          _0x4c903c(_0x18645d);
        })) return;
        _0x30730a(_0x20ed60);
      }
      _0x34b19c(_0x18645d), typeof _0x3c89a6 == "string" ? _0x255e0a(_0x3c89a6, _0x4e09fd => _0x344875(_0x4e09fd), _0x457c20) : _0x344875(_0x3c89a6);
    }, indexedDB: () => {
      return window["indexedDB"] || window["mozIndexedDB"] || window["webkitIndexedDB"] || window["msIndexedDB"];
    }, DB_NAME: () => {
      return "EM_FS_" + window["location"]["pathname"];
    }, DB_VERSION: 20, DB_STORE_NAME: "FILE_DATA", saveFilesToDB: (_0x2aab54, _0x2e4c4f, _0x5139ae) => {
      _0x2e4c4f = _0x2e4c4f || (() => {}), _0x5139ae = _0x5139ae || (() => {});
      var _0x5e4041 = _0x4bafa4["indexedDB"]();
      try {
        var _0x8deae6 = _0x5e4041["open"](_0x4bafa4["DB_NAME"](), _0x4bafa4["DB_VERSION"]);
      } catch (_0xa05f75) {
        return _0x5139ae(_0xa05f75);
      }
      _0x8deae6["onupgradeneeded"] = () => {
        _0x250884("creating db");
        var _0x1c4ba6 = _0x8deae6["result"];
        _0x1c4ba6["createObjectStore"](_0x4bafa4["DB_STORE_NAME"]);
      }, _0x8deae6["onsuccess"] = () => {
        var _0x5926a6 = _0x8deae6["result"], _0x4cb6b0 = _0x5926a6["transaction"]([_0x4bafa4["DB_STORE_NAME"]], "readwrite"), _0xe6a8b1 = _0x4cb6b0["objectStore"](_0x4bafa4["DB_STORE_NAME"]), _0x3cd62d = 0, _0x372633 = 0, _0x432bac = _0x2aab54["length"];
        function _0x29ff0f() {
          if (_0x372633 == 0) _0x2e4c4f(); else _0x5139ae();
        }
        _0x2aab54["forEach"](_0x1cc7fe => {
          var _0x4d09eb = _0xe6a8b1["put"](_0x4bafa4["analyzePath"](_0x1cc7fe)["object"]["contents"], _0x1cc7fe);
          _0x4d09eb["onsuccess"] = () => {
            _0x3cd62d++;
            if (_0x3cd62d + _0x372633 == _0x432bac) _0x29ff0f();
          }, _0x4d09eb["onerror"] = () => {
            _0x372633++;
            if (_0x3cd62d + _0x372633 == _0x432bac) _0x29ff0f();
          };
        }), _0x4cb6b0["onerror"] = _0x5139ae;
      }, _0x8deae6["onerror"] = _0x5139ae;
    }, loadFilesFromDB: (_0x32d680, _0xeb939e, _0x1f4010) => {
      _0xeb939e = _0xeb939e || (() => {}), _0x1f4010 = _0x1f4010 || (() => {});
      var _0x405de8 = _0x4bafa4["indexedDB"]();
      try {
        var _0x94df35 = _0x405de8["open"](_0x4bafa4["DB_NAME"](), _0x4bafa4["DB_VERSION"]);
      } catch (_0x4b860b) {
        return _0x1f4010(_0x4b860b);
      }
      _0x94df35["onupgradeneeded"] = _0x1f4010, _0x94df35["onsuccess"] = () => {
        var _0x45a9ca = _0x94df35["result"];
        try {
          var _0x702d2 = _0x45a9ca["transaction"]([_0x4bafa4["DB_STORE_NAME"]], "readonly");
        } catch (_0x27d841) {
          _0x1f4010(_0x27d841);
          return;
        }
        var _0x19c586 = _0x702d2["objectStore"](_0x4bafa4["DB_STORE_NAME"]), _0x3c7c4c = 0, _0x414b97 = 0, _0xc138aa = _0x32d680["length"];
        function _0x35128d() {
          if (_0x414b97 == 0) _0xeb939e(); else _0x1f4010();
        }
        _0x32d680["forEach"](_0x45de4f => {
          var _0x5c7fa4 = _0x19c586["get"](_0x45de4f);
          _0x5c7fa4["onsuccess"] = () => {
            _0x4bafa4["analyzePath"](_0x45de4f)["exists"] && _0x4bafa4["unlink"](_0x45de4f);
            _0x4bafa4["createDataFile"](_0xaacee2["dirname"](_0x45de4f), _0xaacee2["basename"](_0x45de4f), _0x5c7fa4["result"], !![], !![], !![]), _0x3c7c4c++;
            if (_0x3c7c4c + _0x414b97 == _0xc138aa) _0x35128d();
          }, _0x5c7fa4["onerror"] = () => {
            _0x414b97++;
            if (_0x3c7c4c + _0x414b97 == _0xc138aa) _0x35128d();
          };
        }), _0x702d2["onerror"] = _0x1f4010;
      }, _0x94df35["onerror"] = _0x1f4010;
    }}, _0x22e070 = {DEFAULT_POLLMASK: 5, calculateAt: function (_0x24a3fc, _0x58b656, _0x34f783) {
      if (_0x58b656[0] === "/") return _0x58b656;
      var _0x4f3833;
      if (_0x24a3fc === -100) _0x4f3833 = _0x4bafa4["cwd"](); else {
        var _0x8ad18c = _0x4bafa4["getStream"](_0x24a3fc);
        if (!_0x8ad18c) throw new _0x4bafa4["ErrnoError"](8);
        _0x4f3833 = _0x8ad18c["path"];
      }
      if (_0x58b656["length"] == 0) {
        if (!_0x34f783) throw new _0x4bafa4["ErrnoError"](44);
        return _0x4f3833;
      }
      return _0xaacee2["join2"](_0x4f3833, _0x58b656);
    }, doStat: function (_0x52bea3, _0x508be1, _0x2f2f0f) {
      try {
        var _0x20cd8e = _0x52bea3(_0x508be1);
      } catch (_0x52c81f) {
        if (_0x52c81f && _0x52c81f["node"] && _0xaacee2["normalize"](_0x508be1) !== _0xaacee2["normalize"](_0x4bafa4["getPath"](_0x52c81f["node"]))) return -54;
        throw _0x52c81f;
      }
      return _0x1c0c62[_0x2f2f0f >> 2] = _0x20cd8e["dev"], _0x1c0c62[_0x2f2f0f + 4 >> 2] = 0, _0x1c0c62[_0x2f2f0f + 8 >> 2] = _0x20cd8e["ino"], _0x1c0c62[_0x2f2f0f + 12 >> 2] = _0x20cd8e["mode"], _0x1c0c62[_0x2f2f0f + 16 >> 2] = _0x20cd8e["nlink"], _0x1c0c62[_0x2f2f0f + 20 >> 2] = _0x20cd8e["uid"], _0x1c0c62[_0x2f2f0f + 24 >> 2] = _0x20cd8e["gid"], _0x1c0c62[_0x2f2f0f + 28 >> 2] = _0x20cd8e["rdev"], _0x1c0c62[_0x2f2f0f + 32 >> 2] = 0, (_0x50ae5b = [_0x20cd8e["size"] >>> 0, (_0x282e67 = _0x20cd8e["size"], +Math["abs"](_0x282e67) >= 1 ? _0x282e67 > 0 ? (Math["min"](+Math["floor"](_0x282e67 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x282e67 - +(~~_0x282e67 >>> 0)) / 4294967296) >>> 0 : 0)], _0x1c0c62[_0x2f2f0f + 40 >> 2] = _0x50ae5b[0], _0x1c0c62[_0x2f2f0f + 44 >> 2] = _0x50ae5b[1]), _0x1c0c62[_0x2f2f0f + 48 >> 2] = 4096, _0x1c0c62[_0x2f2f0f + 52 >> 2] = _0x20cd8e["blocks"], _0x1c0c62[_0x2f2f0f + 56 >> 2] = _0x20cd8e["atime"]["getTime"]() / 1e3 | 0, _0x1c0c62[_0x2f2f0f + 60 >> 2] = 0, _0x1c0c62[_0x2f2f0f + 64 >> 2] = _0x20cd8e["mtime"]["getTime"]() / 1e3 | 0, _0x1c0c62[_0x2f2f0f + 68 >> 2] = 0, _0x1c0c62[_0x2f2f0f + 72 >> 2] = _0x20cd8e["ctime"]["getTime"]() / 1e3 | 0, _0x1c0c62[_0x2f2f0f + 76 >> 2] = 0, (_0x50ae5b = [_0x20cd8e["ino"] >>> 0, (_0x282e67 = _0x20cd8e["ino"], +Math["abs"](_0x282e67) >= 1 ? _0x282e67 > 0 ? (Math["min"](+Math["floor"](_0x282e67 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x282e67 - +(~~_0x282e67 >>> 0)) / 4294967296) >>> 0 : 0)], _0x1c0c62[_0x2f2f0f + 80 >> 2] = _0x50ae5b[0], _0x1c0c62[_0x2f2f0f + 84 >> 2] = _0x50ae5b[1]), 0;
    }, doMsync: function (_0x2fe3d2, _0x48a253, _0x414add, _0x587f07, _0xc473d0) {
      var _0x3a1934 = _0x498282["slice"](_0x2fe3d2, _0x2fe3d2 + _0x414add);
      _0x4bafa4["msync"](_0x48a253, _0x3a1934, _0xc473d0, _0x414add, _0x587f07);
    }, doMkdir: function (_0x3883dc, _0x33fd7f) {
      _0x3883dc = _0xaacee2["normalize"](_0x3883dc);
      if (_0x3883dc[_0x3883dc["length"] - 1] === "/") _0x3883dc = _0x3883dc["substr"](0, _0x3883dc["length"] - 1);
      return _0x4bafa4["mkdir"](_0x3883dc, _0x33fd7f, 0), 0;
    }, doMknod: function (_0x120ef7, _0x125783, _0xf249cd) {
      switch (_0x125783 & 61440) {
        case 32768:
        case 8192:
        case 24576:
        case 4096:
        case 49152:
          break;
        default:
          return -28;
      }
      return _0x4bafa4["mknod"](_0x120ef7, _0x125783, _0xf249cd), 0;
    }, doReadlink: function (_0x3d4b4a, _0x14867b, _0x513407) {
      if (_0x513407 <= 0) return -28;
      var _0xb5775f = _0x4bafa4["readlink"](_0x3d4b4a), _0x3e0eb1 = Math["min"](_0x513407, _0x4ab7d9(_0xb5775f)), _0x596a89 = _0x33f801[_0x14867b + _0x3e0eb1];
      return _0x3f68d1(_0xb5775f, _0x14867b, _0x513407 + 1), _0x33f801[_0x14867b + _0x3e0eb1] = _0x596a89, _0x3e0eb1;
    }, doAccess: function (_0x443ce4, _0x3b3da7) {
      if (_0x3b3da7 & ~7) return -28;
      var _0x2afaa4 = _0x4bafa4["lookupPath"](_0x443ce4, {follow: !![]}), _0x423e46 = _0x2afaa4["node"];
      if (!_0x423e46) return -44;
      var _0x114a2f = "";
      if (_0x3b3da7 & 4) _0x114a2f += "r";
      if (_0x3b3da7 & 2) _0x114a2f += "w";
      if (_0x3b3da7 & 1) _0x114a2f += "x";
      if (_0x114a2f && _0x4bafa4["nodePermissions"](_0x423e46, _0x114a2f)) return -2;
      return 0;
    }, doReadv: function (_0x512d35, _0x5af247, _0x4a6021, _0x2aeecc) {
      var _0x51247a = 0;
      for (var _0x4d022a = 0; _0x4d022a < _0x4a6021; _0x4d022a++) {
        var _0x4050df = _0x1c0c62[_0x5af247 + _0x4d022a * 8 >> 2], _0x127778 = _0x1c0c62[_0x5af247 + (_0x4d022a * 8 + 4) >> 2], _0x460795 = _0x4bafa4["read"](_0x512d35, _0x33f801, _0x4050df, _0x127778, _0x2aeecc);
        if (_0x460795 < 0) return -1;
        _0x51247a += _0x460795;
        if (_0x460795 < _0x127778) break;
      }
      return _0x51247a;
    }, doWritev: function (_0x402dd6, _0x352fe7, _0x1b692a, _0x2d8759) {
      var _0x59c132 = 0;
      for (var _0x3b4a12 = 0; _0x3b4a12 < _0x1b692a; _0x3b4a12++) {
        var _0x3dc179 = _0x1c0c62[_0x352fe7 + _0x3b4a12 * 8 >> 2], _0x16e768 = _0x1c0c62[_0x352fe7 + (_0x3b4a12 * 8 + 4) >> 2], _0x13e4d4 = _0x4bafa4["write"](_0x402dd6, _0x33f801, _0x3dc179, _0x16e768, _0x2d8759);
        if (_0x13e4d4 < 0) return -1;
        _0x59c132 += _0x13e4d4;
      }
      return _0x59c132;
    }, varargs: undefined, get: function () {
      _0x22e070["varargs"] += 4;
      var _0xe18301 = _0x1c0c62[_0x22e070["varargs"] - 4 >> 2];
      return _0xe18301;
    }, getStr: function (_0x5a690e) {
      var _0xf606bd = _0x43dbce(_0x5a690e);
      return _0xf606bd;
    }, getStreamFromFD: function (_0x27a6fe) {
      var _0x61363 = _0x4bafa4["getStream"](_0x27a6fe);
      if (!_0x61363) throw new _0x4bafa4["ErrnoError"](8);
      return _0x61363;
    }, get64: function (_0x27673a, _0x30a808) {
      return _0x27673a;
    }};
    function _0x13f69a(_0x71b3a4, _0x3d5c0c, _0x20214b, _0x2558cb, _0x908461) {
      try {
        var _0x13645e = 0, _0x3b3483 = _0x3d5c0c ? _0x1c0c62[_0x3d5c0c >> 2] : 0, _0x5c5646 = _0x3d5c0c ? _0x1c0c62[_0x3d5c0c + 4 >> 2] : 0, _0x414c76 = _0x20214b ? _0x1c0c62[_0x20214b >> 2] : 0, _0x2722ff = _0x20214b ? _0x1c0c62[_0x20214b + 4 >> 2] : 0, _0x28a9a9 = _0x2558cb ? _0x1c0c62[_0x2558cb >> 2] : 0, _0x44a9f1 = _0x2558cb ? _0x1c0c62[_0x2558cb + 4 >> 2] : 0, _0x225c38 = 0, _0x1714ca = 0, _0x3c3cc7 = 0, _0x1d3295 = 0, _0x209097 = 0, _0x3a2102 = 0, _0x3dc995 = (_0x3d5c0c ? _0x1c0c62[_0x3d5c0c >> 2] : 0) | (_0x20214b ? _0x1c0c62[_0x20214b >> 2] : 0) | (_0x2558cb ? _0x1c0c62[_0x2558cb >> 2] : 0), _0x298314 = (_0x3d5c0c ? _0x1c0c62[_0x3d5c0c + 4 >> 2] : 0) | (_0x20214b ? _0x1c0c62[_0x20214b + 4 >> 2] : 0) | (_0x2558cb ? _0x1c0c62[_0x2558cb + 4 >> 2] : 0), _0x1e871 = function (_0x27f770, _0x1498fa, _0x3e947b, _0x333a85) {
          return _0x27f770 < 32 ? _0x1498fa & _0x333a85 : _0x3e947b & _0x333a85;
        };
        for (var _0x46b425 = 0; _0x46b425 < _0x71b3a4; _0x46b425++) {
          var _0x2f36b6 = 1 << _0x46b425 % 32;
          if (!_0x1e871(_0x46b425, _0x3dc995, _0x298314, _0x2f36b6)) continue;
          var _0x46f138 = _0x4bafa4["getStream"](_0x46b425);
          if (!_0x46f138) throw new _0x4bafa4["ErrnoError"](8);
          var _0x55a105 = _0x22e070["DEFAULT_POLLMASK"];
          _0x46f138["stream_ops"]["poll"] && (_0x55a105 = _0x46f138["stream_ops"]["poll"](_0x46f138)), _0x55a105 & 1 && _0x1e871(_0x46b425, _0x3b3483, _0x5c5646, _0x2f36b6) && (_0x46b425 < 32 ? _0x225c38 = _0x225c38 | _0x2f36b6 : _0x1714ca = _0x1714ca | _0x2f36b6, _0x13645e++), _0x55a105 & 4 && _0x1e871(_0x46b425, _0x414c76, _0x2722ff, _0x2f36b6) && (_0x46b425 < 32 ? _0x3c3cc7 = _0x3c3cc7 | _0x2f36b6 : _0x1d3295 = _0x1d3295 | _0x2f36b6, _0x13645e++), _0x55a105 & 2 && _0x1e871(_0x46b425, _0x28a9a9, _0x44a9f1, _0x2f36b6) && (_0x46b425 < 32 ? _0x209097 = _0x209097 | _0x2f36b6 : _0x3a2102 = _0x3a2102 | _0x2f36b6, _0x13645e++);
        }
        return _0x3d5c0c && (_0x1c0c62[_0x3d5c0c >> 2] = _0x225c38, _0x1c0c62[_0x3d5c0c + 4 >> 2] = _0x1714ca), _0x20214b && (_0x1c0c62[_0x20214b >> 2] = _0x3c3cc7, _0x1c0c62[_0x20214b + 4 >> 2] = _0x1d3295), _0x2558cb && (_0x1c0c62[_0x2558cb >> 2] = _0x209097, _0x1c0c62[_0x2558cb + 4 >> 2] = _0x3a2102), _0x13645e;
      } catch (_0x45cf55) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x45cf55 instanceof _0x4bafa4["ErrnoError"])) throw _0x45cf55;
        return -_0x45cf55["errno"];
      }
    }
    var _0x81904 = {mount: function (_0x2157e0) {
      return _0x35a16e["websocket"] = _0x35a16e["websocket"] && "object" === typeof _0x35a16e["websocket"] ? _0x35a16e["websocket"] : {}, _0x35a16e["websocket"]["_callbacks"] = {}, _0x35a16e["websocket"]["on"] = function (_0x24cffc, _0xd390bf) {
        return "function" === typeof _0xd390bf && (this["_callbacks"][_0x24cffc] = _0xd390bf), this;
      }, _0x35a16e["websocket"]["emit"] = function (_0x39bc1b, _0x1f0bc7) {
        "function" === typeof this["_callbacks"][_0x39bc1b] && this["_callbacks"][_0x39bc1b]["call"](this, _0x1f0bc7);
      }, _0x4bafa4["createNode"](null, "/", 16384 | 511, 0);
    }, createSocket: function (_0x4e3af4, _0x4c0df1, _0x5c4ea0) {
      _0x4c0df1 &= ~526336;
      var _0x35514d = _0x4c0df1 == 1;
      if (_0x35514d && _0x5c4ea0 && _0x5c4ea0 != 6) throw new _0x4bafa4["ErrnoError"](66);
      var _0x4bbd90 = {family: _0x4e3af4, type: _0x4c0df1, protocol: _0x5c4ea0, server: null, error: null, peers: {}, pending: [], recv_queue: [], sock_ops: _0x81904["websocket_sock_ops"]}, _0x4e4815 = _0x81904["nextname"](), _0x186d0c = _0x4bafa4["createNode"](_0x81904["root"], _0x4e4815, 49152, 0);
      _0x186d0c["sock"] = _0x4bbd90;
      var _0x59a49a = _0x4bafa4["createStream"]({path: _0x4e4815, node: _0x186d0c, flags: 2, seekable: ![], stream_ops: _0x81904["stream_ops"]});
      return _0x4bbd90["stream"] = _0x59a49a, _0x4bbd90;
    }, getSocket: function (_0x11fe32) {
      var _0x2c54c = _0x4bafa4["getStream"](_0x11fe32);
      if (!_0x2c54c || !_0x4bafa4["isSocket"](_0x2c54c["node"]["mode"])) return null;
      return _0x2c54c["node"]["sock"];
    }, stream_ops: {poll: function (_0x2cfe97) {
      var _0x5d5804 = _0x2cfe97["node"]["sock"];
      return _0x5d5804["sock_ops"]["poll"](_0x5d5804);
    }, ioctl: function (_0x1bd572, _0x54fee9, _0x8ff46d) {
      var _0x226247 = _0x1bd572["node"]["sock"];
      return _0x226247["sock_ops"]["ioctl"](_0x226247, _0x54fee9, _0x8ff46d);
    }, read: function (_0x5e64d9, _0x2137c9, _0x47c9f0, _0x1edc06, _0x408795) {
      var _0x451e9d = _0x5e64d9["node"]["sock"], _0x2790d1 = _0x451e9d["sock_ops"]["recvmsg"](_0x451e9d, _0x1edc06);
      if (!_0x2790d1) return 0;
      return _0x2137c9["set"](_0x2790d1["buffer"], _0x47c9f0), _0x2790d1["buffer"]["length"];
    }, write: function (_0x507212, _0x24b72d, _0x2c6cb0, _0x3a1286, _0x1b45dd) {
      var _0xa19840 = _0x507212["node"]["sock"];
      return _0xa19840["sock_ops"]["sendmsg"](_0xa19840, _0x24b72d, _0x2c6cb0, _0x3a1286);
    }, close: function (_0x3d5c2d) {
      var _0x54400d = _0x3d5c2d["node"]["sock"];
      _0x54400d["sock_ops"]["close"](_0x54400d);
    }}, nextname: function () {
      return !_0x81904["nextname"]["current"] && (_0x81904["nextname"]["current"] = 0), "socket[" + _0x81904["nextname"]["current"]++ + "]";
    }, websocket_sock_ops: {createPeer: function (_0x635d32, _0x5a2f60, _0x21150a) {
      var _0x9c415a;
      typeof _0x5a2f60 == "object" && (_0x9c415a = _0x5a2f60, _0x5a2f60 = null, _0x21150a = null);
      if (_0x9c415a) {
        if (_0x9c415a["_socket"]) _0x5a2f60 = _0x9c415a["_socket"]["remoteAddress"], _0x21150a = _0x9c415a["_socket"]["remotePort"]; else {
          var _0xf804a8 = /ws[s]?:\/\/([^:]+):(\d+)/["exec"](_0x9c415a["url"]);
          if (!_0xf804a8) throw new Error("WebSocket URL must be in the format ws(s)://address:port");
          _0x5a2f60 = _0xf804a8[1], _0x21150a = parseInt(_0xf804a8[2], 10);
        }
      } else try {
        var _0x2721e3 = _0x35a16e["websocket"] && "object" === typeof _0x35a16e["websocket"], _0x3b8ce7 = "ws:#"["replace"]("#", "//");
        _0x2721e3 && ("string" === typeof _0x35a16e["websocket"]["url"] && (_0x3b8ce7 = _0x35a16e["websocket"]["url"]));
        if (_0x3b8ce7 === "ws://" || _0x3b8ce7 === "wss://") {
          var _0x1b3d50 = _0x5a2f60["split"]("/");
          _0x3b8ce7 = _0x3b8ce7 + _0x1b3d50[0] + ":" + _0x21150a + "/" + _0x1b3d50["slice"](1)["join"]("/");
        }
        var _0x424bd6 = "binary";
        _0x2721e3 && ("string" === typeof _0x35a16e["websocket"]["subprotocol"] && (_0x424bd6 = _0x35a16e["websocket"]["subprotocol"]));
        var _0x3c827d = undefined;
        _0x424bd6 !== "null" && (_0x424bd6 = _0x424bd6["replace"](/^ +| +$/g, "")["split"](/ *, */), _0x3c827d = _0x2ae942 ? {protocol: _0x424bd6["toString"]()} : _0x424bd6);
        _0x2721e3 && null === _0x35a16e["websocket"]["subprotocol"] && (_0x424bd6 = "null", _0x3c827d = undefined);
        var _0x516656;
        _0x2ae942 ? _0x516656 = require("ws") : _0x516656 = WebSocket, _0x9c415a = new _0x516656(_0x3b8ce7, _0x3c827d), _0x9c415a["binaryType"] = "arraybuffer";
      } catch (_0x2ac604) {
        throw new _0x4bafa4["ErrnoError"](23);
      }
      var _0x2cefab = {addr: _0x5a2f60, port: _0x21150a, socket: _0x9c415a, dgram_send_queue: []};
      return _0x81904["websocket_sock_ops"]["addPeer"](_0x635d32, _0x2cefab), _0x81904["websocket_sock_ops"]["handlePeerEvents"](_0x635d32, _0x2cefab), _0x635d32["type"] === 2 && typeof _0x635d32["sport"] != "undefined" && _0x2cefab["dgram_send_queue"]["push"](new Uint8Array([255, 255, 255, 255, "p"["charCodeAt"](0), "o"["charCodeAt"](0), "r"["charCodeAt"](0), "t"["charCodeAt"](0), (_0x635d32["sport"] & 65280) >> 8, _0x635d32["sport"] & 255])), _0x2cefab;
    }, getPeer: function (_0x165c69, _0x46c459, _0x2d11ca) {
      return _0x165c69["peers"][_0x46c459 + ":" + _0x2d11ca];
    }, addPeer: function (_0x45a3bb, _0x168aef) {
      _0x45a3bb["peers"][_0x168aef["addr"] + ":" + _0x168aef["port"]] = _0x168aef;
    }, removePeer: function (_0x4e47fc, _0x4a383c) {
      delete _0x4e47fc["peers"][_0x4a383c["addr"] + ":" + _0x4a383c["port"]];
    }, handlePeerEvents: function (_0x174a47, _0x31f5a0) {
      var _0x251b31 = !![], _0x590d2a = function () {
        _0x35a16e["websocket"]["emit"]("open", _0x174a47["stream"]["fd"]);
        try {
          var _0x4eb567 = _0x31f5a0["dgram_send_queue"]["shift"]();
          while (_0x4eb567) {
            _0x31f5a0["socket"]["send"](_0x4eb567), _0x4eb567 = _0x31f5a0["dgram_send_queue"]["shift"]();
          }
        } catch (_0x1ac545) {
          _0x31f5a0["socket"]["close"]();
        }
      };
      function _0x5e7e47(_0x8a97fb) {
        if (typeof _0x8a97fb == "string") {
          var _0x4e8393 = new TextEncoder;
          _0x8a97fb = _0x4e8393["encode"](_0x8a97fb);
        } else {
          _0x1ecc54(_0x8a97fb["byteLength"] !== undefined);
          if (_0x8a97fb["byteLength"] == 0) return; else _0x8a97fb = new Uint8Array(_0x8a97fb);
        }
        var _0x45bb82 = _0x251b31;
        _0x251b31 = ![];
        if (_0x45bb82 && _0x8a97fb["length"] === 10 && _0x8a97fb[0] === 255 && _0x8a97fb[1] === 255 && _0x8a97fb[2] === 255 && _0x8a97fb[3] === 255 && _0x8a97fb[4] === "p"["charCodeAt"](0) && _0x8a97fb[5] === "o"["charCodeAt"](0) && _0x8a97fb[6] === "r"["charCodeAt"](0) && _0x8a97fb[7] === "t"["charCodeAt"](0)) {
          var _0x544ff8 = _0x8a97fb[8] << 8 | _0x8a97fb[9];
          _0x81904["websocket_sock_ops"]["removePeer"](_0x174a47, _0x31f5a0), _0x31f5a0["port"] = _0x544ff8, _0x81904["websocket_sock_ops"]["addPeer"](_0x174a47, _0x31f5a0);
          return;
        }
        _0x174a47["recv_queue"]["push"]({addr: _0x31f5a0["addr"], port: _0x31f5a0["port"], data: _0x8a97fb}), _0x35a16e["websocket"]["emit"]("message", _0x174a47["stream"]["fd"]);
      }
      _0x2ae942 ? (_0x31f5a0["socket"]["on"]("open", _0x590d2a), _0x31f5a0["socket"]["on"]("message", function (_0xb68725, _0x7bf70d) {
        if (!_0x7bf70d["binary"]) return;
        _0x5e7e47(new Uint8Array(_0xb68725)["buffer"]);
      }), _0x31f5a0["socket"]["on"]("close", function () {
        _0x35a16e["websocket"]["emit"]("close", _0x174a47["stream"]["fd"]);
      }), _0x31f5a0["socket"]["on"]("error", function (_0x5d1468) {
        _0x174a47["error"] = 14, _0x35a16e["websocket"]["emit"]("error", [_0x174a47["stream"]["fd"], _0x174a47["error"], "ECONNREFUSED: Connection refused"]);
      })) : (_0x31f5a0["socket"]["onopen"] = _0x590d2a, _0x31f5a0["socket"]["onclose"] = function () {
        _0x35a16e["websocket"]["emit"]("close", _0x174a47["stream"]["fd"]);
      }, _0x31f5a0["socket"]["onmessage"] = function _0x13a439(_0xf79d55) {
        _0x5e7e47(_0xf79d55["data"]);
      }, _0x31f5a0["socket"]["onerror"] = function (_0x38f372) {
        _0x174a47["error"] = 14, _0x35a16e["websocket"]["emit"]("error", [_0x174a47["stream"]["fd"], _0x174a47["error"], "ECONNREFUSED: Connection refused"]);
      });
    }, poll: function (_0x25febd) {
      if (_0x25febd["type"] === 1 && _0x25febd["server"]) return _0x25febd["pending"]["length"] ? 64 | 1 : 0;
      var _0xc80881 = 0, _0x665e0e = _0x25febd["type"] === 1 ? _0x81904["websocket_sock_ops"]["getPeer"](_0x25febd, _0x25febd["daddr"], _0x25febd["dport"]) : null;
      return (_0x25febd["recv_queue"]["length"] || !_0x665e0e || _0x665e0e && _0x665e0e["socket"]["readyState"] === _0x665e0e["socket"]["CLOSING"] || _0x665e0e && _0x665e0e["socket"]["readyState"] === _0x665e0e["socket"]["CLOSED"]) && (_0xc80881 |= 64 | 1), (!_0x665e0e || _0x665e0e && _0x665e0e["socket"]["readyState"] === _0x665e0e["socket"]["OPEN"]) && (_0xc80881 |= 4), (_0x665e0e && _0x665e0e["socket"]["readyState"] === _0x665e0e["socket"]["CLOSING"] || _0x665e0e && _0x665e0e["socket"]["readyState"] === _0x665e0e["socket"]["CLOSED"]) && (_0xc80881 |= 16), _0xc80881;
    }, ioctl: function (_0x5392b6, _0x162e97, _0x576373) {
      switch (_0x162e97) {
        case 21531:
          var _0x49251b = 0;
          _0x5392b6["recv_queue"]["length"] && (_0x49251b = _0x5392b6["recv_queue"][0]["data"]["length"]);
          _0x1c0c62[_0x576373 >> 2] = _0x49251b;
          return 0;
        default:
          return 28;
      }
    }, close: function (_0x25b86f) {
      if (_0x25b86f["server"]) {
        try {
          _0x25b86f["server"]["close"]();
        } catch (_0x74d01d) {}
        _0x25b86f["server"] = null;
      }
      var _0x120e27 = Object["keys"](_0x25b86f["peers"]);
      for (var _0x1439cb = 0; _0x1439cb < _0x120e27["length"]; _0x1439cb++) {
        var _0x8f7cb7 = _0x25b86f["peers"][_0x120e27[_0x1439cb]];
        try {
          _0x8f7cb7["socket"]["close"]();
        } catch (_0x13175a) {}
        _0x81904["websocket_sock_ops"]["removePeer"](_0x25b86f, _0x8f7cb7);
      }
      return 0;
    }, bind: function (_0x370819, _0x5ebcde, _0x373e1b) {
      if (typeof _0x370819["saddr"] != "undefined" || typeof _0x370819["sport"] != "undefined") throw new _0x4bafa4["ErrnoError"](28);
      _0x370819["saddr"] = _0x5ebcde, _0x370819["sport"] = _0x373e1b;
      if (_0x370819["type"] === 2) {
        _0x370819["server"] && (_0x370819["server"]["close"](), _0x370819["server"] = null);
        try {
          _0x370819["sock_ops"]["listen"](_0x370819, 0);
        } catch (_0x345fb5) {
          if (!(_0x345fb5 instanceof _0x4bafa4["ErrnoError"])) throw _0x345fb5;
          if (_0x345fb5["errno"] !== 138) throw _0x345fb5;
        }
      }
    }, connect: function (_0x3c4939, _0x1d0f27, _0x3b7094) {
      if (_0x3c4939["server"]) throw new _0x4bafa4["ErrnoError"](138);
      if (typeof _0x3c4939["daddr"] != "undefined" && typeof _0x3c4939["dport"] != "undefined") {
        var _0x1a4dde = _0x81904["websocket_sock_ops"]["getPeer"](_0x3c4939, _0x3c4939["daddr"], _0x3c4939["dport"]);
        if (_0x1a4dde) {
          if (_0x1a4dde["socket"]["readyState"] === _0x1a4dde["socket"]["CONNECTING"]) throw new _0x4bafa4["ErrnoError"](7); else throw new _0x4bafa4["ErrnoError"](30);
        }
      }
      var _0x420ad1 = _0x81904["websocket_sock_ops"]["createPeer"](_0x3c4939, _0x1d0f27, _0x3b7094);
      _0x3c4939["daddr"] = _0x420ad1["addr"], _0x3c4939["dport"] = _0x420ad1["port"];
      throw new _0x4bafa4["ErrnoError"](26);
    }, listen: function (_0x25107d, _0x3d596b) {
      if (!_0x2ae942) throw new _0x4bafa4["ErrnoError"](138);
      if (_0x25107d["server"]) throw new _0x4bafa4["ErrnoError"](28);
      var _0x14978d = require("ws")["Server"], _0x1cd480 = _0x25107d["saddr"];
      _0x25107d["server"] = new _0x14978d({host: _0x1cd480, port: _0x25107d["sport"]}), _0x35a16e["websocket"]["emit"]("listen", _0x25107d["stream"]["fd"]), _0x25107d["server"]["on"]("connection", function (_0x295431) {
        if (_0x25107d["type"] === 1) {
          var _0x4b1b71 = _0x81904["createSocket"](_0x25107d["family"], _0x25107d["type"], _0x25107d["protocol"]), _0x2f832c = _0x81904["websocket_sock_ops"]["createPeer"](_0x4b1b71, _0x295431);
          _0x4b1b71["daddr"] = _0x2f832c["addr"], _0x4b1b71["dport"] = _0x2f832c["port"], _0x25107d["pending"]["push"](_0x4b1b71), _0x35a16e["websocket"]["emit"]("connection", _0x4b1b71["stream"]["fd"]);
        } else _0x81904["websocket_sock_ops"]["createPeer"](_0x25107d, _0x295431), _0x35a16e["websocket"]["emit"]("connection", _0x25107d["stream"]["fd"]);
      }), _0x25107d["server"]["on"]("closed", function () {
        _0x35a16e["websocket"]["emit"]("close", _0x25107d["stream"]["fd"]), _0x25107d["server"] = null;
      }), _0x25107d["server"]["on"]("error", function (_0x3e9738) {
        _0x25107d["error"] = 23, _0x35a16e["websocket"]["emit"]("error", [_0x25107d["stream"]["fd"], _0x25107d["error"], "EHOSTUNREACH: Host is unreachable"]);
      });
    }, accept: function (_0x5d1c3a) {
      if (!_0x5d1c3a["server"] || !_0x5d1c3a["pending"]["length"]) throw new _0x4bafa4["ErrnoError"](28);
      var _0x568080 = _0x5d1c3a["pending"]["shift"]();
      return _0x568080["stream"]["flags"] = _0x5d1c3a["stream"]["flags"], _0x568080;
    }, getname: function (_0x7ee908, _0x4b5150) {
      var _0x1d7e8f, _0x635d6e;
      if (_0x4b5150) {
        if (_0x7ee908["daddr"] === undefined || _0x7ee908["dport"] === undefined) throw new _0x4bafa4["ErrnoError"](53);
        _0x1d7e8f = _0x7ee908["daddr"], _0x635d6e = _0x7ee908["dport"];
      } else _0x1d7e8f = _0x7ee908["saddr"] || 0, _0x635d6e = _0x7ee908["sport"] || 0;
      return {addr: _0x1d7e8f, port: _0x635d6e};
    }, sendmsg: function (_0xb5bf3e, _0x312233, _0x32f969, _0x29c202, _0x2bb941, _0x3e49ef) {
      if (_0xb5bf3e["type"] === 2) {
        (_0x2bb941 === undefined || _0x3e49ef === undefined) && (_0x2bb941 = _0xb5bf3e["daddr"], _0x3e49ef = _0xb5bf3e["dport"]);
        if (_0x2bb941 === undefined || _0x3e49ef === undefined) throw new _0x4bafa4["ErrnoError"](17);
      } else _0x2bb941 = _0xb5bf3e["daddr"], _0x3e49ef = _0xb5bf3e["dport"];
      var _0x3ed960 = _0x81904["websocket_sock_ops"]["getPeer"](_0xb5bf3e, _0x2bb941, _0x3e49ef);
      if (_0xb5bf3e["type"] === 1) {
        if (!_0x3ed960 || _0x3ed960["socket"]["readyState"] === _0x3ed960["socket"]["CLOSING"] || _0x3ed960["socket"]["readyState"] === _0x3ed960["socket"]["CLOSED"]) throw new _0x4bafa4["ErrnoError"](53); else {
          if (_0x3ed960["socket"]["readyState"] === _0x3ed960["socket"]["CONNECTING"]) throw new _0x4bafa4["ErrnoError"](6);
        }
      }
      ArrayBuffer["isView"](_0x312233) && (_0x32f969 += _0x312233["byteOffset"], _0x312233 = _0x312233["buffer"]);
      var _0x214136;
      _0x214136 = _0x312233["slice"](_0x32f969, _0x32f969 + _0x29c202);
      if (_0xb5bf3e["type"] === 2) {
        if (!_0x3ed960 || _0x3ed960["socket"]["readyState"] !== _0x3ed960["socket"]["OPEN"]) return (!_0x3ed960 || _0x3ed960["socket"]["readyState"] === _0x3ed960["socket"]["CLOSING"] || _0x3ed960["socket"]["readyState"] === _0x3ed960["socket"]["CLOSED"]) && (_0x3ed960 = _0x81904["websocket_sock_ops"]["createPeer"](_0xb5bf3e, _0x2bb941, _0x3e49ef)), _0x3ed960["dgram_send_queue"]["push"](_0x214136), _0x29c202;
      }
      try {
        return _0x3ed960["socket"]["send"](_0x214136), _0x29c202;
      } catch (_0x3a0a18) {
        throw new _0x4bafa4["ErrnoError"](28);
      }
    }, recvmsg: function (_0x490013, _0x103673) {
      if (_0x490013["type"] === 1 && _0x490013["server"]) throw new _0x4bafa4["ErrnoError"](53);
      var _0x5c6c99 = _0x490013["recv_queue"]["shift"]();
      if (!_0x5c6c99) {
        if (_0x490013["type"] === 1) {
          var _0x1a3192 = _0x81904["websocket_sock_ops"]["getPeer"](_0x490013, _0x490013["daddr"], _0x490013["dport"]);
          if (!_0x1a3192) throw new _0x4bafa4["ErrnoError"](53); else {
            if (_0x1a3192["socket"]["readyState"] === _0x1a3192["socket"]["CLOSING"] || _0x1a3192["socket"]["readyState"] === _0x1a3192["socket"]["CLOSED"]) return null; else throw new _0x4bafa4["ErrnoError"](6);
          }
        } else throw new _0x4bafa4["ErrnoError"](6);
      }
      var _0x35afcd = _0x5c6c99["data"]["byteLength"] || _0x5c6c99["data"]["length"], _0x41ff44 = _0x5c6c99["data"]["byteOffset"] || 0, _0x397076 = _0x5c6c99["data"]["buffer"] || _0x5c6c99["data"], _0x112f07 = Math["min"](_0x103673, _0x35afcd), _0x4aaf78 = {buffer: new Uint8Array(_0x397076, _0x41ff44, _0x112f07), addr: _0x5c6c99["addr"], port: _0x5c6c99["port"]};
      if (_0x490013["type"] === 1 && _0x112f07 < _0x35afcd) {
        var _0x31d90d = _0x35afcd - _0x112f07;
        _0x5c6c99["data"] = new Uint8Array(_0x397076, _0x41ff44 + _0x112f07, _0x31d90d), _0x490013["recv_queue"]["unshift"](_0x5c6c99);
      }
      return _0x4aaf78;
    }}};
    function _0x34b98d(_0x1976e7) {
      var _0x2b4e9b = _0x81904["getSocket"](_0x1976e7);
      if (!_0x2b4e9b) throw new _0x4bafa4["ErrnoError"](8);
      return _0x2b4e9b;
    }
    function _0x1bc62b(_0x39de5f) {
      return _0x1c0c62[_0x579f9c() >> 2] = _0x39de5f, _0x39de5f;
    }
    function _0x577319(_0x485830) {
      var _0x472c3f = _0x485830["split"](".");
      for (var _0x2bffd0 = 0; _0x2bffd0 < 4; _0x2bffd0++) {
        var _0x4f87a5 = Number(_0x472c3f[_0x2bffd0]);
        if (isNaN(_0x4f87a5)) return null;
        _0x472c3f[_0x2bffd0] = _0x4f87a5;
      }
      return (_0x472c3f[0] | _0x472c3f[1] << 8 | _0x472c3f[2] << 16 | _0x472c3f[3] << 24) >>> 0;
    }
    function _0xc5016(_0x2f9bd2) {
      return parseInt(_0x2f9bd2);
    }
    function _0x4bad8a(_0x4bf5ba) {
      var _0x368a07, _0x407d32, _0x3271b0, _0x382f3e, _0x328314 = /^((?=.*::)(?!.*::.+::)(::)?([\dA-F]{1,4}:(:|\b)|){5}|([\dA-F]{1,4}:){6})((([\dA-F]{1,4}((?!\3)::|:\b|$))|(?!\2\3)){2}|(((2[0-4]|1\d|[1-9])?\d|25[0-5])\.?\b){4})$/i, _0x5d2b5f = [];
      if (!_0x328314["test"](_0x4bf5ba)) return null;
      if (_0x4bf5ba === "::") return [0, 0, 0, 0, 0, 0, 0, 0];
      _0x4bf5ba["startsWith"]("::") ? _0x4bf5ba = _0x4bf5ba["replace"]("::", "Z:") : _0x4bf5ba = _0x4bf5ba["replace"]("::", ":Z:");
      _0x4bf5ba["indexOf"](".") > 0 ? (_0x4bf5ba = _0x4bf5ba["replace"](new RegExp("[.]", "g"), ":"), _0x368a07 = _0x4bf5ba["split"](":"), _0x368a07[_0x368a07["length"] - 4] = _0xc5016(_0x368a07[_0x368a07["length"] - 4]) + _0xc5016(_0x368a07[_0x368a07["length"] - 3]) * 256, _0x368a07[_0x368a07["length"] - 3] = _0xc5016(_0x368a07[_0x368a07["length"] - 2]) + _0xc5016(_0x368a07[_0x368a07["length"] - 1]) * 256, _0x368a07 = _0x368a07["slice"](0, _0x368a07["length"] - 2)) : _0x368a07 = _0x4bf5ba["split"](":");
      _0x3271b0 = 0, _0x382f3e = 0;
      for (_0x407d32 = 0; _0x407d32 < _0x368a07["length"]; _0x407d32++) {
        if (typeof _0x368a07[_0x407d32] == "string") {
          if (_0x368a07[_0x407d32] === "Z") {
            for (_0x382f3e = 0; _0x382f3e < 8 - _0x368a07["length"] + 1; _0x382f3e++) {
              _0x5d2b5f[_0x407d32 + _0x382f3e] = 0;
            }
            _0x3271b0 = _0x382f3e - 1;
          } else _0x5d2b5f[_0x407d32 + _0x3271b0] = _0x5688fb(parseInt(_0x368a07[_0x407d32], 16));
        } else _0x5d2b5f[_0x407d32 + _0x3271b0] = _0x368a07[_0x407d32];
      }
      return [_0x5d2b5f[1] << 16 | _0x5d2b5f[0], _0x5d2b5f[3] << 16 | _0x5d2b5f[2], _0x5d2b5f[5] << 16 | _0x5d2b5f[4], _0x5d2b5f[7] << 16 | _0x5d2b5f[6]];
    }
    function _0x368836(_0x341da2, _0x275c0d, _0x260c9c, _0x11fe38, _0xb6b153) {
      switch (_0x275c0d) {
        case 2:
          _0x260c9c = _0x577319(_0x260c9c), _0x5a9268(_0x341da2, 16);
          _0xb6b153 && (_0x1c0c62[_0xb6b153 >> 2] = 16);
          _0x5ca6ca[_0x341da2 >> 1] = _0x275c0d, _0x1c0c62[_0x341da2 + 4 >> 2] = _0x260c9c, _0x5ca6ca[_0x341da2 + 2 >> 1] = _0x5688fb(_0x11fe38);
          break;
        case 10:
          _0x260c9c = _0x4bad8a(_0x260c9c), _0x5a9268(_0x341da2, 28);
          _0xb6b153 && (_0x1c0c62[_0xb6b153 >> 2] = 28);
          _0x1c0c62[_0x341da2 >> 2] = _0x275c0d, _0x1c0c62[_0x341da2 + 8 >> 2] = _0x260c9c[0], _0x1c0c62[_0x341da2 + 12 >> 2] = _0x260c9c[1], _0x1c0c62[_0x341da2 + 16 >> 2] = _0x260c9c[2], _0x1c0c62[_0x341da2 + 20 >> 2] = _0x260c9c[3], _0x5ca6ca[_0x341da2 + 2 >> 1] = _0x5688fb(_0x11fe38);
          break;
        default:
          return 5;
      }
      return 0;
    }
    var _0x32383f = {address_map: {id: 1, addrs: {}, names: {}}, lookup_name: function (_0x488638) {
      var _0x3ef164 = _0x577319(_0x488638);
      if (_0x3ef164 !== null) return _0x488638;
      _0x3ef164 = _0x4bad8a(_0x488638);
      if (_0x3ef164 !== null) return _0x488638;
      var _0x4af61c;
      if (_0x32383f["address_map"]["addrs"][_0x488638]) _0x4af61c = _0x32383f["address_map"]["addrs"][_0x488638]; else {
        var _0xc351cc = _0x32383f["address_map"]["id"]++;
        _0x1ecc54(_0xc351cc < 65535, "exceeded max address mappings of 65535"), _0x4af61c = "172.29." + (_0xc351cc & 255) + "." + (_0xc351cc & 65280), _0x32383f["address_map"]["names"][_0x4af61c] = _0x488638, _0x32383f["address_map"]["addrs"][_0x488638] = _0x4af61c;
      }
      return _0x4af61c;
    }, lookup_addr: function (_0x208de5) {
      if (_0x32383f["address_map"]["names"][_0x208de5]) return _0x32383f["address_map"]["names"][_0x208de5];
      return null;
    }};
    function _0x410d75(_0x3f0c0d, _0x4d32e4, _0x2eeb37, _0x3c25c0) {
      try {
        var _0x1ad786 = _0x34b98d(_0x3f0c0d), _0x4a442d = _0x1ad786["sock_ops"]["accept"](_0x1ad786);
        if (_0x4d32e4) var _0x3e9739 = _0x368836(_0x4d32e4, _0x4a442d["family"], _0x32383f["lookup_name"](_0x4a442d["daddr"]), _0x4a442d["dport"], _0x2eeb37);
        return _0x4a442d["stream"]["fd"];
      } catch (_0x29e00e) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x29e00e instanceof _0x4bafa4["ErrnoError"])) throw _0x29e00e;
        return -_0x29e00e["errno"];
      }
    }
    function _0x72eab(_0x51f6b7) {
      return (_0x51f6b7 & 255) + "." + (_0x51f6b7 >> 8 & 255) + "." + (_0x51f6b7 >> 16 & 255) + "." + (_0x51f6b7 >> 24 & 255);
    }
    function _0x287079(_0x4afbaf) {
      var _0x35efdf = "", _0x29ffca = 0, _0x4eae55 = 0, _0x52d99d = 0, _0x13f921 = 0, _0x10bb43 = 0, _0xc47411 = 0, _0x5963d9 = [_0x4afbaf[0] & 65535, _0x4afbaf[0] >> 16, _0x4afbaf[1] & 65535, _0x4afbaf[1] >> 16, _0x4afbaf[2] & 65535, _0x4afbaf[2] >> 16, _0x4afbaf[3] & 65535, _0x4afbaf[3] >> 16], _0x19ece1 = !![], _0x3afc54 = "";
      for (_0xc47411 = 0; _0xc47411 < 5; _0xc47411++) {
        if (_0x5963d9[_0xc47411] !== 0) {
          _0x19ece1 = ![];
          break;
        }
      }
      if (_0x19ece1) {
        _0x3afc54 = _0x72eab(_0x5963d9[6] | _0x5963d9[7] << 16);
        if (_0x5963d9[5] === -1) return _0x35efdf = "::ffff:", _0x35efdf += _0x3afc54, _0x35efdf;
        if (_0x5963d9[5] === 0) {
          _0x35efdf = "::";
          if (_0x3afc54 === "0.0.0.0") _0x3afc54 = "";
          if (_0x3afc54 === "0.0.0.1") _0x3afc54 = "1";
          return _0x35efdf += _0x3afc54, _0x35efdf;
        }
      }
      for (_0x29ffca = 0; _0x29ffca < 8; _0x29ffca++) {
        _0x5963d9[_0x29ffca] === 0 && (_0x29ffca - _0x52d99d > 1 && (_0x10bb43 = 0), _0x52d99d = _0x29ffca, _0x10bb43++), _0x10bb43 > _0x4eae55 && (_0x4eae55 = _0x10bb43, _0x13f921 = _0x29ffca - _0x4eae55 + 1);
      }
      for (_0x29ffca = 0; _0x29ffca < 8; _0x29ffca++) {
        if (_0x4eae55 > 1) {
          if (_0x5963d9[_0x29ffca] === 0 && _0x29ffca >= _0x13f921 && _0x29ffca < _0x13f921 + _0x4eae55) {
            if (_0x29ffca === _0x13f921) {
              _0x35efdf += ":";
              if (_0x13f921 === 0) _0x35efdf += ":";
            }
            continue;
          }
        }
        _0x35efdf += Number(_0x43647c(_0x5963d9[_0x29ffca] & 65535))["toString"](16), _0x35efdf += _0x29ffca < 7 ? ":" : "";
      }
      return _0x35efdf;
    }
    function _0x1bf3de(_0x55b324, _0x23726e) {
      var _0x2c509c = _0x5ca6ca[_0x55b324 >> 1], _0x3e2562 = _0x43647c(_0x2d02dd[_0x55b324 + 2 >> 1]), _0x1b7d8f;
      switch (_0x2c509c) {
        case 2:
          if (_0x23726e !== 16) return {errno: 28};
          _0x1b7d8f = _0x1c0c62[_0x55b324 + 4 >> 2], _0x1b7d8f = _0x72eab(_0x1b7d8f);
          break;
        case 10:
          if (_0x23726e !== 28) return {errno: 28};
          _0x1b7d8f = [_0x1c0c62[_0x55b324 + 8 >> 2], _0x1c0c62[_0x55b324 + 12 >> 2], _0x1c0c62[_0x55b324 + 16 >> 2], _0x1c0c62[_0x55b324 + 20 >> 2]], _0x1b7d8f = _0x287079(_0x1b7d8f);
          break;
        default:
          return {errno: 5};
      }
      return {family: _0x2c509c, addr: _0x1b7d8f, port: _0x3e2562};
    }
    function _0x415d90(_0x352ac9, _0x5922c2, _0x5ab3de) {
      if (_0x5ab3de && _0x352ac9 === 0) return null;
      var _0x487e1c = _0x1bf3de(_0x352ac9, _0x5922c2);
      if (_0x487e1c["errno"]) throw new _0x4bafa4["ErrnoError"](_0x487e1c["errno"]);
      return _0x487e1c["addr"] = _0x32383f["lookup_addr"](_0x487e1c["addr"]) || _0x487e1c["addr"], _0x487e1c;
    }
    function _0x26af18(_0x41cdc6, _0x316eef, _0x227991) {
      try {
        var _0x3170a1 = _0x34b98d(_0x41cdc6), _0x15e364 = _0x415d90(_0x316eef, _0x227991);
        return _0x3170a1["sock_ops"]["bind"](_0x3170a1, _0x15e364["addr"], _0x15e364["port"]), 0;
      } catch (_0x4cfa91) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x4cfa91 instanceof _0x4bafa4["ErrnoError"])) throw _0x4cfa91;
        return -_0x4cfa91["errno"];
      }
    }
    function _0xd748de(_0x2ff0c8, _0x5033b2) {
      try {
        return _0x2ff0c8 = _0x22e070["getStr"](_0x2ff0c8), _0x4bafa4["chmod"](_0x2ff0c8, _0x5033b2), 0;
      } catch (_0x1cb216) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1cb216 instanceof _0x4bafa4["ErrnoError"])) throw _0x1cb216;
        return -_0x1cb216["errno"];
      }
    }
    function _0x2811c3(_0x3735ec, _0x12ba8b, _0x388884) {
      try {
        var _0x219e6c = _0x34b98d(_0x3735ec), _0x318eb6 = _0x415d90(_0x12ba8b, _0x388884);
        return _0x219e6c["sock_ops"]["connect"](_0x219e6c, _0x318eb6["addr"], _0x318eb6["port"]), 0;
      } catch (_0xfa97b) {
        if (typeof _0x4bafa4 == "undefined" || !(_0xfa97b instanceof _0x4bafa4["ErrnoError"])) throw _0xfa97b;
        return -_0xfa97b["errno"];
      }
    }
    function _0xa89382(_0x536b96, _0x442ba4, _0x2e440b) {
      try {
        var _0x3b363f = _0x22e070["getStreamFromFD"](_0x536b96);
        if (_0x3b363f["fd"] === _0x442ba4) return -28;
        var _0x28dcac = _0x4bafa4["getStream"](_0x442ba4);
        if (_0x28dcac) _0x4bafa4["close"](_0x28dcac);
        return _0x4bafa4["open"](_0x3b363f["path"], _0x3b363f["flags"], 0, _0x442ba4, _0x442ba4)["fd"];
      } catch (_0x4d56aa) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x4d56aa instanceof _0x4bafa4["ErrnoError"])) throw _0x4d56aa;
        return -_0x4d56aa["errno"];
      }
    }
    function _0x3c0872(_0x1d7e3d, _0x133a53, _0x5ad7b9, _0x537534) {
      try {
        return _0x133a53 = _0x22e070["getStr"](_0x133a53), _0x133a53 = _0x22e070["calculateAt"](_0x1d7e3d, _0x133a53), _0x22e070["doAccess"](_0x133a53, _0x5ad7b9);
      } catch (_0x8a3b8d) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x8a3b8d instanceof _0x4bafa4["ErrnoError"])) throw _0x8a3b8d;
        return -_0x8a3b8d["errno"];
      }
    }
    function _0x1d955f(_0x4cff65, _0x5e60dc, _0x14791c) {
      _0x22e070["varargs"] = _0x14791c;
      try {
        var _0x1a3b94 = _0x22e070["getStreamFromFD"](_0x4cff65);
        switch (_0x5e60dc) {
          case 0:
            {
              var _0x27f818 = _0x22e070["get"]();
              if (_0x27f818 < 0) return -28;
              var _0x665dd;
              return _0x665dd = _0x4bafa4["open"](_0x1a3b94["path"], _0x1a3b94["flags"], 0, _0x27f818), _0x665dd["fd"];
            }
          case 1:
          case 2:
            return 0;
          case 3:
            return _0x1a3b94["flags"];
          case 4:
            {
              var _0x27f818 = _0x22e070["get"]();
              return _0x1a3b94["flags"] |= _0x27f818, 0;
            }
          case 5:
            {
              var _0x27f818 = _0x22e070["get"](), _0x3bd759 = 0;
              return _0x5ca6ca[_0x27f818 + _0x3bd759 >> 1] = 2, 0;
            }
          case 6:
          case 7:
            return 0;
          case 16:
          case 8:
            return -28;
          case 9:
            _0x1bc62b(28);
            return -1;
          default:
            {
              return -28;
            }
        }
      } catch (_0x35a32d) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x35a32d instanceof _0x4bafa4["ErrnoError"])) throw _0x35a32d;
        return -_0x35a32d["errno"];
      }
    }
    function _0x39cdfa(_0x4ee0aa, _0x146c34) {
      try {
        var _0x3bd2c4 = _0x22e070["getStreamFromFD"](_0x4ee0aa);
        return _0x22e070["doStat"](_0x4bafa4["stat"], _0x3bd2c4["path"], _0x146c34);
      } catch (_0x78af9f) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x78af9f instanceof _0x4bafa4["ErrnoError"])) throw _0x78af9f;
        return -_0x78af9f["errno"];
      }
    }
    function _0x97ea02(_0x5a47cb, _0x1280af, _0x462b7e) {
      try {
        var _0x4021fa = _0x22e070["get64"](_0x1280af, _0x462b7e);
        return _0x4bafa4["ftruncate"](_0x5a47cb, _0x4021fa), 0;
      } catch (_0x4850b1) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x4850b1 instanceof _0x4bafa4["ErrnoError"])) throw _0x4850b1;
        return -_0x4850b1["errno"];
      }
    }
    function _0x1cbb03(_0x4d6c71, _0x4caa9e) {
      try {
        if (_0x4caa9e === 0) return -28;
        var _0x155659 = _0x4bafa4["cwd"](), _0x4644d8 = _0x4ab7d9(_0x155659);
        if (_0x4caa9e < _0x4644d8 + 1) return -68;
        return _0x3f68d1(_0x155659, _0x4d6c71, _0x4caa9e), _0x4d6c71;
      } catch (_0x543539) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x543539 instanceof _0x4bafa4["ErrnoError"])) throw _0x543539;
        return -_0x543539["errno"];
      }
    }
    function _0xa603f5(_0x4483f5, _0x4c08f3, _0x1c5511) {
      try {
        var _0x1b1d92 = _0x22e070["getStreamFromFD"](_0x4483f5);
        !_0x1b1d92["getdents"] && (_0x1b1d92["getdents"] = _0x4bafa4["readdir"](_0x1b1d92["path"]));
        var _0x41f40a = 280, _0x837d25 = 0, _0x577a92 = _0x4bafa4["llseek"](_0x1b1d92, 0, 1), _0x6aa052 = Math["floor"](_0x577a92 / _0x41f40a);
        while (_0x6aa052 < _0x1b1d92["getdents"]["length"] && _0x837d25 + _0x41f40a <= _0x1c5511) {
          var _0x312bc7, _0x4e75c1, _0x448e21 = _0x1b1d92["getdents"][_0x6aa052];
          if (_0x448e21 === ".") _0x312bc7 = _0x1b1d92["node"]["id"], _0x4e75c1 = 4; else {
            if (_0x448e21 === "..") {
              var _0x391817 = _0x4bafa4["lookupPath"](_0x1b1d92["path"], {parent: !![]});
              _0x312bc7 = _0x391817["node"]["id"], _0x4e75c1 = 4;
            } else {
              var _0x2775c9 = _0x4bafa4["lookupNode"](_0x1b1d92["node"], _0x448e21);
              _0x312bc7 = _0x2775c9["id"], _0x4e75c1 = _0x4bafa4["isChrdev"](_0x2775c9["mode"]) ? 2 : _0x4bafa4["isDir"](_0x2775c9["mode"]) ? 4 : _0x4bafa4["isLink"](_0x2775c9["mode"]) ? 10 : 8;
            }
          }
          _0x50ae5b = [_0x312bc7 >>> 0, (_0x282e67 = _0x312bc7, +Math["abs"](_0x282e67) >= 1 ? _0x282e67 > 0 ? (Math["min"](+Math["floor"](_0x282e67 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x282e67 - +(~~_0x282e67 >>> 0)) / 4294967296) >>> 0 : 0)], _0x1c0c62[_0x4c08f3 + _0x837d25 >> 2] = _0x50ae5b[0], _0x1c0c62[_0x4c08f3 + _0x837d25 + 4 >> 2] = _0x50ae5b[1], (_0x50ae5b = [(_0x6aa052 + 1) * _0x41f40a >>> 0, (_0x282e67 = (_0x6aa052 + 1) * _0x41f40a, +Math["abs"](_0x282e67) >= 1 ? _0x282e67 > 0 ? (Math["min"](+Math["floor"](_0x282e67 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x282e67 - +(~~_0x282e67 >>> 0)) / 4294967296) >>> 0 : 0)], _0x1c0c62[_0x4c08f3 + _0x837d25 + 8 >> 2] = _0x50ae5b[0], _0x1c0c62[_0x4c08f3 + _0x837d25 + 12 >> 2] = _0x50ae5b[1]), _0x5ca6ca[_0x4c08f3 + _0x837d25 + 16 >> 1] = 280, _0x33f801[_0x4c08f3 + _0x837d25 + 18 >> 0] = _0x4e75c1, _0x3f68d1(_0x448e21, _0x4c08f3 + _0x837d25 + 19, 256), _0x837d25 += _0x41f40a, _0x6aa052 += 1;
        }
        return _0x4bafa4["llseek"](_0x1b1d92, _0x6aa052 * _0x41f40a, 0), _0x837d25;
      } catch (_0x537c5a) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x537c5a instanceof _0x4bafa4["ErrnoError"])) throw _0x537c5a;
        return -_0x537c5a["errno"];
      }
    }
    function _0x4c5c08(_0x2f4809, _0x910c8a, _0x5f3dd3) {
      try {
        var _0x303b95 = _0x34b98d(_0x2f4809);
        if (!_0x303b95["daddr"]) return -53;
        var _0x209d6e = _0x368836(_0x910c8a, _0x303b95["family"], _0x32383f["lookup_name"](_0x303b95["daddr"]), _0x303b95["dport"], _0x5f3dd3);
        return 0;
      } catch (_0x1ffc15) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1ffc15 instanceof _0x4bafa4["ErrnoError"])) throw _0x1ffc15;
        return -_0x1ffc15["errno"];
      }
    }
    function _0x3f894a(_0x44580b, _0x258af6, _0x346344) {
      try {
        _0x5c6428("__syscall_getsockname " + _0x44580b);
        var _0x2cb868 = _0x34b98d(_0x44580b), _0x2bc6f8 = _0x368836(_0x258af6, _0x2cb868["family"], _0x32383f["lookup_name"](_0x2cb868["saddr"] || "0.0.0.0"), _0x2cb868["sport"], _0x346344);
        return 0;
      } catch (_0x380618) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x380618 instanceof _0x4bafa4["ErrnoError"])) throw _0x380618;
        return -_0x380618["errno"];
      }
    }
    function _0x1b1848(_0x45bf05, _0x126778, _0x39f3c7, _0x3a668f, _0x2d2cb7) {
      try {
        var _0x3abce4 = _0x34b98d(_0x45bf05);
        if (_0x126778 === 1) {
          if (_0x39f3c7 === 4) return _0x1c0c62[_0x3a668f >> 2] = _0x3abce4["error"], _0x1c0c62[_0x2d2cb7 >> 2] = 4, _0x3abce4["error"] = null, 0;
        }
        return -50;
      } catch (_0x348de0) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x348de0 instanceof _0x4bafa4["ErrnoError"])) throw _0x348de0;
        return -_0x348de0["errno"];
      }
    }
    function _0x362c00(_0x53bcb2, _0x28c43a, _0x34aebe) {
      _0x22e070["varargs"] = _0x34aebe;
      try {
        var _0x20b498 = _0x22e070["getStreamFromFD"](_0x53bcb2);
        switch (_0x28c43a) {
          case 21509:
          case 21505:
            {
              if (!_0x20b498["tty"]) return -59;
              return 0;
            }
          case 21510:
          case 21511:
          case 21512:
          case 21506:
          case 21507:
          case 21508:
            {
              if (!_0x20b498["tty"]) return -59;
              return 0;
            }
          case 21519:
            {
              if (!_0x20b498["tty"]) return -59;
              var _0x470d9a = _0x22e070["get"]();
              return _0x1c0c62[_0x470d9a >> 2] = 0, 0;
            }
          case 21520:
            {
              if (!_0x20b498["tty"]) return -59;
              return -28;
            }
          case 21531:
            {
              var _0x470d9a = _0x22e070["get"]();
              return _0x4bafa4["ioctl"](_0x20b498, _0x28c43a, _0x470d9a);
            }
          case 21523:
            {
              if (!_0x20b498["tty"]) return -59;
              return 0;
            }
          case 21524:
            {
              if (!_0x20b498["tty"]) return -59;
              return 0;
            }
          default:
            _0x36386f("bad ioctl syscall " + _0x28c43a);
        }
      } catch (_0x17d659) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x17d659 instanceof _0x4bafa4["ErrnoError"])) throw _0x17d659;
        return -_0x17d659["errno"];
      }
    }
    function _0x14a0bd(_0x2677fe, _0x52acc7) {
      try {
        var _0x1c03e7 = _0x34b98d(_0x2677fe);
        return _0x1c03e7["sock_ops"]["listen"](_0x1c03e7, _0x52acc7), 0;
      } catch (_0x1a65f3) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1a65f3 instanceof _0x4bafa4["ErrnoError"])) throw _0x1a65f3;
        return -_0x1a65f3["errno"];
      }
    }
    function _0x5b58e6(_0x1247b2, _0x1eb4d9) {
      try {
        return _0x1247b2 = _0x22e070["getStr"](_0x1247b2), _0x22e070["doStat"](_0x4bafa4["lstat"], _0x1247b2, _0x1eb4d9);
      } catch (_0x38871d) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x38871d instanceof _0x4bafa4["ErrnoError"])) throw _0x38871d;
        return -_0x38871d["errno"];
      }
    }
    function _0x4d20ba(_0xa27102, _0x496b31) {
      try {
        return _0xa27102 = _0x22e070["getStr"](_0xa27102), _0x22e070["doMkdir"](_0xa27102, _0x496b31);
      } catch (_0x221326) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x221326 instanceof _0x4bafa4["ErrnoError"])) throw _0x221326;
        return -_0x221326["errno"];
      }
    }
    function _0xf21cb(_0x1919b7, _0x3196a4, _0x47f463, _0x55e66e) {
      try {
        _0x3196a4 = _0x22e070["getStr"](_0x3196a4);
        var _0x79f3d6 = _0x55e66e & 256, _0x2eb3b8 = _0x55e66e & 4096;
        return _0x55e66e = _0x55e66e & ~4352, _0x3196a4 = _0x22e070["calculateAt"](_0x1919b7, _0x3196a4, _0x2eb3b8), _0x22e070["doStat"](_0x79f3d6 ? _0x4bafa4["lstat"] : _0x4bafa4["stat"], _0x3196a4, _0x47f463);
      } catch (_0x17e3bb) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x17e3bb instanceof _0x4bafa4["ErrnoError"])) throw _0x17e3bb;
        return -_0x17e3bb["errno"];
      }
    }
    function _0x571b37(_0xed2d03, _0x1f0f1f, _0x56f7f3, _0x1a5541) {
      _0x22e070["varargs"] = _0x1a5541;
      try {
        _0x1f0f1f = _0x22e070["getStr"](_0x1f0f1f), _0x1f0f1f = _0x22e070["calculateAt"](_0xed2d03, _0x1f0f1f);
        var _0xd8d845 = _0x1a5541 ? _0x22e070["get"]() : 0;
        return _0x4bafa4["open"](_0x1f0f1f, _0x56f7f3, _0xd8d845)["fd"];
      } catch (_0x1f4198) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1f4198 instanceof _0x4bafa4["ErrnoError"])) throw _0x1f4198;
        return -_0x1f4198["errno"];
      }
    }
    var _0x1d7c7a = {BUCKET_BUFFER_SIZE: 8192, mount: function (_0x4c5ef2) {
      return _0x4bafa4["createNode"](null, "/", 16384 | 511, 0);
    }, createPipe: function () {
      var _0x2654d6 = {buckets: [], refcnt: 2};
      _0x2654d6["buckets"]["push"]({buffer: new Uint8Array(_0x1d7c7a["BUCKET_BUFFER_SIZE"]), offset: 0, roffset: 0});
      var _0x5051c6 = _0x1d7c7a["nextname"](), _0x5ed95a = _0x1d7c7a["nextname"](), _0x2ac173 = _0x4bafa4["createNode"](_0x1d7c7a["root"], _0x5051c6, 4096, 0), _0x275cac = _0x4bafa4["createNode"](_0x1d7c7a["root"], _0x5ed95a, 4096, 0);
      _0x2ac173["pipe"] = _0x2654d6, _0x275cac["pipe"] = _0x2654d6;
      var _0x305131 = _0x4bafa4["createStream"]({path: _0x5051c6, node: _0x2ac173, flags: 0, seekable: ![], stream_ops: _0x1d7c7a["stream_ops"]});
      _0x2ac173["stream"] = _0x305131;
      var _0x47e43b = _0x4bafa4["createStream"]({path: _0x5ed95a, node: _0x275cac, flags: 1, seekable: ![], stream_ops: _0x1d7c7a["stream_ops"]});
      return _0x275cac["stream"] = _0x47e43b, {readable_fd: _0x305131["fd"], writable_fd: _0x47e43b["fd"]};
    }, stream_ops: {poll: function (_0x508b56) {
      var _0x4870dd = _0x508b56["node"]["pipe"];
      if ((_0x508b56["flags"] & 2097155) === 1) return 256 | 4; else {
        if (_0x4870dd["buckets"]["length"] > 0) for (var _0x240fc6 = 0; _0x240fc6 < _0x4870dd["buckets"]["length"]; _0x240fc6++) {
          var _0x5bc4f0 = _0x4870dd["buckets"][_0x240fc6];
          if (_0x5bc4f0["offset"] - _0x5bc4f0["roffset"] > 0) return 64 | 1;
        }
      }
      return 0;
    }, ioctl: function (_0x3528f7, _0x178ba3, _0x274b9d) {
      return 28;
    }, fsync: function (_0x337c94) {
      return 28;
    }, read: function (_0x3e5a8a, _0x6b224, _0x20e2e8, _0x55a2ab, _0x52d255) {
      var _0x3480ae = _0x3e5a8a["node"]["pipe"], _0x4dcda4 = 0;
      for (var _0x2735cf = 0; _0x2735cf < _0x3480ae["buckets"]["length"]; _0x2735cf++) {
        var _0xfe4b18 = _0x3480ae["buckets"][_0x2735cf];
        _0x4dcda4 += _0xfe4b18["offset"] - _0xfe4b18["roffset"];
      }
      _0x1ecc54(_0x6b224 instanceof ArrayBuffer || ArrayBuffer["isView"](_0x6b224));
      var _0x127d06 = _0x6b224["subarray"](_0x20e2e8, _0x20e2e8 + _0x55a2ab);
      if (_0x55a2ab <= 0) return 0;
      if (_0x4dcda4 == 0) throw new _0x4bafa4["ErrnoError"](6);
      var _0x2c8c73 = Math["min"](_0x4dcda4, _0x55a2ab), _0x284361 = _0x2c8c73, _0x3c57c3 = 0;
      for (var _0x2735cf = 0; _0x2735cf < _0x3480ae["buckets"]["length"]; _0x2735cf++) {
        var _0x6681a = _0x3480ae["buckets"][_0x2735cf], _0x50da8a = _0x6681a["offset"] - _0x6681a["roffset"];
        if (_0x2c8c73 <= _0x50da8a) {
          var _0x2c0756 = _0x6681a["buffer"]["subarray"](_0x6681a["roffset"], _0x6681a["offset"]);
          _0x2c8c73 < _0x50da8a ? (_0x2c0756 = _0x2c0756["subarray"](0, _0x2c8c73), _0x6681a["roffset"] += _0x2c8c73) : _0x3c57c3++;
          _0x127d06["set"](_0x2c0756);
          break;
        } else {
          var _0x2c0756 = _0x6681a["buffer"]["subarray"](_0x6681a["roffset"], _0x6681a["offset"]);
          _0x127d06["set"](_0x2c0756), _0x127d06 = _0x127d06["subarray"](_0x2c0756["byteLength"]), _0x2c8c73 -= _0x2c0756["byteLength"], _0x3c57c3++;
        }
      }
      return _0x3c57c3 && _0x3c57c3 == _0x3480ae["buckets"]["length"] && (_0x3c57c3--, _0x3480ae["buckets"][_0x3c57c3]["offset"] = 0, _0x3480ae["buckets"][_0x3c57c3]["roffset"] = 0), _0x3480ae["buckets"]["splice"](0, _0x3c57c3), _0x284361;
    }, write: function (_0x8a5cad, _0x197fbc, _0x208e37, _0x2fb980, _0x494be6) {
      var _0x576bb7 = _0x8a5cad["node"]["pipe"];
      _0x1ecc54(_0x197fbc instanceof ArrayBuffer || ArrayBuffer["isView"](_0x197fbc));
      var _0x3eae3e = _0x197fbc["subarray"](_0x208e37, _0x208e37 + _0x2fb980), _0x3b994d = _0x3eae3e["byteLength"];
      if (_0x3b994d <= 0) return 0;
      var _0x120f40 = null;
      _0x576bb7["buckets"]["length"] == 0 ? (_0x120f40 = {buffer: new Uint8Array(_0x1d7c7a["BUCKET_BUFFER_SIZE"]), offset: 0, roffset: 0}, _0x576bb7["buckets"]["push"](_0x120f40)) : _0x120f40 = _0x576bb7["buckets"][_0x576bb7["buckets"]["length"] - 1];
      _0x1ecc54(_0x120f40["offset"] <= _0x1d7c7a["BUCKET_BUFFER_SIZE"]);
      var _0x310f62 = _0x1d7c7a["BUCKET_BUFFER_SIZE"] - _0x120f40["offset"];
      if (_0x310f62 >= _0x3b994d) return _0x120f40["buffer"]["set"](_0x3eae3e, _0x120f40["offset"]), _0x120f40["offset"] += _0x3b994d, _0x3b994d; else _0x310f62 > 0 && (_0x120f40["buffer"]["set"](_0x3eae3e["subarray"](0, _0x310f62), _0x120f40["offset"]), _0x120f40["offset"] += _0x310f62, _0x3eae3e = _0x3eae3e["subarray"](_0x310f62, _0x3eae3e["byteLength"]));
      var _0x4822b3 = _0x3eae3e["byteLength"] / _0x1d7c7a["BUCKET_BUFFER_SIZE"] | 0, _0xe651ba = _0x3eae3e["byteLength"] % _0x1d7c7a["BUCKET_BUFFER_SIZE"];
      for (var _0x306170 = 0; _0x306170 < _0x4822b3; _0x306170++) {
        var _0x53aa8b = {buffer: new Uint8Array(_0x1d7c7a["BUCKET_BUFFER_SIZE"]), offset: _0x1d7c7a["BUCKET_BUFFER_SIZE"], roffset: 0};
        _0x576bb7["buckets"]["push"](_0x53aa8b), _0x53aa8b["buffer"]["set"](_0x3eae3e["subarray"](0, _0x1d7c7a["BUCKET_BUFFER_SIZE"])), _0x3eae3e = _0x3eae3e["subarray"](_0x1d7c7a["BUCKET_BUFFER_SIZE"], _0x3eae3e["byteLength"]);
      }
      if (_0xe651ba > 0) {
        var _0x53aa8b = {buffer: new Uint8Array(_0x1d7c7a["BUCKET_BUFFER_SIZE"]), offset: _0x3eae3e["byteLength"], roffset: 0};
        _0x576bb7["buckets"]["push"](_0x53aa8b), _0x53aa8b["buffer"]["set"](_0x3eae3e);
      }
      return _0x3b994d;
    }, close: function (_0x4ada90) {
      var _0x490c24 = _0x4ada90["node"]["pipe"];
      _0x490c24["refcnt"]--, _0x490c24["refcnt"] === 0 && (_0x490c24["buckets"] = null);
    }}, nextname: function () {
      return !_0x1d7c7a["nextname"]["current"] && (_0x1d7c7a["nextname"]["current"] = 0), "pipe[" + _0x1d7c7a["nextname"]["current"]++ + "]";
    }};
    function _0x1eba2d(_0x1bc0e0) {
      try {
        if (_0x1bc0e0 == 0) throw new _0x4bafa4["ErrnoError"](21);
        var _0x57fbdc = _0x1d7c7a["createPipe"]();
        return _0x1c0c62[_0x1bc0e0 >> 2] = _0x57fbdc["readable_fd"], _0x1c0c62[_0x1bc0e0 + 4 >> 2] = _0x57fbdc["writable_fd"], 0;
      } catch (_0x4f18c5) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x4f18c5 instanceof _0x4bafa4["ErrnoError"])) throw _0x4f18c5;
        return -_0x4f18c5["errno"];
      }
    }
    function _0x45c38d(_0x5c4ffe, _0x5a942f, _0xed7c02) {
      try {
        var _0x5a4924 = 0;
        for (var _0x18a181 = 0; _0x18a181 < _0x5a942f; _0x18a181++) {
          var _0x3f0580 = _0x5c4ffe + 8 * _0x18a181, _0x128c0f = _0x1c0c62[_0x3f0580 >> 2], _0x15d819 = _0x5ca6ca[_0x3f0580 + 4 >> 1], _0x239996 = 32, _0x5824e4 = _0x4bafa4["getStream"](_0x128c0f);
          _0x5824e4 && (_0x239996 = _0x22e070["DEFAULT_POLLMASK"], _0x5824e4["stream_ops"]["poll"] && (_0x239996 = _0x5824e4["stream_ops"]["poll"](_0x5824e4)));
          _0x239996 &= _0x15d819 | 8 | 16;
          if (_0x239996) _0x5a4924++;
          _0x5ca6ca[_0x3f0580 + 6 >> 1] = _0x239996;
        }
        return _0x5a4924;
      } catch (_0x87df68) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x87df68 instanceof _0x4bafa4["ErrnoError"])) throw _0x87df68;
        return -_0x87df68["errno"];
      }
    }
    function _0x12df09(_0x2ab709, _0x5de341, _0x1d3e4d, _0x53028c) {
      try {
        return _0x5de341 = _0x22e070["getStr"](_0x5de341), _0x5de341 = _0x22e070["calculateAt"](_0x2ab709, _0x5de341), _0x22e070["doReadlink"](_0x5de341, _0x1d3e4d, _0x53028c);
      } catch (_0x6f42b5) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x6f42b5 instanceof _0x4bafa4["ErrnoError"])) throw _0x6f42b5;
        return -_0x6f42b5["errno"];
      }
    }
    function _0x53c75c(_0x49d814, _0x48d832, _0x3a2b99, _0x5b8ca1, _0x19bd41, _0x20e14f) {
      try {
        var _0x1a3ebe = _0x34b98d(_0x49d814), _0x56a34d = _0x1a3ebe["sock_ops"]["recvmsg"](_0x1a3ebe, _0x3a2b99);
        if (!_0x56a34d) return 0;
        if (_0x19bd41) var _0x58a3a9 = _0x368836(_0x19bd41, _0x1a3ebe["family"], _0x32383f["lookup_name"](_0x56a34d["addr"]), _0x56a34d["port"], _0x20e14f);
        return _0x498282["set"](_0x56a34d["buffer"], _0x48d832), _0x56a34d["buffer"]["byteLength"];
      } catch (_0x1d6f69) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1d6f69 instanceof _0x4bafa4["ErrnoError"])) throw _0x1d6f69;
        return -_0x1d6f69["errno"];
      }
    }
    function _0x1efbd3(_0x300b4e, _0x41378c, _0x7fd889) {
      try {
        var _0x452c30 = _0x34b98d(_0x300b4e), _0x4887a1 = _0x1c0c62[_0x41378c + 8 >> 2], _0xe12084 = _0x1c0c62[_0x41378c + 12 >> 2], _0x28a8fa = 0;
        for (var _0x3319a8 = 0; _0x3319a8 < _0xe12084; _0x3319a8++) {
          _0x28a8fa += _0x1c0c62[_0x4887a1 + (8 * _0x3319a8 + 4) >> 2];
        }
        var _0x359673 = _0x452c30["sock_ops"]["recvmsg"](_0x452c30, _0x28a8fa);
        if (!_0x359673) return 0;
        var _0x44d1de = _0x1c0c62[_0x41378c >> 2];
        if (_0x44d1de) var _0x21f967 = _0x368836(_0x44d1de, _0x452c30["family"], _0x32383f["lookup_name"](_0x359673["addr"]), _0x359673["port"]);
        var _0x2c4940 = 0, _0x446ea4 = _0x359673["buffer"]["byteLength"];
        for (var _0x3319a8 = 0; _0x446ea4 > 0 && _0x3319a8 < _0xe12084; _0x3319a8++) {
          var _0x13bf4b = _0x1c0c62[_0x4887a1 + (8 * _0x3319a8 + 0) >> 2], _0x19edec = _0x1c0c62[_0x4887a1 + (8 * _0x3319a8 + 4) >> 2];
          if (!_0x19edec) continue;
          var _0x4392f9 = Math["min"](_0x19edec, _0x446ea4), _0x267bcc = _0x359673["buffer"]["subarray"](_0x2c4940, _0x2c4940 + _0x4392f9);
          _0x498282["set"](_0x267bcc, _0x13bf4b + _0x2c4940), _0x2c4940 += _0x4392f9, _0x446ea4 -= _0x4392f9;
        }
        return _0x2c4940;
      } catch (_0x28d200) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x28d200 instanceof _0x4bafa4["ErrnoError"])) throw _0x28d200;
        return -_0x28d200["errno"];
      }
    }
    function _0x4f6225(_0x437f1d, _0x440ddf, _0x895913, _0x24fee9) {
      try {
        return _0x440ddf = _0x22e070["getStr"](_0x440ddf), _0x24fee9 = _0x22e070["getStr"](_0x24fee9), _0x440ddf = _0x22e070["calculateAt"](_0x437f1d, _0x440ddf), _0x24fee9 = _0x22e070["calculateAt"](_0x895913, _0x24fee9), _0x4bafa4["rename"](_0x440ddf, _0x24fee9), 0;
      } catch (_0x46e842) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x46e842 instanceof _0x4bafa4["ErrnoError"])) throw _0x46e842;
        return -_0x46e842["errno"];
      }
    }
    function _0x45e241(_0x6a3897) {
      try {
        return _0x6a3897 = _0x22e070["getStr"](_0x6a3897), _0x4bafa4["rmdir"](_0x6a3897), 0;
      } catch (_0xee9165) {
        if (typeof _0x4bafa4 == "undefined" || !(_0xee9165 instanceof _0x4bafa4["ErrnoError"])) throw _0xee9165;
        return -_0xee9165["errno"];
      }
    }
    function _0x42f6f5(_0x145634, _0x2ebe16, _0x38866e) {
      try {
        var _0x4ce61a = _0x34b98d(_0x145634), _0x38eaf8 = _0x1c0c62[_0x2ebe16 + 8 >> 2], _0x5d6a65 = _0x1c0c62[_0x2ebe16 + 12 >> 2], _0x4059da, _0x4f04f7, _0x15c1d1 = _0x1c0c62[_0x2ebe16 >> 2], _0xf845d0 = _0x1c0c62[_0x2ebe16 + 4 >> 2];
        if (_0x15c1d1) {
          var _0x3b9010 = _0x1bf3de(_0x15c1d1, _0xf845d0);
          if (_0x3b9010["errno"]) return -_0x3b9010["errno"];
          _0x4f04f7 = _0x3b9010["port"], _0x4059da = _0x32383f["lookup_addr"](_0x3b9010["addr"]) || _0x3b9010["addr"];
        }
        var _0x11a6d0 = 0;
        for (var _0x5f06a9 = 0; _0x5f06a9 < _0x5d6a65; _0x5f06a9++) {
          _0x11a6d0 += _0x1c0c62[_0x38eaf8 + (8 * _0x5f06a9 + 4) >> 2];
        }
        var _0x1e0816 = new Uint8Array(_0x11a6d0), _0x13f86d = 0;
        for (var _0x5f06a9 = 0; _0x5f06a9 < _0x5d6a65; _0x5f06a9++) {
          var _0x23d208 = _0x1c0c62[_0x38eaf8 + (8 * _0x5f06a9 + 0) >> 2], _0x3c8467 = _0x1c0c62[_0x38eaf8 + (8 * _0x5f06a9 + 4) >> 2];
          for (var _0x299f2e = 0; _0x299f2e < _0x3c8467; _0x299f2e++) {
            _0x1e0816[_0x13f86d++] = _0x33f801[_0x23d208 + _0x299f2e >> 0];
          }
        }
        return _0x4ce61a["sock_ops"]["sendmsg"](_0x4ce61a, _0x1e0816, 0, _0x11a6d0, _0x4059da, _0x4f04f7);
      } catch (_0xdde13b) {
        if (typeof _0x4bafa4 == "undefined" || !(_0xdde13b instanceof _0x4bafa4["ErrnoError"])) throw _0xdde13b;
        return -_0xdde13b["errno"];
      }
    }
    function _0x2ae0f7(_0x194791, _0x4123c5, _0x5229ad, _0x58e884, _0x3dd2b7, _0x5b240e) {
      try {
        var _0x37c525 = _0x34b98d(_0x194791), _0x2a1bfb = _0x415d90(_0x3dd2b7, _0x5b240e, !![]);
        return !_0x2a1bfb ? _0x4bafa4["write"](_0x37c525["stream"], _0x33f801, _0x4123c5, _0x5229ad) : _0x37c525["sock_ops"]["sendmsg"](_0x37c525, _0x33f801, _0x4123c5, _0x5229ad, _0x2a1bfb["addr"], _0x2a1bfb["port"]);
      } catch (_0x5c4a0a) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x5c4a0a instanceof _0x4bafa4["ErrnoError"])) throw _0x5c4a0a;
        return -_0x5c4a0a["errno"];
      }
    }
    function _0x150745(_0x38f5ef, _0x40957d, _0xae06c0) {
      try {
        var _0x48220d = _0x81904["createSocket"](_0x38f5ef, _0x40957d, _0xae06c0);
        return _0x48220d["stream"]["fd"];
      } catch (_0x40d602) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x40d602 instanceof _0x4bafa4["ErrnoError"])) throw _0x40d602;
        return -_0x40d602["errno"];
      }
    }
    function _0x5f3a94(_0x2f53e6, _0x27cc5e) {
      try {
        return _0x2f53e6 = _0x22e070["getStr"](_0x2f53e6), _0x22e070["doStat"](_0x4bafa4["stat"], _0x2f53e6, _0x27cc5e);
      } catch (_0x548c52) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x548c52 instanceof _0x4bafa4["ErrnoError"])) throw _0x548c52;
        return -_0x548c52["errno"];
      }
    }
    function _0x522268(_0x3dac3a, _0x11e108, _0x5ab2b6) {
      try {
        return _0x3dac3a = _0x22e070["getStr"](_0x3dac3a), _0x1c0c62[_0x5ab2b6 + 4 >> 2] = 4096, _0x1c0c62[_0x5ab2b6 + 40 >> 2] = 4096, _0x1c0c62[_0x5ab2b6 + 8 >> 2] = 1e6, _0x1c0c62[_0x5ab2b6 + 12 >> 2] = 5e5, _0x1c0c62[_0x5ab2b6 + 16 >> 2] = 5e5, _0x1c0c62[_0x5ab2b6 + 20 >> 2] = _0x4bafa4["nextInode"], _0x1c0c62[_0x5ab2b6 + 24 >> 2] = 1e6, _0x1c0c62[_0x5ab2b6 + 28 >> 2] = 42, _0x1c0c62[_0x5ab2b6 + 44 >> 2] = 2, _0x1c0c62[_0x5ab2b6 + 36 >> 2] = 255, 0;
      } catch (_0x27fed1) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x27fed1 instanceof _0x4bafa4["ErrnoError"])) throw _0x27fed1;
        return -_0x27fed1["errno"];
      }
    }
    function _0x589e03(_0x39d8f6, _0x4184d5) {
      try {
        return _0x39d8f6 = _0x22e070["getStr"](_0x39d8f6), _0x4184d5 = _0x22e070["getStr"](_0x4184d5), _0x4bafa4["symlink"](_0x39d8f6, _0x4184d5), 0;
      } catch (_0x39a123) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x39a123 instanceof _0x4bafa4["ErrnoError"])) throw _0x39a123;
        return -_0x39a123["errno"];
      }
    }
    function _0x3d0b38(_0x28b502, _0x19f14a, _0x462bab) {
      try {
        _0x28b502 = _0x22e070["getStr"](_0x28b502);
        var _0x2666dc = _0x22e070["get64"](_0x19f14a, _0x462bab);
        return _0x4bafa4["truncate"](_0x28b502, _0x2666dc), 0;
      } catch (_0x4d8ccc) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x4d8ccc instanceof _0x4bafa4["ErrnoError"])) throw _0x4d8ccc;
        return -_0x4d8ccc["errno"];
      }
    }
    function _0x50c038(_0x3d560f, _0xf390c9, _0x12c923) {
      try {
        _0xf390c9 = _0x22e070["getStr"](_0xf390c9), _0xf390c9 = _0x22e070["calculateAt"](_0x3d560f, _0xf390c9);
        if (_0x12c923 === 0) _0x4bafa4["unlink"](_0xf390c9); else _0x12c923 === 512 ? _0x4bafa4["rmdir"](_0xf390c9) : _0x36386f("Invalid flags passed to unlinkat");
        return 0;
      } catch (_0x16c411) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x16c411 instanceof _0x4bafa4["ErrnoError"])) throw _0x16c411;
        return -_0x16c411["errno"];
      }
    }
    function _0x932f25(_0x28dbc5, _0x2fe82c, _0x1b468e, _0x150d37) {
      try {
        _0x2fe82c = _0x22e070["getStr"](_0x2fe82c), _0x2fe82c = _0x22e070["calculateAt"](_0x28dbc5, _0x2fe82c, !![]);
        if (!_0x1b468e) var _0x4230ac = Date["now"](), _0x4aad3b = _0x4230ac; else {
          var _0x10af11 = _0x1c0c62[_0x1b468e >> 2], _0x1a2c67 = _0x1c0c62[_0x1b468e + 4 >> 2];
          _0x4230ac = _0x10af11 * 1e3 + _0x1a2c67 / (1e3 * 1e3), _0x1b468e += 8, _0x10af11 = _0x1c0c62[_0x1b468e >> 2], _0x1a2c67 = _0x1c0c62[_0x1b468e + 4 >> 2], _0x4aad3b = _0x10af11 * 1e3 + _0x1a2c67 / (1e3 * 1e3);
        }
        return _0x4bafa4["utime"](_0x2fe82c, _0x4230ac, _0x4aad3b), 0;
      } catch (_0x21c8e1) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x21c8e1 instanceof _0x4bafa4["ErrnoError"])) throw _0x21c8e1;
        return -_0x21c8e1["errno"];
      }
    }
    var _0x4107c4 = 0;
    function _0x4e6372(_0x22a911) {
      var _0x4f1322 = !_0x4107c4;
      return _0x4107c4 = 1, _0x4f1322;
    }
    function _0x2e02a1(_0x123943, _0x31cc29) {
      return 0;
    }
    function _0x1e93c7() {
      return Date["now"]();
    }
    var _0x5d4e14 = !![];
    function _0xb37b36() {
      return _0x5d4e14;
    }
    function _0x8bff87() {
      throw Infinity;
    }
    function _0x230e7a(_0x1cc261, _0x144f19) {
      var _0x4fa09e = new Date(_0x1c0c62[_0x1cc261 >> 2] * 1e3);
      _0x1c0c62[_0x144f19 >> 2] = _0x4fa09e["getUTCSeconds"](), _0x1c0c62[_0x144f19 + 4 >> 2] = _0x4fa09e["getUTCMinutes"](), _0x1c0c62[_0x144f19 + 8 >> 2] = _0x4fa09e["getUTCHours"](), _0x1c0c62[_0x144f19 + 12 >> 2] = _0x4fa09e["getUTCDate"](), _0x1c0c62[_0x144f19 + 16 >> 2] = _0x4fa09e["getUTCMonth"](), _0x1c0c62[_0x144f19 + 20 >> 2] = _0x4fa09e["getUTCFullYear"]() - 1900, _0x1c0c62[_0x144f19 + 24 >> 2] = _0x4fa09e["getUTCDay"]();
      var _0x56ab96 = Date["UTC"](_0x4fa09e["getUTCFullYear"](), 0, 1, 0, 0, 0, 0), _0x54c4b9 = (_0x4fa09e["getTime"]() - _0x56ab96) / (1e3 * 60 * 60 * 24) | 0;
      _0x1c0c62[_0x144f19 + 28 >> 2] = _0x54c4b9;
    }
    function _0x2f77a4(_0x15c6ea, _0x40f2e9) {
      var _0x5a9427 = new Date(_0x1c0c62[_0x15c6ea >> 2] * 1e3);
      _0x1c0c62[_0x40f2e9 >> 2] = _0x5a9427["getSeconds"](), _0x1c0c62[_0x40f2e9 + 4 >> 2] = _0x5a9427["getMinutes"](), _0x1c0c62[_0x40f2e9 + 8 >> 2] = _0x5a9427["getHours"](), _0x1c0c62[_0x40f2e9 + 12 >> 2] = _0x5a9427["getDate"](), _0x1c0c62[_0x40f2e9 + 16 >> 2] = _0x5a9427["getMonth"](), _0x1c0c62[_0x40f2e9 + 20 >> 2] = _0x5a9427["getFullYear"]() - 1900, _0x1c0c62[_0x40f2e9 + 24 >> 2] = _0x5a9427["getDay"]();
      var _0x4a9ded = new Date(_0x5a9427["getFullYear"](), 0, 1), _0x139434 = (_0x5a9427["getTime"]() - _0x4a9ded["getTime"]()) / (1e3 * 60 * 60 * 24) | 0;
      _0x1c0c62[_0x40f2e9 + 28 >> 2] = _0x139434, _0x1c0c62[_0x40f2e9 + 36 >> 2] = -(_0x5a9427["getTimezoneOffset"]() * 60);
      var _0x2f49c8 = new Date(_0x5a9427["getFullYear"](), 6, 1)["getTimezoneOffset"](), _0x3bb8e8 = _0x4a9ded["getTimezoneOffset"](), _0x209f19 = (_0x2f49c8 != _0x3bb8e8 && _0x5a9427["getTimezoneOffset"]() == Math["min"](_0x3bb8e8, _0x2f49c8)) | 0;
      _0x1c0c62[_0x40f2e9 + 32 >> 2] = _0x209f19;
    }
    function _0x41f85f(_0xf4e9a3) {
      var _0x38da3 = new Date(_0x1c0c62[_0xf4e9a3 + 20 >> 2] + 1900, _0x1c0c62[_0xf4e9a3 + 16 >> 2], _0x1c0c62[_0xf4e9a3 + 12 >> 2], _0x1c0c62[_0xf4e9a3 + 8 >> 2], _0x1c0c62[_0xf4e9a3 + 4 >> 2], _0x1c0c62[_0xf4e9a3 >> 2], 0), _0x3aa642 = _0x1c0c62[_0xf4e9a3 + 32 >> 2], _0x5a5ec6 = _0x38da3["getTimezoneOffset"](), _0x554941 = new Date(_0x38da3["getFullYear"](), 0, 1), _0x1935e0 = new Date(_0x38da3["getFullYear"](), 6, 1)["getTimezoneOffset"](), _0x20bda6 = _0x554941["getTimezoneOffset"](), _0x3712f9 = Math["min"](_0x20bda6, _0x1935e0);
      if (_0x3aa642 < 0) _0x1c0c62[_0xf4e9a3 + 32 >> 2] = Number(_0x1935e0 != _0x20bda6 && _0x3712f9 == _0x5a5ec6); else {
        if (_0x3aa642 > 0 != (_0x3712f9 == _0x5a5ec6)) {
          var _0x452165 = Math["max"](_0x20bda6, _0x1935e0), _0x51081c = _0x3aa642 > 0 ? _0x3712f9 : _0x452165;
          _0x38da3["setTime"](_0x38da3["getTime"]() + (_0x51081c - _0x5a5ec6) * 6e4);
        }
      }
      _0x1c0c62[_0xf4e9a3 + 24 >> 2] = _0x38da3["getDay"]();
      var _0x2c9d7d = (_0x38da3["getTime"]() - _0x554941["getTime"]()) / (1e3 * 60 * 60 * 24) | 0;
      return _0x1c0c62[_0xf4e9a3 + 28 >> 2] = _0x2c9d7d, _0x1c0c62[_0xf4e9a3 >> 2] = _0x38da3["getSeconds"](), _0x1c0c62[_0xf4e9a3 + 4 >> 2] = _0x38da3["getMinutes"](), _0x1c0c62[_0xf4e9a3 + 8 >> 2] = _0x38da3["getHours"](), _0x1c0c62[_0xf4e9a3 + 12 >> 2] = _0x38da3["getDate"](), _0x1c0c62[_0xf4e9a3 + 16 >> 2] = _0x38da3["getMonth"](), _0x38da3["getTime"]() / 1e3 | 0;
    }
    function _0x3b68be(_0x34769a, _0x206a51, _0x28cfac, _0x1bafc8, _0x2e1d08, _0x2bab70) {
      try {
        var _0x300c02 = _0x4bafa4["getStream"](_0x2e1d08);
        _0x300c02 && (_0x28cfac & 2 && _0x22e070["doMsync"](_0x34769a, _0x300c02, _0x206a51, _0x1bafc8, _0x2bab70), _0x4bafa4["munmap"](_0x300c02));
      } catch (_0x1c10a4) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1c10a4 instanceof _0x4bafa4["ErrnoError"])) throw _0x1c10a4;
        return -_0x1c10a4["errno"];
      }
    }
    function _0x4468f2(_0x3e7a74, _0x425695, _0x3e9252) {
      var _0xeb35a2 = (new Date)["getFullYear"](), _0x949e49 = new Date(_0xeb35a2, 0, 1), _0x16bb53 = new Date(_0xeb35a2, 6, 1), _0x3ac0c0 = _0x949e49["getTimezoneOffset"](), _0x45dabd = _0x16bb53["getTimezoneOffset"](), _0x4db7c8 = Math["max"](_0x3ac0c0, _0x45dabd);
      _0x1c0c62[_0x3e7a74 >> 2] = _0x4db7c8 * 60, _0x1c0c62[_0x425695 >> 2] = Number(_0x3ac0c0 != _0x45dabd);
      function _0x580963(_0x5b7d20) {
        var _0x4f1d04 = _0x5b7d20["toTimeString"]()["match"](/\(([A-Za-z ]+)\)$/);
        return _0x4f1d04 ? _0x4f1d04[1] : "GMT";
      }
      var _0x234b3d = _0x580963(_0x949e49), _0x3d0bb2 = _0x580963(_0x16bb53), _0x19337c = _0x4c3320(_0x234b3d), _0x11b890 = _0x4c3320(_0x3d0bb2);
      _0x45dabd < _0x3ac0c0 ? (_0x1c0c62[_0x3e9252 >> 2] = _0x19337c, _0x1c0c62[_0x3e9252 + 4 >> 2] = _0x11b890) : (_0x1c0c62[_0x3e9252 >> 2] = _0x11b890, _0x1c0c62[_0x3e9252 + 4 >> 2] = _0x19337c);
    }
    function _0x2a4969(_0x28a011, _0x44d061, _0x42e15a) {
      if (_0x2a4969["called"]) return;
      _0x2a4969["called"] = !![], _0x4468f2(_0x28a011, _0x44d061, _0x42e15a);
    }
    function _0x385178() {
      _0x36386f("");
    }
    var _0x4cccdc = [];
    function _0x1989e9(_0xdab977, _0x539815) {
      _0x4cccdc["length"] = 0;
      var _0x4cb945;
      _0x539815 >>= 2;
      while (_0x4cb945 = _0x498282[_0xdab977++]) {
        var _0x1d9226 = _0x4cb945 < 105;
        if (_0x1d9226 && _0x539815 & 1) _0x539815++;
        _0x4cccdc["push"](_0x1d9226 ? _0x54892c[_0x539815++ >> 1] : _0x1c0c62[_0x539815]), ++_0x539815;
      }
      return _0x4cccdc;
    }
    function _0x32de16(_0x555dde, _0x1cdaee, _0x46f8d0, _0xcb87b3) {
      var _0x5a03f8 = _0x1989e9(_0x1cdaee, _0x46f8d0);
      return _0x582260[_0x555dde]["apply"](null, _0x5a03f8);
    }
    function _0x45a898(_0x2c6032, _0x345863, _0x208a4e) {
      return _0x32de16(_0x2c6032, _0x345863, _0x208a4e, 1);
    }
    function _0x436db3(_0x2c5b05, _0x32dad2) {
      _0x5640fb["mainLoop"]["timingMode"] = _0x2c5b05, _0x5640fb["mainLoop"]["timingValue"] = _0x32dad2;
      if (!_0x5640fb["mainLoop"]["func"]) return 1;
      !_0x5640fb["mainLoop"]["running"] && (_0x5640fb["mainLoop"]["running"] = !![]);
      if (_0x2c5b05 == 0) _0x5640fb["mainLoop"]["scheduler"] = function _0x5a85af() {
        var _0x1f0af2 = Math["max"](0, _0x5640fb["mainLoop"]["tickStartTime"] + _0x32dad2 - _0x206fe6()) | 0;
        setTimeout(_0x5640fb["mainLoop"]["runner"], _0x1f0af2);
      }, _0x5640fb["mainLoop"]["method"] = "timeout"; else {
        if (_0x2c5b05 == 1) _0x5640fb["mainLoop"]["scheduler"] = function _0x2c1842() {
          _0x5640fb["requestAnimationFrame"](_0x5640fb["mainLoop"]["runner"]);
        }, _0x5640fb["mainLoop"]["method"] = "rAF"; else {
          if (_0x2c5b05 == 2) {
            if (typeof setImmediate == "undefined") {
              var _0x1d6548 = [], _0x244af6 = "setimmediate", _0xc27b5e = function (_0x1167ae) {
                (_0x1167ae["data"] === _0x244af6 || _0x1167ae["data"]["target"] === _0x244af6) && (_0x1167ae["stopPropagation"](), _0x1d6548["shift"]()());
              };
              addEventListener("message", _0xc27b5e, !![]), setImmediate = function _0x562f42(_0x260169) {
                _0x1d6548["push"](_0x260169);
                if (_0x5bc55d) {
                  if (_0x35a16e["setImmediates"] === undefined) _0x35a16e["setImmediates"] = [];
                  _0x35a16e["setImmediates"]["push"](_0x260169), postMessage({target: _0x244af6});
                } else postMessage(_0x244af6, "*");
              };
            }
            _0x5640fb["mainLoop"]["scheduler"] = function _0x346857() {
              setImmediate(_0x5640fb["mainLoop"]["runner"]);
            }, _0x5640fb["mainLoop"]["method"] = "immediate";
          }
        }
      }
      return 0;
    }
    var _0x206fe6;
    if (_0x2ae942) _0x206fe6 = () => {
      var _0x4b314a = process["hrtime"]();
      return _0x4b314a[0] * 1e3 + _0x4b314a[1] / 1e6;
    }; else _0x206fe6 = () => performance["now"]();
    function _0x463148(_0x2957d6) {
      _0x59f876(_0x2957d6);
    }
    function _0x5b1773() {}
    function _0x309aad(_0x100bb3, _0x34f4a9, _0x43e944, _0x5db4ea, _0x555369) {
      _0x1ecc54(!_0x5640fb["mainLoop"]["func"], "emscripten_set_main_loop: there can only be one main loop function at once: call emscripten_cancel_main_loop to cancel the previous one before setting a new one with different parameters."), _0x5640fb["mainLoop"]["func"] = _0x100bb3, _0x5640fb["mainLoop"]["arg"] = _0x5db4ea;
      var _0x33346d = _0x5640fb["mainLoop"]["currentlyRunningMainloop"];
      function _0x391601() {
        if (_0x33346d < _0x5640fb["mainLoop"]["currentlyRunningMainloop"]) return _0x5b1773(), ![];
        return !![];
      }
      _0x5640fb["mainLoop"]["running"] = ![], _0x5640fb["mainLoop"]["runner"] = function _0x2ed633() {
        if (_0x29acd3) return;
        if (_0x5640fb["mainLoop"]["queue"]["length"] > 0) {
          var _0x537fff = Date["now"](), _0x66792e = _0x5640fb["mainLoop"]["queue"]["shift"]();
          _0x66792e["func"](_0x66792e["arg"]);
          if (_0x5640fb["mainLoop"]["remainingBlockers"]) {
            var _0x18d6dc = _0x5640fb["mainLoop"]["remainingBlockers"], _0x294211 = _0x18d6dc % 1 == 0 ? _0x18d6dc - 1 : Math["floor"](_0x18d6dc);
            _0x66792e["counted"] ? _0x5640fb["mainLoop"]["remainingBlockers"] = _0x294211 : (_0x294211 = _0x294211 + 0.5, _0x5640fb["mainLoop"]["remainingBlockers"] = (8 * _0x18d6dc + _0x294211) / 9);
          }
          _0x250884('main loop blocker "' + _0x66792e["name"] + '" took ' + (Date["now"]() - _0x537fff) + " ms"), _0x5640fb["mainLoop"]["updateStatus"]();
          if (!_0x391601()) return;
          setTimeout(_0x5640fb["mainLoop"]["runner"], 0);
          return;
        }
        if (!_0x391601()) return;
        _0x5640fb["mainLoop"]["currentFrameNumber"] = _0x5640fb["mainLoop"]["currentFrameNumber"] + 1 | 0;
        if (_0x5640fb["mainLoop"]["timingMode"] == 1 && _0x5640fb["mainLoop"]["timingValue"] > 1 && _0x5640fb["mainLoop"]["currentFrameNumber"] % _0x5640fb["mainLoop"]["timingValue"] != 0) {
          _0x5640fb["mainLoop"]["scheduler"]();
          return;
        } else _0x5640fb["mainLoop"]["timingMode"] == 0 && (_0x5640fb["mainLoop"]["tickStartTime"] = _0x206fe6());
        _0x48d630["newRenderingFrameStarted"](), _0x5640fb["mainLoop"]["runIter"](_0x100bb3);
        if (!_0x391601()) return;
        if (typeof SDL == "object" && SDL["audio"] && SDL["audio"]["queueNewAudioData"]) SDL["audio"]["queueNewAudioData"]();
        _0x5640fb["mainLoop"]["scheduler"]();
      };
      if (!_0x555369) {
        if (_0x34f4a9 && _0x34f4a9 > 0) _0x436db3(0, 1e3 / _0x34f4a9); else _0x436db3(1, 1);
        _0x5640fb["mainLoop"]["scheduler"]();
      }
      if (_0x43e944) throw "unwind";
    }
    function _0x569092(_0x516ecf, _0x4fdea8) {
      if (_0x29acd3) return;
      if (_0x4fdea8) {
        _0x516ecf();
        return;
      }
      try {
        _0x516ecf();
      } catch (_0x187c96) {
        _0x7dca5a(_0x187c96);
      }
    }
    function _0x4884a6(_0x5dc055, _0x449df0) {
      return setTimeout(function () {
        _0x569092(_0x5dc055);
      }, _0x449df0);
    }
    var _0x5640fb = {mainLoop: {running: ![], scheduler: null, method: "", currentlyRunningMainloop: 0, func: null, arg: 0, timingMode: 0, timingValue: 0, currentFrameNumber: 0, queue: [], pause: function () {
      _0x5640fb["mainLoop"]["scheduler"] = null, _0x5640fb["mainLoop"]["currentlyRunningMainloop"]++;
    }, resume: function () {
      _0x5640fb["mainLoop"]["currentlyRunningMainloop"]++;
      var _0x5a0bc9 = _0x5640fb["mainLoop"]["timingMode"], _0x267b05 = _0x5640fb["mainLoop"]["timingValue"], _0x1da854 = _0x5640fb["mainLoop"]["func"];
      _0x5640fb["mainLoop"]["func"] = null, _0x309aad(_0x1da854, 0, ![], _0x5640fb["mainLoop"]["arg"], !![]), _0x436db3(_0x5a0bc9, _0x267b05), _0x5640fb["mainLoop"]["scheduler"]();
    }, updateStatus: function () {
      if (_0x35a16e["setStatus"]) {
        var _0x5dcd96 = _0x35a16e["statusMessage"] || "Please wait...", _0x47384d = _0x5640fb["mainLoop"]["remainingBlockers"], _0x563d50 = _0x5640fb["mainLoop"]["expectedBlockers"];
        _0x47384d ? _0x47384d < _0x563d50 ? _0x35a16e["setStatus"](_0x5dcd96 + " (" + (_0x563d50 - _0x47384d) + "/" + _0x563d50 + ")") : _0x35a16e["setStatus"](_0x5dcd96) : _0x35a16e["setStatus"]("");
      }
    }, runIter: function (_0x121ce2) {
      if (_0x29acd3) return;
      if (_0x35a16e["preMainLoop"]) {
        var _0x5c9806 = _0x35a16e["preMainLoop"]();
        if (_0x5c9806 === ![]) return;
      }
      _0x569092(_0x121ce2);
      if (_0x35a16e["postMainLoop"]) _0x35a16e["postMainLoop"]();
    }}, isFullscreen: ![], pointerLock: ![], moduleContextCreatedCallbacks: [], workers: [], init: function () {
      if (!_0x35a16e["preloadPlugins"]) _0x35a16e["preloadPlugins"] = [];
      if (_0x5640fb["initted"]) return;
      _0x5640fb["initted"] = !![];
      try {
        new Blob, _0x5640fb["hasBlobConstructor"] = !![];
      } catch (_0x233076) {
        _0x5640fb["hasBlobConstructor"] = ![], _0x250884("warning: no blob constructor, cannot create blobs with mimetypes");
      }
      _0x5640fb["BlobBuilder"] = typeof MozBlobBuilder != "undefined" ? MozBlobBuilder : typeof WebKitBlobBuilder != "undefined" ? WebKitBlobBuilder : !_0x5640fb["hasBlobConstructor"] ? _0x250884("warning: no BlobBuilder") : null, _0x5640fb["URLObject"] = typeof window != "undefined" ? window["URL"] ? window["URL"] : window["webkitURL"] : undefined;
      !_0x35a16e["noImageDecoding"] && typeof _0x5640fb["URLObject"] == "undefined" && (_0x250884("warning: Browser does not support creating object URLs. Built-in browser image decoding will not be available."), _0x35a16e["noImageDecoding"] = !![]);
      var _0x4c555d = {};
      _0x4c555d["canHandle"] = function _0x4cc5f4(_0x2db411) {
        return !_0x35a16e["noImageDecoding"] && /\.(jpg|jpeg|png|bmp)$/i["test"](_0x2db411);
      }, _0x4c555d["handle"] = function _0x4bce4e(_0x4e1f32, _0x364b79, _0xe915c6, _0x174c29) {
        var _0x5f2160 = null;
        if (_0x5640fb["hasBlobConstructor"]) try {
          _0x5f2160 = new Blob([_0x4e1f32], {type: _0x5640fb["getMimetype"](_0x364b79)}), _0x5f2160["size"] !== _0x4e1f32["length"] && (_0x5f2160 = new Blob([new Uint8Array(_0x4e1f32)["buffer"]], {type: _0x5640fb["getMimetype"](_0x364b79)}));
        } catch (_0x2fb712) {
          _0x5e4986("Blob constructor present but fails: " + _0x2fb712 + "; falling back to blob builder");
        }
        if (!_0x5f2160) {
          var _0x24d2bf = new _0x5640fb["BlobBuilder"];
          _0x24d2bf["append"](new Uint8Array(_0x4e1f32)["buffer"]), _0x5f2160 = _0x24d2bf["getBlob"]();
        }
        var _0x317f41 = _0x5640fb["URLObject"]["createObjectURL"](_0x5f2160), _0x862207 = new Image;
        _0x862207["onload"] = () => {
          _0x1ecc54(_0x862207["complete"], "Image " + _0x364b79 + " could not be decoded");
          var _0x2813a4 = document["createElement"]("canvas");
          _0x2813a4["width"] = _0x862207["width"], _0x2813a4["height"] = _0x862207["height"];
          var _0x302750 = _0x2813a4["getContext"]("2d");
          _0x302750["drawImage"](_0x862207, 0, 0), _0x35a16e["preloadedImages"][_0x364b79] = _0x2813a4, _0x5640fb["URLObject"]["revokeObjectURL"](_0x317f41);
          if (_0xe915c6) _0xe915c6(_0x4e1f32);
        }, _0x862207["onerror"] = _0x153dc7 => {
          _0x250884("Image " + _0x317f41 + " could not be decoded");
          if (_0x174c29) _0x174c29();
        }, _0x862207["src"] = _0x317f41;
      }, _0x35a16e["preloadPlugins"]["push"](_0x4c555d);
      var _0x4e4b98 = {};
      _0x4e4b98["canHandle"] = function _0x1ec264(_0x2aef3f) {
        return !_0x35a16e["noAudioDecoding"] && _0x2aef3f["substr"](-4) in {".ogg": 1, ".wav": 1, ".mp3": 1};
      }, _0x4e4b98["handle"] = function _0x334f66(_0x1d8d08, _0x1a23cf, _0x1f9161, _0xa59bf2) {
        var _0x222b2f = ![];
        function _0x3cb3d6(_0x130d8a) {
          if (_0x222b2f) return;
          _0x222b2f = !![], _0x35a16e["preloadedAudios"][_0x1a23cf] = _0x130d8a;
          if (_0x1f9161) _0x1f9161(_0x1d8d08);
        }
        function _0x2ccc0a() {
          if (_0x222b2f) return;
          _0x222b2f = !![], _0x35a16e["preloadedAudios"][_0x1a23cf] = new Audio;
          if (_0xa59bf2) _0xa59bf2();
        }
        if (_0x5640fb["hasBlobConstructor"]) {
          try {
            var _0xbf07f = new Blob([_0x1d8d08], {type: _0x5640fb["getMimetype"](_0x1a23cf)});
          } catch (_0x553322) {
            return _0x2ccc0a();
          }
          var _0x331ba2 = _0x5640fb["URLObject"]["createObjectURL"](_0xbf07f), _0x30ffd1 = new Audio;
          _0x30ffd1["addEventListener"]("canplaythrough", function () {
            _0x3cb3d6(_0x30ffd1);
          }, ![]), _0x30ffd1["onerror"] = function _0x5eceee(_0x145908) {
            if (_0x222b2f) return;
            _0x250884("warning: browser could not fully decode audio " + _0x1a23cf + ", trying slower base64 approach");
            function _0x1afa76(_0x5e83aa) {
              var _0x46915f = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", _0x46aa45 = "=", _0x525ea3 = "", _0x500f28 = 0, _0x53d634 = 0;
              for (var _0x327045 = 0; _0x327045 < _0x5e83aa["length"]; _0x327045++) {
                _0x500f28 = _0x500f28 << 8 | _0x5e83aa[_0x327045], _0x53d634 += 8;
                while (_0x53d634 >= 6) {
                  var _0x134589 = _0x500f28 >> _0x53d634 - 6 & 63;
                  _0x53d634 -= 6, _0x525ea3 += _0x46915f[_0x134589];
                }
              }
              if (_0x53d634 == 2) _0x525ea3 += _0x46915f[(_0x500f28 & 3) << 4], _0x525ea3 += _0x46aa45 + _0x46aa45; else _0x53d634 == 4 && (_0x525ea3 += _0x46915f[(_0x500f28 & 15) << 2], _0x525ea3 += _0x46aa45);
              return _0x525ea3;
            }
            _0x30ffd1["src"] = "data:audio/x-" + _0x1a23cf["substr"](-3) + ";base64," + _0x1afa76(_0x1d8d08), _0x3cb3d6(_0x30ffd1);
          }, _0x30ffd1["src"] = _0x331ba2, _0x4884a6(function () {
            _0x3cb3d6(_0x30ffd1);
          }, 1e4);
        } else return _0x2ccc0a();
      }, _0x35a16e["preloadPlugins"]["push"](_0x4e4b98);
      function _0x50c41a() {
        _0x5640fb["pointerLock"] = document["pointerLockElement"] === _0x35a16e["canvas"] || document["mozPointerLockElement"] === _0x35a16e["canvas"] || document["webkitPointerLockElement"] === _0x35a16e["canvas"] || document["msPointerLockElement"] === _0x35a16e["canvas"];
      }
      var _0x3e962a = _0x35a16e["canvas"];
      _0x3e962a && (_0x3e962a["requestPointerLock"] = _0x3e962a["requestPointerLock"] || _0x3e962a["mozRequestPointerLock"] || _0x3e962a["webkitRequestPointerLock"] || _0x3e962a["msRequestPointerLock"] || function () {}, _0x3e962a["exitPointerLock"] = document["exitPointerLock"] || document["mozExitPointerLock"] || document["webkitExitPointerLock"] || document["msExitPointerLock"] || function () {}, _0x3e962a["exitPointerLock"] = _0x3e962a["exitPointerLock"]["bind"](document), document["addEventListener"]("pointerlockchange", _0x50c41a, ![]), document["addEventListener"]("mozpointerlockchange", _0x50c41a, ![]), document["addEventListener"]("webkitpointerlockchange", _0x50c41a, ![]), document["addEventListener"]("mspointerlockchange", _0x50c41a, ![]), _0x35a16e["elementPointerLock"] && _0x3e962a["addEventListener"]("click", function (_0x2211eb) {
        !_0x5640fb["pointerLock"] && _0x35a16e["canvas"]["requestPointerLock"] && (_0x35a16e["canvas"]["requestPointerLock"](), _0x2211eb["preventDefault"]());
      }, ![]));
    }, handledByPreloadPlugin: function (_0x103b13, _0x14a16a, _0x5a79d7, _0x317e73) {
      _0x5640fb["init"]();
      var _0x525fe0 = ![];
      return _0x35a16e["preloadPlugins"]["forEach"](function (_0x587c5d) {
        if (_0x525fe0) return;
        _0x587c5d["canHandle"](_0x14a16a) && (_0x587c5d["handle"](_0x103b13, _0x14a16a, _0x5a79d7, _0x317e73), _0x525fe0 = !![]);
      }), _0x525fe0;
    }, createContext: function (_0x44a7b4, _0x2c5d6e, _0x1be381, _0x3e87e3) {
      if (_0x2c5d6e && _0x35a16e["ctx"] && _0x44a7b4 == _0x35a16e["canvas"]) return _0x35a16e["ctx"];
      var _0x2383e0, _0x44b5f8;
      if (_0x2c5d6e) {
        var _0x337d39 = {antialias: ![], alpha: ![], majorVersion: typeof WebGL2RenderingContext != "undefined" ? 2 : 1};
        if (_0x3e87e3) for (var _0x456ad2 in _0x3e87e3) {
          _0x337d39[_0x456ad2] = _0x3e87e3[_0x456ad2];
        }
        typeof _0x48d630 != "undefined" && (_0x44b5f8 = _0x48d630["createContext"](_0x44a7b4, _0x337d39), _0x44b5f8 && (_0x2383e0 = _0x48d630["getContext"](_0x44b5f8)["GLctx"]));
      } else _0x2383e0 = _0x44a7b4["getContext"]("2d");
      if (!_0x2383e0) return null;
      if (_0x1be381) {
        if (!_0x2c5d6e) _0x1ecc54(typeof _0x3621ae == "undefined", "cannot set in module if GLctx is used, but we are a non-GL context that would replace it");
        _0x35a16e["ctx"] = _0x2383e0;
        if (_0x2c5d6e) _0x48d630["makeContextCurrent"](_0x44b5f8);
        _0x35a16e["useWebGL"] = _0x2c5d6e, _0x5640fb["moduleContextCreatedCallbacks"]["forEach"](function (_0x1a1a51) {
          _0x1a1a51();
        }), _0x5640fb["init"]();
      }
      return _0x2383e0;
    }, destroyContext: function (_0x311718, _0xd749e0, _0x58c7fb) {}, fullscreenHandlersInstalled: ![], lockPointer: undefined, resizeCanvas: undefined, requestFullscreen: function (_0x4f31ac, _0x2dbe3e) {
      _0x5640fb["lockPointer"] = _0x4f31ac, _0x5640fb["resizeCanvas"] = _0x2dbe3e;
      if (typeof _0x5640fb["lockPointer"] == "undefined") _0x5640fb["lockPointer"] = !![];
      if (typeof _0x5640fb["resizeCanvas"] == "undefined") _0x5640fb["resizeCanvas"] = ![];
      var _0x53ba3c = _0x35a16e["canvas"];
      function _0x158b5e() {
        _0x5640fb["isFullscreen"] = ![];
        var _0x221ebe = _0x53ba3c["parentNode"];
        if ((document["fullscreenElement"] || document["mozFullScreenElement"] || document["msFullscreenElement"] || document["webkitFullscreenElement"] || document["webkitCurrentFullScreenElement"]) === _0x221ebe) {
          _0x53ba3c["exitFullscreen"] = _0x5640fb["exitFullscreen"];
          if (_0x5640fb["lockPointer"]) _0x53ba3c["requestPointerLock"]();
          _0x5640fb["isFullscreen"] = !![], _0x5640fb["resizeCanvas"] ? _0x5640fb["setFullscreenCanvasSize"]() : _0x5640fb["updateCanvasDimensions"](_0x53ba3c);
        } else _0x221ebe["parentNode"]["insertBefore"](_0x53ba3c, _0x221ebe), _0x221ebe["parentNode"]["removeChild"](_0x221ebe), _0x5640fb["resizeCanvas"] ? _0x5640fb["setWindowedCanvasSize"]() : _0x5640fb["updateCanvasDimensions"](_0x53ba3c);
        if (_0x35a16e["onFullScreen"]) _0x35a16e["onFullScreen"](_0x5640fb["isFullscreen"]);
        if (_0x35a16e["onFullscreen"]) _0x35a16e["onFullscreen"](_0x5640fb["isFullscreen"]);
      }
      !_0x5640fb["fullscreenHandlersInstalled"] && (_0x5640fb["fullscreenHandlersInstalled"] = !![], document["addEventListener"]("fullscreenchange", _0x158b5e, ![]), document["addEventListener"]("mozfullscreenchange", _0x158b5e, ![]), document["addEventListener"]("webkitfullscreenchange", _0x158b5e, ![]), document["addEventListener"]("MSFullscreenChange", _0x158b5e, ![]));
      var _0x30e07a = document["createElement"]("div");
      _0x53ba3c["parentNode"]["insertBefore"](_0x30e07a, _0x53ba3c), _0x30e07a["appendChild"](_0x53ba3c), _0x30e07a["requestFullscreen"] = _0x30e07a["requestFullscreen"] || _0x30e07a["mozRequestFullScreen"] || _0x30e07a["msRequestFullscreen"] || (_0x30e07a["webkitRequestFullscreen"] ? function () {
        _0x30e07a["webkitRequestFullscreen"](Element["ALLOW_KEYBOARD_INPUT"]);
      } : null) || (_0x30e07a["webkitRequestFullScreen"] ? function () {
        _0x30e07a["webkitRequestFullScreen"](Element["ALLOW_KEYBOARD_INPUT"]);
      } : null), _0x30e07a["requestFullscreen"]();
    }, exitFullscreen: function () {
      if (!_0x5640fb["isFullscreen"]) return ![];
      var _0x2bbb70 = document["exitFullscreen"] || document["cancelFullScreen"] || document["mozCancelFullScreen"] || document["msExitFullscreen"] || document["webkitCancelFullScreen"] || function () {};
      return _0x2bbb70["apply"](document, []), !![];
    }, nextRAF: 0, fakeRequestAnimationFrame: function (_0x92a6e0) {
      var _0x27acc0 = Date["now"]();
      if (_0x5640fb["nextRAF"] === 0) _0x5640fb["nextRAF"] = _0x27acc0 + 1e3 / 60; else while (_0x27acc0 + 2 >= _0x5640fb["nextRAF"]) {
        _0x5640fb["nextRAF"] += 1e3 / 60;
      }
      var _0x8a0a9f = Math["max"](_0x5640fb["nextRAF"] - _0x27acc0, 0);
      setTimeout(_0x92a6e0, _0x8a0a9f);
    }, requestAnimationFrame: function (_0x162d08) {
      if (typeof requestAnimationFrame == "function") {
        requestAnimationFrame(_0x162d08);
        return;
      }
      var _0x48ad2e = _0x5640fb["fakeRequestAnimationFrame"];
      _0x48ad2e(_0x162d08);
    }, safeSetTimeout: function (_0xc6bb92) {
      return _0x4884a6(_0xc6bb92);
    }, safeRequestAnimationFrame: function (_0x2b9b8d) {
      return _0x5640fb["requestAnimationFrame"](function () {
        _0x569092(_0x2b9b8d);
      });
    }, getMimetype: function (_0x587aa1) {
      return {jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", bmp: "image/bmp", ogg: "audio/ogg", wav: "audio/wav", mp3: "audio/mpeg"}[_0x587aa1["substr"](_0x587aa1["lastIndexOf"](".") + 1)];
    }, getUserMedia: function (_0xc16909) {
      !window["getUserMedia"] && (window["getUserMedia"] = navigator["getUserMedia"] || navigator["mozGetUserMedia"]), window["getUserMedia"](_0xc16909);
    }, getMovementX: function (_0x9838b9) {
      return _0x9838b9["movementX"] || _0x9838b9["mozMovementX"] || _0x9838b9["webkitMovementX"] || 0;
    }, getMovementY: function (_0x1e1427) {
      return _0x1e1427["movementY"] || _0x1e1427["mozMovementY"] || _0x1e1427["webkitMovementY"] || 0;
    }, getMouseWheelDelta: function (_0x39db2f) {
      var _0xa4dfaa = 0;
      switch (_0x39db2f["type"]) {
        case "DOMMouseScroll":
          _0xa4dfaa = _0x39db2f["detail"] / 3;
          break;
        case "mousewheel":
          _0xa4dfaa = _0x39db2f["wheelDelta"] / 120;
          break;
        case "wheel":
          _0xa4dfaa = _0x39db2f["deltaY"];
          switch (_0x39db2f["deltaMode"]) {
            case 0:
              _0xa4dfaa /= 100;
              break;
            case 1:
              _0xa4dfaa /= 3;
              break;
            case 2:
              _0xa4dfaa *= 80;
              break;
            default:
              throw "unrecognized mouse wheel delta mode: " + _0x39db2f["deltaMode"];
          }
          break;
        default:
          throw "unrecognized mouse wheel event: " + _0x39db2f["type"];
      }
      return _0xa4dfaa;
    }, mouseX: 0, mouseY: 0, mouseMovementX: 0, mouseMovementY: 0, touches: {}, lastTouches: {}, calculateMouseEvent: function (_0x40d2e3) {
      if (_0x5640fb["pointerLock"]) _0x40d2e3["type"] != "mousemove" && "mozMovementX" in _0x40d2e3 ? _0x5640fb["mouseMovementX"] = _0x5640fb["mouseMovementY"] = 0 : (_0x5640fb["mouseMovementX"] = _0x5640fb["getMovementX"](_0x40d2e3), _0x5640fb["mouseMovementY"] = _0x5640fb["getMovementY"](_0x40d2e3)), typeof SDL != "undefined" ? (_0x5640fb["mouseX"] = SDL["mouseX"] + _0x5640fb["mouseMovementX"], _0x5640fb["mouseY"] = SDL["mouseY"] + _0x5640fb["mouseMovementY"]) : (_0x5640fb["mouseX"] += _0x5640fb["mouseMovementX"], _0x5640fb["mouseY"] += _0x5640fb["mouseMovementY"]); else {
        var _0x3824d0 = _0x35a16e["canvas"]["getBoundingClientRect"](), _0x2b30d6 = _0x35a16e["canvas"]["width"], _0x45b052 = _0x35a16e["canvas"]["height"], _0x5c479a = typeof window["scrollX"] != "undefined" ? window["scrollX"] : window["pageXOffset"], _0x345ba6 = typeof window["scrollY"] != "undefined" ? window["scrollY"] : window["pageYOffset"];
        if (_0x40d2e3["type"] === "touchstart" || _0x40d2e3["type"] === "touchend" || _0x40d2e3["type"] === "touchmove") {
          var _0x248bd2 = _0x40d2e3["touch"];
          if (_0x248bd2 === undefined) return;
          var _0x10f222 = _0x248bd2["pageX"] - (_0x5c479a + _0x3824d0["left"]), _0x2b671b = _0x248bd2["pageY"] - (_0x345ba6 + _0x3824d0["top"]);
          _0x10f222 = _0x10f222 * (_0x2b30d6 / _0x3824d0["width"]), _0x2b671b = _0x2b671b * (_0x45b052 / _0x3824d0["height"]);
          var _0xec1559 = {x: _0x10f222, y: _0x2b671b};
          if (_0x40d2e3["type"] === "touchstart") _0x5640fb["lastTouches"][_0x248bd2["identifier"]] = _0xec1559, _0x5640fb["touches"][_0x248bd2["identifier"]] = _0xec1559; else {
            if (_0x40d2e3["type"] === "touchend" || _0x40d2e3["type"] === "touchmove") {
              var _0x208532 = _0x5640fb["touches"][_0x248bd2["identifier"]];
              if (!_0x208532) _0x208532 = _0xec1559;
              _0x5640fb["lastTouches"][_0x248bd2["identifier"]] = _0x208532, _0x5640fb["touches"][_0x248bd2["identifier"]] = _0xec1559;
            }
          }
          return;
        }
        var _0x22ac40 = _0x40d2e3["pageX"] - (_0x5c479a + _0x3824d0["left"]), _0x7103e6 = _0x40d2e3["pageY"] - (_0x345ba6 + _0x3824d0["top"]);
        _0x22ac40 = _0x22ac40 * (_0x2b30d6 / _0x3824d0["width"]), _0x7103e6 = _0x7103e6 * (_0x45b052 / _0x3824d0["height"]), _0x5640fb["mouseMovementX"] = _0x22ac40 - _0x5640fb["mouseX"], _0x5640fb["mouseMovementY"] = _0x7103e6 - _0x5640fb["mouseY"], _0x5640fb["mouseX"] = _0x22ac40, _0x5640fb["mouseY"] = _0x7103e6;
      }
    }, resizeListeners: [], updateResizeListeners: function () {
      var _0x4f99aa = _0x35a16e["canvas"];
      _0x5640fb["resizeListeners"]["forEach"](function (_0x55b63c) {
        _0x55b63c(_0x4f99aa["width"], _0x4f99aa["height"]);
      });
    }, setCanvasSize: function (_0xc3bffc, _0x11c21d, _0x141255) {
      var _0x5967a1 = _0x35a16e["canvas"];
      _0x5640fb["updateCanvasDimensions"](_0x5967a1, _0xc3bffc, _0x11c21d);
      if (!_0x141255) _0x5640fb["updateResizeListeners"]();
    }, windowedWidth: 0, windowedHeight: 0, setFullscreenCanvasSize: function () {
      if (typeof SDL != "undefined") {
        var _0x5525a6 = _0x2d383d[SDL["screen"] >> 2];
        _0x5525a6 = _0x5525a6 | 8388608, _0x1c0c62[SDL["screen"] >> 2] = _0x5525a6;
      }
      _0x5640fb["updateCanvasDimensions"](_0x35a16e["canvas"]), _0x5640fb["updateResizeListeners"]();
    }, setWindowedCanvasSize: function () {
      if (typeof SDL != "undefined") {
        var _0x4d691e = _0x2d383d[SDL["screen"] >> 2];
        _0x4d691e = _0x4d691e & ~8388608, _0x1c0c62[SDL["screen"] >> 2] = _0x4d691e;
      }
      _0x5640fb["updateCanvasDimensions"](_0x35a16e["canvas"]), _0x5640fb["updateResizeListeners"]();
    }, updateCanvasDimensions: function (_0x1cc571, _0x28cb71, _0x573e2c) {
      _0x28cb71 && _0x573e2c ? (_0x1cc571["widthNative"] = _0x28cb71, _0x1cc571["heightNative"] = _0x573e2c) : (_0x28cb71 = _0x1cc571["widthNative"], _0x573e2c = _0x1cc571["heightNative"]);
      var _0xad454a = _0x28cb71, _0x4821a9 = _0x573e2c;
      _0x35a16e["forcedAspectRatio"] && _0x35a16e["forcedAspectRatio"] > 0 && (_0xad454a / _0x4821a9 < _0x35a16e["forcedAspectRatio"] ? _0xad454a = Math["round"](_0x4821a9 * _0x35a16e["forcedAspectRatio"]) : _0x4821a9 = Math["round"](_0xad454a / _0x35a16e["forcedAspectRatio"]));
      if ((document["fullscreenElement"] || document["mozFullScreenElement"] || document["msFullscreenElement"] || document["webkitFullscreenElement"] || document["webkitCurrentFullScreenElement"]) === _0x1cc571["parentNode"] && typeof screen != "undefined") {
        var _0x3b071d = Math["min"](screen["width"] / _0xad454a, screen["height"] / _0x4821a9);
        _0xad454a = Math["round"](_0xad454a * _0x3b071d), _0x4821a9 = Math["round"](_0x4821a9 * _0x3b071d);
      }
      if (_0x5640fb["resizeCanvas"]) {
        if (_0x1cc571["width"] != _0xad454a) _0x1cc571["width"] = _0xad454a;
        if (_0x1cc571["height"] != _0x4821a9) _0x1cc571["height"] = _0x4821a9;
        typeof _0x1cc571["style"] != "undefined" && (_0x1cc571["style"]["removeProperty"]("width"), _0x1cc571["style"]["removeProperty"]("height"));
      } else {
        if (_0x1cc571["width"] != _0x28cb71) _0x1cc571["width"] = _0x28cb71;
        if (_0x1cc571["height"] != _0x573e2c) _0x1cc571["height"] = _0x573e2c;
        typeof _0x1cc571["style"] != "undefined" && (_0xad454a != _0x28cb71 || _0x4821a9 != _0x573e2c ? (_0x1cc571["style"]["setProperty"]("width", _0xad454a + "px", "important"), _0x1cc571["style"]["setProperty"]("height", _0x4821a9 + "px", "important")) : (_0x1cc571["style"]["removeProperty"]("width"), _0x1cc571["style"]["removeProperty"]("height")));
      }
    }};
    function _0x2977ed() {
      _0x5640fb["mainLoop"]["pause"](), _0x5640fb["mainLoop"]["func"] = null;
    }
    function _0x4b5a8a(_0x2730fa) {
      clearInterval(_0x2730fa);
    }
    function _0x9b0104() {
      return Date["now"]();
    }
    var _0x93a987 = {inEventHandler: 0, removeAllEventListeners: function () {
      for (var _0x125dce = _0x93a987["eventHandlers"]["length"] - 1; _0x125dce >= 0; --_0x125dce) {
        _0x93a987["_removeHandler"](_0x125dce);
      }
      _0x93a987["eventHandlers"] = [], _0x93a987["deferredCalls"] = [];
    }, registerRemoveEventListeners: function () {
      !_0x93a987["removeEventListenersRegistered"] && (_0x248d8b["push"](_0x93a987["removeAllEventListeners"]), _0x93a987["removeEventListenersRegistered"] = !![]);
    }, deferredCalls: [], deferCall: function (_0x53cec5, _0x32094d, _0x41b733) {
      function _0x14c1b6(_0x1d08f4, _0xc34eac) {
        if (_0x1d08f4["length"] != _0xc34eac["length"]) return ![];
        for (var _0x30e203 in _0x1d08f4) {
          if (_0x1d08f4[_0x30e203] != _0xc34eac[_0x30e203]) return ![];
        }
        return !![];
      }
      for (var _0x95ef86 in _0x93a987["deferredCalls"]) {
        var _0x1f9a95 = _0x93a987["deferredCalls"][_0x95ef86];
        if (_0x1f9a95["targetFunction"] == _0x53cec5 && _0x14c1b6(_0x1f9a95["argsList"], _0x41b733)) return;
      }
      _0x93a987["deferredCalls"]["push"]({targetFunction: _0x53cec5, precedence: _0x32094d, argsList: _0x41b733}), _0x93a987["deferredCalls"]["sort"](function (_0x438ff, _0x46906d) {
        return _0x438ff["precedence"] < _0x46906d["precedence"];
      });
    }, removeDeferredCalls: function (_0x399a73) {
      for (var _0x60abc5 = 0; _0x60abc5 < _0x93a987["deferredCalls"]["length"]; ++_0x60abc5) {
        _0x93a987["deferredCalls"][_0x60abc5]["targetFunction"] == _0x399a73 && (_0x93a987["deferredCalls"]["splice"](_0x60abc5, 1), --_0x60abc5);
      }
    }, canPerformEventHandlerRequests: function () {
      return _0x93a987["inEventHandler"] && _0x93a987["currentEventHandler"]["allowsDeferredCalls"];
    }, runDeferredCalls: function () {
      if (!_0x93a987["canPerformEventHandlerRequests"]()) return;
      for (var _0x5b06d2 = 0; _0x5b06d2 < _0x93a987["deferredCalls"]["length"]; ++_0x5b06d2) {
        var _0x4a7d90 = _0x93a987["deferredCalls"][_0x5b06d2];
        _0x93a987["deferredCalls"]["splice"](_0x5b06d2, 1), --_0x5b06d2, _0x4a7d90["targetFunction"]["apply"](null, _0x4a7d90["argsList"]);
      }
    }, eventHandlers: [], removeAllHandlersOnTarget: function (_0x25b276, _0x384fd5) {
      for (var _0x48afed = 0; _0x48afed < _0x93a987["eventHandlers"]["length"]; ++_0x48afed) {
        _0x93a987["eventHandlers"][_0x48afed]["target"] == _0x25b276 && (!_0x384fd5 || _0x384fd5 == _0x93a987["eventHandlers"][_0x48afed]["eventTypeString"]) && _0x93a987["_removeHandler"](_0x48afed--);
      }
    }, _removeHandler: function (_0x49ef9f) {
      var _0x76c9 = _0x93a987["eventHandlers"][_0x49ef9f];
      _0x76c9["target"]["removeEventListener"](_0x76c9["eventTypeString"], _0x76c9["eventListenerFunc"], _0x76c9["useCapture"]), _0x93a987["eventHandlers"]["splice"](_0x49ef9f, 1);
    }, registerOrRemoveHandler: function (_0x5e79eb) {
      var _0x3e8136 = function _0x2f1889(_0x21899c) {
        ++_0x93a987["inEventHandler"], _0x93a987["currentEventHandler"] = _0x5e79eb, _0x93a987["runDeferredCalls"](), _0x5e79eb["handlerFunc"](_0x21899c), _0x93a987["runDeferredCalls"](), --_0x93a987["inEventHandler"];
      };
      if (_0x5e79eb["callbackfunc"]) _0x5e79eb["eventListenerFunc"] = _0x3e8136, _0x5e79eb["target"]["addEventListener"](_0x5e79eb["eventTypeString"], _0x3e8136, _0x5e79eb["useCapture"]), _0x93a987["eventHandlers"]["push"](_0x5e79eb), _0x93a987["registerRemoveEventListeners"](); else for (var _0x88857f = 0; _0x88857f < _0x93a987["eventHandlers"]["length"]; ++_0x88857f) {
        _0x93a987["eventHandlers"][_0x88857f]["target"] == _0x5e79eb["target"] && _0x93a987["eventHandlers"][_0x88857f]["eventTypeString"] == _0x5e79eb["eventTypeString"] && _0x93a987["_removeHandler"](_0x88857f--);
      }
    }, getNodeNameForTarget: function (_0x66f8ac) {
      if (!_0x66f8ac) return "";
      if (_0x66f8ac == window) return "#window";
      if (_0x66f8ac == screen) return "#screen";
      return _0x66f8ac && _0x66f8ac["nodeName"] ? _0x66f8ac["nodeName"] : "";
    }, fullscreenEnabled: function () {
      return document["fullscreenEnabled"] || document["webkitFullscreenEnabled"];
    }}, _0x33d286 = {};
    function _0x3cf68d(_0x294e00) {
      return _0x294e00 > 2 ? _0x43dbce(_0x294e00) : _0x294e00;
    }
    var _0x2ab792 = [0, typeof document != "undefined" ? document : 0, typeof window != "undefined" ? window : 0];
    function _0x1b9814(_0x250dde) {
      _0x250dde = _0x3cf68d(_0x250dde);
      var _0x52eab2 = _0x2ab792[_0x250dde] || (typeof document != "undefined" ? document["querySelector"](_0x250dde) : undefined);
      return _0x52eab2;
    }
    function _0x30fcb0(_0xc616d2) {
      return _0x1b9814(_0xc616d2);
    }
    function _0x517951(_0x4d6edd, _0x326abd, _0x3fa023) {
      var _0x46dac2 = _0x30fcb0(_0x4d6edd);
      if (!_0x46dac2) return -4;
      _0x1c0c62[_0x326abd >> 2] = _0x46dac2["width"], _0x1c0c62[_0x3fa023 >> 2] = _0x46dac2["height"];
    }
    function _0x5ce363(_0x5d2e41) {
      return _0x1a3abf(function () {
        var _0x544026 = _0x38b07c(8), _0xe3602d = _0x544026 + 4, _0x2cec15 = _0x38b07c(_0x5d2e41["id"]["length"] + 1);
        _0x3f68d1(_0x5d2e41["id"], _0x2cec15, _0x5d2e41["id"]["length"] + 1);
        var _0x5ef3e6 = _0x517951(_0x2cec15, _0x544026, _0xe3602d), _0x4b05db = [_0x1c0c62[_0x544026 >> 2], _0x1c0c62[_0xe3602d >> 2]];
        return _0x4b05db;
      });
    }
    function _0x43f576(_0x36d745, _0x37108c, _0x13a341) {
      var _0x55633b = _0x30fcb0(_0x36d745);
      if (!_0x55633b) return -4;
      return _0x55633b["width"] = _0x37108c, _0x55633b["height"] = _0x13a341, 0;
    }
    function _0x1098c1(_0x327bb5, _0x25b4ad, _0x33b334) {
      !_0x327bb5["controlTransferredOffscreen"] ? (_0x327bb5["width"] = _0x25b4ad, _0x327bb5["height"] = _0x33b334) : _0x1a3abf(function () {
        var _0x38266e = _0x38b07c(_0x327bb5["id"]["length"] + 1);
        _0x3f68d1(_0x327bb5["id"], _0x38266e, _0x327bb5["id"]["length"] + 1), _0x43f576(_0x38266e, _0x25b4ad, _0x33b334);
      });
    }
    function _0x13f087(_0x2aaa30) {
      var _0x4d4feb = _0x5ce363(_0x2aaa30), _0x5c7bf4 = _0x4d4feb[0], _0x59dcbf = _0x4d4feb[1], _0x2db6d3 = _0x2aaa30["style"]["width"], _0x22d6fc = _0x2aaa30["style"]["height"], _0x167194 = _0x2aaa30["style"]["backgroundColor"], _0x5ed76d = document["body"]["style"]["backgroundColor"], _0x405aee = _0x2aaa30["style"]["paddingLeft"], _0x45db7d = _0x2aaa30["style"]["paddingRight"], _0x1a1c4d = _0x2aaa30["style"]["paddingTop"], _0x3b025f = _0x2aaa30["style"]["paddingBottom"], _0x392268 = _0x2aaa30["style"]["marginLeft"], _0x2d8a82 = _0x2aaa30["style"]["marginRight"], _0x44d563 = _0x2aaa30["style"]["marginTop"], _0x3a155d = _0x2aaa30["style"]["marginBottom"], _0xf39949 = document["body"]["style"]["margin"], _0x4da04c = document["documentElement"]["style"]["overflow"], _0x86e000 = document["body"]["scroll"], _0x3f87f7 = _0x2aaa30["style"]["imageRendering"];
      function _0xc4c8b7() {
        var _0x557def = document["fullscreenElement"] || document["webkitFullscreenElement"] || document["msFullscreenElement"];
        if (!_0x557def) {
          document["removeEventListener"]("fullscreenchange", _0xc4c8b7), document["removeEventListener"]("webkitfullscreenchange", _0xc4c8b7), _0x1098c1(_0x2aaa30, _0x5c7bf4, _0x59dcbf), _0x2aaa30["style"]["width"] = _0x2db6d3, _0x2aaa30["style"]["height"] = _0x22d6fc, _0x2aaa30["style"]["backgroundColor"] = _0x167194;
          if (!_0x5ed76d) document["body"]["style"]["backgroundColor"] = "white";
          document["body"]["style"]["backgroundColor"] = _0x5ed76d, _0x2aaa30["style"]["paddingLeft"] = _0x405aee, _0x2aaa30["style"]["paddingRight"] = _0x45db7d, _0x2aaa30["style"]["paddingTop"] = _0x1a1c4d, _0x2aaa30["style"]["paddingBottom"] = _0x3b025f, _0x2aaa30["style"]["marginLeft"] = _0x392268, _0x2aaa30["style"]["marginRight"] = _0x2d8a82, _0x2aaa30["style"]["marginTop"] = _0x44d563, _0x2aaa30["style"]["marginBottom"] = _0x3a155d, document["body"]["style"]["margin"] = _0xf39949, document["documentElement"]["style"]["overflow"] = _0x4da04c, document["body"]["scroll"] = _0x86e000, _0x2aaa30["style"]["imageRendering"] = _0x3f87f7;
          if (_0x2aaa30["GLctxObject"]) _0x2aaa30["GLctxObject"]["GLctx"]["viewport"](0, 0, _0x5c7bf4, _0x59dcbf);
          _0x33d286["canvasResizedCallback"] && function (_0x941f3a, _0x41a069, _0x1c9fbf) {
            return _0x3e7c0b["apply"](null, [_0x33d286["canvasResizedCallback"], _0x941f3a, _0x41a069, _0x1c9fbf]);
          }(37, 0, _0x33d286["canvasResizedCallbackUserData"]);
        }
      }
      return document["addEventListener"]("fullscreenchange", _0xc4c8b7), document["addEventListener"]("webkitfullscreenchange", _0xc4c8b7), _0xc4c8b7;
    }
    function _0x31bac1(_0x46532b, _0x24c8cb, _0x1711ca) {
      _0x46532b["style"]["paddingLeft"] = _0x46532b["style"]["paddingRight"] = _0x1711ca + "px", _0x46532b["style"]["paddingTop"] = _0x46532b["style"]["paddingBottom"] = _0x24c8cb + "px";
    }
    function _0x2be8a3(_0x332811) {
      return _0x2ab792["indexOf"](_0x332811) < 0 ? _0x332811["getBoundingClientRect"]() : {left: 0, top: 0};
    }
    function _0x21965d(_0x2cfb3c, _0x3a8635) {
      var _0x38f051 = _0x13f087(_0x2cfb3c), _0x5a6db9 = _0x3a8635["softFullscreen"] ? innerWidth : screen["width"], _0x2e2d1a = _0x3a8635["softFullscreen"] ? innerHeight : screen["height"], _0x382922 = _0x2be8a3(_0x2cfb3c), _0x4de3b4 = _0x382922["width"], _0x3ac2cc = _0x382922["height"], _0x3ea733 = _0x5ce363(_0x2cfb3c), _0x44e394 = _0x3ea733[0], _0x236b8a = _0x3ea733[1];
      if (_0x3a8635["scaleMode"] == 3) _0x31bac1(_0x2cfb3c, (_0x2e2d1a - _0x3ac2cc) / 2, (_0x5a6db9 - _0x4de3b4) / 2), _0x5a6db9 = _0x4de3b4, _0x2e2d1a = _0x3ac2cc; else {
        if (_0x3a8635["scaleMode"] == 2) {
          if (_0x5a6db9 * _0x236b8a < _0x44e394 * _0x2e2d1a) {
            var _0x2ad173 = _0x236b8a * _0x5a6db9 / _0x44e394;
            _0x31bac1(_0x2cfb3c, (_0x2e2d1a - _0x2ad173) / 2, 0), _0x2e2d1a = _0x2ad173;
          } else {
            var _0x1037a7 = _0x44e394 * _0x2e2d1a / _0x236b8a;
            _0x31bac1(_0x2cfb3c, 0, (_0x5a6db9 - _0x1037a7) / 2), _0x5a6db9 = _0x1037a7;
          }
        }
      }
      if (!_0x2cfb3c["style"]["backgroundColor"]) _0x2cfb3c["style"]["backgroundColor"] = "black";
      if (!document["body"]["style"]["backgroundColor"]) document["body"]["style"]["backgroundColor"] = "black";
      _0x2cfb3c["style"]["width"] = _0x5a6db9 + "px", _0x2cfb3c["style"]["height"] = _0x2e2d1a + "px";
      _0x3a8635["filteringMode"] == 1 && (_0x2cfb3c["style"]["imageRendering"] = "optimizeSpeed", _0x2cfb3c["style"]["imageRendering"] = "-moz-crisp-edges", _0x2cfb3c["style"]["imageRendering"] = "-o-crisp-edges", _0x2cfb3c["style"]["imageRendering"] = "-webkit-optimize-contrast", _0x2cfb3c["style"]["imageRendering"] = "optimize-contrast", _0x2cfb3c["style"]["imageRendering"] = "crisp-edges", _0x2cfb3c["style"]["imageRendering"] = "pixelated");
      var _0x1cfcda = _0x3a8635["canvasResolutionScaleMode"] == 2 ? devicePixelRatio : 1;
      if (_0x3a8635["canvasResolutionScaleMode"] != 0) {
        var _0x55e330 = _0x5a6db9 * _0x1cfcda | 0, _0x3d7809 = _0x2e2d1a * _0x1cfcda | 0;
        _0x1098c1(_0x2cfb3c, _0x55e330, _0x3d7809);
        if (_0x2cfb3c["GLctxObject"]) _0x2cfb3c["GLctxObject"]["GLctx"]["viewport"](0, 0, _0x55e330, _0x3d7809);
      }
      return _0x38f051;
    }
    function _0x21c91a(_0x4e1e36, _0x511cf3) {
      (_0x511cf3["scaleMode"] != 0 || _0x511cf3["canvasResolutionScaleMode"] != 0) && _0x21965d(_0x4e1e36, _0x511cf3);
      if (_0x4e1e36["requestFullscreen"]) _0x4e1e36["requestFullscreen"](); else {
        if (_0x4e1e36["webkitRequestFullscreen"]) _0x4e1e36["webkitRequestFullscreen"](Element["ALLOW_KEYBOARD_INPUT"]); else return _0x93a987["fullscreenEnabled"]() ? -3 : -1;
      }
      return _0x33d286 = _0x511cf3, _0x511cf3["canvasResizedCallback"] && function (_0x4e9a4a, _0x14c8c8, _0x480ba9) {
        return _0x3e7c0b["apply"](null, [_0x511cf3["canvasResizedCallback"], _0x4e9a4a, _0x14c8c8, _0x480ba9]);
      }(37, 0, _0x511cf3["canvasResizedCallbackUserData"]), 0;
    }
    function _0x2eec5a() {
      if (!_0x93a987["fullscreenEnabled"]()) return -1;
      _0x93a987["removeDeferredCalls"](_0x21c91a);
      var _0x21e9c = _0x2ab792[1];
      if (_0x21e9c["exitFullscreen"]) _0x21e9c["fullscreenElement"] && _0x21e9c["exitFullscreen"](); else {
        if (_0x21e9c["webkitExitFullscreen"]) _0x21e9c["webkitFullscreenElement"] && _0x21e9c["webkitExitFullscreen"](); else return -1;
      }
      return 0;
    }
    function _0x51fa5c(_0x1bfdc7) {
      if (_0x1bfdc7["requestPointerLock"]) _0x1bfdc7["requestPointerLock"](); else {
        if (_0x1bfdc7["msRequestPointerLock"]) _0x1bfdc7["msRequestPointerLock"](); else return document["body"]["requestPointerLock"] || document["body"]["msRequestPointerLock"] ? -3 : -1;
      }
      return 0;
    }
    function _0x100e9b() {
      _0x93a987["removeDeferredCalls"](_0x51fa5c);
      if (document["exitPointerLock"]) document["exitPointerLock"](); else {
        if (document["msExitPointerLock"]) document["msExitPointerLock"](); else return -1;
      }
      return 0;
    }
    function _0x16feb1(_0x1f6437) {
      var _0x1f7516 = document["fullscreenElement"] || document["mozFullScreenElement"] || document["webkitFullscreenElement"] || document["msFullscreenElement"], _0x27e651 = !!_0x1f7516;
      _0x1c0c62[_0x1f6437 >> 2] = _0x27e651, _0x1c0c62[_0x1f6437 + 4 >> 2] = _0x93a987["fullscreenEnabled"]();
      var _0x14ee27 = _0x27e651 ? _0x1f7516 : _0x93a987["previousFullscreenElement"], _0x1b8085 = _0x93a987["getNodeNameForTarget"](_0x14ee27), _0x37061f = _0x14ee27 && _0x14ee27["id"] ? _0x14ee27["id"] : "";
      _0x3f68d1(_0x1b8085, _0x1f6437 + 8, 128), _0x3f68d1(_0x37061f, _0x1f6437 + 136, 128), _0x1c0c62[_0x1f6437 + 264 >> 2] = _0x14ee27 ? _0x14ee27["clientWidth"] : 0, _0x1c0c62[_0x1f6437 + 268 >> 2] = _0x14ee27 ? _0x14ee27["clientHeight"] : 0, _0x1c0c62[_0x1f6437 + 272 >> 2] = screen["width"], _0x1c0c62[_0x1f6437 + 276 >> 2] = screen["height"], _0x27e651 && (_0x93a987["previousFullscreenElement"] = _0x1f7516);
    }
    function _0x59dd1a(_0x21195a) {
      if (!_0x93a987["fullscreenEnabled"]()) return -1;
      return _0x16feb1(_0x21195a), 0;
    }
    function _0x400185(_0x5d16ac, _0x3409d5) {
      _0x54892c[_0x5d16ac >> 3] = _0x3409d5["timestamp"];
      for (var _0x943aaf = 0; _0x943aaf < _0x3409d5["axes"]["length"]; ++_0x943aaf) {
        _0x54892c[_0x5d16ac + _0x943aaf * 8 + 16 >> 3] = _0x3409d5["axes"][_0x943aaf];
      }
      for (var _0x943aaf = 0; _0x943aaf < _0x3409d5["buttons"]["length"]; ++_0x943aaf) {
        typeof _0x3409d5["buttons"][_0x943aaf] == "object" ? _0x54892c[_0x5d16ac + _0x943aaf * 8 + 528 >> 3] = _0x3409d5["buttons"][_0x943aaf]["value"] : _0x54892c[_0x5d16ac + _0x943aaf * 8 + 528 >> 3] = _0x3409d5["buttons"][_0x943aaf];
      }
      for (var _0x943aaf = 0; _0x943aaf < _0x3409d5["buttons"]["length"]; ++_0x943aaf) {
        typeof _0x3409d5["buttons"][_0x943aaf] == "object" ? _0x1c0c62[_0x5d16ac + _0x943aaf * 4 + 1040 >> 2] = _0x3409d5["buttons"][_0x943aaf]["pressed"] : _0x1c0c62[_0x5d16ac + _0x943aaf * 4 + 1040 >> 2] = _0x3409d5["buttons"][_0x943aaf] == 1;
      }
      _0x1c0c62[_0x5d16ac + 1296 >> 2] = _0x3409d5["connected"], _0x1c0c62[_0x5d16ac + 1300 >> 2] = _0x3409d5["index"], _0x1c0c62[_0x5d16ac + 8 >> 2] = _0x3409d5["axes"]["length"], _0x1c0c62[_0x5d16ac + 12 >> 2] = _0x3409d5["buttons"]["length"], _0x3f68d1(_0x3409d5["id"], _0x5d16ac + 1304, 64), _0x3f68d1(_0x3409d5["mapping"], _0x5d16ac + 1368, 64);
    }
    function _0x2d8c80(_0x1c112a, _0x4bb6af) {
      if (_0x1c112a < 0 || _0x1c112a >= _0x93a987["lastGamepadState"]["length"]) return -5;
      if (!_0x93a987["lastGamepadState"][_0x1c112a]) return -7;
      return _0x400185(_0x4bb6af, _0x93a987["lastGamepadState"][_0x1c112a]), 0;
    }
    function _0x2a167a() {
      return 2147483648;
    }
    function _0x584ccd() {
      if (_0x2ae942) return 1; else return 1e3;
    }
    function _0x457f8e() {
      return _0x93a987["lastGamepadState"]["length"];
    }
    function _0x3a5fcc() {
      _0x93a987["removeAllEventListeners"]();
    }
    function _0x428ed0(_0x5c0be6) {
      return !_0x48d630["contexts"][_0x5c0be6] || _0x48d630["contexts"][_0x5c0be6]["GLctx"]["isContextLost"]();
    }
    function _0x4d4c04(_0x14a187) {
      return _0x14a187 < 0 || _0x14a187 === 0 && 1 / _0x14a187 === -Infinity;
    }
    function _0x2eb01e(_0x500c39, _0x20a2b8) {
      return (_0x500c39 >>> 0) + _0x20a2b8 * 4294967296;
    }
    function _0x471a54(_0x469742, _0xb8abef) {
      return (_0x469742 >>> 0) + (_0xb8abef >>> 0) * 4294967296;
    }
    function _0xc85c5(_0x1c3a88, _0x59736c) {
      if (_0x1c3a88 <= 0) return _0x1c3a88;
      var _0xd35c6e = _0x59736c <= 32 ? Math["abs"](1 << _0x59736c - 1) : Math["pow"](2, _0x59736c - 1);
      return _0x1c3a88 >= _0xd35c6e && (_0x59736c <= 32 || _0x1c3a88 > _0xd35c6e) && (_0x1c3a88 = -2 * _0xd35c6e + _0x1c3a88), _0x1c3a88;
    }
    function _0x4f0802(_0x22fe10, _0x1317eb) {
      if (_0x22fe10 >= 0) return _0x22fe10;
      return _0x1317eb <= 32 ? 2 * Math["abs"](1 << _0x1317eb - 1) + _0x22fe10 : Math["pow"](2, _0x1317eb) + _0x22fe10;
    }
    function _0x44db73(_0x25679c, _0x50da64) {
      var _0x574a8c = _0x25679c, _0x31207d = _0x50da64;
      function _0x366d81(_0x4f7631, _0x27a905) {
        if (_0x27a905 === "double" || _0x27a905 === "i64") _0x4f7631 & 7 && (_0x4f7631 += 4); else {}
        return _0x4f7631;
      }
      function _0x3e8ad6(_0x14308c) {
        var _0x2c358f;
        _0x31207d = _0x366d81(_0x31207d, _0x14308c);
        if (_0x14308c === "double") _0x2c358f = Number(_0x54892c[_0x31207d >> 3]), _0x31207d += 8; else _0x14308c == "i64" ? (_0x2c358f = [_0x1c0c62[_0x31207d >> 2], _0x1c0c62[_0x31207d + 4 >> 2]], _0x31207d += 8) : (_0x14308c = "i32", _0x2c358f = _0x1c0c62[_0x31207d >> 2], _0x31207d += 4);
        return _0x2c358f;
      }
      var _0x25dc27 = [], _0x43455c, _0x37f13c, _0x5acdf3;
      while (1) {
        var _0x592305 = _0x574a8c;
        _0x43455c = _0x33f801[_0x574a8c >> 0];
        if (_0x43455c === 0) break;
        _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
        if (_0x43455c == 37) {
          var _0x3f2d3e = ![], _0x53d8fb = ![], _0x184921 = ![], _0x3380b3 = ![], _0x48cf15 = ![];
          _0x3c3656: while (1) {
            switch (_0x37f13c) {
              case 43:
                _0x3f2d3e = !![];
                break;
              case 45:
                _0x53d8fb = !![];
                break;
              case 35:
                _0x184921 = !![];
                break;
              case 48:
                if (_0x3380b3) break _0x3c3656; else {
                  _0x3380b3 = !![];
                  break;
                }
              case 32:
                _0x48cf15 = !![];
                break;
              default:
                break _0x3c3656;
            }
            _0x574a8c++, _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
          }
          var _0x49a88f = 0;
          if (_0x37f13c == 42) _0x49a88f = _0x3e8ad6("i32"), _0x574a8c++, _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0]; else while (_0x37f13c >= 48 && _0x37f13c <= 57) {
            _0x49a88f = _0x49a88f * 10 + (_0x37f13c - 48), _0x574a8c++, _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
          }
          var _0x45281b = ![], _0x496ca9 = -1;
          if (_0x37f13c == 46) {
            _0x496ca9 = 0, _0x45281b = !![], _0x574a8c++, _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
            if (_0x37f13c == 42) _0x496ca9 = _0x3e8ad6("i32"), _0x574a8c++; else while (1) {
              var _0x34f180 = _0x33f801[_0x574a8c + 1 >> 0];
              if (_0x34f180 < 48 || _0x34f180 > 57) break;
              _0x496ca9 = _0x496ca9 * 10 + (_0x34f180 - 48), _0x574a8c++;
            }
            _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
          }
          _0x496ca9 < 0 && (_0x496ca9 = 6, _0x45281b = ![]);
          var _0x44beb6;
          switch (String["fromCharCode"](_0x37f13c)) {
            case "h":
              var _0x1e16d8 = _0x33f801[_0x574a8c + 2 >> 0];
              _0x1e16d8 == 104 ? (_0x574a8c++, _0x44beb6 = 1) : _0x44beb6 = 2;
              break;
            case "l":
              var _0x1e16d8 = _0x33f801[_0x574a8c + 2 >> 0];
              _0x1e16d8 == 108 ? (_0x574a8c++, _0x44beb6 = 8) : _0x44beb6 = 4;
              break;
            case "L":
            case "q":
            case "j":
              _0x44beb6 = 8;
              break;
            case "z":
            case "t":
            case "I":
              _0x44beb6 = 4;
              break;
            default:
              _0x44beb6 = null;
          }
          if (_0x44beb6) _0x574a8c++;
          _0x37f13c = _0x33f801[_0x574a8c + 1 >> 0];
          switch (String["fromCharCode"](_0x37f13c)) {
            case "d":
            case "i":
            case "u":
            case "o":
            case "x":
            case "X":
            case "p":
              {
                var _0x13a3c3 = _0x37f13c == 100 || _0x37f13c == 105;
                _0x44beb6 = _0x44beb6 || 4, _0x5acdf3 = _0x3e8ad6("i" + _0x44beb6 * 8);
                var _0x29714b;
                _0x44beb6 == 8 && (_0x5acdf3 = _0x37f13c == 117 ? _0x471a54(_0x5acdf3[0], _0x5acdf3[1]) : _0x2eb01e(_0x5acdf3[0], _0x5acdf3[1]));
                if (_0x44beb6 <= 4) {
                  var _0x632537 = Math["pow"](256, _0x44beb6) - 1;
                  _0x5acdf3 = (_0x13a3c3 ? _0xc85c5 : _0x4f0802)(_0x5acdf3 & _0x632537, _0x44beb6 * 8);
                }
                var _0x1f510a = Math["abs"](_0x5acdf3), _0x5d0c9d = "";
                if (_0x37f13c == 100 || _0x37f13c == 105) _0x29714b = _0xc85c5(_0x5acdf3, 8 * _0x44beb6)["toString"](10); else {
                  if (_0x37f13c == 117) _0x29714b = _0x4f0802(_0x5acdf3, 8 * _0x44beb6)["toString"](10), _0x5acdf3 = Math["abs"](_0x5acdf3); else {
                    if (_0x37f13c == 111) _0x29714b = (_0x184921 ? "0" : "") + _0x1f510a["toString"](8); else {
                      if (_0x37f13c == 120 || _0x37f13c == 88) {
                        _0x5d0c9d = _0x184921 && _0x5acdf3 != 0 ? "0x" : "";
                        if (_0x5acdf3 < 0) {
                          _0x5acdf3 = -_0x5acdf3, _0x29714b = (_0x1f510a - 1)["toString"](16);
                          var _0x35050d = [];
                          for (var _0xacc3c4 = 0; _0xacc3c4 < _0x29714b["length"]; _0xacc3c4++) {
                            _0x35050d["push"]((15 - parseInt(_0x29714b[_0xacc3c4], 16))["toString"](16));
                          }
                          _0x29714b = _0x35050d["join"]("");
                          while (_0x29714b["length"] < _0x44beb6 * 2) _0x29714b = "f" + _0x29714b;
                        } else _0x29714b = _0x1f510a["toString"](16);
                        _0x37f13c == 88 && (_0x5d0c9d = _0x5d0c9d["toUpperCase"](), _0x29714b = _0x29714b["toUpperCase"]());
                      } else _0x37f13c == 112 && (_0x1f510a === 0 ? _0x29714b = "(nil)" : (_0x5d0c9d = "0x", _0x29714b = _0x1f510a["toString"](16)));
                    }
                  }
                }
                if (_0x45281b) while (_0x29714b["length"] < _0x496ca9) {
                  _0x29714b = "0" + _0x29714b;
                }
                if (_0x5acdf3 >= 0) {
                  if (_0x3f2d3e) _0x5d0c9d = "+" + _0x5d0c9d; else _0x48cf15 && (_0x5d0c9d = " " + _0x5d0c9d);
                }
                _0x29714b["charAt"](0) == "-" && (_0x5d0c9d = "-" + _0x5d0c9d, _0x29714b = _0x29714b["substr"](1));
                while (_0x5d0c9d["length"] + _0x29714b["length"] < _0x49a88f) {
                  _0x53d8fb ? _0x29714b += " " : _0x3380b3 ? _0x29714b = "0" + _0x29714b : _0x5d0c9d = " " + _0x5d0c9d;
                }
                _0x29714b = _0x5d0c9d + _0x29714b, _0x29714b["split"]("")["forEach"](function (_0x1b5b3e) {
                  _0x25dc27["push"](_0x1b5b3e["charCodeAt"](0));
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
                _0x5acdf3 = _0x3e8ad6("double");
                var _0x29714b;
                if (isNaN(_0x5acdf3)) _0x29714b = "nan", _0x3380b3 = ![]; else {
                  if (!isFinite(_0x5acdf3)) _0x29714b = (_0x5acdf3 < 0 ? "-" : "") + "inf", _0x3380b3 = ![]; else {
                    var _0x2874cf = ![], _0x162150 = Math["min"](_0x496ca9, 20);
                    if (_0x37f13c == 103 || _0x37f13c == 71) {
                      _0x2874cf = !![], _0x496ca9 = _0x496ca9 || 1;
                      var _0x11580f = parseInt(_0x5acdf3["toExponential"](_0x162150)["split"]("e")[1], 10);
                      _0x496ca9 > _0x11580f && _0x11580f >= -4 ? (_0x37f13c = (_0x37f13c == 103 ? "f" : "F")["charCodeAt"](0), _0x496ca9 -= _0x11580f + 1) : (_0x37f13c = (_0x37f13c == 103 ? "e" : "E")["charCodeAt"](0), _0x496ca9--), _0x162150 = Math["min"](_0x496ca9, 20);
                    }
                    if (_0x37f13c == 101 || _0x37f13c == 69) _0x29714b = _0x5acdf3["toExponential"](_0x162150), /[eE][-+]\d$/["test"](_0x29714b) && (_0x29714b = _0x29714b["slice"](0, -1) + "0" + _0x29714b["slice"](-1)); else (_0x37f13c == 102 || _0x37f13c == 70) && (_0x29714b = _0x5acdf3["toFixed"](_0x162150), _0x5acdf3 === 0 && _0x4d4c04(_0x5acdf3) && (_0x29714b = "-" + _0x29714b));
                    var _0x376b73 = _0x29714b["split"]("e");
                    if (_0x2874cf && !_0x184921) while (_0x376b73[0]["length"] > 1 && _0x376b73[0]["includes"](".") && (_0x376b73[0]["slice"](-1) == "0" || _0x376b73[0]["slice"](-1) == ".")) {
                      _0x376b73[0] = _0x376b73[0]["slice"](0, -1);
                    } else {
                      if (_0x184921 && _0x29714b["indexOf"](".") == -1) _0x376b73[0] += ".";
                      while (_0x496ca9 > _0x162150++) _0x376b73[0] += "0";
                    }
                    _0x29714b = _0x376b73[0] + (_0x376b73["length"] > 1 ? "e" + _0x376b73[1] : "");
                    if (_0x37f13c == 69) _0x29714b = _0x29714b["toUpperCase"]();
                    if (_0x5acdf3 >= 0) {
                      if (_0x3f2d3e) _0x29714b = "+" + _0x29714b; else _0x48cf15 && (_0x29714b = " " + _0x29714b);
                    }
                  }
                }
                while (_0x29714b["length"] < _0x49a88f) {
                  _0x53d8fb ? _0x29714b += " " : _0x3380b3 && (_0x29714b[0] == "-" || _0x29714b[0] == "+") ? _0x29714b = _0x29714b[0] + "0" + _0x29714b["slice"](1) : _0x29714b = (_0x3380b3 ? "0" : " ") + _0x29714b;
                }
                if (_0x37f13c < 97) _0x29714b = _0x29714b["toUpperCase"]();
                _0x29714b["split"]("")["forEach"](function (_0xe4d42e) {
                  _0x25dc27["push"](_0xe4d42e["charCodeAt"](0));
                });
                break;
              }
            case "s":
              {
                var _0xc637dd = _0x3e8ad6("i8*"), _0x22a47a = _0xc637dd ? _0xab9c00(_0xc637dd) : "(null)"["length"];
                if (_0x45281b) _0x22a47a = Math["min"](_0x22a47a, _0x496ca9);
                if (!_0x53d8fb) while (_0x22a47a < _0x49a88f--) {
                  _0x25dc27["push"](32);
                }
                if (_0xc637dd) for (var _0xacc3c4 = 0; _0xacc3c4 < _0x22a47a; _0xacc3c4++) {
                  _0x25dc27["push"](_0x498282[_0xc637dd++ >> 0]);
                } else _0x25dc27 = _0x25dc27["concat"](_0x26f58d("(null)"["substr"](0, _0x22a47a), !![]));
                if (_0x53d8fb) while (_0x22a47a < _0x49a88f--) {
                  _0x25dc27["push"](32);
                }
                break;
              }
            case "c":
              {
                if (_0x53d8fb) _0x25dc27["push"](_0x3e8ad6("i8"));
                while (--_0x49a88f > 0) {
                  _0x25dc27["push"](32);
                }
                if (!_0x53d8fb) _0x25dc27["push"](_0x3e8ad6("i8"));
                break;
              }
            case "n":
              {
                var _0x1ec9ef = _0x3e8ad6("i32*");
                _0x1c0c62[_0x1ec9ef >> 2] = _0x25dc27["length"];
                break;
              }
            case "%":
              {
                _0x25dc27["push"](_0x43455c);
                break;
              }
            default:
              {
                for (var _0xacc3c4 = _0x592305; _0xacc3c4 < _0x574a8c + 2; _0xacc3c4++) {
                  _0x25dc27["push"](_0x33f801[_0xacc3c4 >> 0]);
                }
              }
          }
          _0x574a8c += 2;
        } else _0x25dc27["push"](_0x43455c), _0x574a8c += 1;
      }
      return _0x25dc27;
    }
    function _0x577864(_0x4ad3fe) {
      if (!_0x4ad3fe || !_0x4ad3fe["callee"] || !_0x4ad3fe["callee"]["name"]) return [null, "", ""];
      var _0x4a1941 = _0x4ad3fe["callee"]["toString"](), _0x4bc8f6 = _0x4ad3fe["callee"]["name"], _0x3e39c8 = "(", _0x5c879d = !![];
      for (var _0x4b2f3f in _0x4ad3fe) {
        var _0x92dcdd = _0x4ad3fe[_0x4b2f3f];
        !_0x5c879d && (_0x3e39c8 += ", "), _0x5c879d = ![], typeof _0x92dcdd == "number" || typeof _0x92dcdd == "string" ? _0x3e39c8 += _0x92dcdd : _0x3e39c8 += "(" + typeof _0x92dcdd + ")";
      }
      _0x3e39c8 += ")";
      var _0x501ddf = _0x4ad3fe["callee"]["caller"];
      _0x4ad3fe = _0x501ddf ? _0x501ddf["arguments"] : [];
      if (_0x5c879d) _0x3e39c8 = "";
      return [_0x4ad3fe, _0x4bc8f6, _0x3e39c8];
    }
    function _0xdd8322(_0x1125a0) {
      var _0x59ec89 = _0x5e5f50(), _0x164d62 = _0x59ec89["lastIndexOf"]("_emscripten_log"), _0x37ea20 = _0x59ec89["lastIndexOf"]("_emscripten_get_callstack"), _0x36f69e = _0x59ec89["indexOf"]("\n", Math["max"](_0x164d62, _0x37ea20)) + 1;
      _0x59ec89 = _0x59ec89["slice"](_0x36f69e);
      _0x1125a0 & 32 && _0x5e4986("EM_LOG_DEMANGLE is deprecated; ignoring");
      _0x1125a0 & 8 && typeof emscripten_source_map == "undefined" && (_0x5e4986('Source map information is not available, emscripten_log with EM_LOG_C_STACK will be ignored. Build with "--pre-js $EMSCRIPTEN/src/emscripten-source-map.min.js" linker flag to add source map loading to code.'), _0x1125a0 ^= 8, _0x1125a0 |= 16);
      var _0x547eef = null;
      if (_0x1125a0 & 128) {
        _0x547eef = _0x577864(arguments);
        while (_0x547eef[1]["includes"]("_emscripten_")) _0x547eef = _0x577864(_0x547eef[0]);
      }
      var _0x1acc9b = _0x59ec89["split"]("\n");
      _0x59ec89 = "";
      var _0x3472b1 = new RegExp("\\s*(.*?)@(.*?):([0-9]+):([0-9]+)"), _0x2c3e20 = new RegExp("\\s*(.*?)@(.*):(.*)(:(.*))?"), _0x56087a = new RegExp("\\s*at (.*?) \\((.*):(.*):(.*)\\)");
      for (var _0x115c21 in _0x1acc9b) {
        var _0x3fcd2e = _0x1acc9b[_0x115c21], _0x4392c9 = "", _0x157fa0 = "", _0x1787d = 0, _0x3d07d2 = 0, _0xdc876b = _0x56087a["exec"](_0x3fcd2e);
        if (_0xdc876b && _0xdc876b["length"] == 5) _0x4392c9 = _0xdc876b[1], _0x157fa0 = _0xdc876b[2], _0x1787d = _0xdc876b[3], _0x3d07d2 = _0xdc876b[4]; else {
          _0xdc876b = _0x3472b1["exec"](_0x3fcd2e);
          if (!_0xdc876b) _0xdc876b = _0x2c3e20["exec"](_0x3fcd2e);
          if (_0xdc876b && _0xdc876b["length"] >= 4) _0x4392c9 = _0xdc876b[1], _0x157fa0 = _0xdc876b[2], _0x1787d = _0xdc876b[3], _0x3d07d2 = _0xdc876b[4] | 0; else {
            _0x59ec89 += _0x3fcd2e + "\n";
            continue;
          }
        }
        var _0x13eb50 = ![];
        if (_0x1125a0 & 8) {
          var _0x52325a = emscripten_source_map["originalPositionFor"]({line: _0x1787d, column: _0x3d07d2});
          _0x13eb50 = _0x52325a && _0x52325a["source"], _0x13eb50 && (_0x1125a0 & 64 && (_0x52325a["source"] = _0x52325a["source"]["substring"](_0x52325a["source"]["replace"](/\\/g, "/")["lastIndexOf"]("/") + 1)), _0x59ec89 += "    at " + _0x4392c9 + " (" + _0x52325a["source"] + ":" + _0x52325a["line"] + ":" + _0x52325a["column"] + ")\n");
        }
        (_0x1125a0 & 16 || !_0x13eb50) && (_0x1125a0 & 64 && (_0x157fa0 = _0x157fa0["substring"](_0x157fa0["replace"](/\\/g, "/")["lastIndexOf"]("/") + 1)), _0x59ec89 += (_0x13eb50 ? "     = " + _0x4392c9 : "    at " + _0x4392c9) + " (" + _0x157fa0 + ":" + _0x1787d + ":" + _0x3d07d2 + ")\n"), _0x1125a0 & 128 && _0x547eef[0] && (_0x547eef[1] == _0x4392c9 && _0x547eef[2]["length"] > 0 && (_0x59ec89 = _0x59ec89["replace"](/\s+$/, ""), _0x59ec89 += " with values: " + _0x547eef[1] + _0x547eef[2] + "\n"), _0x547eef = _0x577864(_0x547eef[0]));
      }
      return _0x59ec89 = _0x59ec89["replace"](/\s+$/, ""), _0x59ec89;
    }
    function _0x131b8c(_0x32ca0a, _0x5cf9a2) {
      _0x32ca0a & 24 && (_0x5cf9a2 = _0x5cf9a2["replace"](/\s+$/, ""), _0x5cf9a2 += (_0x5cf9a2["length"] > 0 ? "\n" : "") + _0xdd8322(_0x32ca0a));
      if (_0x32ca0a & 1) {
        if (_0x32ca0a & 4) console["error"](_0x5cf9a2); else {
          if (_0x32ca0a & 2) console["warn"](_0x5cf9a2); else {
            if (_0x32ca0a & 512) console["info"](_0x5cf9a2); else _0x32ca0a & 256 ? console["debug"](_0x5cf9a2) : console["log"](_0x5cf9a2);
          }
        }
      } else _0x32ca0a & 6 ? _0x5c6428(_0x5cf9a2) : _0x250884(_0x5cf9a2);
    }
    function _0x194b7b(_0xeaa302, _0x4b6f6d, _0x2b6593) {
      var _0xf197c2 = _0x44db73(_0x4b6f6d, _0x2b6593), _0x1e8dc4 = _0x1f8fa7(_0xf197c2, 0);
      _0x131b8c(_0xeaa302, _0x1e8dc4);
    }
    function _0x42e531(_0xa4bf2f, _0x5a97ff, _0x1444d1) {
      _0x498282["copyWithin"](_0xa4bf2f, _0x5a97ff, _0x5a97ff + _0x1444d1);
    }
    function _0x1d25a0(_0x49968e, _0x714f8d) {
      if (!_0x93a987["fullscreenEnabled"]()) return -1;
      _0x49968e = _0x1b9814(_0x49968e);
      if (!_0x49968e) return -4;
      if (!_0x49968e["requestFullscreen"] && !_0x49968e["webkitRequestFullscreen"]) return -3;
      var _0x40d056 = _0x93a987["canPerformEventHandlerRequests"]();
      if (!_0x40d056) return _0x714f8d["deferUntilInEventHandler"] ? (_0x93a987["deferCall"](_0x21c91a, 1, [_0x49968e, _0x714f8d]), 1) : -2;
      return _0x21c91a(_0x49968e, _0x714f8d);
    }
    function _0x1b24df(_0x4e2bf9, _0x4c8f8e) {
      var _0x55f3a1 = {scaleMode: 0, canvasResolutionScaleMode: 0, filteringMode: 0, deferUntilInEventHandler: _0x4c8f8e, canvasResizedCallbackTargetThread: 2};
      return _0x1d25a0(_0x4e2bf9, _0x55f3a1);
    }
    function _0x175a84(_0x5e8d16, _0x510697) {
      _0x5e8d16 = _0x1b9814(_0x5e8d16);
      if (!_0x5e8d16) return -4;
      if (!_0x5e8d16["requestPointerLock"] && !_0x5e8d16["msRequestPointerLock"]) return -1;
      var _0x2ae280 = _0x93a987["canPerformEventHandlerRequests"]();
      if (!_0x2ae280) return _0x510697 ? (_0x93a987["deferCall"](_0x51fa5c, 2, [_0x5e8d16]), 1) : -2;
      return _0x51fa5c(_0x5e8d16);
    }
    function _0x1b9884(_0x2de6de) {
      try {
        return _0xc926c8["grow"](_0x2de6de - _0x151e18["byteLength"] + 65535 >>> 16), _0xe2e283(_0xc926c8["buffer"]), 1;
      } catch (_0x2dbd2d) {}
    }
    function _0x534a14(_0x14ed6e) {
      var _0x2216a3 = _0x498282["length"];
      _0x14ed6e = _0x14ed6e >>> 0;
      var _0x5ce0f0 = _0x2a167a();
      if (_0x14ed6e > _0x5ce0f0) return ![];
      let _0x3db62f = (_0x3b7e78, _0x506ec8) => _0x3b7e78 + (_0x506ec8 - _0x3b7e78 % _0x506ec8) % _0x506ec8;
      for (var _0x42fe34 = 1; _0x42fe34 <= 4; _0x42fe34 *= 2) {
        var _0x5ed763 = _0x2216a3 * (1 + 0.2 / _0x42fe34);
        _0x5ed763 = Math["min"](_0x5ed763, _0x14ed6e + 100663296);
        var _0x45375c = Math["min"](_0x5ce0f0, _0x3db62f(Math["max"](_0x14ed6e, _0x5ed763), 65536)), _0x340dbb = _0x1b9884(_0x45375c);
        if (_0x340dbb) return !![];
      }
      return ![];
    }
    function _0x7549c3() {
      try {
        if (navigator["getGamepads"]) return (_0x93a987["lastGamepadState"] = navigator["getGamepads"]()) ? 0 : -1;
      } catch (_0x53a95c) {
        navigator["getGamepads"] = null;
      }
      return -1;
    }
    function _0x5971f4(_0x589700, _0x4aedf8, _0x106481, _0x15d35d, _0x524a45, _0x2a0757, _0x265f62) {
      if (!_0x93a987["focusEvent"]) _0x93a987["focusEvent"] = _0x129e40(256);
      var _0x58fafb = function (_0x580369) {
        var _0x1b2d43 = _0x580369 || event, _0x4c119d = _0x93a987["getNodeNameForTarget"](_0x1b2d43["target"]), _0x155751 = _0x1b2d43["target"]["id"] ? _0x1b2d43["target"]["id"] : "", _0x2d24c2 = _0x93a987["focusEvent"];
        _0x3f68d1(_0x4c119d, _0x2d24c2 + 0, 128), _0x3f68d1(_0x155751, _0x2d24c2 + 128, 128);
        if (function (_0x1cda90, _0x229936, _0x5204e1) {
          return _0x3e7c0b["apply"](null, [_0x15d35d, _0x1cda90, _0x229936, _0x5204e1]);
        }(_0x524a45, _0x2d24c2, _0x4aedf8)) _0x1b2d43["preventDefault"]();
      }, _0x4d6903 = {target: _0x1b9814(_0x589700), eventTypeString: _0x2a0757, callbackfunc: _0x15d35d, handlerFunc: _0x58fafb, useCapture: _0x106481};
      _0x93a987["registerOrRemoveHandler"](_0x4d6903);
    }
    function _0x211a9a(_0x6c4a04, _0x398516, _0x4816ce, _0x257ce1, _0x335f06) {
      return _0x5971f4(_0x6c4a04, _0x398516, _0x4816ce, _0x257ce1, 12, "blur", _0x335f06), 0;
    }
    function _0x257b48(_0x33861f, _0x585dab, _0x573893, _0x510a1b, _0x308ca4) {
      return _0x5971f4(_0x33861f, _0x585dab, _0x573893, _0x510a1b, 13, "focus", _0x308ca4), 0;
    }
    function _0x169acf(_0x764e26, _0x13a659, _0x150a00, _0xeb8505, _0x11218c, _0x187974, _0x43b590) {
      if (!_0x93a987["fullscreenChangeEvent"]) _0x93a987["fullscreenChangeEvent"] = _0x129e40(280);
      var _0x4c3c39 = function (_0x4fbdec) {
        var _0x128e0d = _0x4fbdec || event, _0x21285b = _0x93a987["fullscreenChangeEvent"];
        _0x16feb1(_0x21285b);
        if (function (_0xdf28e9, _0x57c31a, _0x29b465) {
          return _0x3e7c0b["apply"](null, [_0xeb8505, _0xdf28e9, _0x57c31a, _0x29b465]);
        }(_0x11218c, _0x21285b, _0x13a659)) _0x128e0d["preventDefault"]();
      }, _0x248bfe = {target: _0x764e26, eventTypeString: _0x187974, callbackfunc: _0xeb8505, handlerFunc: _0x4c3c39, useCapture: _0x150a00};
      _0x93a987["registerOrRemoveHandler"](_0x248bfe);
    }
    function _0x376ffb(_0x55caf3, _0x25822c, _0x379c5b, _0xe42b99, _0xd1a890) {
      if (!_0x93a987["fullscreenEnabled"]()) return -1;
      _0x55caf3 = _0x1b9814(_0x55caf3);
      if (!_0x55caf3) return -4;
      return _0x169acf(_0x55caf3, _0x25822c, _0x379c5b, _0xe42b99, 19, "fullscreenchange", _0xd1a890), _0x169acf(_0x55caf3, _0x25822c, _0x379c5b, _0xe42b99, 19, "webkitfullscreenchange", _0xd1a890), 0;
    }
    function _0x5a4e9d(_0xc02f17, _0x5d7459, _0x67f5c6, _0x35a7ae, _0x203124, _0xa4b888, _0x187677) {
      if (!_0x93a987["gamepadEvent"]) _0x93a987["gamepadEvent"] = _0x129e40(1432);
      var _0x5948c5 = function (_0x46e17d) {
        var _0x182f5c = _0x46e17d || event, _0x3f9d4f = _0x93a987["gamepadEvent"];
        _0x400185(_0x3f9d4f, _0x182f5c["gamepad"]);
        if (function (_0x3fa4dd, _0x5923f2, _0x3fa68c) {
          return _0x3e7c0b["apply"](null, [_0x35a7ae, _0x3fa4dd, _0x5923f2, _0x3fa68c]);
        }(_0x203124, _0x3f9d4f, _0x5d7459)) _0x182f5c["preventDefault"]();
      }, _0x4280a8 = {target: _0x1b9814(_0xc02f17), allowsDeferredCalls: !![], eventTypeString: _0xa4b888, callbackfunc: _0x35a7ae, handlerFunc: _0x5948c5, useCapture: _0x67f5c6};
      _0x93a987["registerOrRemoveHandler"](_0x4280a8);
    }
    function _0x1e233a(_0x6bd9a0, _0x4d5514, _0x4b9df8, _0x386757) {
      if (_0x7549c3()) return -1;
      return _0x5a4e9d(2, _0x6bd9a0, _0x4d5514, _0x4b9df8, 26, "gamepadconnected", _0x386757);
    }
    function _0x385e73(_0xf4384f, _0x37ec16, _0x45a2da, _0x30f9ae) {
      if (_0x7549c3()) return -1;
      return _0x5a4e9d(2, _0xf4384f, _0x37ec16, _0x45a2da, 27, "gamepaddisconnected", _0x30f9ae);
    }
    function _0x23e9c1(_0x522aa9, _0x3cd25c, _0x2ae0f6) {
      return setInterval(function () {
        _0x569092(function () {
          (function (_0x2badde) {
            _0x279dc0["apply"](null, [_0x522aa9, _0x2badde]);
          }(_0x2ae0f6));
        });
      }, _0x3cd25c);
    }
    function _0x1925da(_0x2a6474, _0x84ca6b, _0x37a399, _0x328052, _0x270a98, _0x5410dd, _0x4c1ceb) {
      if (!_0x93a987["keyEvent"]) _0x93a987["keyEvent"] = _0x129e40(176);
      var _0x42bcee = function (_0x185560) {
        var _0x428735 = _0x93a987["keyEvent"];
        _0x54892c[_0x428735 >> 3] = _0x185560["timeStamp"];
        var _0x20bc97 = _0x428735 >> 2;
        _0x1c0c62[_0x20bc97 + 2] = _0x185560["location"], _0x1c0c62[_0x20bc97 + 3] = _0x185560["ctrlKey"], _0x1c0c62[_0x20bc97 + 4] = _0x185560["shiftKey"], _0x1c0c62[_0x20bc97 + 5] = _0x185560["altKey"], _0x1c0c62[_0x20bc97 + 6] = _0x185560["metaKey"], _0x1c0c62[_0x20bc97 + 7] = _0x185560["repeat"], _0x1c0c62[_0x20bc97 + 8] = _0x185560["charCode"], _0x1c0c62[_0x20bc97 + 9] = _0x185560["keyCode"], _0x1c0c62[_0x20bc97 + 10] = _0x185560["which"], _0x3f68d1(_0x185560["key"] || "", _0x428735 + 44, 32), _0x3f68d1(_0x185560["code"] || "", _0x428735 + 76, 32), _0x3f68d1(_0x185560["char"] || "", _0x428735 + 108, 32), _0x3f68d1(_0x185560["locale"] || "", _0x428735 + 140, 32);
        if (function (_0x416699, _0x57f664, _0x2cbe0a) {
          return _0x3e7c0b["apply"](null, [_0x328052, _0x416699, _0x57f664, _0x2cbe0a]);
        }(_0x270a98, _0x428735, _0x84ca6b)) _0x185560["preventDefault"]();
      }, _0x573f71 = {target: _0x1b9814(_0x2a6474), allowsDeferredCalls: !![], eventTypeString: _0x5410dd, callbackfunc: _0x328052, handlerFunc: _0x42bcee, useCapture: _0x37a399};
      _0x93a987["registerOrRemoveHandler"](_0x573f71);
    }
    function _0x3fe70c(_0x46d5d7, _0x22faf2, _0x43f510, _0x11e10a, _0x5505b3) {
      return _0x1925da(_0x46d5d7, _0x22faf2, _0x43f510, _0x11e10a, 2, "keydown", _0x5505b3), 0;
    }
    function _0x112059(_0x51bb66, _0x19d80c, _0x5ed75c, _0x5a41c1, _0x6ce2c7) {
      return _0x1925da(_0x51bb66, _0x19d80c, _0x5ed75c, _0x5a41c1, 1, "keypress", _0x6ce2c7), 0;
    }
    function _0x47910b(_0x4fb137, _0x5d88a5, _0xb56265, _0x2af520, _0x484e1c) {
      return _0x1925da(_0x4fb137, _0x5d88a5, _0xb56265, _0x2af520, 3, "keyup", _0x484e1c), 0;
    }
    function _0x4641ef(_0x59ac53, _0x3f1b0a, _0x262eca) {
      var _0x2d5453 = function () {
        _0x4f0a6f["call"](null, _0x59ac53);
      };
      _0x309aad(_0x2d5453, _0x3f1b0a, _0x262eca);
    }
    function _0x4bf3de(_0x26148c, _0x4309e7, _0x4e4d2d) {
      _0x54892c[_0x26148c >> 3] = _0x4309e7["timeStamp"];
      var _0x91fdab = _0x26148c >> 2;
      _0x1c0c62[_0x91fdab + 2] = _0x4309e7["screenX"], _0x1c0c62[_0x91fdab + 3] = _0x4309e7["screenY"], _0x1c0c62[_0x91fdab + 4] = _0x4309e7["clientX"], _0x1c0c62[_0x91fdab + 5] = _0x4309e7["clientY"], _0x1c0c62[_0x91fdab + 6] = _0x4309e7["ctrlKey"], _0x1c0c62[_0x91fdab + 7] = _0x4309e7["shiftKey"], _0x1c0c62[_0x91fdab + 8] = _0x4309e7["altKey"], _0x1c0c62[_0x91fdab + 9] = _0x4309e7["metaKey"], _0x5ca6ca[_0x91fdab * 2 + 20] = _0x4309e7["button"], _0x5ca6ca[_0x91fdab * 2 + 21] = _0x4309e7["buttons"], _0x1c0c62[_0x91fdab + 11] = _0x4309e7["movementX"], _0x1c0c62[_0x91fdab + 12] = _0x4309e7["movementY"];
      var _0x404b2d = _0x2be8a3(_0x4e4d2d);
      _0x1c0c62[_0x91fdab + 13] = _0x4309e7["clientX"] - _0x404b2d["left"], _0x1c0c62[_0x91fdab + 14] = _0x4309e7["clientY"] - _0x404b2d["top"];
    }
    function _0x284154(_0x104804, _0x194522, _0xc54024, _0x534b0f, _0x316400, _0x20a3d1, _0x2c1700) {
      if (!_0x93a987["mouseEvent"]) _0x93a987["mouseEvent"] = _0x129e40(72);
      _0x104804 = _0x1b9814(_0x104804);
      var _0x1e5a17 = function (_0x3403d9) {
        var _0x17de95 = _0x3403d9 || event;
        _0x4bf3de(_0x93a987["mouseEvent"], _0x17de95, _0x104804);
        if (function (_0x4b4b3e, _0x5f1700, _0x2d0668) {
          return _0x3e7c0b["apply"](null, [_0x534b0f, _0x4b4b3e, _0x5f1700, _0x2d0668]);
        }(_0x316400, _0x93a987["mouseEvent"], _0x194522)) _0x17de95["preventDefault"]();
      }, _0x215f45 = {target: _0x104804, allowsDeferredCalls: _0x20a3d1 != "mousemove" && _0x20a3d1 != "mouseenter" && _0x20a3d1 != "mouseleave", eventTypeString: _0x20a3d1, callbackfunc: _0x534b0f, handlerFunc: _0x1e5a17, useCapture: _0xc54024};
      _0x93a987["registerOrRemoveHandler"](_0x215f45);
    }
    function _0x423252(_0x2391c9, _0x13f3bb, _0x39849a, _0x305d64, _0x48f953) {
      return _0x284154(_0x2391c9, _0x13f3bb, _0x39849a, _0x305d64, 5, "mousedown", _0x48f953), 0;
    }
    function _0x12448b(_0x55b61b, _0x2cc717, _0x5a750b, _0x1a324f, _0x31ec8d) {
      return _0x284154(_0x55b61b, _0x2cc717, _0x5a750b, _0x1a324f, 8, "mousemove", _0x31ec8d), 0;
    }
    function _0x3e6986(_0x549554, _0x272b99, _0x2a85b6, _0x15ad3a, _0x46cbf4) {
      return _0x284154(_0x549554, _0x272b99, _0x2a85b6, _0x15ad3a, 6, "mouseup", _0x46cbf4), 0;
    }
    function _0x5afc42(_0x5061d6) {
      var _0x24a3dd = document["pointerLockElement"] || document["mozPointerLockElement"] || document["webkitPointerLockElement"] || document["msPointerLockElement"], _0x5cc5d5 = !!_0x24a3dd;
      _0x1c0c62[_0x5061d6 >> 2] = _0x5cc5d5;
      var _0x39fe89 = _0x93a987["getNodeNameForTarget"](_0x24a3dd), _0x53cd28 = _0x24a3dd && _0x24a3dd["id"] ? _0x24a3dd["id"] : "";
      _0x3f68d1(_0x39fe89, _0x5061d6 + 4, 128), _0x3f68d1(_0x53cd28, _0x5061d6 + 132, 128);
    }
    function _0x27ac53(_0x2d07be, _0x269336, _0x523a69, _0x5ee8f3, _0x3bd5d8, _0x217d23, _0x5754c2) {
      if (!_0x93a987["pointerlockChangeEvent"]) _0x93a987["pointerlockChangeEvent"] = _0x129e40(260);
      var _0x15a418 = function (_0x2405db) {
        var _0x5417ae = _0x2405db || event, _0x245f17 = _0x93a987["pointerlockChangeEvent"];
        _0x5afc42(_0x245f17);
        if (function (_0x3a01b7, _0x384c6b, _0x4ea0ea) {
          return _0x3e7c0b["apply"](null, [_0x5ee8f3, _0x3a01b7, _0x384c6b, _0x4ea0ea]);
        }(_0x3bd5d8, _0x245f17, _0x269336)) _0x5417ae["preventDefault"]();
      }, _0x4fea32 = {target: _0x2d07be, eventTypeString: _0x217d23, callbackfunc: _0x5ee8f3, handlerFunc: _0x15a418, useCapture: _0x523a69};
      _0x93a987["registerOrRemoveHandler"](_0x4fea32);
    }
    function _0x4963fe(_0x167881, _0x15f09b, _0xbbf1d0, _0x423be4, _0x49e6ad) {
      if (!document || !document["body"] || !document["body"]["requestPointerLock"] && !document["body"]["mozRequestPointerLock"] && !document["body"]["webkitRequestPointerLock"] && !document["body"]["msRequestPointerLock"]) return -1;
      _0x167881 = _0x1b9814(_0x167881);
      if (!_0x167881) return -4;
      return _0x27ac53(_0x167881, _0x15f09b, _0xbbf1d0, _0x423be4, 20, "pointerlockchange", _0x49e6ad), _0x27ac53(_0x167881, _0x15f09b, _0xbbf1d0, _0x423be4, 20, "mozpointerlockchange", _0x49e6ad), _0x27ac53(_0x167881, _0x15f09b, _0xbbf1d0, _0x423be4, 20, "webkitpointerlockchange", _0x49e6ad), _0x27ac53(_0x167881, _0x15f09b, _0xbbf1d0, _0x423be4, 20, "mspointerlockchange", _0x49e6ad), 0;
    }
    function _0x2dc8a1(_0x51a1ad, _0x46cb3d, _0x4129b4, _0x510d88, _0x1d3333, _0x2c28eb, _0x142ba9) {
      if (!_0x93a987["touchEvent"]) _0x93a987["touchEvent"] = _0x129e40(1696);
      _0x51a1ad = _0x1b9814(_0x51a1ad);
      var _0x195d1d = function (_0x33ff1f) {
        var _0x3002ae, _0x310448 = {}, _0x5aaa16 = _0x33ff1f["touches"];
        for (var _0x43d952 = 0; _0x43d952 < _0x5aaa16["length"]; ++_0x43d952) {
          _0x3002ae = _0x5aaa16[_0x43d952], _0x3002ae["isChanged"] = _0x3002ae["onTarget"] = 0, _0x310448[_0x3002ae["identifier"]] = _0x3002ae;
        }
        for (var _0x43d952 = 0; _0x43d952 < _0x33ff1f["changedTouches"]["length"]; ++_0x43d952) {
          _0x3002ae = _0x33ff1f["changedTouches"][_0x43d952], _0x3002ae["isChanged"] = 1, _0x310448[_0x3002ae["identifier"]] = _0x3002ae;
        }
        for (var _0x43d952 = 0; _0x43d952 < _0x33ff1f["targetTouches"]["length"]; ++_0x43d952) {
          _0x310448[_0x33ff1f["targetTouches"][_0x43d952]["identifier"]]["onTarget"] = 1;
        }
        var _0x3ae514 = _0x93a987["touchEvent"], _0x3ea71f = _0x3ae514 >> 2;
        _0x1c0c62[_0x3ea71f + 3] = _0x33ff1f["ctrlKey"], _0x1c0c62[_0x3ea71f + 4] = _0x33ff1f["shiftKey"], _0x1c0c62[_0x3ea71f + 5] = _0x33ff1f["altKey"], _0x1c0c62[_0x3ea71f + 6] = _0x33ff1f["metaKey"], _0x3ea71f += 7;
        var _0x44ae80 = _0x2be8a3(_0x51a1ad), _0x127943 = 0;
        for (var _0x43d952 in _0x310448) {
          var _0x3002ae = _0x310448[_0x43d952];
          _0x1c0c62[_0x3ea71f + 0] = _0x3002ae["identifier"], _0x1c0c62[_0x3ea71f + 1] = _0x3002ae["screenX"], _0x1c0c62[_0x3ea71f + 2] = _0x3002ae["screenY"], _0x1c0c62[_0x3ea71f + 3] = _0x3002ae["clientX"], _0x1c0c62[_0x3ea71f + 4] = _0x3002ae["clientY"], _0x1c0c62[_0x3ea71f + 5] = _0x3002ae["pageX"], _0x1c0c62[_0x3ea71f + 6] = _0x3002ae["pageY"], _0x1c0c62[_0x3ea71f + 7] = _0x3002ae["isChanged"], _0x1c0c62[_0x3ea71f + 8] = _0x3002ae["onTarget"], _0x1c0c62[_0x3ea71f + 9] = _0x3002ae["clientX"] - _0x44ae80["left"], _0x1c0c62[_0x3ea71f + 10] = _0x3002ae["clientY"] - _0x44ae80["top"], _0x3ea71f += 13;
          if (++_0x127943 > 31) break;
        }
        _0x1c0c62[_0x3ae514 + 8 >> 2] = _0x127943;
        if (function (_0x42bbb9, _0x26940e, _0xc9466a) {
          return _0x3e7c0b["apply"](null, [_0x510d88, _0x42bbb9, _0x26940e, _0xc9466a]);
        }(_0x1d3333, _0x3ae514, _0x46cb3d)) _0x33ff1f["preventDefault"]();
      }, _0x166bd4 = {target: _0x51a1ad, allowsDeferredCalls: _0x2c28eb == "touchstart" || _0x2c28eb == "touchend", eventTypeString: _0x2c28eb, callbackfunc: _0x510d88, handlerFunc: _0x195d1d, useCapture: _0x4129b4};
      _0x93a987["registerOrRemoveHandler"](_0x166bd4);
    }
    function _0x552f75(_0xb92fca, _0x3bd0a0, _0xce9b23, _0x5400c6, _0x513c5f) {
      return _0x2dc8a1(_0xb92fca, _0x3bd0a0, _0xce9b23, _0x5400c6, 25, "touchcancel", _0x513c5f), 0;
    }
    function _0x490999(_0x21c51b, _0x18d925, _0x256921, _0x3781bc, _0x43a7be) {
      return _0x2dc8a1(_0x21c51b, _0x18d925, _0x256921, _0x3781bc, 23, "touchend", _0x43a7be), 0;
    }
    function _0x51a464(_0x2ee9c4, _0x9a9d2c, _0x5f0cd2, _0x55c08e, _0xecb81f) {
      return _0x2dc8a1(_0x2ee9c4, _0x9a9d2c, _0x5f0cd2, _0x55c08e, 24, "touchmove", _0xecb81f), 0;
    }
    function _0x2e354f(_0x497a9f, _0x53a5d0, _0x4a5273, _0x9c7503, _0x3105a7) {
      return _0x2dc8a1(_0x497a9f, _0x53a5d0, _0x4a5273, _0x9c7503, 22, "touchstart", _0x3105a7), 0;
    }
    function _0x11b38d(_0x5de3f6, _0x41e1b3, _0x1b4ff3, _0x2085e6, _0x9c21ba, _0x5ae784, _0x25e683) {
      if (!_0x93a987["wheelEvent"]) _0x93a987["wheelEvent"] = _0x129e40(104);
      var _0x41bdb2 = function (_0x26420a) {
        var _0x4427ed = _0x26420a || event, _0x100dc1 = _0x93a987["wheelEvent"];
        _0x4bf3de(_0x100dc1, _0x4427ed, _0x5de3f6), _0x54892c[_0x100dc1 + 72 >> 3] = _0x4427ed["deltaX"], _0x54892c[_0x100dc1 + 80 >> 3] = _0x4427ed["deltaY"], _0x54892c[_0x100dc1 + 88 >> 3] = _0x4427ed["deltaZ"], _0x1c0c62[_0x100dc1 + 96 >> 2] = _0x4427ed["deltaMode"];
        if (function (_0x4e57eb, _0x411041, _0x4b9058) {
          return _0x3e7c0b["apply"](null, [_0x2085e6, _0x4e57eb, _0x411041, _0x4b9058]);
        }(_0x9c21ba, _0x100dc1, _0x41e1b3)) _0x4427ed["preventDefault"]();
      }, _0x5b3a1b = {target: _0x5de3f6, allowsDeferredCalls: !![], eventTypeString: _0x5ae784, callbackfunc: _0x2085e6, handlerFunc: _0x41bdb2, useCapture: _0x1b4ff3};
      _0x93a987["registerOrRemoveHandler"](_0x5b3a1b);
    }
    function _0x3be0d1(_0x48b5ff, _0x3b9d01, _0x59247c, _0x2b7b38, _0x133cca) {
      return _0x48b5ff = _0x1b9814(_0x48b5ff), typeof _0x48b5ff["onwheel"] != "undefined" ? (_0x11b38d(_0x48b5ff, _0x3b9d01, _0x59247c, _0x2b7b38, 9, "wheel", _0x133cca), 0) : -1;
    }
    function _0x3523d7(_0x33ed85) {
      var _0x3feac0 = _0x33ed85["getExtension"]("ANGLE_instanced_arrays");
      if (_0x3feac0) return _0x33ed85["vertexAttribDivisor"] = function (_0x4aff34, _0x545acc) {
        _0x3feac0["vertexAttribDivisorANGLE"](_0x4aff34, _0x545acc);
      }, _0x33ed85["drawArraysInstanced"] = function (_0x382cb2, _0x547389, _0x44ea4c, _0x5cb9eb) {
        _0x3feac0["drawArraysInstancedANGLE"](_0x382cb2, _0x547389, _0x44ea4c, _0x5cb9eb);
      }, _0x33ed85["drawElementsInstanced"] = function (_0x4f8ee0, _0x315ee5, _0x30ce13, _0x5af7e7, _0x558586) {
        _0x3feac0["drawElementsInstancedANGLE"](_0x4f8ee0, _0x315ee5, _0x30ce13, _0x5af7e7, _0x558586);
      }, 1;
    }
    function _0xde8df9(_0x228beb) {
      var _0x4bbabf = _0x228beb["getExtension"]("OES_vertex_array_object");
      if (_0x4bbabf) return _0x228beb["createVertexArray"] = function () {
        return _0x4bbabf["createVertexArrayOES"]();
      }, _0x228beb["deleteVertexArray"] = function (_0x1ed16e) {
        _0x4bbabf["deleteVertexArrayOES"](_0x1ed16e);
      }, _0x228beb["bindVertexArray"] = function (_0x49acf6) {
        _0x4bbabf["bindVertexArrayOES"](_0x49acf6);
      }, _0x228beb["isVertexArray"] = function (_0x54dd2b) {
        return _0x4bbabf["isVertexArrayOES"](_0x54dd2b);
      }, 1;
    }
    function _0x436cdb(_0x32d47a) {
      var _0xcb6f56 = _0x32d47a["getExtension"]("WEBGL_draw_buffers");
      if (_0xcb6f56) return _0x32d47a["drawBuffers"] = function (_0xb1bd5e, _0x13f677) {
        _0xcb6f56["drawBuffersWEBGL"](_0xb1bd5e, _0x13f677);
      }, 1;
    }
    function _0xf5d8c5(_0x5f5c5c) {
      return !!(_0x5f5c5c["dibvbi"] = _0x5f5c5c["getExtension"]("WEBGL_draw_instanced_base_vertex_base_instance"));
    }
    function _0x2f7f96(_0xa5eb2c) {
      return !!(_0xa5eb2c["mdibvbi"] = _0xa5eb2c["getExtension"]("WEBGL_multi_draw_instanced_base_vertex_base_instance"));
    }
    function _0x53a243(_0x5353e3) {
      return !!(_0x5353e3["multiDrawWebgl"] = _0x5353e3["getExtension"]("WEBGL_multi_draw"));
    }
    var _0x48d630 = {counter: 1, buffers: [], mappedBuffers: {}, programs: [], framebuffers: [], renderbuffers: [], textures: [], shaders: [], vaos: [], contexts: [], offscreenCanvases: {}, queries: [], samplers: [], transformFeedbacks: [], syncs: [], byteSizeByTypeRoot: 5120, byteSizeByType: [1, 1, 2, 2, 4, 4, 4, 2, 3, 4, 8], stringCache: {}, stringiCache: {}, unpackAlignment: 4, recordError: function _0x1760c9(_0x5e0d4b) {
      !_0x48d630["lastError"] && (_0x48d630["lastError"] = _0x5e0d4b);
    }, getNewId: function (_0x5e5ea2) {
      var _0x5be9cc = _0x48d630["counter"]++;
      for (var _0x18618d = _0x5e5ea2["length"]; _0x18618d < _0x5be9cc; _0x18618d++) {
        _0x5e5ea2[_0x18618d] = null;
      }
      return _0x5be9cc;
    }, MAX_TEMP_BUFFER_SIZE: 2097152, numTempVertexBuffersPerSize: 64, log2ceilLookup: function (_0x389dea) {
      return 32 - Math["clz32"](_0x389dea === 0 ? 0 : _0x389dea - 1);
    }, generateTempBuffers: function (_0x1b9c02, _0x2230d9) {
      var _0x55c0bc = _0x48d630["log2ceilLookup"](_0x48d630["MAX_TEMP_BUFFER_SIZE"]);
      _0x2230d9["tempVertexBufferCounters1"] = [], _0x2230d9["tempVertexBufferCounters2"] = [], _0x2230d9["tempVertexBufferCounters1"]["length"] = _0x2230d9["tempVertexBufferCounters2"]["length"] = _0x55c0bc + 1, _0x2230d9["tempVertexBuffers1"] = [], _0x2230d9["tempVertexBuffers2"] = [], _0x2230d9["tempVertexBuffers1"]["length"] = _0x2230d9["tempVertexBuffers2"]["length"] = _0x55c0bc + 1, _0x2230d9["tempIndexBuffers"] = [], _0x2230d9["tempIndexBuffers"]["length"] = _0x55c0bc + 1;
      for (var _0x1dadee = 0; _0x1dadee <= _0x55c0bc; ++_0x1dadee) {
        _0x2230d9["tempIndexBuffers"][_0x1dadee] = null, _0x2230d9["tempVertexBufferCounters1"][_0x1dadee] = _0x2230d9["tempVertexBufferCounters2"][_0x1dadee] = 0;
        var _0xda234 = _0x48d630["numTempVertexBuffersPerSize"];
        _0x2230d9["tempVertexBuffers1"][_0x1dadee] = [], _0x2230d9["tempVertexBuffers2"][_0x1dadee] = [];
        var _0x120f30 = _0x2230d9["tempVertexBuffers1"][_0x1dadee], _0x392a81 = _0x2230d9["tempVertexBuffers2"][_0x1dadee];
        _0x120f30["length"] = _0x392a81["length"] = _0xda234;
        for (var _0xec06d9 = 0; _0xec06d9 < _0xda234; ++_0xec06d9) {
          _0x120f30[_0xec06d9] = _0x392a81[_0xec06d9] = null;
        }
      }
      if (_0x1b9c02) {
        _0x2230d9["tempQuadIndexBuffer"] = _0x3621ae["createBuffer"](), _0x2230d9["GLctx"]["bindBuffer"](34963, _0x2230d9["tempQuadIndexBuffer"]);
        var _0x31bd34 = _0x48d630["MAX_TEMP_BUFFER_SIZE"] >> 1, _0x193a36 = new Uint16Array(_0x31bd34), _0x1dadee = 0, _0x539f32 = 0;
        while (1) {
          _0x193a36[_0x1dadee++] = _0x539f32;
          if (_0x1dadee >= _0x31bd34) break;
          _0x193a36[_0x1dadee++] = _0x539f32 + 1;
          if (_0x1dadee >= _0x31bd34) break;
          _0x193a36[_0x1dadee++] = _0x539f32 + 2;
          if (_0x1dadee >= _0x31bd34) break;
          _0x193a36[_0x1dadee++] = _0x539f32;
          if (_0x1dadee >= _0x31bd34) break;
          _0x193a36[_0x1dadee++] = _0x539f32 + 2;
          if (_0x1dadee >= _0x31bd34) break;
          _0x193a36[_0x1dadee++] = _0x539f32 + 3;
          if (_0x1dadee >= _0x31bd34) break;
          _0x539f32 += 4;
        }
        _0x2230d9["GLctx"]["bufferData"](34963, _0x193a36, 35044), _0x2230d9["GLctx"]["bindBuffer"](34963, null);
      }
    }, getTempVertexBuffer: function _0xa7146(_0x5b367d) {
      var _0x140bae = _0x48d630["log2ceilLookup"](_0x5b367d), _0x11e48c = _0x48d630["currentContext"]["tempVertexBuffers1"][_0x140bae], _0x38b711 = _0x48d630["currentContext"]["tempVertexBufferCounters1"][_0x140bae];
      _0x48d630["currentContext"]["tempVertexBufferCounters1"][_0x140bae] = _0x48d630["currentContext"]["tempVertexBufferCounters1"][_0x140bae] + 1 & _0x48d630["numTempVertexBuffersPerSize"] - 1;
      var _0x15dee8 = _0x11e48c[_0x38b711];
      if (_0x15dee8) return _0x15dee8;
      var _0x220320 = _0x3621ae["getParameter"](34964);
      return _0x11e48c[_0x38b711] = _0x3621ae["createBuffer"](), _0x3621ae["bindBuffer"](34962, _0x11e48c[_0x38b711]), _0x3621ae["bufferData"](34962, 1 << _0x140bae, 35048), _0x3621ae["bindBuffer"](34962, _0x220320), _0x11e48c[_0x38b711];
    }, getTempIndexBuffer: function _0x1b85cb(_0x117e2f) {
      var _0x2405a2 = _0x48d630["log2ceilLookup"](_0x117e2f), _0x230ba4 = _0x48d630["currentContext"]["tempIndexBuffers"][_0x2405a2];
      if (_0x230ba4) return _0x230ba4;
      var _0x3912ba = _0x3621ae["getParameter"](34965);
      return _0x48d630["currentContext"]["tempIndexBuffers"][_0x2405a2] = _0x3621ae["createBuffer"](), _0x3621ae["bindBuffer"](34963, _0x48d630["currentContext"]["tempIndexBuffers"][_0x2405a2]), _0x3621ae["bufferData"](34963, 1 << _0x2405a2, 35048), _0x3621ae["bindBuffer"](34963, _0x3912ba), _0x48d630["currentContext"]["tempIndexBuffers"][_0x2405a2];
    }, newRenderingFrameStarted: function _0x1a0c66() {
      if (!_0x48d630["currentContext"]) return;
      var _0x51006d = _0x48d630["currentContext"]["tempVertexBuffers1"];
      _0x48d630["currentContext"]["tempVertexBuffers1"] = _0x48d630["currentContext"]["tempVertexBuffers2"], _0x48d630["currentContext"]["tempVertexBuffers2"] = _0x51006d, _0x51006d = _0x48d630["currentContext"]["tempVertexBufferCounters1"], _0x48d630["currentContext"]["tempVertexBufferCounters1"] = _0x48d630["currentContext"]["tempVertexBufferCounters2"], _0x48d630["currentContext"]["tempVertexBufferCounters2"] = _0x51006d;
      var _0x3eedbd = _0x48d630["log2ceilLookup"](_0x48d630["MAX_TEMP_BUFFER_SIZE"]);
      for (var _0x2d23c4 = 0; _0x2d23c4 <= _0x3eedbd; ++_0x2d23c4) {
        _0x48d630["currentContext"]["tempVertexBufferCounters1"][_0x2d23c4] = 0;
      }
    }, getSource: function (_0x157cae, _0x5bfdff, _0x30b96d, _0x410d23) {
      var _0x1cd4a8 = "";
      for (var _0x50bf17 = 0; _0x50bf17 < _0x5bfdff; ++_0x50bf17) {
        var _0x3ddc76 = _0x410d23 ? _0x1c0c62[_0x410d23 + _0x50bf17 * 4 >> 2] : -1;
        _0x1cd4a8 += _0x43dbce(_0x1c0c62[_0x30b96d + _0x50bf17 * 4 >> 2], _0x3ddc76 < 0 ? undefined : _0x3ddc76);
      }
      return _0x1cd4a8;
    }, calcBufLength: function _0x3a2e9a(_0x5867af, _0x2ff702, _0x2b3ece, _0x1d8cae) {
      if (_0x2b3ece > 0) return _0x1d8cae * _0x2b3ece;
      var _0x2d73ff = _0x48d630["byteSizeByType"][_0x2ff702 - _0x48d630["byteSizeByTypeRoot"]];
      return _0x5867af * _0x2d73ff * _0x1d8cae;
    }, usedTempBuffers: [], preDrawHandleClientVertexAttribBindings: function _0x8c9d0a(_0x441d8d) {
      _0x48d630["resetBufferBinding"] = ![];
      for (var _0x3d024a = 0; _0x3d024a < _0x48d630["currentContext"]["maxVertexAttribs"]; ++_0x3d024a) {
        var _0x3af333 = _0x48d630["currentContext"]["clientBuffers"][_0x3d024a];
        if (!_0x3af333["clientside"] || !_0x3af333["enabled"]) continue;
        _0x48d630["resetBufferBinding"] = !![];
        var _0x3b3828 = _0x48d630["calcBufLength"](_0x3af333["size"], _0x3af333["type"], _0x3af333["stride"], _0x441d8d), _0x11bd1a = _0x48d630["getTempVertexBuffer"](_0x3b3828);
        _0x3621ae["bindBuffer"](34962, _0x11bd1a), _0x3621ae["bufferSubData"](34962, 0, _0x498282["subarray"](_0x3af333["ptr"], _0x3af333["ptr"] + _0x3b3828)), _0x3af333["vertexAttribPointerAdaptor"]["call"](_0x3621ae, _0x3d024a, _0x3af333["size"], _0x3af333["type"], _0x3af333["normalized"], _0x3af333["stride"], 0);
      }
    }, postDrawHandleClientVertexAttribBindings: function _0x45a1fd() {
      _0x48d630["resetBufferBinding"] && _0x3621ae["bindBuffer"](34962, _0x48d630["buffers"][_0x3621ae["currentArrayBufferBinding"]]);
    }, createContext: function (_0x309ed9, _0x4919e2) {
      if (!_0x309ed9["getContextSafariWebGL2Fixed"]) {
        _0x309ed9["getContextSafariWebGL2Fixed"] = _0x309ed9["getContext"];
        function _0x34467e(_0x646e82, _0x2e8dd8) {
          var _0x5b57dd = _0x309ed9["getContextSafariWebGL2Fixed"](_0x646e82, _0x2e8dd8);
          return _0x646e82 == "webgl" == _0x5b57dd instanceof WebGLRenderingContext ? _0x5b57dd : null;
        }
        _0x309ed9["getContext"] = _0x34467e;
      }
      var _0x3690e6 = _0x4919e2["majorVersion"] > 1 ? _0x309ed9["getContext"]("webgl2", _0x4919e2) : _0x309ed9["getContext"]("webgl", _0x4919e2);
      if (!_0x3690e6) return 0;
      var _0x3a740f = _0x48d630["registerContext"](_0x3690e6, _0x4919e2);
      return _0x3a740f;
    }, registerContext: function (_0x1ce8a2, _0x45eb6b) {
      var _0x1a5ca3 = _0x48d630["getNewId"](_0x48d630["contexts"]), _0x4e2a0a = {handle: _0x1a5ca3, attributes: _0x45eb6b, version: _0x45eb6b["majorVersion"], GLctx: _0x1ce8a2};
      if (_0x1ce8a2["canvas"]) _0x1ce8a2["canvas"]["GLctxObject"] = _0x4e2a0a;
      _0x48d630["contexts"][_0x1a5ca3] = _0x4e2a0a;
      (typeof _0x45eb6b["enableExtensionsByDefault"] == "undefined" || _0x45eb6b["enableExtensionsByDefault"]) && _0x48d630["initExtensions"](_0x4e2a0a);
      _0x4e2a0a["maxVertexAttribs"] = _0x4e2a0a["GLctx"]["getParameter"](34921), _0x4e2a0a["clientBuffers"] = [];
      for (var _0x57634a = 0; _0x57634a < _0x4e2a0a["maxVertexAttribs"]; _0x57634a++) {
        _0x4e2a0a["clientBuffers"][_0x57634a] = {enabled: ![], clientside: ![], size: 0, type: 0, normalized: 0, stride: 0, ptr: 0, vertexAttribPointerAdaptor: null};
      }
      return _0x48d630["generateTempBuffers"](![], _0x4e2a0a), _0x1a5ca3;
    }, makeContextCurrent: function (_0x16db8f) {
      return _0x48d630["currentContext"] = _0x48d630["contexts"][_0x16db8f], _0x35a16e["ctx"] = _0x3621ae = _0x48d630["currentContext"] && _0x48d630["currentContext"]["GLctx"], !(_0x16db8f && !_0x3621ae);
    }, getContext: function (_0x30e369) {
      return _0x48d630["contexts"][_0x30e369];
    }, deleteContext: function (_0x4bff99) {
      if (_0x48d630["currentContext"] === _0x48d630["contexts"][_0x4bff99]) _0x48d630["currentContext"] = null;
      if (typeof _0x93a987 == "object") _0x93a987["removeAllHandlersOnTarget"](_0x48d630["contexts"][_0x4bff99]["GLctx"]["canvas"]);
      if (_0x48d630["contexts"][_0x4bff99] && _0x48d630["contexts"][_0x4bff99]["GLctx"]["canvas"]) _0x48d630["contexts"][_0x4bff99]["GLctx"]["canvas"]["GLctxObject"] = undefined;
      _0x48d630["contexts"][_0x4bff99] = null;
    }, initExtensions: function (_0x5b5840) {
      if (!_0x5b5840) _0x5b5840 = _0x48d630["currentContext"];
      if (_0x5b5840["initExtensionsDone"]) return;
      _0x5b5840["initExtensionsDone"] = !![];
      var _0x1224f9 = _0x5b5840["GLctx"];
      _0x3523d7(_0x1224f9), _0xde8df9(_0x1224f9), _0x436cdb(_0x1224f9), _0xf5d8c5(_0x1224f9), _0x2f7f96(_0x1224f9);
      _0x5b5840["version"] >= 2 && (_0x1224f9["disjointTimerQueryExt"] = _0x1224f9["getExtension"]("EXT_disjoint_timer_query_webgl2"));
      (_0x5b5840["version"] < 2 || !_0x1224f9["disjointTimerQueryExt"]) && (_0x1224f9["disjointTimerQueryExt"] = _0x1224f9["getExtension"]("EXT_disjoint_timer_query"));
      _0x53a243(_0x1224f9);
      var _0x34b83b = _0x1224f9["getSupportedExtensions"]() || [];
      _0x34b83b["forEach"](function (_0x341b62) {
        !_0x341b62["includes"]("lose_context") && !_0x341b62["includes"]("debug") && _0x1224f9["getExtension"](_0x341b62);
      });
    }}, _0x19b07d = ["default", "low-power", "high-performance"];
    function _0xe8a329(_0x374271, _0x3a6883) {
      var _0x13f75e = _0x3a6883 >> 2, _0x9a6b0d = _0x1c0c62[_0x13f75e + (24 >> 2)], _0x404e67 = {alpha: !!_0x1c0c62[_0x13f75e + (0 >> 2)], depth: !!_0x1c0c62[_0x13f75e + (4 >> 2)], stencil: !!_0x1c0c62[_0x13f75e + (8 >> 2)], antialias: !!_0x1c0c62[_0x13f75e + (12 >> 2)], premultipliedAlpha: !!_0x1c0c62[_0x13f75e + (16 >> 2)], preserveDrawingBuffer: !!_0x1c0c62[_0x13f75e + (20 >> 2)], powerPreference: _0x19b07d[_0x9a6b0d], failIfMajorPerformanceCaveat: !!_0x1c0c62[_0x13f75e + (28 >> 2)], majorVersion: _0x1c0c62[_0x13f75e + (32 >> 2)], minorVersion: _0x1c0c62[_0x13f75e + (36 >> 2)], enableExtensionsByDefault: _0x1c0c62[_0x13f75e + (40 >> 2)], explicitSwapControl: _0x1c0c62[_0x13f75e + (44 >> 2)], proxyContextToMainThread: _0x1c0c62[_0x13f75e + (48 >> 2)], renderViaOffscreenBackBuffer: _0x1c0c62[_0x13f75e + (52 >> 2)]}, _0x167c8a = _0x30fcb0(_0x374271);
      if (!_0x167c8a) return 0;
      if (_0x404e67["explicitSwapControl"]) return 0;
      var _0xe69f82 = _0x48d630["createContext"](_0x167c8a, _0x404e67);
      return _0xe69f82;
    }
    function _0x1db10c(_0x280572, _0x1f7383) {
      return _0xe8a329(_0x280572, _0x1f7383);
    }
    function _0xcb84e(_0x44f378) {
      if (_0x48d630["currentContext"] == _0x44f378) _0x48d630["currentContext"] = 0;
      _0x48d630["deleteContext"](_0x44f378);
    }
    function _0x1db279(_0x4a1bd1, _0x1d0c13) {
      var _0x108682 = _0x48d630["getContext"](_0x4a1bd1), _0xb1aaf5 = _0x43dbce(_0x1d0c13);
      if (_0xb1aaf5["startsWith"]("GL_")) _0xb1aaf5 = _0xb1aaf5["substr"](3);
      if (_0xb1aaf5 == "ANGLE_instanced_arrays") _0x3523d7(_0x3621ae);
      if (_0xb1aaf5 == "OES_vertex_array_object") _0xde8df9(_0x3621ae);
      if (_0xb1aaf5 == "WEBGL_draw_buffers") _0x436cdb(_0x3621ae);
      if (_0xb1aaf5 == "WEBGL_draw_instanced_base_vertex_base_instance") _0xf5d8c5(_0x3621ae);
      if (_0xb1aaf5 == "WEBGL_multi_draw_instanced_base_vertex_base_instance") _0x2f7f96(_0x3621ae);
      if (_0xb1aaf5 == "WEBGL_multi_draw") _0x53a243(_0x3621ae);
      var _0x1c3b44 = _0x108682["GLctx"]["getExtension"](_0xb1aaf5);
      return !!_0x1c3b44;
    }
    function _0x3d2ddd() {
      return _0x48d630["currentContext"] ? _0x48d630["currentContext"]["handle"] : 0;
    }
    function _0x1162d8() {
      return _0x3d2ddd();
    }
    function _0x4ee672(_0x110d58) {
      var _0xe0a9a9 = _0x110d58 >> 2;
      for (var _0x457665 = 0; _0x457665 < 56 >> 2; ++_0x457665) {
        _0x1c0c62[_0xe0a9a9 + _0x457665] = 0;
      }
      _0x1c0c62[_0xe0a9a9 + (0 >> 2)] = _0x1c0c62[_0xe0a9a9 + (4 >> 2)] = _0x1c0c62[_0xe0a9a9 + (12 >> 2)] = _0x1c0c62[_0xe0a9a9 + (16 >> 2)] = _0x1c0c62[_0xe0a9a9 + (32 >> 2)] = _0x1c0c62[_0xe0a9a9 + (40 >> 2)] = 1;
    }
    function _0x4331d3(_0xb6db62) {
      var _0x5f6659 = _0x48d630["makeContextCurrent"](_0xb6db62);
      return _0x5f6659 ? 0 : -5;
    }
    var _0x379a16 = {};
    function _0x2f1a45() {
      return _0x52f08f || "./this.program";
    }
    function _0x24fcb9() {
      if (!_0x24fcb9["strings"]) {
        var _0x5a1c05 = (typeof navigator == "object" && navigator["languages"] && navigator["languages"][0] || "C")["replace"]("-", "_") + ".UTF-8", _0x20025f = {USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: _0x5a1c05, _: _0x2f1a45()};
        for (var _0x4d70c7 in _0x379a16) {
          if (_0x379a16[_0x4d70c7] === undefined) delete _0x20025f[_0x4d70c7]; else _0x20025f[_0x4d70c7] = _0x379a16[_0x4d70c7];
        }
        var _0x1f52d3 = [];
        for (var _0x4d70c7 in _0x20025f) {
          _0x1f52d3["push"](_0x4d70c7 + "=" + _0x20025f[_0x4d70c7]);
        }
        _0x24fcb9["strings"] = _0x1f52d3;
      }
      return _0x24fcb9["strings"];
    }
    function _0xc74f74(_0xe56235, _0x157062) {
      var _0x9b4baf = 0;
      return _0x24fcb9()["forEach"](function (_0x548b1c, _0xdeb4b8) {
        var _0x1c93d8 = _0x157062 + _0x9b4baf;
        _0x1c0c62[_0xe56235 + _0xdeb4b8 * 4 >> 2] = _0x1c93d8, _0x5176a7(_0x548b1c, _0x1c93d8), _0x9b4baf += _0x548b1c["length"] + 1;
      }), 0;
    }
    function _0x3d4782(_0x86e2ff, _0x1b93bc) {
      var _0x3d96d5 = _0x24fcb9();
      _0x1c0c62[_0x86e2ff >> 2] = _0x3d96d5["length"];
      var _0x4c7f72 = 0;
      return _0x3d96d5["forEach"](function (_0x5fedbf) {
        _0x4c7f72 += _0x5fedbf["length"] + 1;
      }), _0x1c0c62[_0x1b93bc >> 2] = _0x4c7f72, 0;
    }
    function _0x4c2d83(_0x3a67cf) {
      try {
        var _0xa80325 = _0x22e070["getStreamFromFD"](_0x3a67cf);
        return _0x4bafa4["close"](_0xa80325), 0;
      } catch (_0x3eeef5) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x3eeef5 instanceof _0x4bafa4["ErrnoError"])) throw _0x3eeef5;
        return _0x3eeef5["errno"];
      }
    }
    function _0x1f137e(_0x55c52a, _0x39285b) {
      try {
        var _0x238fd8 = _0x22e070["getStreamFromFD"](_0x55c52a), _0x4c6d28 = _0x238fd8["tty"] ? 2 : _0x4bafa4["isDir"](_0x238fd8["mode"]) ? 3 : _0x4bafa4["isLink"](_0x238fd8["mode"]) ? 7 : 4;
        return _0x33f801[_0x39285b >> 0] = _0x4c6d28, 0;
      } catch (_0x1135e1) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x1135e1 instanceof _0x4bafa4["ErrnoError"])) throw _0x1135e1;
        return _0x1135e1["errno"];
      }
    }
    function _0xecfdbc(_0x1ac6a4, _0x19b3fc, _0xd4a4ac, _0x526a14) {
      try {
        var _0x12e01a = _0x22e070["getStreamFromFD"](_0x1ac6a4), _0x29b4f1 = _0x22e070["doReadv"](_0x12e01a, _0x19b3fc, _0xd4a4ac);
        return _0x1c0c62[_0x526a14 >> 2] = _0x29b4f1, 0;
      } catch (_0xaaf309) {
        if (typeof _0x4bafa4 == "undefined" || !(_0xaaf309 instanceof _0x4bafa4["ErrnoError"])) throw _0xaaf309;
        return _0xaaf309["errno"];
      }
    }
    function _0x3724de(_0xa454ff, _0x49a8e0, _0x2a2f3a, _0x497dd7, _0xce9f52) {
      try {
        var _0x5cdd7c = _0x22e070["getStreamFromFD"](_0xa454ff), _0x5efe48 = 4294967296, _0x110c04 = _0x2a2f3a * _0x5efe48 + (_0x49a8e0 >>> 0), _0x40005e = 0x20000000000000;
        if (_0x110c04 <= -_0x40005e || _0x110c04 >= _0x40005e) return -61;
        _0x4bafa4["llseek"](_0x5cdd7c, _0x110c04, _0x497dd7), (_0x50ae5b = [_0x5cdd7c["position"] >>> 0, (_0x282e67 = _0x5cdd7c["position"], +Math["abs"](_0x282e67) >= 1 ? _0x282e67 > 0 ? (Math["min"](+Math["floor"](_0x282e67 / 4294967296), 4294967295) | 0) >>> 0 : ~~+Math["ceil"]((_0x282e67 - +(~~_0x282e67 >>> 0)) / 4294967296) >>> 0 : 0)], _0x1c0c62[_0xce9f52 >> 2] = _0x50ae5b[0], _0x1c0c62[_0xce9f52 + 4 >> 2] = _0x50ae5b[1]);
        if (_0x5cdd7c["getdents"] && _0x110c04 === 0 && _0x497dd7 === 0) _0x5cdd7c["getdents"] = null;
        return 0;
      } catch (_0x2bd751) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x2bd751 instanceof _0x4bafa4["ErrnoError"])) throw _0x2bd751;
        return _0x2bd751["errno"];
      }
    }
    function _0x5abdd6(_0x621702, _0x3d5ef4, _0x47a0b7, _0x17bf6c) {
      try {
        var _0x2420c5 = _0x22e070["getStreamFromFD"](_0x621702), _0x4c025c = _0x22e070["doWritev"](_0x2420c5, _0x3d5ef4, _0x47a0b7);
        return _0x1c0c62[_0x17bf6c >> 2] = _0x4c025c, 0;
      } catch (_0x14d3a4) {
        if (typeof _0x4bafa4 == "undefined" || !(_0x14d3a4 instanceof _0x4bafa4["ErrnoError"])) throw _0x14d3a4;
        return _0x14d3a4["errno"];
      }
    }
    function _0x251902() {
      return _0x3fae2e();
    }
    function _0x4add62(_0x4ca0c9, _0x14edd4, _0x252a67, _0x100834) {
      var _0x112c5b = 0, _0x35e119 = 0, _0x4b6a94 = 0, _0x2dea9c = 0, _0x508ccb = 0, _0x31b9f7 = 0, _0x30d753;
      function _0x320c3e(_0x20a51e, _0x15ecdd, _0x3851ef, _0x380f5b, _0xf081c2, _0x34e743) {
        var _0x43dd2e, _0x5dd297, _0x23921e, _0x1fa6b0;
        return _0x5dd297 = _0x20a51e === 10 ? 28 : 16, _0xf081c2 = _0x20a51e === 10 ? _0x287079(_0xf081c2) : _0x72eab(_0xf081c2), _0x43dd2e = _0x129e40(_0x5dd297), _0x1fa6b0 = _0x368836(_0x43dd2e, _0x20a51e, _0xf081c2, _0x34e743), _0x1ecc54(!_0x1fa6b0), _0x23921e = _0x129e40(32), _0x1c0c62[_0x23921e + 4 >> 2] = _0x20a51e, _0x1c0c62[_0x23921e + 8 >> 2] = _0x15ecdd, _0x1c0c62[_0x23921e + 12 >> 2] = _0x3851ef, _0x1c0c62[_0x23921e + 24 >> 2] = _0x380f5b, _0x1c0c62[_0x23921e + 20 >> 2] = _0x43dd2e, _0x20a51e === 10 ? _0x1c0c62[_0x23921e + 16 >> 2] = 28 : _0x1c0c62[_0x23921e + 16 >> 2] = 16, _0x1c0c62[_0x23921e + 28 >> 2] = 0, _0x23921e;
      }
      _0x252a67 && (_0x4b6a94 = _0x1c0c62[_0x252a67 >> 2], _0x2dea9c = _0x1c0c62[_0x252a67 + 4 >> 2], _0x508ccb = _0x1c0c62[_0x252a67 + 8 >> 2], _0x31b9f7 = _0x1c0c62[_0x252a67 + 12 >> 2]);
      _0x508ccb && !_0x31b9f7 && (_0x31b9f7 = _0x508ccb === 2 ? 17 : 6);
      !_0x508ccb && _0x31b9f7 && (_0x508ccb = _0x31b9f7 === 17 ? 2 : 1);
      _0x31b9f7 === 0 && (_0x31b9f7 = 6);
      _0x508ccb === 0 && (_0x508ccb = 1);
      if (!_0x4ca0c9 && !_0x14edd4) return -2;
      if (_0x4b6a94 & ~(1 | 2 | 4 | 1024 | 8 | 16 | 32)) return -1;
      if (_0x252a67 !== 0 && _0x1c0c62[_0x252a67 >> 2] & 2 && !_0x4ca0c9) return -1;
      if (_0x4b6a94 & 32) return -2;
      if (_0x508ccb !== 0 && _0x508ccb !== 1 && _0x508ccb !== 2) return -7;
      if (_0x2dea9c !== 0 && _0x2dea9c !== 2 && _0x2dea9c !== 10) return -6;
      if (_0x14edd4) {
        _0x14edd4 = _0x43dbce(_0x14edd4), _0x35e119 = parseInt(_0x14edd4, 10);
        if (isNaN(_0x35e119)) {
          if (_0x4b6a94 & 1024) return -2;
          return -8;
        }
      }
      if (!_0x4ca0c9) return _0x2dea9c === 0 && (_0x2dea9c = 2), (_0x4b6a94 & 1) === 0 && (_0x2dea9c === 2 ? _0x112c5b = _0x38c10e(2130706433) : _0x112c5b = [0, 0, 0, 1]), _0x30d753 = _0x320c3e(_0x2dea9c, _0x508ccb, _0x31b9f7, null, _0x112c5b, _0x35e119), _0x1c0c62[_0x100834 >> 2] = _0x30d753, 0;
      _0x4ca0c9 = _0x43dbce(_0x4ca0c9), _0x112c5b = _0x577319(_0x4ca0c9);
      if (_0x112c5b !== null) {
        if (_0x2dea9c === 0 || _0x2dea9c === 2) _0x2dea9c = 2; else {
          if (_0x2dea9c === 10 && _0x4b6a94 & 8) _0x112c5b = [0, 0, _0x38c10e(65535), _0x112c5b], _0x2dea9c = 10; else return -2;
        }
      } else {
        _0x112c5b = _0x4bad8a(_0x4ca0c9);
        if (_0x112c5b !== null) {
          if (_0x2dea9c === 0 || _0x2dea9c === 10) _0x2dea9c = 10; else return -2;
        }
      }
      if (_0x112c5b != null) return _0x30d753 = _0x320c3e(_0x2dea9c, _0x508ccb, _0x31b9f7, _0x4ca0c9, _0x112c5b, _0x35e119), _0x1c0c62[_0x100834 >> 2] = _0x30d753, 0;
      if (_0x4b6a94 & 4) return -2;
      _0x4ca0c9 = _0x32383f["lookup_name"](_0x4ca0c9), _0x112c5b = _0x577319(_0x4ca0c9);
      if (_0x2dea9c === 0) _0x2dea9c = 2; else _0x2dea9c === 10 && (_0x112c5b = [0, 0, _0x38c10e(65535), _0x112c5b]);
      return _0x30d753 = _0x320c3e(_0x2dea9c, _0x508ccb, _0x31b9f7, null, _0x112c5b, _0x35e119), _0x1c0c62[_0x100834 >> 2] = _0x30d753, 0;
    }
    function _0x4b0162(_0x6cd7f5) {
      var _0x470981 = _0x129e40(20), _0x3e5f6b = _0x129e40(_0x6cd7f5["length"] + 1);
      _0x3f68d1(_0x6cd7f5, _0x3e5f6b, _0x6cd7f5["length"] + 1), _0x1c0c62[_0x470981 >> 2] = _0x3e5f6b;
      var _0x1dc7f2 = _0x129e40(4);
      _0x1c0c62[_0x1dc7f2 >> 2] = 0, _0x1c0c62[_0x470981 + 4 >> 2] = _0x1dc7f2;
      var _0x28c92c = 2;
      _0x1c0c62[_0x470981 + 8 >> 2] = _0x28c92c, _0x1c0c62[_0x470981 + 12 >> 2] = 4;
      var _0x291095 = _0x129e40(12);
      return _0x1c0c62[_0x291095 >> 2] = _0x291095 + 8, _0x1c0c62[_0x291095 + 4 >> 2] = 0, _0x1c0c62[_0x291095 + 8 >> 2] = _0x577319(_0x32383f["lookup_name"](_0x6cd7f5)), _0x1c0c62[_0x470981 + 16 >> 2] = _0x291095, _0x470981;
    }
    function _0x3a8a7d(_0xf591cd, _0x3d2bdc, _0x14e980) {
      if (_0x14e980 !== 2) return _0x1bc62b(5), null;
      _0xf591cd = _0x1c0c62[_0xf591cd >> 2];
      var _0x5b9291 = _0x72eab(_0xf591cd), _0x305961 = _0x32383f["lookup_addr"](_0x5b9291);
      return _0x305961 && (_0x5b9291 = _0x305961), _0x4b0162(_0x5b9291);
    }
    function _0xfcbb33(_0x3a04b0) {
      return _0x4b0162(_0x43dbce(_0x3a04b0));
    }
    function _0x212017(_0x5583f8, _0x56b1ce, _0x4ae9f1, _0x5d8c87, _0x2ca5d1, _0x1cf75c, _0x397fad) {
      var _0x59380d = _0x1bf3de(_0x5583f8, _0x56b1ce);
      if (_0x59380d["errno"]) return -6;
      var _0x20db57 = _0x59380d["port"], _0x2f0682 = _0x59380d["addr"], _0x6a56c7 = ![];
      if (_0x4ae9f1 && _0x5d8c87) {
        var _0x2913a6;
        if (_0x397fad & 1 || !(_0x2913a6 = _0x32383f["lookup_addr"](_0x2f0682))) {
          if (_0x397fad & 8) return -2;
        } else _0x2f0682 = _0x2913a6;
        var _0x41f26c = _0x3f68d1(_0x2f0682, _0x4ae9f1, _0x5d8c87);
        _0x41f26c + 1 >= _0x5d8c87 && (_0x6a56c7 = !![]);
      }
      if (_0x2ca5d1 && _0x1cf75c) {
        _0x20db57 = "" + _0x20db57;
        var _0x41f26c = _0x3f68d1(_0x20db57, _0x2ca5d1, _0x1cf75c);
        _0x41f26c + 1 >= _0x1cf75c && (_0x6a56c7 = !![]);
      }
      if (_0x6a56c7) return -12;
      return 0;
    }
    function _0x42dc06(_0x44ea8a) {
      _0x3621ae["activeTexture"](_0x44ea8a);
    }
    function _0x30643f(_0x34203d, _0x1d0b5e) {
      _0x34203d = _0x48d630["programs"][_0x34203d], _0x1d0b5e = _0x48d630["shaders"][_0x1d0b5e], _0x34203d[_0x1d0b5e["shaderType"]] = _0x1d0b5e, _0x3621ae["attachShader"](_0x34203d, _0x1d0b5e);
    }
    function _0x56bac0(_0x4e97f2, _0x1a5f9d) {
      _0x3621ae["beginQuery"](_0x4e97f2, _0x48d630["queries"][_0x1a5f9d]);
    }
    function _0x24c9af(_0x3cc7ea, _0x25de4e, _0x2aff5f) {
      _0x3621ae["bindAttribLocation"](_0x48d630["programs"][_0x3cc7ea], _0x25de4e, _0x43dbce(_0x2aff5f));
    }
    function _0x3ab221(_0x5cc369, _0x2814dc) {
      if (_0x5cc369 == 34962) _0x3621ae["currentArrayBufferBinding"] = _0x2814dc; else _0x5cc369 == 34963 && (_0x3621ae["currentElementArrayBufferBinding"] = _0x2814dc);
      if (_0x5cc369 == 35051) _0x3621ae["currentPixelPackBufferBinding"] = _0x2814dc; else _0x5cc369 == 35052 && (_0x3621ae["currentPixelUnpackBufferBinding"] = _0x2814dc);
      _0x3621ae["bindBuffer"](_0x5cc369, _0x48d630["buffers"][_0x2814dc]);
    }
    function _0x38c33d(_0x2f767c, _0x544ea1, _0x1685ff) {
      _0x3621ae["bindBufferBase"](_0x2f767c, _0x544ea1, _0x48d630["buffers"][_0x1685ff]);
    }
    function _0x53e8ab(_0xa5273c, _0x2326e0, _0x3b4b40, _0x33a15c, _0x4f08c1) {
      _0x3621ae["bindBufferRange"](_0xa5273c, _0x2326e0, _0x48d630["buffers"][_0x3b4b40], _0x33a15c, _0x4f08c1);
    }
    function _0x10a7d1(_0x2a9e36, _0x160b28) {
      _0x3621ae["bindFramebuffer"](_0x2a9e36, _0x48d630["framebuffers"][_0x160b28]);
    }
    function _0x2b29f2(_0xb168a3, _0x471552) {
      _0x3621ae["bindRenderbuffer"](_0xb168a3, _0x48d630["renderbuffers"][_0x471552]);
    }
    function _0x16fb8e(_0x5e4fa0, _0x57f9f2) {
      _0x3621ae["bindSampler"](_0x5e4fa0, _0x48d630["samplers"][_0x57f9f2]);
    }
    function _0x5140f7(_0x495e1c, _0x22e069) {
      _0x3621ae["bindTexture"](_0x495e1c, _0x48d630["textures"][_0x22e069]);
    }
    function _0x4beb75(_0x293717) {
      _0x3621ae["bindVertexArray"](_0x48d630["vaos"][_0x293717]);
      var _0x439d8d = _0x3621ae["getParameter"](34965);
      _0x3621ae["currentElementArrayBufferBinding"] = _0x439d8d ? _0x439d8d["name"] | 0 : 0;
    }
    function _0x3c3836(_0x42ceb7) {
      _0x3621ae["blendEquation"](_0x42ceb7);
    }
    function _0x31f7a6(_0x6f937d, _0x570c25) {
      _0x3621ae["blendEquationSeparate"](_0x6f937d, _0x570c25);
    }
    function _0x102d4f(_0x1eade0, _0x4808cd, _0x5493a3, _0x26ae7b) {
      _0x3621ae["blendFuncSeparate"](_0x1eade0, _0x4808cd, _0x5493a3, _0x26ae7b);
    }
    function _0x42563b(_0x3c67ed, _0x43d964, _0x19404f, _0x443296, _0xe588e4, _0x5ef148, _0x445354, _0x5f0cb4, _0x127eb2, _0x1ac1b9) {
      _0x3621ae["blitFramebuffer"](_0x3c67ed, _0x43d964, _0x19404f, _0x443296, _0xe588e4, _0x5ef148, _0x445354, _0x5f0cb4, _0x127eb2, _0x1ac1b9);
    }
    function _0x518c48(_0x5b1350, _0x3f74ea, _0x35529b, _0x1267cd) {
      _0x48d630["currentContext"]["version"] >= 2 ? _0x35529b ? _0x3621ae["bufferData"](_0x5b1350, _0x498282, _0x1267cd, _0x35529b, _0x3f74ea) : _0x3621ae["bufferData"](_0x5b1350, _0x3f74ea, _0x1267cd) : _0x3621ae["bufferData"](_0x5b1350, _0x35529b ? _0x498282["subarray"](_0x35529b, _0x35529b + _0x3f74ea) : _0x3f74ea, _0x1267cd);
    }
    function _0x224155(_0x3c9116, _0x165054, _0x1c133d, _0x2b3e8b) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["bufferSubData"](_0x3c9116, _0x165054, _0x498282, _0x2b3e8b, _0x1c133d);
        return;
      }
      _0x3621ae["bufferSubData"](_0x3c9116, _0x165054, _0x498282["subarray"](_0x2b3e8b, _0x2b3e8b + _0x1c133d));
    }
    function _0x22f30a(_0x3db6b6) {
      return _0x3621ae["checkFramebufferStatus"](_0x3db6b6);
    }
    function _0x93ca0b(_0x204bbd) {
      _0x3621ae["clear"](_0x204bbd);
    }
    function _0x3a00af(_0x4e5588, _0x2a0310, _0x212d33, _0x1ad36a) {
      _0x3621ae["clearBufferfi"](_0x4e5588, _0x2a0310, _0x212d33, _0x1ad36a);
    }
    function _0x5280b3(_0x4bdbda, _0x5d2001, _0x173f12) {
      _0x3621ae["clearBufferfv"](_0x4bdbda, _0x5d2001, _0x619eff, _0x173f12 >> 2);
    }
    function _0x2e492a(_0x5aa520, _0x271de9, _0x1cdab8) {
      _0x3621ae["clearBufferuiv"](_0x5aa520, _0x271de9, _0x2d383d, _0x1cdab8 >> 2);
    }
    function _0x14cc7c(_0x47a5e9, _0x917872, _0x4231c3, _0x16afd4) {
      _0x3621ae["clearColor"](_0x47a5e9, _0x917872, _0x4231c3, _0x16afd4);
    }
    function _0x33dad8(_0x286036) {
      _0x3621ae["clearDepth"](_0x286036);
    }
    function _0xeaec76(_0x33d2fa) {
      _0x3621ae["clearStencil"](_0x33d2fa);
    }
    function _0x17a2cc(_0x530ee0, _0x4ce51c, _0x3c84d7, _0x2c7b42) {
      return _0x3621ae["clientWaitSync"](_0x48d630["syncs"][_0x530ee0], _0x4ce51c, _0x2eb01e(_0x3c84d7, _0x2c7b42));
    }
    function _0x1c49a3(_0x5ec4c7, _0x2a56ab, _0x46686f, _0x22f980) {
      _0x3621ae["colorMask"](!!_0x5ec4c7, !!_0x2a56ab, !!_0x46686f, !!_0x22f980);
    }
    function _0x3e518b(_0x4dcf4d) {
      _0x3621ae["compileShader"](_0x48d630["shaders"][_0x4dcf4d]);
    }
    function _0x33e5f8(_0x43d0ed, _0x51493a, _0x1a9137, _0x57cc80, _0x2e7f5d, _0x5e44cf, _0x45e806, _0x4ccc34) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["currentPixelUnpackBufferBinding"] ? _0x3621ae["compressedTexImage2D"](_0x43d0ed, _0x51493a, _0x1a9137, _0x57cc80, _0x2e7f5d, _0x5e44cf, _0x45e806, _0x4ccc34) : _0x3621ae["compressedTexImage2D"](_0x43d0ed, _0x51493a, _0x1a9137, _0x57cc80, _0x2e7f5d, _0x5e44cf, _0x498282, _0x4ccc34, _0x45e806);
        return;
      }
      _0x3621ae["compressedTexImage2D"](_0x43d0ed, _0x51493a, _0x1a9137, _0x57cc80, _0x2e7f5d, _0x5e44cf, _0x4ccc34 ? _0x498282["subarray"](_0x4ccc34, _0x4ccc34 + _0x45e806) : null);
    }
    function _0xf12f21(_0x151d0b, _0x497051, _0x57ca6c, _0x4c8b65, _0xd1d8bf, _0x3a0d44, _0x5c9865, _0x52b075, _0x478af9) {
      _0x3621ae["currentPixelUnpackBufferBinding"] ? _0x3621ae["compressedTexImage3D"](_0x151d0b, _0x497051, _0x57ca6c, _0x4c8b65, _0xd1d8bf, _0x3a0d44, _0x5c9865, _0x52b075, _0x478af9) : _0x3621ae["compressedTexImage3D"](_0x151d0b, _0x497051, _0x57ca6c, _0x4c8b65, _0xd1d8bf, _0x3a0d44, _0x5c9865, _0x498282, _0x478af9, _0x52b075);
    }
    function _0x51663e(_0x167112, _0x269347, _0x3e4c06, _0x55fc8a, _0x3b43ff, _0x1b5187, _0x5a63a5, _0x5e2fd1, _0x55f353) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["currentPixelUnpackBufferBinding"] ? _0x3621ae["compressedTexSubImage2D"](_0x167112, _0x269347, _0x3e4c06, _0x55fc8a, _0x3b43ff, _0x1b5187, _0x5a63a5, _0x5e2fd1, _0x55f353) : _0x3621ae["compressedTexSubImage2D"](_0x167112, _0x269347, _0x3e4c06, _0x55fc8a, _0x3b43ff, _0x1b5187, _0x5a63a5, _0x498282, _0x55f353, _0x5e2fd1);
        return;
      }
      _0x3621ae["compressedTexSubImage2D"](_0x167112, _0x269347, _0x3e4c06, _0x55fc8a, _0x3b43ff, _0x1b5187, _0x5a63a5, _0x55f353 ? _0x498282["subarray"](_0x55f353, _0x55f353 + _0x5e2fd1) : null);
    }
    function _0x5c9bc4(_0x46723d, _0x1800c7, _0x3e7014, _0x579777, _0x558afe, _0x3c89b2, _0x4ea3b4, _0x57a0f8, _0x35e478, _0x4b4811, _0x2ae314) {
      _0x3621ae["currentPixelUnpackBufferBinding"] ? _0x3621ae["compressedTexSubImage3D"](_0x46723d, _0x1800c7, _0x3e7014, _0x579777, _0x558afe, _0x3c89b2, _0x4ea3b4, _0x57a0f8, _0x35e478, _0x4b4811, _0x2ae314) : _0x3621ae["compressedTexSubImage3D"](_0x46723d, _0x1800c7, _0x3e7014, _0x579777, _0x558afe, _0x3c89b2, _0x4ea3b4, _0x57a0f8, _0x35e478, _0x498282, _0x2ae314, _0x4b4811);
    }
    function _0xeeb90f(_0x4adac5, _0x13d907, _0xc60303, _0x1c5813, _0x1a2a37) {
      _0x3621ae["copyBufferSubData"](_0x4adac5, _0x13d907, _0xc60303, _0x1c5813, _0x1a2a37);
    }
    function _0x255d8f(_0x38943c, _0x2388be, _0x574884, _0x14be66, _0x5c18bc, _0x3bb6ab, _0x2c1c9b, _0x3ce020) {
      _0x3621ae["copyTexImage2D"](_0x38943c, _0x2388be, _0x574884, _0x14be66, _0x5c18bc, _0x3bb6ab, _0x2c1c9b, _0x3ce020);
    }
    function _0x26a7ef(_0x1bd9df, _0x1a13f2, _0x21233f, _0x272550, _0x4e1be8, _0x2bea29, _0x44985c, _0x3f0a13) {
      _0x3621ae["copyTexSubImage2D"](_0x1bd9df, _0x1a13f2, _0x21233f, _0x272550, _0x4e1be8, _0x2bea29, _0x44985c, _0x3f0a13);
    }
    function _0x1b2828() {
      var _0x1febaf = _0x48d630["getNewId"](_0x48d630["programs"]), _0x5eac22 = _0x3621ae["createProgram"]();
      return _0x5eac22["name"] = _0x1febaf, _0x5eac22["maxUniformLength"] = _0x5eac22["maxAttributeLength"] = _0x5eac22["maxUniformBlockNameLength"] = 0, _0x5eac22["uniformIdCounter"] = 1, _0x48d630["programs"][_0x1febaf] = _0x5eac22, _0x1febaf;
    }
    function _0x585e4c(_0x279af0) {
      var _0x19dfce = _0x48d630["getNewId"](_0x48d630["shaders"]);
      return _0x48d630["shaders"][_0x19dfce] = _0x3621ae["createShader"](_0x279af0), _0x48d630["shaders"][_0x19dfce]["shaderType"] = _0x279af0 & 1 ? "vs" : "fs", _0x19dfce;
    }
    function _0x4d97b3(_0x43e23f) {
      _0x3621ae["cullFace"](_0x43e23f);
    }
    function _0x5312ce(_0x4bf931, _0x44ec8a) {
      for (var _0x3c22bb = 0; _0x3c22bb < _0x4bf931; _0x3c22bb++) {
        var _0x1bce52 = _0x1c0c62[_0x44ec8a + _0x3c22bb * 4 >> 2], _0x1de47e = _0x48d630["buffers"][_0x1bce52];
        if (!_0x1de47e) continue;
        _0x3621ae["deleteBuffer"](_0x1de47e), _0x1de47e["name"] = 0, _0x48d630["buffers"][_0x1bce52] = null;
        if (_0x1bce52 == _0x3621ae["currentArrayBufferBinding"]) _0x3621ae["currentArrayBufferBinding"] = 0;
        if (_0x1bce52 == _0x3621ae["currentElementArrayBufferBinding"]) _0x3621ae["currentElementArrayBufferBinding"] = 0;
        if (_0x1bce52 == _0x3621ae["currentPixelPackBufferBinding"]) _0x3621ae["currentPixelPackBufferBinding"] = 0;
        if (_0x1bce52 == _0x3621ae["currentPixelUnpackBufferBinding"]) _0x3621ae["currentPixelUnpackBufferBinding"] = 0;
      }
    }
    function _0x1c6119(_0x43f1c1, _0x33f2c6) {
      for (var _0x5b76bf = 0; _0x5b76bf < _0x43f1c1; ++_0x5b76bf) {
        var _0x578fb8 = _0x1c0c62[_0x33f2c6 + _0x5b76bf * 4 >> 2], _0x424c3f = _0x48d630["framebuffers"][_0x578fb8];
        if (!_0x424c3f) continue;
        _0x3621ae["deleteFramebuffer"](_0x424c3f), _0x424c3f["name"] = 0, _0x48d630["framebuffers"][_0x578fb8] = null;
      }
    }
    function _0x4030c1(_0x1b9de5) {
      if (!_0x1b9de5) return;
      var _0x40c8e2 = _0x48d630["programs"][_0x1b9de5];
      if (!_0x40c8e2) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x3621ae["deleteProgram"](_0x40c8e2), _0x40c8e2["name"] = 0, _0x48d630["programs"][_0x1b9de5] = null;
    }
    function _0x508d3b(_0x1e673e, _0x56017a) {
      for (var _0xcaddc9 = 0; _0xcaddc9 < _0x1e673e; _0xcaddc9++) {
        var _0x20cfcf = _0x1c0c62[_0x56017a + _0xcaddc9 * 4 >> 2], _0x492088 = _0x48d630["queries"][_0x20cfcf];
        if (!_0x492088) continue;
        _0x3621ae["deleteQuery"](_0x492088), _0x48d630["queries"][_0x20cfcf] = null;
      }
    }
    function _0x18c677(_0x3b4fca, _0x20186c) {
      for (var _0x38aff4 = 0; _0x38aff4 < _0x3b4fca; _0x38aff4++) {
        var _0x21ea2f = _0x1c0c62[_0x20186c + _0x38aff4 * 4 >> 2], _0x504395 = _0x48d630["renderbuffers"][_0x21ea2f];
        if (!_0x504395) continue;
        _0x3621ae["deleteRenderbuffer"](_0x504395), _0x504395["name"] = 0, _0x48d630["renderbuffers"][_0x21ea2f] = null;
      }
    }
    function _0x407f4e(_0x3f5ae8, _0x4cf443) {
      for (var _0x408001 = 0; _0x408001 < _0x3f5ae8; _0x408001++) {
        var _0x266245 = _0x1c0c62[_0x4cf443 + _0x408001 * 4 >> 2], _0x1c19d5 = _0x48d630["samplers"][_0x266245];
        if (!_0x1c19d5) continue;
        _0x3621ae["deleteSampler"](_0x1c19d5), _0x1c19d5["name"] = 0, _0x48d630["samplers"][_0x266245] = null;
      }
    }
    function _0x389778(_0x5887b4) {
      if (!_0x5887b4) return;
      var _0x17edd6 = _0x48d630["shaders"][_0x5887b4];
      if (!_0x17edd6) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x3621ae["deleteShader"](_0x17edd6), _0x48d630["shaders"][_0x5887b4] = null;
    }
    function _0x3908a8(_0x4cc258) {
      if (!_0x4cc258) return;
      var _0x49b3ba = _0x48d630["syncs"][_0x4cc258];
      if (!_0x49b3ba) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x3621ae["deleteSync"](_0x49b3ba), _0x49b3ba["name"] = 0, _0x48d630["syncs"][_0x4cc258] = null;
    }
    function _0x3c015f(_0x3a40ca, _0x19efad) {
      for (var _0x2e94f0 = 0; _0x2e94f0 < _0x3a40ca; _0x2e94f0++) {
        var _0x4c15b5 = _0x1c0c62[_0x19efad + _0x2e94f0 * 4 >> 2], _0x149db0 = _0x48d630["textures"][_0x4c15b5];
        if (!_0x149db0) continue;
        _0x3621ae["deleteTexture"](_0x149db0), _0x149db0["name"] = 0, _0x48d630["textures"][_0x4c15b5] = null;
      }
    }
    function _0x16067f(_0x12594b, _0xa438ae) {
      for (var _0x8a2e4c = 0; _0x8a2e4c < _0x12594b; _0x8a2e4c++) {
        var _0x4e9672 = _0x1c0c62[_0xa438ae + _0x8a2e4c * 4 >> 2];
        _0x3621ae["deleteVertexArray"](_0x48d630["vaos"][_0x4e9672]), _0x48d630["vaos"][_0x4e9672] = null;
      }
    }
    function _0x2bb864(_0x15ba9b) {
      _0x3621ae["depthFunc"](_0x15ba9b);
    }
    function _0x27a528(_0x2a56cb) {
      _0x3621ae["depthMask"](!!_0x2a56cb);
    }
    function _0x40d649(_0x31e449, _0x382012) {
      _0x3621ae["detachShader"](_0x48d630["programs"][_0x31e449], _0x48d630["shaders"][_0x382012]);
    }
    function _0x195c56(_0x9b6a51) {
      _0x3621ae["disable"](_0x9b6a51);
    }
    function _0x10f22b(_0x3e8c05) {
      var _0x1c3e20 = _0x48d630["currentContext"]["clientBuffers"][_0x3e8c05];
      _0x1c3e20["enabled"] = ![], _0x3621ae["disableVertexAttribArray"](_0x3e8c05);
    }
    function _0x364b47(_0x2ba324, _0x33fa54, _0x2d5b80) {
      _0x48d630["preDrawHandleClientVertexAttribBindings"](_0x33fa54 + _0x2d5b80), _0x3621ae["drawArrays"](_0x2ba324, _0x33fa54, _0x2d5b80), _0x48d630["postDrawHandleClientVertexAttribBindings"]();
    }
    function _0x52a90d(_0x3c93a5, _0x429845, _0x5ba5d6, _0x577df7) {
      _0x3621ae["drawArraysInstanced"](_0x3c93a5, _0x429845, _0x5ba5d6, _0x577df7);
    }
    var _0x2236f3 = [];
    function _0x292022(_0x5a4350, _0x24ecdb) {
      var _0x4e8016 = _0x2236f3[_0x5a4350];
      for (var _0x164f6d = 0; _0x164f6d < _0x5a4350; _0x164f6d++) {
        _0x4e8016[_0x164f6d] = _0x1c0c62[_0x24ecdb + _0x164f6d * 4 >> 2];
      }
      _0x3621ae["drawBuffers"](_0x4e8016);
    }
    function _0x3e8031(_0x3ae2de, _0x4638fe, _0x56a10b, _0x438abe) {
      var _0x4d67df;
      if (!_0x3621ae["currentElementArrayBufferBinding"]) {
        var _0xa66d24 = _0x48d630["calcBufLength"](1, _0x56a10b, 0, _0x4638fe);
        _0x4d67df = _0x48d630["getTempIndexBuffer"](_0xa66d24), _0x3621ae["bindBuffer"](34963, _0x4d67df), _0x3621ae["bufferSubData"](34963, 0, _0x498282["subarray"](_0x438abe, _0x438abe + _0xa66d24)), _0x438abe = 0;
      }
      _0x48d630["preDrawHandleClientVertexAttribBindings"](_0x4638fe), _0x3621ae["drawElements"](_0x3ae2de, _0x4638fe, _0x56a10b, _0x438abe), _0x48d630["postDrawHandleClientVertexAttribBindings"](_0x4638fe), !_0x3621ae["currentElementArrayBufferBinding"] && _0x3621ae["bindBuffer"](34963, null);
    }
    function _0x8593db(_0x33eefc, _0x586609, _0xfc596, _0x236b0b, _0x4b01a7) {
      _0x3621ae["drawElementsInstanced"](_0x33eefc, _0x586609, _0xfc596, _0x236b0b, _0x4b01a7);
    }
    function _0x5ac100(_0x761fc8) {
      _0x3621ae["enable"](_0x761fc8);
    }
    function _0x38a5cd(_0x891207) {
      var _0x40d0af = _0x48d630["currentContext"]["clientBuffers"][_0x891207];
      _0x40d0af["enabled"] = !![], _0x3621ae["enableVertexAttribArray"](_0x891207);
    }
    function _0x3cc2a1(_0x27f475) {
      _0x3621ae["endQuery"](_0x27f475);
    }
    function _0x5eea35(_0x23979b, _0x477592) {
      var _0x3060b2 = _0x3621ae["fenceSync"](_0x23979b, _0x477592);
      if (_0x3060b2) {
        var _0x4b48d1 = _0x48d630["getNewId"](_0x48d630["syncs"]);
        return _0x3060b2["name"] = _0x4b48d1, _0x48d630["syncs"][_0x4b48d1] = _0x3060b2, _0x4b48d1;
      } else return 0;
    }
    function _0x4be946() {
      _0x3621ae["finish"]();
    }
    function _0x5dfc90() {
      _0x3621ae["flush"]();
    }
    function _0x2ba6f6(_0x382f7c) {
      switch (_0x382f7c) {
        case 34962:
          _0x382f7c = 34964;
          break;
        case 34963:
          _0x382f7c = 34965;
          break;
        case 35051:
          _0x382f7c = 35053;
          break;
        case 35052:
          _0x382f7c = 35055;
          break;
        case 35982:
          _0x382f7c = 35983;
          break;
        case 36662:
          _0x382f7c = 36662;
          break;
        case 36663:
          _0x382f7c = 36663;
          break;
        case 35345:
          _0x382f7c = 35368;
          break;
      }
      var _0x3b0ab6 = _0x3621ae["getParameter"](_0x382f7c);
      if (_0x3b0ab6) return _0x3b0ab6["name"] | 0; else return 0;
    }
    function _0x370458(_0x2649f0) {
      switch (_0x2649f0) {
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
    function _0x59c92a(_0x205316, _0x2741d2, _0x5d3cc1) {
      if (!_0x370458(_0x205316)) {
        _0x48d630["recordError"](1280), _0x5c6428("GL_INVALID_ENUM in glFlushMappedBufferRange");
        return;
      }
      var _0x40ce9d = _0x48d630["mappedBuffers"][_0x2ba6f6(_0x205316)];
      if (!_0x40ce9d) {
        _0x48d630["recordError"](1282), _0x5c6428("buffer was never mapped in glFlushMappedBufferRange");
        return;
      }
      if (!(_0x40ce9d["access"] & 16)) {
        _0x48d630["recordError"](1282), _0x5c6428("buffer was not mapped with GL_MAP_FLUSH_EXPLICIT_BIT in glFlushMappedBufferRange");
        return;
      }
      if (_0x2741d2 < 0 || _0x5d3cc1 < 0 || _0x2741d2 + _0x5d3cc1 > _0x40ce9d["length"]) {
        _0x48d630["recordError"](1281), _0x5c6428("invalid range in glFlushMappedBufferRange");
        return;
      }
      _0x3621ae["bufferSubData"](_0x205316, _0x40ce9d["offset"], _0x498282["subarray"](_0x40ce9d["mem"] + _0x2741d2, _0x40ce9d["mem"] + _0x2741d2 + _0x5d3cc1));
    }
    function _0x56edd7(_0x206cc7, _0x1f9112, _0x19c7e2, _0x3343aa) {
      _0x3621ae["framebufferRenderbuffer"](_0x206cc7, _0x1f9112, _0x19c7e2, _0x48d630["renderbuffers"][_0x3343aa]);
    }
    function _0x5e3d21(_0x495093, _0x1e75db, _0x2c1415, _0x1912f3, _0x32a30e) {
      _0x3621ae["framebufferTexture2D"](_0x495093, _0x1e75db, _0x2c1415, _0x48d630["textures"][_0x1912f3], _0x32a30e);
    }
    function _0xa8625c(_0x5d8feb, _0x340c99, _0x4fa546, _0x2e65f9, _0x40c87e) {
      _0x3621ae["framebufferTextureLayer"](_0x5d8feb, _0x340c99, _0x48d630["textures"][_0x4fa546], _0x2e65f9, _0x40c87e);
    }
    function _0x443c9d(_0xb8e743) {
      _0x3621ae["frontFace"](_0xb8e743);
    }
    function _0x48dff3(_0x10bdb9, _0x50f12f, _0x2d03d2, _0x34b3a4) {
      for (var _0x143a52 = 0; _0x143a52 < _0x10bdb9; _0x143a52++) {
        var _0x454683 = _0x3621ae[_0x2d03d2](), _0x205873 = _0x454683 && _0x48d630["getNewId"](_0x34b3a4);
        _0x454683 ? (_0x454683["name"] = _0x205873, _0x34b3a4[_0x205873] = _0x454683) : _0x48d630["recordError"](1282), _0x1c0c62[_0x50f12f + _0x143a52 * 4 >> 2] = _0x205873;
      }
    }
    function _0x491b31(_0x47d0a4, _0x37a446) {
      _0x48dff3(_0x47d0a4, _0x37a446, "createBuffer", _0x48d630["buffers"]);
    }
    function _0x3be01f(_0x146eeb, _0x309478) {
      _0x48dff3(_0x146eeb, _0x309478, "createFramebuffer", _0x48d630["framebuffers"]);
    }
    function _0x2aefee(_0x28d526, _0x4daa02) {
      _0x48dff3(_0x28d526, _0x4daa02, "createQuery", _0x48d630["queries"]);
    }
    function _0x1efd11(_0x5dfe23, _0x4e614c) {
      _0x48dff3(_0x5dfe23, _0x4e614c, "createRenderbuffer", _0x48d630["renderbuffers"]);
    }
    function _0x4fa246(_0xb78b90, _0x3fa64a) {
      _0x48dff3(_0xb78b90, _0x3fa64a, "createSampler", _0x48d630["samplers"]);
    }
    function _0x5d23c8(_0x1fead9, _0x448446) {
      _0x48dff3(_0x1fead9, _0x448446, "createTexture", _0x48d630["textures"]);
    }
    function _0x4553ef(_0x1e7965, _0x5ede15) {
      _0x48dff3(_0x1e7965, _0x5ede15, "createVertexArray", _0x48d630["vaos"]);
    }
    function _0x21a8c4(_0x5614bc) {
      _0x3621ae["generateMipmap"](_0x5614bc);
    }
    function _0xf3119f(_0x3fc854, _0x3aaad2, _0x3f5985, _0x22f546, _0x1b0690, _0x174736, _0x32d367, _0xdfd115) {
      _0x3aaad2 = _0x48d630["programs"][_0x3aaad2];
      var _0x58f9d5 = _0x3621ae[_0x3fc854](_0x3aaad2, _0x3f5985);
      if (_0x58f9d5) {
        var _0x23ae9c = _0xdfd115 && _0x3f68d1(_0x58f9d5["name"], _0xdfd115, _0x22f546);
        if (_0x1b0690) _0x1c0c62[_0x1b0690 >> 2] = _0x23ae9c;
        if (_0x174736) _0x1c0c62[_0x174736 >> 2] = _0x58f9d5["size"];
        if (_0x32d367) _0x1c0c62[_0x32d367 >> 2] = _0x58f9d5["type"];
      }
    }
    function _0x1dc7a4(_0x65728e, _0xcb882a, _0x5545d9, _0x907c9f, _0x2ab076, _0xfb0293, _0x1ee5ce) {
      _0xf3119f("getActiveAttrib", _0x65728e, _0xcb882a, _0x5545d9, _0x907c9f, _0x2ab076, _0xfb0293, _0x1ee5ce);
    }
    function _0x5f32a3(_0x3cf18e, _0x5951d3, _0x18e840, _0x5e7b2b, _0x25dc82, _0x3c1008, _0x4809b9) {
      _0xf3119f("getActiveUniform", _0x3cf18e, _0x5951d3, _0x18e840, _0x5e7b2b, _0x25dc82, _0x3c1008, _0x4809b9);
    }
    function _0x1738e7(_0x4140ef, _0x2455ec, _0x42bf5d, _0xf105cb, _0x582bca) {
      _0x4140ef = _0x48d630["programs"][_0x4140ef];
      var _0x48d3ad = _0x3621ae["getActiveUniformBlockName"](_0x4140ef, _0x2455ec);
      if (!_0x48d3ad) return;
      if (_0x582bca && _0x42bf5d > 0) {
        var _0x5f4d57 = _0x3f68d1(_0x48d3ad, _0x582bca, _0x42bf5d);
        if (_0xf105cb) _0x1c0c62[_0xf105cb >> 2] = _0x5f4d57;
      } else {
        if (_0xf105cb) _0x1c0c62[_0xf105cb >> 2] = 0;
      }
    }
    function _0x326623(_0x215753, _0x3c3508, _0x5062ab, _0x315df9) {
      if (!_0x315df9) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x215753 = _0x48d630["programs"][_0x215753];
      if (_0x5062ab == 35393) {
        var _0x27fdc0 = _0x3621ae["getActiveUniformBlockName"](_0x215753, _0x3c3508);
        _0x1c0c62[_0x315df9 >> 2] = _0x27fdc0["length"] + 1;
        return;
      }
      var _0x41f2aa = _0x3621ae["getActiveUniformBlockParameter"](_0x215753, _0x3c3508, _0x5062ab);
      if (_0x41f2aa === null) return;
      if (_0x5062ab == 35395) for (var _0x4adff5 = 0; _0x4adff5 < _0x41f2aa["length"]; _0x4adff5++) {
        _0x1c0c62[_0x315df9 + _0x4adff5 * 4 >> 2] = _0x41f2aa[_0x4adff5];
      } else _0x1c0c62[_0x315df9 >> 2] = _0x41f2aa;
    }
    function _0x4ddc2d(_0x4ee499, _0x868294, _0x118d5f, _0x5cf2b2, _0x5b880e) {
      if (!_0x5b880e) {
        _0x48d630["recordError"](1281);
        return;
      }
      if (_0x868294 > 0 && _0x118d5f == 0) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x4ee499 = _0x48d630["programs"][_0x4ee499];
      var _0x22c477 = [];
      for (var _0x185567 = 0; _0x185567 < _0x868294; _0x185567++) {
        _0x22c477["push"](_0x1c0c62[_0x118d5f + _0x185567 * 4 >> 2]);
      }
      var _0x4f6b08 = _0x3621ae["getActiveUniforms"](_0x4ee499, _0x22c477, _0x5cf2b2);
      if (!_0x4f6b08) return;
      var _0xe6f89d = _0x4f6b08["length"];
      for (var _0x185567 = 0; _0x185567 < _0xe6f89d; _0x185567++) {
        _0x1c0c62[_0x5b880e + _0x185567 * 4 >> 2] = _0x4f6b08[_0x185567];
      }
    }
    function _0x42d38f(_0x57707e, _0x268f9b) {
      return _0x3621ae["getAttribLocation"](_0x48d630["programs"][_0x57707e], _0x43dbce(_0x268f9b));
    }
    function _0x3568f2(_0x5a227a, _0x158e68, _0x1c6ec0, _0x46f11c) {
      if (!_0x46f11c) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x3621ae["getBufferSubData"](_0x5a227a, _0x158e68, _0x498282, _0x46f11c, _0x1c6ec0);
    }
    function _0x441991() {
      var _0x3713f1 = _0x3621ae["getError"]() || _0x48d630["lastError"];
      return _0x48d630["lastError"] = 0, _0x3713f1;
    }
    function _0x5da177(_0x299b75, _0x5e6724, _0x35845b, _0x1886e6) {
      var _0x5319cc = _0x3621ae["getFramebufferAttachmentParameter"](_0x299b75, _0x5e6724, _0x35845b);
      (_0x5319cc instanceof WebGLRenderbuffer || _0x5319cc instanceof WebGLTexture) && (_0x5319cc = _0x5319cc["name"] | 0), _0x1c0c62[_0x1886e6 >> 2] = _0x5319cc;
    }
    function _0xee9f09(_0x27070b, _0x5cf64a) {
      _0x2d383d[_0x27070b >> 2] = _0x5cf64a, _0x2d383d[_0x27070b + 4 >> 2] = (_0x5cf64a - _0x2d383d[_0x27070b >> 2]) / 4294967296;
    }
    function _0x293494(_0xffdc49, _0x25b4c2, _0x4dd112, _0x1133b2) {
      if (!_0x4dd112) {
        _0x48d630["recordError"](1281);
        return;
      }
      var _0x4c9cd6 = _0x3621ae["getIndexedParameter"](_0xffdc49, _0x25b4c2), _0xd15f44;
      switch (typeof _0x4c9cd6) {
        case "boolean":
          _0xd15f44 = _0x4c9cd6 ? 1 : 0;
          break;
        case "number":
          _0xd15f44 = _0x4c9cd6;
          break;
        case "object":
          if (_0x4c9cd6 === null) switch (_0xffdc49) {
            case 35983:
            case 35368:
              _0xd15f44 = 0;
              break;
            default:
              {
                _0x48d630["recordError"](1280);
                return;
              }
          } else {
            if (_0x4c9cd6 instanceof WebGLBuffer) _0xd15f44 = _0x4c9cd6["name"] | 0; else {
              _0x48d630["recordError"](1280);
              return;
            }
          }
          break;
        default:
          _0x48d630["recordError"](1280);
          return;
      }
      switch (_0x1133b2) {
        case 1:
          _0xee9f09(_0x4dd112, _0xd15f44);
          break;
        case 0:
          _0x1c0c62[_0x4dd112 >> 2] = _0xd15f44;
          break;
        case 2:
          _0x619eff[_0x4dd112 >> 2] = _0xd15f44;
          break;
        case 4:
          _0x33f801[_0x4dd112 >> 0] = _0xd15f44 ? 1 : 0;
          break;
        default:
          throw "internal emscriptenWebGLGetIndexed() error, bad type: " + _0x1133b2;
      }
    }
    function _0xb2c932(_0x1eeb63, _0x5e70a1, _0x523d24) {
      _0x293494(_0x1eeb63, _0x5e70a1, _0x523d24, 0);
    }
    function _0x57aa33(_0x21fbb9, _0x2fa14b, _0x34cbb0) {
      if (!_0x2fa14b) {
        _0x48d630["recordError"](1281);
        return;
      }
      var _0x4d378b = undefined;
      switch (_0x21fbb9) {
        case 36346:
          _0x4d378b = 1;
          break;
        case 36344:
          _0x34cbb0 != 0 && _0x34cbb0 != 1 && _0x48d630["recordError"](1280);
          return;
        case 34814:
        case 36345:
          _0x4d378b = 0;
          break;
        case 34466:
          var _0x3df486 = _0x3621ae["getParameter"](34467);
          _0x4d378b = _0x3df486 ? _0x3df486["length"] : 0;
          break;
        case 33390:
          _0x4d378b = 1048576;
          break;
        case 33309:
          if (_0x48d630["currentContext"]["version"] < 2) {
            _0x48d630["recordError"](1282);
            return;
          }
          var _0x160df3 = _0x3621ae["getSupportedExtensions"]() || [];
          _0x4d378b = 2 * _0x160df3["length"];
          break;
        case 33307:
        case 33308:
          if (_0x48d630["currentContext"]["version"] < 2) {
            _0x48d630["recordError"](1280);
            return;
          }
          _0x4d378b = _0x21fbb9 == 33307 ? 3 : 0;
          break;
      }
      if (_0x4d378b === undefined) {
        var _0x5827f7 = _0x3621ae["getParameter"](_0x21fbb9);
        switch (typeof _0x5827f7) {
          case "number":
            _0x4d378b = _0x5827f7;
            break;
          case "boolean":
            _0x4d378b = _0x5827f7 ? 1 : 0;
            break;
          case "string":
            _0x48d630["recordError"](1280);
            return;
          case "object":
            if (_0x5827f7 === null) switch (_0x21fbb9) {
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
                  _0x4d378b = 0;
                  break;
                }
              default:
                {
                  _0x48d630["recordError"](1280);
                  return;
                }
            } else {
              if (_0x5827f7 instanceof Float32Array || _0x5827f7 instanceof Uint32Array || _0x5827f7 instanceof Int32Array || _0x5827f7 instanceof Array) {
                for (var _0x423bf2 = 0; _0x423bf2 < _0x5827f7["length"]; ++_0x423bf2) {
                  switch (_0x34cbb0) {
                    case 0:
                      _0x1c0c62[_0x2fa14b + _0x423bf2 * 4 >> 2] = _0x5827f7[_0x423bf2];
                      break;
                    case 2:
                      _0x619eff[_0x2fa14b + _0x423bf2 * 4 >> 2] = _0x5827f7[_0x423bf2];
                      break;
                    case 4:
                      _0x33f801[_0x2fa14b + _0x423bf2 >> 0] = _0x5827f7[_0x423bf2] ? 1 : 0;
                      break;
                  }
                }
                return;
              } else try {
                _0x4d378b = _0x5827f7["name"] | 0;
              } catch (_0xe03fee) {
                _0x48d630["recordError"](1280), _0x5c6428("GL_INVALID_ENUM in glGet" + _0x34cbb0 + "v: Unknown object returned from WebGL getParameter(" + _0x21fbb9 + ")! (error: " + _0xe03fee + ")");
                return;
              }
            }
            break;
          default:
            _0x48d630["recordError"](1280), _0x5c6428("GL_INVALID_ENUM in glGet" + _0x34cbb0 + "v: Native code calling glGet" + _0x34cbb0 + "v(" + _0x21fbb9 + ") and it returns " + _0x5827f7 + " of type " + typeof _0x5827f7 + "!");
            return;
        }
      }
      switch (_0x34cbb0) {
        case 1:
          _0xee9f09(_0x2fa14b, _0x4d378b);
          break;
        case 0:
          _0x1c0c62[_0x2fa14b >> 2] = _0x4d378b;
          break;
        case 2:
          _0x619eff[_0x2fa14b >> 2] = _0x4d378b;
          break;
        case 4:
          _0x33f801[_0x2fa14b >> 0] = _0x4d378b ? 1 : 0;
          break;
      }
    }
    function _0x558c37(_0x17018f, _0x4801dd) {
      _0x57aa33(_0x17018f, _0x4801dd, 0);
    }
    function _0x4caf01(_0x1f9d8d, _0x55c1fa, _0x5a0af2, _0x502bbf, _0x552b33) {
      if (_0x502bbf < 0) {
        _0x48d630["recordError"](1281);
        return;
      }
      if (!_0x552b33) {
        _0x48d630["recordError"](1281);
        return;
      }
      var _0x2dd864 = _0x3621ae["getInternalformatParameter"](_0x1f9d8d, _0x55c1fa, _0x5a0af2);
      if (_0x2dd864 === null) return;
      for (var _0x32008c = 0; _0x32008c < _0x2dd864["length"] && _0x32008c < _0x502bbf; ++_0x32008c) {
        _0x1c0c62[_0x552b33 + _0x32008c * 4 >> 2] = _0x2dd864[_0x32008c];
      }
    }
    function _0x3dcaee(_0x358e9f, _0x1b11ef, _0x50f289, _0x15f50e, _0x3b344) {
      _0x48d630["recordError"](1282);
    }
    function _0x4bfc14(_0x57a9e6, _0x4efea6, _0x378f50, _0x65789a) {
      var _0x3e15cf = _0x3621ae["getProgramInfoLog"](_0x48d630["programs"][_0x57a9e6]);
      if (_0x3e15cf === null) _0x3e15cf = "(unknown error)";
      var _0x578933 = _0x4efea6 > 0 && _0x65789a ? _0x3f68d1(_0x3e15cf, _0x65789a, _0x4efea6) : 0;
      if (_0x378f50) _0x1c0c62[_0x378f50 >> 2] = _0x578933;
    }
    function _0x27c38a(_0x58bcaa, _0xd2a200, _0x1a50d9) {
      if (!_0x1a50d9) {
        _0x48d630["recordError"](1281);
        return;
      }
      if (_0x58bcaa >= _0x48d630["counter"]) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x58bcaa = _0x48d630["programs"][_0x58bcaa];
      if (_0xd2a200 == 35716) {
        var _0x3b76ce = _0x3621ae["getProgramInfoLog"](_0x58bcaa);
        if (_0x3b76ce === null) _0x3b76ce = "(unknown error)";
        _0x1c0c62[_0x1a50d9 >> 2] = _0x3b76ce["length"] + 1;
      } else {
        if (_0xd2a200 == 35719) {
          if (!_0x58bcaa["maxUniformLength"]) for (var _0x529325 = 0; _0x529325 < _0x3621ae["getProgramParameter"](_0x58bcaa, 35718); ++_0x529325) {
            _0x58bcaa["maxUniformLength"] = Math["max"](_0x58bcaa["maxUniformLength"], _0x3621ae["getActiveUniform"](_0x58bcaa, _0x529325)["name"]["length"] + 1);
          }
          _0x1c0c62[_0x1a50d9 >> 2] = _0x58bcaa["maxUniformLength"];
        } else {
          if (_0xd2a200 == 35722) {
            if (!_0x58bcaa["maxAttributeLength"]) for (var _0x529325 = 0; _0x529325 < _0x3621ae["getProgramParameter"](_0x58bcaa, 35721); ++_0x529325) {
              _0x58bcaa["maxAttributeLength"] = Math["max"](_0x58bcaa["maxAttributeLength"], _0x3621ae["getActiveAttrib"](_0x58bcaa, _0x529325)["name"]["length"] + 1);
            }
            _0x1c0c62[_0x1a50d9 >> 2] = _0x58bcaa["maxAttributeLength"];
          } else {
            if (_0xd2a200 == 35381) {
              if (!_0x58bcaa["maxUniformBlockNameLength"]) for (var _0x529325 = 0; _0x529325 < _0x3621ae["getProgramParameter"](_0x58bcaa, 35382); ++_0x529325) {
                _0x58bcaa["maxUniformBlockNameLength"] = Math["max"](_0x58bcaa["maxUniformBlockNameLength"], _0x3621ae["getActiveUniformBlockName"](_0x58bcaa, _0x529325)["length"] + 1);
              }
              _0x1c0c62[_0x1a50d9 >> 2] = _0x58bcaa["maxUniformBlockNameLength"];
            } else _0x1c0c62[_0x1a50d9 >> 2] = _0x3621ae["getProgramParameter"](_0x58bcaa, _0xd2a200);
          }
        }
      }
    }
    function _0x51c71c(_0x16c07d, _0x4c479d, _0x4e7a00) {
      if (!_0x4e7a00) {
        _0x48d630["recordError"](1281);
        return;
      }
      var _0x33f573 = _0x48d630["queries"][_0x16c07d], _0x1c6528 = _0x3621ae["getQueryParameter"](_0x33f573, _0x4c479d), _0x3a29b2;
      typeof _0x1c6528 == "boolean" ? _0x3a29b2 = _0x1c6528 ? 1 : 0 : _0x3a29b2 = _0x1c6528, _0x1c0c62[_0x4e7a00 >> 2] = _0x3a29b2;
    }
    function _0x41869b(_0x1c2920, _0x133f64, _0x5f1d40) {
      if (!_0x5f1d40) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x1c0c62[_0x5f1d40 >> 2] = _0x3621ae["getQuery"](_0x1c2920, _0x133f64);
    }
    function _0x21496f(_0x58eaae, _0x38b501, _0x38f461) {
      if (!_0x38f461) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x1c0c62[_0x38f461 >> 2] = _0x3621ae["getRenderbufferParameter"](_0x58eaae, _0x38b501);
    }
    function _0x2b4f91(_0x14b4a2, _0x58bdba, _0xbfd397, _0x4c24a1) {
      var _0x1b1011 = _0x3621ae["getShaderInfoLog"](_0x48d630["shaders"][_0x14b4a2]);
      if (_0x1b1011 === null) _0x1b1011 = "(unknown error)";
      var _0x1e1bfe = _0x58bdba > 0 && _0x4c24a1 ? _0x3f68d1(_0x1b1011, _0x4c24a1, _0x58bdba) : 0;
      if (_0xbfd397) _0x1c0c62[_0xbfd397 >> 2] = _0x1e1bfe;
    }
    function _0x2a1c7c(_0x1fc7ae, _0x459bdf, _0xaff948, _0x21ae05) {
      var _0x29c452 = _0x3621ae["getShaderPrecisionFormat"](_0x1fc7ae, _0x459bdf);
      _0x1c0c62[_0xaff948 >> 2] = _0x29c452["rangeMin"], _0x1c0c62[_0xaff948 + 4 >> 2] = _0x29c452["rangeMax"], _0x1c0c62[_0x21ae05 >> 2] = _0x29c452["precision"];
    }
    function _0x1ee5d8(_0x2868e4, _0x5a1eaf, _0x3d7ca3, _0x5be716) {
      var _0x429787 = _0x3621ae["getShaderSource"](_0x48d630["shaders"][_0x2868e4]);
      if (!_0x429787) return;
      var _0x585d0d = _0x5a1eaf > 0 && _0x5be716 ? _0x3f68d1(_0x429787, _0x5be716, _0x5a1eaf) : 0;
      if (_0x3d7ca3) _0x1c0c62[_0x3d7ca3 >> 2] = _0x585d0d;
    }
    function _0x40cfdf(_0xac262f, _0x5d57f1, _0x3804af) {
      if (!_0x3804af) {
        _0x48d630["recordError"](1281);
        return;
      }
      if (_0x5d57f1 == 35716) {
        var _0x3f1a9e = _0x3621ae["getShaderInfoLog"](_0x48d630["shaders"][_0xac262f]);
        if (_0x3f1a9e === null) _0x3f1a9e = "(unknown error)";
        var _0x2bc648 = _0x3f1a9e ? _0x3f1a9e["length"] + 1 : 0;
        _0x1c0c62[_0x3804af >> 2] = _0x2bc648;
      } else {
        if (_0x5d57f1 == 35720) {
          var _0x44aa0a = _0x3621ae["getShaderSource"](_0x48d630["shaders"][_0xac262f]), _0x319b52 = _0x44aa0a ? _0x44aa0a["length"] + 1 : 0;
          _0x1c0c62[_0x3804af >> 2] = _0x319b52;
        } else _0x1c0c62[_0x3804af >> 2] = _0x3621ae["getShaderParameter"](_0x48d630["shaders"][_0xac262f], _0x5d57f1);
      }
    }
    function _0x4c3f25(_0x9dc550) {
      var _0x455a83 = _0x48d630["stringCache"][_0x9dc550];
      if (!_0x455a83) {
        switch (_0x9dc550) {
          case 7939:
            var _0x27305a = _0x3621ae["getSupportedExtensions"]() || [];
            _0x27305a = _0x27305a["concat"](_0x27305a["map"](function (_0x262e0a) {
              return "GL_" + _0x262e0a;
            })), _0x455a83 = _0x3aee52(_0x27305a["join"](" "));
            break;
          case 7936:
          case 7937:
          case 37445:
          case 37446:
            var _0x53ea00 = _0x3621ae["getParameter"](_0x9dc550);
            !_0x53ea00 && _0x48d630["recordError"](1280);
            _0x455a83 = _0x53ea00 && _0x3aee52(_0x53ea00);
            break;
          case 7938:
            var _0x701df1 = _0x3621ae["getParameter"](7938);
            if (_0x48d630["currentContext"]["version"] >= 2) _0x701df1 = "OpenGL ES 3.0 (" + _0x701df1 + ")"; else _0x701df1 = "OpenGL ES 2.0 (" + _0x701df1 + ")";
            _0x455a83 = _0x3aee52(_0x701df1);
            break;
          case 35724:
            var _0x34f952 = _0x3621ae["getParameter"](35724), _0x3b9a53 = /^WebGL GLSL ES ([0-9]\.[0-9][0-9]?)(?:$| .*)/, _0x1e50b5 = _0x34f952["match"](_0x3b9a53);
            if (_0x1e50b5 !== null) {
              if (_0x1e50b5[1]["length"] == 3) _0x1e50b5[1] = _0x1e50b5[1] + "0";
              _0x34f952 = "OpenGL ES GLSL ES " + _0x1e50b5[1] + " (" + _0x34f952 + ")";
            }
            _0x455a83 = _0x3aee52(_0x34f952);
            break;
          default:
            _0x48d630["recordError"](1280);
        }
        _0x48d630["stringCache"][_0x9dc550] = _0x455a83;
      }
      return _0x455a83;
    }
    function _0x45c39f(_0x352a89, _0x341e71) {
      if (_0x48d630["currentContext"]["version"] < 2) return _0x48d630["recordError"](1282), 0;
      var _0x326d0e = _0x48d630["stringiCache"][_0x352a89];
      if (_0x326d0e) {
        if (_0x341e71 < 0 || _0x341e71 >= _0x326d0e["length"]) return _0x48d630["recordError"](1281), 0;
        return _0x326d0e[_0x341e71];
      }
      switch (_0x352a89) {
        case 7939:
          var _0x3b2de1 = _0x3621ae["getSupportedExtensions"]() || [];
          _0x3b2de1 = _0x3b2de1["concat"](_0x3b2de1["map"](function (_0x23d2d5) {
            return "GL_" + _0x23d2d5;
          })), _0x3b2de1 = _0x3b2de1["map"](function (_0x13181b) {
            return _0x3aee52(_0x13181b);
          }), _0x326d0e = _0x48d630["stringiCache"][_0x352a89] = _0x3b2de1;
          if (_0x341e71 < 0 || _0x341e71 >= _0x326d0e["length"]) return _0x48d630["recordError"](1281), 0;
          return _0x326d0e[_0x341e71];
        default:
          _0x48d630["recordError"](1280);
          return 0;
      }
    }
    function _0x5aec62(_0x5de537, _0x454248, _0x52ebac) {
      if (!_0x52ebac) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x1c0c62[_0x52ebac >> 2] = _0x3621ae["getTexParameter"](_0x5de537, _0x454248);
    }
    function _0x3f1615(_0x3dfbd0, _0x28b610) {
      return _0x3621ae["getUniformBlockIndex"](_0x48d630["programs"][_0x3dfbd0], _0x43dbce(_0x28b610));
    }
    function _0x286583(_0x4f9632, _0x1e4589, _0x4a6157, _0x12238e) {
      if (!_0x12238e) {
        _0x48d630["recordError"](1281);
        return;
      }
      if (_0x1e4589 > 0 && (_0x4a6157 == 0 || _0x12238e == 0)) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x4f9632 = _0x48d630["programs"][_0x4f9632];
      var _0x518523 = [];
      for (var _0x466c5b = 0; _0x466c5b < _0x1e4589; _0x466c5b++) _0x518523["push"](_0x43dbce(_0x1c0c62[_0x4a6157 + _0x466c5b * 4 >> 2]));
      var _0x5af005 = _0x3621ae["getUniformIndices"](_0x4f9632, _0x518523);
      if (!_0x5af005) return;
      var _0x74e693 = _0x5af005["length"];
      for (var _0x466c5b = 0; _0x466c5b < _0x74e693; _0x466c5b++) {
        _0x1c0c62[_0x12238e + _0x466c5b * 4 >> 2] = _0x5af005[_0x466c5b];
      }
    }
    function _0x305521(_0x5d415c) {
      return _0x5d415c["slice"](-1) == "]" && _0x5d415c["lastIndexOf"]("[");
    }
    function _0x2daeb8(_0x8d6abf) {
      var _0x4cd1e8 = _0x8d6abf["uniformLocsById"], _0x5d72bf = _0x8d6abf["uniformSizeAndIdsByName"], _0x23842a, _0xac6c15;
      if (!_0x4cd1e8) {
        _0x8d6abf["uniformLocsById"] = _0x4cd1e8 = {}, _0x8d6abf["uniformArrayNamesById"] = {};
        for (_0x23842a = 0; _0x23842a < _0x3621ae["getProgramParameter"](_0x8d6abf, 35718); ++_0x23842a) {
          var _0x15ea53 = _0x3621ae["getActiveUniform"](_0x8d6abf, _0x23842a), _0x5b483 = _0x15ea53["name"], _0x11e5d1 = _0x15ea53["size"], _0x23f3f6 = _0x305521(_0x5b483), _0x4cc1e3 = _0x23f3f6 > 0 ? _0x5b483["slice"](0, _0x23f3f6) : _0x5b483, _0x31c197 = _0x5d72bf[_0x4cc1e3] ? _0x5d72bf[_0x4cc1e3][1] : _0x8d6abf["uniformIdCounter"];
          _0x8d6abf["uniformIdCounter"] = Math["max"](_0x31c197 + _0x11e5d1, _0x8d6abf["uniformIdCounter"]), _0x5d72bf[_0x4cc1e3] = [_0x11e5d1, _0x31c197];
          for (_0xac6c15 = 0; _0xac6c15 < _0x11e5d1; ++_0xac6c15) {
            _0x4cd1e8[_0x31c197] = _0xac6c15, _0x8d6abf["uniformArrayNamesById"][_0x31c197++] = _0x4cc1e3;
          }
        }
      }
    }
    function _0x1acb1e(_0x156317, _0x38cbf0) {
      _0x38cbf0 = _0x43dbce(_0x38cbf0);
      if (_0x156317 = _0x48d630["programs"][_0x156317]) {
        _0x2daeb8(_0x156317);
        var _0x462422 = _0x156317["uniformLocsById"], _0x4f3bc9 = 0, _0x5269f8 = _0x38cbf0, _0x89f7b = _0x305521(_0x38cbf0);
        _0x89f7b > 0 && (_0x4f3bc9 = _0xc5016(_0x38cbf0["slice"](_0x89f7b + 1)) >>> 0, _0x5269f8 = _0x38cbf0["slice"](0, _0x89f7b));
        var _0x100b00 = _0x156317["uniformSizeAndIdsByName"][_0x5269f8];
        if (_0x100b00 && _0x4f3bc9 < _0x100b00[0]) {
          _0x4f3bc9 += _0x100b00[1];
          if (_0x462422[_0x4f3bc9] = _0x462422[_0x4f3bc9] || _0x3621ae["getUniformLocation"](_0x156317, _0x38cbf0)) return _0x4f3bc9;
        }
      } else _0x48d630["recordError"](1281);
      return -1;
    }
    function _0x534787(_0x3b3d65) {
      var _0x41e214 = _0x3621ae["currentProgram"];
      if (_0x41e214) {
        var _0x5f3f55 = _0x41e214["uniformLocsById"][_0x3b3d65];
        return typeof _0x5f3f55 == "number" && (_0x41e214["uniformLocsById"][_0x3b3d65] = _0x5f3f55 = _0x3621ae["getUniformLocation"](_0x41e214, _0x41e214["uniformArrayNamesById"][_0x3b3d65] + (_0x5f3f55 > 0 ? "[" + _0x5f3f55 + "]" : ""))), _0x5f3f55;
      } else _0x48d630["recordError"](1282);
    }
    function _0x55de61(_0x4a4a75, _0x19b2c8, _0x3ef292, _0xf75f58) {
      if (!_0x3ef292) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x4a4a75 = _0x48d630["programs"][_0x4a4a75], _0x2daeb8(_0x4a4a75);
      var _0x4dbf99 = _0x3621ae["getUniform"](_0x4a4a75, _0x534787(_0x19b2c8));
      if (typeof _0x4dbf99 == "number" || typeof _0x4dbf99 == "boolean") switch (_0xf75f58) {
        case 0:
          _0x1c0c62[_0x3ef292 >> 2] = _0x4dbf99;
          break;
        case 2:
          _0x619eff[_0x3ef292 >> 2] = _0x4dbf99;
          break;
      } else for (var _0x5548c8 = 0; _0x5548c8 < _0x4dbf99["length"]; _0x5548c8++) {
        switch (_0xf75f58) {
          case 0:
            _0x1c0c62[_0x3ef292 + _0x5548c8 * 4 >> 2] = _0x4dbf99[_0x5548c8];
            break;
          case 2:
            _0x619eff[_0x3ef292 + _0x5548c8 * 4 >> 2] = _0x4dbf99[_0x5548c8];
            break;
        }
      }
    }
    function _0x224db7(_0xb857ec, _0x25505a, _0x1cb07c) {
      _0x55de61(_0xb857ec, _0x25505a, _0x1cb07c, 0);
    }
    function _0x5c0522(_0x28cee2, _0x4ca39d, _0x5e1c9c, _0x4a078f) {
      if (!_0x5e1c9c) {
        _0x48d630["recordError"](1281);
        return;
      }
      _0x48d630["currentContext"]["clientBuffers"][_0x28cee2]["enabled"] && _0x5c6428("glGetVertexAttrib*v on client-side array: not supported, bad data returned");
      var _0x127a25 = _0x3621ae["getVertexAttrib"](_0x28cee2, _0x4ca39d);
      if (_0x4ca39d == 34975) _0x1c0c62[_0x5e1c9c >> 2] = _0x127a25 && _0x127a25["name"]; else {
        if (typeof _0x127a25 == "number" || typeof _0x127a25 == "boolean") switch (_0x4a078f) {
          case 0:
            _0x1c0c62[_0x5e1c9c >> 2] = _0x127a25;
            break;
          case 2:
            _0x619eff[_0x5e1c9c >> 2] = _0x127a25;
            break;
          case 5:
            _0x1c0c62[_0x5e1c9c >> 2] = Math["fround"](_0x127a25);
            break;
        } else for (var _0x4b8014 = 0; _0x4b8014 < _0x127a25["length"]; _0x4b8014++) {
          switch (_0x4a078f) {
            case 0:
              _0x1c0c62[_0x5e1c9c + _0x4b8014 * 4 >> 2] = _0x127a25[_0x4b8014];
              break;
            case 2:
              _0x619eff[_0x5e1c9c + _0x4b8014 * 4 >> 2] = _0x127a25[_0x4b8014];
              break;
            case 5:
              _0x1c0c62[_0x5e1c9c + _0x4b8014 * 4 >> 2] = Math["fround"](_0x127a25[_0x4b8014]);
              break;
          }
        }
      }
    }
    function _0x20a402(_0x218281, _0x4a7550, _0x38c38a) {
      _0x5c0522(_0x218281, _0x4a7550, _0x38c38a, 5);
    }
    function _0x59592b(_0x1becd7, _0x3c5be0, _0x4b19b7) {
      var _0x50099c = _0x2236f3[_0x3c5be0];
      for (var _0x52d9c3 = 0; _0x52d9c3 < _0x3c5be0; _0x52d9c3++) {
        _0x50099c[_0x52d9c3] = _0x1c0c62[_0x4b19b7 + _0x52d9c3 * 4 >> 2];
      }
      _0x3621ae["invalidateFramebuffer"](_0x1becd7, _0x50099c);
    }
    function _0x1e17d4(_0x38d01c) {
      return _0x3621ae["isEnabled"](_0x38d01c);
    }
    function _0x2ba9f4(_0x4c5e6f) {
      var _0x316be1 = _0x48d630["vaos"][_0x4c5e6f];
      if (!_0x316be1) return 0;
      return _0x3621ae["isVertexArray"](_0x316be1);
    }
    function _0x42e350(_0x25923e) {
      _0x25923e = _0x48d630["programs"][_0x25923e], _0x3621ae["linkProgram"](_0x25923e), _0x25923e["uniformLocsById"] = 0, _0x25923e["uniformSizeAndIdsByName"] = {}, [_0x25923e["vs"], _0x25923e["fs"]]["forEach"](function (_0x3af791) {
        Object["keys"](_0x3af791["explicitUniformLocations"])["forEach"](function (_0x4645c0) {
          var _0x2ec057 = _0x3af791["explicitUniformLocations"][_0x4645c0];
          _0x25923e["uniformSizeAndIdsByName"][_0x4645c0] = [1, _0x2ec057], _0x25923e["uniformIdCounter"] = Math["max"](_0x25923e["uniformIdCounter"], _0x2ec057 + 1);
        });
      });
      function _0x1af0b9(_0x4a341b, _0x28ec8f) {
        Object["keys"](_0x28ec8f)["forEach"](function (_0x2ee1bd) {
          _0x4a341b[_0x2ee1bd] = _0x28ec8f[_0x2ee1bd];
        });
      }
      _0x25923e["explicitUniformBindings"] = {}, _0x25923e["explicitSamplerBindings"] = {}, [_0x25923e["vs"], _0x25923e["fs"]]["forEach"](function (_0x27059e) {
        _0x1af0b9(_0x25923e["explicitUniformBindings"], _0x27059e["explicitUniformBindings"]), _0x1af0b9(_0x25923e["explicitSamplerBindings"], _0x27059e["explicitSamplerBindings"]);
      }), _0x25923e["explicitProgramBindingsApplied"] = 0;
    }
    function _0x3a880d(_0x2237e1, _0x1a115a, _0x1a6055, _0x150da9) {
      if (_0x150da9 != 26 && _0x150da9 != 10) return _0x5c6428("glMapBufferRange is only supported when access is MAP_WRITE|INVALIDATE_BUFFER"), 0;
      if (!_0x370458(_0x2237e1)) return _0x48d630["recordError"](1280), _0x5c6428("GL_INVALID_ENUM in glMapBufferRange"), 0;
      var _0x1013fa = _0x129e40(_0x1a6055);
      if (!_0x1013fa) return 0;
      return _0x48d630["mappedBuffers"][_0x2ba6f6(_0x2237e1)] = {offset: _0x1a115a, length: _0x1a6055, mem: _0x1013fa, access: _0x150da9}, _0x1013fa;
    }
    function _0x3300a3(_0x27c206, _0x2bf2a3) {
      _0x27c206 == 3317 && (_0x48d630["unpackAlignment"] = _0x2bf2a3), _0x3621ae["pixelStorei"](_0x27c206, _0x2bf2a3);
    }
    function _0x467139(_0x2b9148, _0x50eb4c) {
      _0x3621ae["polygonOffset"](_0x2b9148, _0x50eb4c);
    }
    function _0x5daa88(_0x30bc31, _0x2da417, _0x4e22ec, _0x4425a2) {
      _0x48d630["recordError"](1280);
    }
    function _0x364739(_0xf25901, _0x53eb63, _0x1677b2) {
      _0x48d630["recordError"](1280);
    }
    function _0xb2e4dc(_0x136e84) {
      _0x3621ae["readBuffer"](_0x136e84);
    }
    function _0x30db92(_0x370289, _0x2d1245, _0x1fa713, _0x3522ce) {
      function _0x41abb6(_0x4392c6, _0x277222) {
        return _0x4392c6 + _0x277222 - 1 & -_0x277222;
      }
      var _0x167104 = _0x370289 * _0x1fa713, _0x118953 = _0x41abb6(_0x167104, _0x3522ce);
      return _0x2d1245 * _0x118953;
    }
    function _0xedb05(_0x38b7dd) {
      var _0x1f05d9 = {5: 3, 6: 4, 8: 2, 29502: 3, 29504: 4, 26917: 2, 26918: 2, 29846: 3, 29847: 4};
      return _0x1f05d9[_0x38b7dd - 6402] || 1;
    }
    function _0x1e9dd0(_0x585fb0) {
      _0x585fb0 -= 5120;
      if (_0x585fb0 == 0) return _0x33f801;
      if (_0x585fb0 == 1) return _0x498282;
      if (_0x585fb0 == 2) return _0x5ca6ca;
      if (_0x585fb0 == 4) return _0x1c0c62;
      if (_0x585fb0 == 6) return _0x619eff;
      if (_0x585fb0 == 5 || _0x585fb0 == 28922 || _0x585fb0 == 28520 || _0x585fb0 == 30779 || _0x585fb0 == 30782) return _0x2d383d;
      return _0x2d02dd;
    }
    function _0x321407(_0x418467) {
      return 31 - Math["clz32"](_0x418467["BYTES_PER_ELEMENT"]);
    }
    function _0x225b9e(_0x13e028, _0x298560, _0x237249, _0x1986d4, _0x3d2ae4, _0x118bdf) {
      var _0x1c5179 = _0x1e9dd0(_0x13e028), _0x9dca9 = _0x321407(_0x1c5179), _0x5f1a8c = 1 << _0x9dca9, _0x4f3dc2 = _0xedb05(_0x298560) * _0x5f1a8c, _0xfc130d = _0x30db92(_0x237249, _0x1986d4, _0x4f3dc2, _0x48d630["unpackAlignment"]);
      return _0x1c5179["subarray"](_0x3d2ae4 >> _0x9dca9, _0x3d2ae4 + _0xfc130d >> _0x9dca9);
    }
    function _0x5e39ee(_0x40e796, _0x35538a, _0x4a6228, _0x53b5b8, _0x323d77, _0x4a9b6a, _0x157cb1) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        if (_0x3621ae["currentPixelPackBufferBinding"]) _0x3621ae["readPixels"](_0x40e796, _0x35538a, _0x4a6228, _0x53b5b8, _0x323d77, _0x4a9b6a, _0x157cb1); else {
          var _0x3ac99f = _0x1e9dd0(_0x4a9b6a);
          _0x3621ae["readPixels"](_0x40e796, _0x35538a, _0x4a6228, _0x53b5b8, _0x323d77, _0x4a9b6a, _0x3ac99f, _0x157cb1 >> _0x321407(_0x3ac99f));
        }
        return;
      }
      var _0x309ba2 = _0x225b9e(_0x4a9b6a, _0x323d77, _0x4a6228, _0x53b5b8, _0x157cb1, _0x323d77);
      if (!_0x309ba2) {
        _0x48d630["recordError"](1280);
        return;
      }
      _0x3621ae["readPixels"](_0x40e796, _0x35538a, _0x4a6228, _0x53b5b8, _0x323d77, _0x4a9b6a, _0x309ba2);
    }
    function _0x3f5a76(_0x15f721, _0x74828f, _0x2a5714, _0x3f9e77) {
      _0x3621ae["renderbufferStorage"](_0x15f721, _0x74828f, _0x2a5714, _0x3f9e77);
    }
    function _0x1b7c22(_0x1a6f08, _0x58365b, _0x4625df, _0x3ddec6, _0x46c679) {
      _0x3621ae["renderbufferStorageMultisample"](_0x1a6f08, _0x58365b, _0x4625df, _0x3ddec6, _0x46c679);
    }
    function _0x14801e(_0x4c70e5, _0xd1059f, _0x3ca3fd) {
      _0x3621ae["samplerParameteri"](_0x48d630["samplers"][_0x4c70e5], _0xd1059f, _0x3ca3fd);
    }
    function _0x11471d(_0x2b8349, _0x40bd91, _0xdcc025, _0xe62496) {
      _0x3621ae["scissor"](_0x2b8349, _0x40bd91, _0xdcc025, _0xe62496);
    }
    function _0x8e37e8(_0x4a5c34, _0x497926, _0x285ac3 = "(", _0x584985 = ")") {
      for (var _0x4bf0a6 = 0; _0x497926 < _0x4a5c34["length"]; ++_0x497926) {
        if (_0x4a5c34[_0x497926] == _0x285ac3) ++_0x4bf0a6;
        if (_0x4a5c34[_0x497926] == _0x584985 && --_0x4bf0a6 == 0) return _0x497926;
      }
    }
    function _0x153a34(_0x102280, _0x2804e2 = {}) {
      var _0xca4bd7 = 0, _0x1837dd = _0x102280["length"], _0x3af57e = "", _0x2ce8c4 = [1];
      _0x2804e2["defined"] = _0x352fbd => {
        return _0x2804e2[_0x352fbd[0]] ? 1 : 0;
      };
      function _0x23732e(_0x48d850, _0x1a4c82) {
        return !(_0x48d850["charCodeAt"](_0x1a4c82) > 32);
      }
      function _0x1c54db(_0x33fa1d, _0x344002) {
        while (!_0x23732e(_0x33fa1d, _0x344002)) ++_0x344002;
        return _0x344002;
      }
      function _0x3c26a1(_0x11769a, _0x631b76) {
        var _0x2e9959 = _0x11769a["charCodeAt"](_0x631b76);
        if (_0x2e9959 > 32) {
          if (_0x2e9959 < 48) return 1;
          if (_0x2e9959 < 58) return 2;
          if (_0x2e9959 < 65) return 1;
          if (_0x2e9959 < 91 || _0x2e9959 == 95) return 3;
          if (_0x2e9959 < 97) return 1;
          if (_0x2e9959 < 123) return 3;
          return 1;
        }
        return _0x2e9959 < 33 ? 0 : 4;
      }
      function _0xc3332c(_0x477256, _0x439c0c) {
        var _0x4fe7c5 = [], _0x4dfb48 = _0x477256["length"];
        for (var _0x54683e = 0; _0x54683e <= _0x4dfb48; ++_0x54683e) {
          var _0x2e810d = _0x3c26a1(_0x477256, _0x54683e);
          if (_0x2e810d == 2 || _0x2e810d == 3) for (var _0x10c5e4 = _0x54683e + 1; _0x10c5e4 <= _0x4dfb48; ++_0x10c5e4) {
            var _0x3073b3 = _0x3c26a1(_0x477256, _0x10c5e4);
            if (_0x3073b3 != _0x2e810d && (_0x3073b3 != 2 || _0x2e810d != 3)) {
              _0x4fe7c5["push"](_0x477256["substring"](_0x54683e, _0x10c5e4)), _0x54683e = _0x10c5e4 - 1;
              break;
            }
          } else {
            if (_0x2e810d == 1) {
              var _0x28233e = _0x477256["substr"](_0x54683e, 2);
              ["<=", ">=", "==", "!=", "&&", "||"]["includes"](_0x28233e) ? (_0x4fe7c5["push"](_0x28233e), ++_0x54683e) : _0x4fe7c5["push"](_0x477256[_0x54683e]);
            }
          }
        }
        return _0x4fe7c5;
      }
      function _0x463384(_0x439d55, _0x442598, _0x37da3a) {
        if (_0x37da3a === undefined) _0x37da3a = _0x439d55["length"];
        var _0xe7931 = _0x439d55["length"], _0x48b6ed = "";
        for (var _0x57ed42 = _0x442598; _0x57ed42 < _0x37da3a; ++_0x57ed42) {
          var _0x531b03 = _0x3c26a1(_0x439d55, _0x57ed42);
          if (_0x531b03 == 3) for (var _0x5a8e34 = _0x57ed42 + 1; _0x5a8e34 <= _0x37da3a; ++_0x5a8e34) {
            var _0x3d7d39 = _0x3c26a1(_0x439d55, _0x5a8e34);
            if (_0x3d7d39 != 2 && _0x3d7d39 != 3) {
              var _0x20c33e = _0x439d55["substring"](_0x57ed42, _0x5a8e34), _0x5484a3 = _0x2804e2[_0x20c33e];
              if (_0x5484a3) {
                var _0x1ca951 = _0x439d55["substring"](_0x442598, _0x57ed42);
                if (_0x5484a3["length"] && _0x439d55[_0x5a8e34] == "(") {
                  var _0x3c001a = _0x8e37e8(_0x439d55, _0x5a8e34);
                  _0x1ca951 += _0x5484a3(_0x439d55["substring"](_0x5a8e34 + 1, _0x3c001a)["split"](",")) + _0x439d55["substring"](_0x3c001a + 1, _0x37da3a);
                } else _0x1ca951 += _0x5484a3() + _0x439d55["substring"](_0x5a8e34, _0x37da3a);
                return _0x463384(_0x1ca951, 0);
              } else {
                _0x48b6ed += _0x20c33e, _0x57ed42 = _0x5a8e34 - 1;
                break;
              }
            }
          } else _0x48b6ed += _0x439d55[_0x57ed42];
        }
        return _0x48b6ed;
      }
      function _0x4dd457(_0xd5a008) {
        while (_0xd5a008["length"] > 1 || typeof _0xd5a008[0] != "function") {
          _0xd5a008 = function (_0x4af83f) {
            var _0x3c1fc5, _0xf5e247, _0x3aa132, _0x1abfee = -2;
            for (_0xf5e247 = 0; _0xf5e247 < _0x4af83f["length"]; ++_0xf5e247) {
              (_0x3aa132 = ["*", "/", "+", "-", "!", "<", "<=", ">", ">=", "==", "!=", "&&", "||", "("]["indexOf"](_0x4af83f[_0xf5e247])) > _0x1abfee && (_0x3c1fc5 = _0xf5e247, _0x1abfee = _0x3aa132);
            }
            if (_0x1abfee == 13) {
              var _0xf5e247 = _0x8e37e8(_0x4af83f, _0x3c1fc5);
              if (_0xf5e247) return _0x4af83f["splice"](_0x3c1fc5, _0xf5e247 + 1 - _0x3c1fc5, _0x4dd457(_0x4af83f["slice"](_0x3c1fc5 + 1, _0xf5e247))), _0x4af83f;
            }
            if (_0x1abfee == 4) {
              _0x3c1fc5 = _0x4af83f["lastIndexOf"]("!");
              var _0x202c8c = _0x4dd457(_0x4af83f["slice"](_0x3c1fc5 + 1, _0x3c1fc5 + 2));
              return _0x4af83f["splice"](_0x3c1fc5, 2, function () {
                return !_0x202c8c();
              }), _0x4af83f;
            }
            if (_0x1abfee >= 0) {
              var _0x59933c = _0x4dd457(_0x4af83f["slice"](0, _0x3c1fc5)), _0xb64f4f = _0x4dd457(_0x4af83f["slice"](_0x3c1fc5 + 1));
              switch (_0x4af83f[_0x3c1fc5]) {
                case "&&":
                  return [function () {
                    return _0x59933c() && _0xb64f4f();
                  }];
                case "||":
                  return [function () {
                    return _0x59933c() || _0xb64f4f();
                  }];
                case "==":
                  return [function () {
                    return _0x59933c() == _0xb64f4f();
                  }];
                case "!=":
                  return [function () {
                    return _0x59933c() != _0xb64f4f();
                  }];
                case "<":
                  return [function () {
                    return _0x59933c() < _0xb64f4f();
                  }];
                case "<=":
                  return [function () {
                    return _0x59933c() <= _0xb64f4f();
                  }];
                case ">":
                  return [function () {
                    return _0x59933c() > _0xb64f4f();
                  }];
                case ">=":
                  return [function () {
                    return _0x59933c() >= _0xb64f4f();
                  }];
                case "+":
                  return [function () {
                    return _0x59933c() + _0xb64f4f();
                  }];
                case "-":
                  return [function () {
                    return _0x59933c() - _0xb64f4f();
                  }];
                case "*":
                  return [function () {
                    return _0x59933c() * _0xb64f4f();
                  }];
                case "/":
                  return [function () {
                    return Math["floor"](_0x59933c() / _0xb64f4f());
                  }];
              }
            }
            var _0x289528 = _0xc5016(_0x4af83f[_0x3c1fc5]);
            return [function () {
              return _0x289528;
            }];
          }(_0xd5a008);
        }
        return _0xd5a008[0];
      }
      for (; _0xca4bd7 < _0x1837dd; ++_0xca4bd7) {
        var _0x48a0f6 = _0xca4bd7;
        _0xca4bd7 = _0x102280["indexOf"]("\n", _0xca4bd7);
        if (_0xca4bd7 < 0) _0xca4bd7 = _0x1837dd;
        for (var _0xb0bca8 = _0x48a0f6; _0xb0bca8 < _0xca4bd7 && _0x23732e(_0x102280, _0xb0bca8); ++_0xb0bca8) ;
        var _0x41bea = _0x2ce8c4[_0x2ce8c4["length"] - 1];
        if (_0x102280[_0xb0bca8] != "#") {
          _0x41bea && (_0x3af57e += _0x463384(_0x102280, _0x48a0f6, _0xca4bd7) + "\n");
          continue;
        }
        var _0x38a702 = _0x1c54db(_0x102280, _0xb0bca8), _0x18d5d7 = _0x102280["substring"](_0xb0bca8 + 1, _0x38a702), _0x136f65 = _0x102280["substring"](_0x38a702, _0xca4bd7)["trim"]();
        switch (_0x18d5d7) {
          case "if":
            var _0x411b6b = _0xc3332c(_0x463384(_0x136f65, 0)), _0x576769 = _0x4dd457(_0x411b6b), _0x35151a = _0x576769();
            _0x2ce8c4["push"](!!_0x35151a * _0x2ce8c4[_0x2ce8c4["length"] - 1]);
            break;
          case "ifdef":
            _0x2ce8c4["push"](!!_0x2804e2[_0x136f65] * _0x2ce8c4[_0x2ce8c4["length"] - 1]);
            break;
          case "ifndef":
            _0x2ce8c4["push"](!_0x2804e2[_0x136f65] * _0x2ce8c4[_0x2ce8c4["length"] - 1]);
            break;
          case "else":
            _0x2ce8c4[_0x2ce8c4["length"] - 1] = 1 - _0x2ce8c4[_0x2ce8c4["length"] - 1];
            break;
          case "endif":
            _0x2ce8c4["pop"]();
            break;
          case "define":
            if (_0x41bea) {
              var _0x1cfe0c = _0x136f65["indexOf"]("("), _0x4fb841 = _0x1c54db(_0x136f65, 0);
              if (_0x4fb841 < _0x1cfe0c) _0x1cfe0c = 0;
              if (_0x1cfe0c > 0) {
                var _0x363f90 = _0x136f65["indexOf"](")", _0x1cfe0c);
                let _0x2f2a84 = _0x136f65["substring"](_0x1cfe0c + 1, _0x363f90)["split"](",")["map"](_0x249020 => _0x249020["trim"]()), _0x53987e = _0xc3332c(_0x136f65["substring"](_0x363f90 + 1)["trim"]());
                _0x2804e2[_0x136f65["substring"](0, _0x1cfe0c)] = _0x26bf7d => {
                  var _0x10e60b = "";
                  return _0x53987e["forEach"](_0x5183d9 => {
                    var _0x6b77e6 = _0x2f2a84["indexOf"](_0x5183d9);
                    _0x10e60b += _0x6b77e6 >= 0 ? _0x26bf7d[_0x6b77e6] : _0x5183d9;
                  }), _0x10e60b;
                };
              } else {
                let _0x49c40f = _0x463384(_0x136f65["substring"](_0x4fb841 + 1)["trim"](), 0);
                _0x2804e2[_0x136f65["substring"](0, _0x4fb841)] = () => _0x49c40f;
              }
            }
            break;
          case "undef":
            if (_0x41bea) delete _0x2804e2[_0x136f65];
            break;
          default:
            if (_0x18d5d7 != "version" && _0x18d5d7 != "pragma" && _0x18d5d7 != "extension") {}
            _0x3af57e += _0x463384(_0x102280, _0x48a0f6, _0xca4bd7) + "\n";
        }
      }
      return _0x3af57e;
    }
    function _0x1c30fe(_0x18aa0f) {
      var _0x169f89 = 0, _0x2190a6 = "", _0x46d44f, _0xbee1fe, _0x2ed9ce = _0x18aa0f["length"];
      for (; _0x169f89 < _0x2ed9ce; ++_0x169f89) {
        _0x46d44f = _0x18aa0f[_0x169f89];
        if (_0x46d44f == "/") {
          _0xbee1fe = _0x18aa0f[_0x169f89 + 1];
          if (_0xbee1fe == "/") {
            while (_0x169f89 < _0x2ed9ce && _0x18aa0f[_0x169f89 + 1] != "\n") ++_0x169f89;
          } else {
            if (_0xbee1fe == "*") {
              while (_0x169f89 < _0x2ed9ce && (_0x18aa0f[_0x169f89 - 1] != "*" || _0x18aa0f[_0x169f89] != "/")) ++_0x169f89;
            } else _0x2190a6 += _0x46d44f;
          }
        } else _0x2190a6 += _0x46d44f;
      }
      return _0x2190a6;
    }
    function _0x35328c(_0x4dd663, _0x345e90, _0x5de5f1, _0x386b95) {
      var _0x149a84 = _0x48d630["getSource"](_0x4dd663, _0x345e90, _0x5de5f1, _0x386b95);
      _0x149a84 = _0x153a34(_0x1c30fe(_0x149a84), {GL_FRAGMENT_PRECISION_HIGH: () => 1, GL_ES: () => 1, __VERSION__: () => _0x149a84["includes"]("#version 300") ? 300 : 100});
      var _0x16d0f7 = /layout\s*\(\s*location\s*=\s*(-?\d+)\s*\)\s*(uniform\s+((lowp|mediump|highp)\s+)?\w+\s+(\w+))/g, _0x32314b = {}, _0x2bddee;
      while (_0x2bddee = _0x16d0f7["exec"](_0x149a84)) {
        _0x32314b[_0x2bddee[5]] = _0xc5016(_0x2bddee[1]);
        if (!(_0x32314b[_0x2bddee[5]] >= 0 && _0x32314b[_0x2bddee[5]] < 1048576)) {
          _0x5c6428('Specified an out of range layout(location=x) directive "' + _0x32314b[_0x2bddee[5]] + '"! (' + _0x2bddee[0] + ")"), _0x48d630["recordError"](1281);
          return;
        }
      }
      _0x149a84 = _0x149a84["replace"](_0x16d0f7, "$2"), _0x48d630["shaders"][_0x4dd663]["explicitUniformLocations"] = _0x32314b;
      var _0x30761c = /layout\s*\(.*?binding\s*=\s*(-?\d+).*?\)\s*uniform\s+(\w+)\s+(\w+)?/g, _0x47856c = {}, _0x1faac8 = {}, _0x3c9594;
      while (_0x3c9594 = _0x30761c["exec"](_0x149a84)) {
        var _0x499185 = 1;
        for (var _0x2309b0 = _0x3c9594["index"]; _0x2309b0 < _0x149a84["length"] && _0x149a84[_0x2309b0] != ";"; ++_0x2309b0) {
          if (_0x149a84[_0x2309b0] == "[") {
            _0x499185 = _0xc5016(_0x149a84["slice"](_0x2309b0 + 1));
            break;
          }
          if (_0x149a84[_0x2309b0] == "{") _0x2309b0 = _0x8e37e8(_0x149a84, _0x2309b0, "{", "}") - 1;
        }
        var _0x2b68ce = _0xc5016(_0x3c9594[1]), _0x1523ce = 34930;
        _0x3c9594[3] && _0x3c9594[2]["indexOf"]("sampler") != -1 ? _0x47856c[_0x3c9594[3]] = [_0x2b68ce, _0x499185] : (_0x1523ce = 35374, _0x1faac8[_0x3c9594[2]] = [_0x2b68ce, _0x499185]);
        var _0x224222 = _0x3621ae["getParameter"](_0x1523ce);
        if (!(_0x2b68ce >= 0 && _0x2b68ce + _0x499185 <= _0x224222)) {
          _0x5c6428('Specified an out of range layout(binding=x) directive "' + _0x2b68ce + '"! (' + _0x3c9594[0] + "). Valid range is [0, " + _0x224222 + "-1]"), _0x48d630["recordError"](1281);
          return;
        }
      }
      _0x149a84 = _0x149a84["replace"](/layout\s*\(.*?binding\s*=\s*([-\d]+).*?\)/g, ""), _0x149a84 = _0x149a84["replace"](/(layout\s*\((.*?)),\s*binding\s*=\s*([-\d]+)\)/g, "$1)"), _0x149a84 = _0x149a84["replace"](/layout\s*\(\s*binding\s*=\s*([-\d]+)\s*,(.*?)\)/g, "layout($2)"), _0x48d630["shaders"][_0x4dd663]["explicitSamplerBindings"] = _0x47856c, _0x48d630["shaders"][_0x4dd663]["explicitUniformBindings"] = _0x1faac8, _0x3621ae["shaderSource"](_0x48d630["shaders"][_0x4dd663], _0x149a84);
    }
    function _0xcd938d(_0x4a80b7, _0x2c4a7c, _0x17de5b, _0x4e0147) {
      _0x3621ae["stencilFuncSeparate"](_0x4a80b7, _0x2c4a7c, _0x17de5b, _0x4e0147);
    }
    function _0x2c4ac3(_0x30b22f) {
      _0x3621ae["stencilMask"](_0x30b22f);
    }
    function _0x3f4a82(_0x3d21c1, _0x5fcd35, _0x186c0e, _0x3dbf5f) {
      _0x3621ae["stencilOpSeparate"](_0x3d21c1, _0x5fcd35, _0x186c0e, _0x3dbf5f);
    }
    function _0x1699db(_0x500ffd, _0x1c2c17, _0x4a61c7, _0x48a2d3, _0x424931, _0x1a2f92, _0x540ba6, _0x5f3496, _0x5cb738) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        if (_0x3621ae["currentPixelUnpackBufferBinding"]) _0x3621ae["texImage2D"](_0x500ffd, _0x1c2c17, _0x4a61c7, _0x48a2d3, _0x424931, _0x1a2f92, _0x540ba6, _0x5f3496, _0x5cb738); else {
          if (_0x5cb738) {
            var _0x3536fe = _0x1e9dd0(_0x5f3496);
            _0x3621ae["texImage2D"](_0x500ffd, _0x1c2c17, _0x4a61c7, _0x48a2d3, _0x424931, _0x1a2f92, _0x540ba6, _0x5f3496, _0x3536fe, _0x5cb738 >> _0x321407(_0x3536fe));
          } else _0x3621ae["texImage2D"](_0x500ffd, _0x1c2c17, _0x4a61c7, _0x48a2d3, _0x424931, _0x1a2f92, _0x540ba6, _0x5f3496, null);
        }
        return;
      }
      _0x3621ae["texImage2D"](_0x500ffd, _0x1c2c17, _0x4a61c7, _0x48a2d3, _0x424931, _0x1a2f92, _0x540ba6, _0x5f3496, _0x5cb738 ? _0x225b9e(_0x5f3496, _0x540ba6, _0x48a2d3, _0x424931, _0x5cb738, _0x4a61c7) : null);
    }
    function _0x3f020f(_0x5d35cb, _0xaa90a8, _0x358c54, _0x22197f, _0xa2b1a8, _0x443c64, _0x2b0de8, _0x44be68, _0x2f5ab6, _0x2e4d3c) {
      if (_0x3621ae["currentPixelUnpackBufferBinding"]) _0x3621ae["texImage3D"](_0x5d35cb, _0xaa90a8, _0x358c54, _0x22197f, _0xa2b1a8, _0x443c64, _0x2b0de8, _0x44be68, _0x2f5ab6, _0x2e4d3c); else {
        if (_0x2e4d3c) {
          var _0x50f479 = _0x1e9dd0(_0x2f5ab6);
          _0x3621ae["texImage3D"](_0x5d35cb, _0xaa90a8, _0x358c54, _0x22197f, _0xa2b1a8, _0x443c64, _0x2b0de8, _0x44be68, _0x2f5ab6, _0x50f479, _0x2e4d3c >> _0x321407(_0x50f479));
        } else _0x3621ae["texImage3D"](_0x5d35cb, _0xaa90a8, _0x358c54, _0x22197f, _0xa2b1a8, _0x443c64, _0x2b0de8, _0x44be68, _0x2f5ab6, null);
      }
    }
    function _0x42ef9b(_0x36cede, _0x4ecdc0, _0x455649) {
      _0x3621ae["texParameterf"](_0x36cede, _0x4ecdc0, _0x455649);
    }
    function _0x2c4039(_0x35d3c0, _0x1c9c8a, _0x3971b4) {
      _0x3621ae["texParameteri"](_0x35d3c0, _0x1c9c8a, _0x3971b4);
    }
    function _0x3c49f2(_0x55687d, _0x38f9e6, _0x3044f1) {
      var _0x4f014a = _0x1c0c62[_0x3044f1 >> 2];
      _0x3621ae["texParameteri"](_0x55687d, _0x38f9e6, _0x4f014a);
    }
    function _0x5517d(_0x2ede3b, _0x49e4ce, _0x247f8f, _0x42540d, _0x240f42) {
      _0x3621ae["texStorage2D"](_0x2ede3b, _0x49e4ce, _0x247f8f, _0x42540d, _0x240f42);
    }
    function _0x498fe0(_0x598ad4, _0x946ae6, _0x2927a9, _0x17b298, _0x561ec9, _0xfb20e5) {
      _0x3621ae["texStorage3D"](_0x598ad4, _0x946ae6, _0x2927a9, _0x17b298, _0x561ec9, _0xfb20e5);
    }
    function _0x3fce96(_0x2792be, _0x273b1f, _0x559578, _0x800b76, _0x2f3c9b, _0x1a1165, _0x14e89b, _0x432fe6, _0x48e07b) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        if (_0x3621ae["currentPixelUnpackBufferBinding"]) _0x3621ae["texSubImage2D"](_0x2792be, _0x273b1f, _0x559578, _0x800b76, _0x2f3c9b, _0x1a1165, _0x14e89b, _0x432fe6, _0x48e07b); else {
          if (_0x48e07b) {
            var _0x374124 = _0x1e9dd0(_0x432fe6);
            _0x3621ae["texSubImage2D"](_0x2792be, _0x273b1f, _0x559578, _0x800b76, _0x2f3c9b, _0x1a1165, _0x14e89b, _0x432fe6, _0x374124, _0x48e07b >> _0x321407(_0x374124));
          } else _0x3621ae["texSubImage2D"](_0x2792be, _0x273b1f, _0x559578, _0x800b76, _0x2f3c9b, _0x1a1165, _0x14e89b, _0x432fe6, null);
        }
        return;
      }
      var _0xe4ceb0 = null;
      if (_0x48e07b) _0xe4ceb0 = _0x225b9e(_0x432fe6, _0x14e89b, _0x2f3c9b, _0x1a1165, _0x48e07b, 0);
      _0x3621ae["texSubImage2D"](_0x2792be, _0x273b1f, _0x559578, _0x800b76, _0x2f3c9b, _0x1a1165, _0x14e89b, _0x432fe6, _0xe4ceb0);
    }
    function _0x2e8d84(_0x33bbb6, _0x3d90d4, _0x471333, _0x439291, _0x49ff7b, _0x50b273, _0x40751c, _0xe3deb8, _0x333473, _0x478645, _0x4b8204) {
      if (_0x3621ae["currentPixelUnpackBufferBinding"]) _0x3621ae["texSubImage3D"](_0x33bbb6, _0x3d90d4, _0x471333, _0x439291, _0x49ff7b, _0x50b273, _0x40751c, _0xe3deb8, _0x333473, _0x478645, _0x4b8204); else {
        if (_0x4b8204) {
          var _0x63f945 = _0x1e9dd0(_0x478645);
          _0x3621ae["texSubImage3D"](_0x33bbb6, _0x3d90d4, _0x471333, _0x439291, _0x49ff7b, _0x50b273, _0x40751c, _0xe3deb8, _0x333473, _0x478645, _0x63f945, _0x4b8204 >> _0x321407(_0x63f945));
        } else _0x3621ae["texSubImage3D"](_0x33bbb6, _0x3d90d4, _0x471333, _0x439291, _0x49ff7b, _0x50b273, _0x40751c, _0xe3deb8, _0x333473, _0x478645, null);
      }
    }
    var _0x5289a3 = [];
    function _0x1aa71b(_0x312f17, _0x5c2998, _0x5e07ab) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform1fv"](_0x534787(_0x312f17), _0x619eff, _0x5e07ab >> 2, _0x5c2998);
        return;
      }
      if (_0x5c2998 <= 288) {
        var _0x450018 = _0x5289a3[_0x5c2998 - 1];
        for (var _0x52f149 = 0; _0x52f149 < _0x5c2998; ++_0x52f149) {
          _0x450018[_0x52f149] = _0x619eff[_0x5e07ab + 4 * _0x52f149 >> 2];
        }
      } else var _0x450018 = _0x619eff["subarray"](_0x5e07ab >> 2, _0x5e07ab + _0x5c2998 * 4 >> 2);
      _0x3621ae["uniform1fv"](_0x534787(_0x312f17), _0x450018);
    }
    function _0x9396d5(_0x222037, _0x3ba865) {
      _0x3621ae["uniform1i"](_0x534787(_0x222037), _0x3ba865);
    }
    var _0x33573e = [];
    function _0x23c9c2(_0x2f98e9, _0x2797f7, _0xe05c) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform1iv"](_0x534787(_0x2f98e9), _0x1c0c62, _0xe05c >> 2, _0x2797f7);
        return;
      }
      if (_0x2797f7 <= 288) {
        var _0x13191d = _0x33573e[_0x2797f7 - 1];
        for (var _0x203953 = 0; _0x203953 < _0x2797f7; ++_0x203953) {
          _0x13191d[_0x203953] = _0x1c0c62[_0xe05c + 4 * _0x203953 >> 2];
        }
      } else var _0x13191d = _0x1c0c62["subarray"](_0xe05c >> 2, _0xe05c + _0x2797f7 * 4 >> 2);
      _0x3621ae["uniform1iv"](_0x534787(_0x2f98e9), _0x13191d);
    }
    function _0x4e792c(_0xed2eb6, _0x825ca9, _0x3ebc13) {
      _0x3621ae["uniform1uiv"](_0x534787(_0xed2eb6), _0x2d383d, _0x3ebc13 >> 2, _0x825ca9);
    }
    function _0x167fbf(_0x370792, _0x345503, _0x40ee4a) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform2fv"](_0x534787(_0x370792), _0x619eff, _0x40ee4a >> 2, _0x345503 * 2);
        return;
      }
      if (_0x345503 <= 144) {
        var _0x437eb7 = _0x5289a3[2 * _0x345503 - 1];
        for (var _0x21905c = 0; _0x21905c < 2 * _0x345503; _0x21905c += 2) {
          _0x437eb7[_0x21905c] = _0x619eff[_0x40ee4a + 4 * _0x21905c >> 2], _0x437eb7[_0x21905c + 1] = _0x619eff[_0x40ee4a + (4 * _0x21905c + 4) >> 2];
        }
      } else var _0x437eb7 = _0x619eff["subarray"](_0x40ee4a >> 2, _0x40ee4a + _0x345503 * 8 >> 2);
      _0x3621ae["uniform2fv"](_0x534787(_0x370792), _0x437eb7);
    }
    function _0x261abd(_0x34fccd, _0x3e0fd1, _0x2fc5a5) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform2iv"](_0x534787(_0x34fccd), _0x1c0c62, _0x2fc5a5 >> 2, _0x3e0fd1 * 2);
        return;
      }
      if (_0x3e0fd1 <= 144) {
        var _0x560276 = _0x33573e[2 * _0x3e0fd1 - 1];
        for (var _0x85c042 = 0; _0x85c042 < 2 * _0x3e0fd1; _0x85c042 += 2) {
          _0x560276[_0x85c042] = _0x1c0c62[_0x2fc5a5 + 4 * _0x85c042 >> 2], _0x560276[_0x85c042 + 1] = _0x1c0c62[_0x2fc5a5 + (4 * _0x85c042 + 4) >> 2];
        }
      } else var _0x560276 = _0x1c0c62["subarray"](_0x2fc5a5 >> 2, _0x2fc5a5 + _0x3e0fd1 * 8 >> 2);
      _0x3621ae["uniform2iv"](_0x534787(_0x34fccd), _0x560276);
    }
    function _0x79f82b(_0x55c22, _0x2f600e, _0xb23955) {
      _0x3621ae["uniform2uiv"](_0x534787(_0x55c22), _0x2d383d, _0xb23955 >> 2, _0x2f600e * 2);
    }
    function _0x1f9faf(_0x18e07b, _0x132cce, _0x43aaa3) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform3fv"](_0x534787(_0x18e07b), _0x619eff, _0x43aaa3 >> 2, _0x132cce * 3);
        return;
      }
      if (_0x132cce <= 96) {
        var _0x57eb21 = _0x5289a3[3 * _0x132cce - 1];
        for (var _0x2364d5 = 0; _0x2364d5 < 3 * _0x132cce; _0x2364d5 += 3) {
          _0x57eb21[_0x2364d5] = _0x619eff[_0x43aaa3 + 4 * _0x2364d5 >> 2], _0x57eb21[_0x2364d5 + 1] = _0x619eff[_0x43aaa3 + (4 * _0x2364d5 + 4) >> 2], _0x57eb21[_0x2364d5 + 2] = _0x619eff[_0x43aaa3 + (4 * _0x2364d5 + 8) >> 2];
        }
      } else var _0x57eb21 = _0x619eff["subarray"](_0x43aaa3 >> 2, _0x43aaa3 + _0x132cce * 12 >> 2);
      _0x3621ae["uniform3fv"](_0x534787(_0x18e07b), _0x57eb21);
    }
    function _0x3ad270(_0x556d2, _0x1a7724, _0x43d9f3) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform3iv"](_0x534787(_0x556d2), _0x1c0c62, _0x43d9f3 >> 2, _0x1a7724 * 3);
        return;
      }
      if (_0x1a7724 <= 96) {
        var _0x3ecd90 = _0x33573e[3 * _0x1a7724 - 1];
        for (var _0x2c2853 = 0; _0x2c2853 < 3 * _0x1a7724; _0x2c2853 += 3) {
          _0x3ecd90[_0x2c2853] = _0x1c0c62[_0x43d9f3 + 4 * _0x2c2853 >> 2], _0x3ecd90[_0x2c2853 + 1] = _0x1c0c62[_0x43d9f3 + (4 * _0x2c2853 + 4) >> 2], _0x3ecd90[_0x2c2853 + 2] = _0x1c0c62[_0x43d9f3 + (4 * _0x2c2853 + 8) >> 2];
        }
      } else var _0x3ecd90 = _0x1c0c62["subarray"](_0x43d9f3 >> 2, _0x43d9f3 + _0x1a7724 * 12 >> 2);
      _0x3621ae["uniform3iv"](_0x534787(_0x556d2), _0x3ecd90);
    }
    function _0x589b0d(_0x498e54, _0x311eef, _0x5a07ff) {
      _0x3621ae["uniform3uiv"](_0x534787(_0x498e54), _0x2d383d, _0x5a07ff >> 2, _0x311eef * 3);
    }
    function _0x1ba7c7(_0x1f94df, _0x3d7902, _0xa96576) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform4fv"](_0x534787(_0x1f94df), _0x619eff, _0xa96576 >> 2, _0x3d7902 * 4);
        return;
      }
      if (_0x3d7902 <= 72) {
        var _0x402e6d = _0x5289a3[4 * _0x3d7902 - 1], _0x5d5d37 = _0x619eff;
        _0xa96576 >>= 2;
        for (var _0x202c8e = 0; _0x202c8e < 4 * _0x3d7902; _0x202c8e += 4) {
          var _0x4477b7 = _0xa96576 + _0x202c8e;
          _0x402e6d[_0x202c8e] = _0x5d5d37[_0x4477b7], _0x402e6d[_0x202c8e + 1] = _0x5d5d37[_0x4477b7 + 1], _0x402e6d[_0x202c8e + 2] = _0x5d5d37[_0x4477b7 + 2], _0x402e6d[_0x202c8e + 3] = _0x5d5d37[_0x4477b7 + 3];
        }
      } else var _0x402e6d = _0x619eff["subarray"](_0xa96576 >> 2, _0xa96576 + _0x3d7902 * 16 >> 2);
      _0x3621ae["uniform4fv"](_0x534787(_0x1f94df), _0x402e6d);
    }
    function _0x615866(_0x122e59, _0x1b4819, _0x48581e) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniform4iv"](_0x534787(_0x122e59), _0x1c0c62, _0x48581e >> 2, _0x1b4819 * 4);
        return;
      }
      if (_0x1b4819 <= 72) {
        var _0x1e3b7c = _0x33573e[4 * _0x1b4819 - 1];
        for (var _0x6de9ac = 0; _0x6de9ac < 4 * _0x1b4819; _0x6de9ac += 4) {
          _0x1e3b7c[_0x6de9ac] = _0x1c0c62[_0x48581e + 4 * _0x6de9ac >> 2], _0x1e3b7c[_0x6de9ac + 1] = _0x1c0c62[_0x48581e + (4 * _0x6de9ac + 4) >> 2], _0x1e3b7c[_0x6de9ac + 2] = _0x1c0c62[_0x48581e + (4 * _0x6de9ac + 8) >> 2], _0x1e3b7c[_0x6de9ac + 3] = _0x1c0c62[_0x48581e + (4 * _0x6de9ac + 12) >> 2];
        }
      } else var _0x1e3b7c = _0x1c0c62["subarray"](_0x48581e >> 2, _0x48581e + _0x1b4819 * 16 >> 2);
      _0x3621ae["uniform4iv"](_0x534787(_0x122e59), _0x1e3b7c);
    }
    function _0x2a7a1b(_0x4da245, _0x4c4058, _0x589483) {
      _0x3621ae["uniform4uiv"](_0x534787(_0x4da245), _0x2d383d, _0x589483 >> 2, _0x4c4058 * 4);
    }
    function _0x5a6a5d(_0x3cbb29, _0x2a518d, _0x5ef15b) {
      _0x3cbb29 = _0x48d630["programs"][_0x3cbb29], _0x3621ae["uniformBlockBinding"](_0x3cbb29, _0x2a518d, _0x5ef15b);
    }
    function _0x5968b5(_0x707e34, _0x26f40d, _0xffe0b9, _0x31f3ff) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniformMatrix3fv"](_0x534787(_0x707e34), !!_0xffe0b9, _0x619eff, _0x31f3ff >> 2, _0x26f40d * 9);
        return;
      }
      if (_0x26f40d <= 32) {
        var _0x5e7aad = _0x5289a3[9 * _0x26f40d - 1];
        for (var _0x2bcbf5 = 0; _0x2bcbf5 < 9 * _0x26f40d; _0x2bcbf5 += 9) {
          _0x5e7aad[_0x2bcbf5] = _0x619eff[_0x31f3ff + 4 * _0x2bcbf5 >> 2], _0x5e7aad[_0x2bcbf5 + 1] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 4) >> 2], _0x5e7aad[_0x2bcbf5 + 2] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 8) >> 2], _0x5e7aad[_0x2bcbf5 + 3] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 12) >> 2], _0x5e7aad[_0x2bcbf5 + 4] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 16) >> 2], _0x5e7aad[_0x2bcbf5 + 5] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 20) >> 2], _0x5e7aad[_0x2bcbf5 + 6] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 24) >> 2], _0x5e7aad[_0x2bcbf5 + 7] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 28) >> 2], _0x5e7aad[_0x2bcbf5 + 8] = _0x619eff[_0x31f3ff + (4 * _0x2bcbf5 + 32) >> 2];
        }
      } else var _0x5e7aad = _0x619eff["subarray"](_0x31f3ff >> 2, _0x31f3ff + _0x26f40d * 36 >> 2);
      _0x3621ae["uniformMatrix3fv"](_0x534787(_0x707e34), !!_0xffe0b9, _0x5e7aad);
    }
    function _0x4aedff(_0x6e393a, _0x3834e1, _0x2b4101, _0x162e72) {
      if (_0x48d630["currentContext"]["version"] >= 2) {
        _0x3621ae["uniformMatrix4fv"](_0x534787(_0x6e393a), !!_0x2b4101, _0x619eff, _0x162e72 >> 2, _0x3834e1 * 16);
        return;
      }
      if (_0x3834e1 <= 18) {
        var _0x388ebc = _0x5289a3[16 * _0x3834e1 - 1], _0x35f1e0 = _0x619eff;
        _0x162e72 >>= 2;
        for (var _0x3b438c = 0; _0x3b438c < 16 * _0x3834e1; _0x3b438c += 16) {
          var _0xcb5925 = _0x162e72 + _0x3b438c;
          _0x388ebc[_0x3b438c] = _0x35f1e0[_0xcb5925], _0x388ebc[_0x3b438c + 1] = _0x35f1e0[_0xcb5925 + 1], _0x388ebc[_0x3b438c + 2] = _0x35f1e0[_0xcb5925 + 2], _0x388ebc[_0x3b438c + 3] = _0x35f1e0[_0xcb5925 + 3], _0x388ebc[_0x3b438c + 4] = _0x35f1e0[_0xcb5925 + 4], _0x388ebc[_0x3b438c + 5] = _0x35f1e0[_0xcb5925 + 5], _0x388ebc[_0x3b438c + 6] = _0x35f1e0[_0xcb5925 + 6], _0x388ebc[_0x3b438c + 7] = _0x35f1e0[_0xcb5925 + 7], _0x388ebc[_0x3b438c + 8] = _0x35f1e0[_0xcb5925 + 8], _0x388ebc[_0x3b438c + 9] = _0x35f1e0[_0xcb5925 + 9], _0x388ebc[_0x3b438c + 10] = _0x35f1e0[_0xcb5925 + 10], _0x388ebc[_0x3b438c + 11] = _0x35f1e0[_0xcb5925 + 11], _0x388ebc[_0x3b438c + 12] = _0x35f1e0[_0xcb5925 + 12], _0x388ebc[_0x3b438c + 13] = _0x35f1e0[_0xcb5925 + 13], _0x388ebc[_0x3b438c + 14] = _0x35f1e0[_0xcb5925 + 14], _0x388ebc[_0x3b438c + 15] = _0x35f1e0[_0xcb5925 + 15];
        }
      } else var _0x388ebc = _0x619eff["subarray"](_0x162e72 >> 2, _0x162e72 + _0x3834e1 * 64 >> 2);
      _0x3621ae["uniformMatrix4fv"](_0x534787(_0x6e393a), !!_0x2b4101, _0x388ebc);
    }
    function _0x556f1b(_0x405846) {
      if (!_0x370458(_0x405846)) return _0x48d630["recordError"](1280), _0x5c6428("GL_INVALID_ENUM in glUnmapBuffer"), 0;
      var _0x18d13e = _0x2ba6f6(_0x405846), _0x580b2f = _0x48d630["mappedBuffers"][_0x18d13e];
      if (!_0x580b2f) return _0x48d630["recordError"](1282), _0x5c6428("buffer was never mapped in glUnmapBuffer"), 0;
      _0x48d630["mappedBuffers"][_0x18d13e] = null;
      if (!(_0x580b2f["access"] & 16)) _0x48d630["currentContext"]["version"] >= 2 ? _0x3621ae["bufferSubData"](_0x405846, _0x580b2f["offset"], _0x498282, _0x580b2f["mem"], _0x580b2f["length"]) : _0x3621ae["bufferSubData"](_0x405846, _0x580b2f["offset"], _0x498282["subarray"](_0x580b2f["mem"], _0x580b2f["mem"] + _0x580b2f["length"]));
      return _0xd0ad(_0x580b2f["mem"]), 1;
    }
    function _0x531a57() {
      var _0x432aa1 = _0x3621ae["currentProgram"];
      !_0x432aa1["explicitProgramBindingsApplied"] && (_0x48d630["currentContext"]["version"] >= 2 && Object["keys"](_0x432aa1["explicitUniformBindings"])["forEach"](function (_0x47fd83) {
        var _0x4c9530 = _0x432aa1["explicitUniformBindings"][_0x47fd83];
        for (var _0x337a95 = 0; _0x337a95 < _0x4c9530[1]; ++_0x337a95) {
          var _0x1fd8a2 = _0x3621ae["getUniformBlockIndex"](_0x432aa1, _0x47fd83 + (_0x4c9530[1] > 1 ? "[" + _0x337a95 + "]" : ""));
          _0x3621ae["uniformBlockBinding"](_0x432aa1, _0x1fd8a2, _0x4c9530[0] + _0x337a95);
        }
      }), Object["keys"](_0x432aa1["explicitSamplerBindings"])["forEach"](function (_0xd4139) {
        var _0x4da6e6 = _0x432aa1["explicitSamplerBindings"][_0xd4139];
        for (var _0x4fdc49 = 0; _0x4fdc49 < _0x4da6e6[1]; ++_0x4fdc49) {
          _0x3621ae["uniform1i"](_0x3621ae["getUniformLocation"](_0x432aa1, _0xd4139 + (_0x4fdc49 ? "[" + _0x4fdc49 + "]" : "")), _0x4da6e6[0] + _0x4fdc49);
        }
      }), _0x432aa1["explicitProgramBindingsApplied"] = 1);
    }
    function _0x44e524(_0x58cd05) {
      _0x58cd05 = _0x48d630["programs"][_0x58cd05], _0x3621ae["useProgram"](_0x58cd05), (_0x3621ae["currentProgram"] = _0x58cd05) && _0x531a57();
    }
    function _0x4be52b(_0x28cfe4) {
      _0x3621ae["validateProgram"](_0x48d630["programs"][_0x28cfe4]);
    }
    function _0x1e9446(_0x37fcb8, _0x4d78fd, _0x19f6d4, _0x470f9d, _0x125432) {
      _0x3621ae["vertexAttrib4f"](_0x37fcb8, _0x4d78fd, _0x19f6d4, _0x470f9d, _0x125432);
    }
    function _0xf4a132(_0x111280, _0x2040d2) {
      _0x3621ae["vertexAttrib4f"](_0x111280, _0x619eff[_0x2040d2 >> 2], _0x619eff[_0x2040d2 + 4 >> 2], _0x619eff[_0x2040d2 + 8 >> 2], _0x619eff[_0x2040d2 + 12 >> 2]);
    }
    function _0x43eb0d(_0xe3d066, _0x44786f, _0x4a6377, _0xb91abb, _0x2f929a) {
      var _0x3ec1bf = _0x48d630["currentContext"]["clientBuffers"][_0xe3d066];
      if (!_0x3621ae["currentArrayBufferBinding"]) {
        _0x3ec1bf["size"] = _0x44786f, _0x3ec1bf["type"] = _0x4a6377, _0x3ec1bf["normalized"] = ![], _0x3ec1bf["stride"] = _0xb91abb, _0x3ec1bf["ptr"] = _0x2f929a, _0x3ec1bf["clientside"] = !![], _0x3ec1bf["vertexAttribPointerAdaptor"] = function (_0x43c87f, _0x3b9371, _0x1c859f, _0x4a016b, _0x3111da, _0x51209f) {
          this["vertexAttribIPointer"](_0x43c87f, _0x3b9371, _0x1c859f, _0x3111da, _0x51209f);
        };
        return;
      }
      _0x3ec1bf["clientside"] = ![], _0x3621ae["vertexAttribIPointer"](_0xe3d066, _0x44786f, _0x4a6377, _0xb91abb, _0x2f929a);
    }
    function _0x37fd5c(_0x162616, _0x320b17, _0x5a6dd7, _0x304983, _0x54699f, _0xd62bee) {
      var _0x5c67a6 = _0x48d630["currentContext"]["clientBuffers"][_0x162616];
      if (!_0x3621ae["currentArrayBufferBinding"]) {
        _0x5c67a6["size"] = _0x320b17, _0x5c67a6["type"] = _0x5a6dd7, _0x5c67a6["normalized"] = _0x304983, _0x5c67a6["stride"] = _0x54699f, _0x5c67a6["ptr"] = _0xd62bee, _0x5c67a6["clientside"] = !![], _0x5c67a6["vertexAttribPointerAdaptor"] = function (_0x17c3e9, _0x26e835, _0x4b43f7, _0x457ffb, _0x5aa5e9, _0x320aa2) {
          this["vertexAttribPointer"](_0x17c3e9, _0x26e835, _0x4b43f7, _0x457ffb, _0x5aa5e9, _0x320aa2);
        };
        return;
      }
      _0x5c67a6["clientside"] = ![], _0x3621ae["vertexAttribPointer"](_0x162616, _0x320b17, _0x5a6dd7, !!_0x304983, _0x54699f, _0xd62bee);
    }
    function _0x38185d(_0x36a387, _0x313170, _0xa91117, _0x23974f) {
      _0x3621ae["viewport"](_0x36a387, _0x313170, _0xa91117, _0x23974f);
    }
    function _0x469f02(_0x1ab8a4) {
      return _0x1ab8a4;
    }
    function _0x5f5c69(_0x4419bd) {
      _0x5028fb(_0x4419bd);
    }
    function _0x20f144(_0x122d5d) {
      return _0x122d5d % 4 === 0 && (_0x122d5d % 100 !== 0 || _0x122d5d % 400 === 0);
    }
    function _0x35fcf8(_0x548bdc, _0x24e9c6) {
      var _0x2dc26f = 0;
      for (var _0x4e18c5 = 0; _0x4e18c5 <= _0x24e9c6; _0x2dc26f += _0x548bdc[_0x4e18c5++]) {}
      return _0x2dc26f;
    }
    var _0x403a25 = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], _0x3d6094 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function _0x3df44f(_0x39d75d, _0x2c7b90) {
      var _0x5b8c26 = new Date(_0x39d75d["getTime"]());
      while (_0x2c7b90 > 0) {
        var _0x24d0f3 = _0x20f144(_0x5b8c26["getFullYear"]()), _0x430990 = _0x5b8c26["getMonth"](), _0x29a157 = (_0x24d0f3 ? _0x403a25 : _0x3d6094)[_0x430990];
        if (_0x2c7b90 > _0x29a157 - _0x5b8c26["getDate"]()) _0x2c7b90 -= _0x29a157 - _0x5b8c26["getDate"]() + 1, _0x5b8c26["setDate"](1), _0x430990 < 11 ? _0x5b8c26["setMonth"](_0x430990 + 1) : (_0x5b8c26["setMonth"](0), _0x5b8c26["setFullYear"](_0x5b8c26["getFullYear"]() + 1)); else return _0x5b8c26["setDate"](_0x5b8c26["getDate"]() + _0x2c7b90), _0x5b8c26;
      }
      return _0x5b8c26;
    }
    function _0xad2241(_0x339ecf, _0x4d9108, _0x7f4113, _0x4d93f8) {
      var _0xf09c0e = _0x1c0c62[_0x4d93f8 + 40 >> 2], _0x2d27dc = {tm_sec: _0x1c0c62[_0x4d93f8 >> 2], tm_min: _0x1c0c62[_0x4d93f8 + 4 >> 2], tm_hour: _0x1c0c62[_0x4d93f8 + 8 >> 2], tm_mday: _0x1c0c62[_0x4d93f8 + 12 >> 2], tm_mon: _0x1c0c62[_0x4d93f8 + 16 >> 2], tm_year: _0x1c0c62[_0x4d93f8 + 20 >> 2], tm_wday: _0x1c0c62[_0x4d93f8 + 24 >> 2], tm_yday: _0x1c0c62[_0x4d93f8 + 28 >> 2], tm_isdst: _0x1c0c62[_0x4d93f8 + 32 >> 2], tm_gmtoff: _0x1c0c62[_0x4d93f8 + 36 >> 2], tm_zone: _0xf09c0e ? _0x43dbce(_0xf09c0e) : ""}, _0x372768 = _0x43dbce(_0x7f4113), _0x5b129d = {"%c": "%a %b %d %H:%M:%S %Y", "%D": "%m/%d/%y", "%F": "%Y-%m-%d", "%h": "%b", "%r": "%I:%M:%S %p", "%R": "%H:%M", "%T": "%H:%M:%S", "%x": "%m/%d/%y", "%X": "%H:%M:%S", "%Ec": "%c", "%EC": "%C", "%Ex": "%m/%d/%y", "%EX": "%H:%M:%S", "%Ey": "%y", "%EY": "%Y", "%Od": "%d", "%Oe": "%e", "%OH": "%H", "%OI": "%I", "%Om": "%m", "%OM": "%M", "%OS": "%S", "%Ou": "%u", "%OU": "%U", "%OV": "%V", "%Ow": "%w", "%OW": "%W", "%Oy": "%y"};
      for (var _0xf695e4 in _0x5b129d) {
        _0x372768 = _0x372768["replace"](new RegExp(_0xf695e4, "g"), _0x5b129d[_0xf695e4]);
      }
      var _0x59fa04 = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], _0x4eee78 = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      function _0x14e98f(_0x186933, _0x8e0aa8, _0x370dca) {
        var _0x522b72 = typeof _0x186933 == "number" ? _0x186933["toString"]() : _0x186933 || "";
        while (_0x522b72["length"] < _0x8e0aa8) {
          _0x522b72 = _0x370dca[0] + _0x522b72;
        }
        return _0x522b72;
      }
      function _0x30fc97(_0x361a7d, _0x1d4716) {
        return _0x14e98f(_0x361a7d, _0x1d4716, "0");
      }
      function _0x26ea10(_0x5d0342, _0x4af0e0) {
        function _0x375625(_0x2cdb6f) {
          return _0x2cdb6f < 0 ? -1 : _0x2cdb6f > 0 ? 1 : 0;
        }
        var _0x3b9208;
        return (_0x3b9208 = _0x375625(_0x5d0342["getFullYear"]() - _0x4af0e0["getFullYear"]())) === 0 && ((_0x3b9208 = _0x375625(_0x5d0342["getMonth"]() - _0x4af0e0["getMonth"]())) === 0 && (_0x3b9208 = _0x375625(_0x5d0342["getDate"]() - _0x4af0e0["getDate"]()))), _0x3b9208;
      }
      function _0x3a7e24(_0x520f0d) {
        switch (_0x520f0d["getDay"]()) {
          case 0:
            return new Date(_0x520f0d["getFullYear"]() - 1, 11, 29);
          case 1:
            return _0x520f0d;
          case 2:
            return new Date(_0x520f0d["getFullYear"](), 0, 3);
          case 3:
            return new Date(_0x520f0d["getFullYear"](), 0, 2);
          case 4:
            return new Date(_0x520f0d["getFullYear"](), 0, 1);
          case 5:
            return new Date(_0x520f0d["getFullYear"]() - 1, 11, 31);
          case 6:
            return new Date(_0x520f0d["getFullYear"]() - 1, 11, 30);
        }
      }
      function _0x54d5b7(_0x3e60fc) {
        var _0x32f7b4 = _0x3df44f(new Date(_0x3e60fc["tm_year"] + 1900, 0, 1), _0x3e60fc["tm_yday"]), _0x50d4d5 = new Date(_0x32f7b4["getFullYear"](), 0, 4), _0x1e473e = new Date(_0x32f7b4["getFullYear"]() + 1, 0, 4), _0x527726 = _0x3a7e24(_0x50d4d5), _0x3f4729 = _0x3a7e24(_0x1e473e);
        return _0x26ea10(_0x527726, _0x32f7b4) <= 0 ? _0x26ea10(_0x3f4729, _0x32f7b4) <= 0 ? _0x32f7b4["getFullYear"]() + 1 : _0x32f7b4["getFullYear"]() : _0x32f7b4["getFullYear"]() - 1;
      }
      var _0x5bbdb3 = {"%a": function (_0x1402b5) {
        return _0x59fa04[_0x1402b5["tm_wday"]]["substring"](0, 3);
      }, "%A": function (_0x41f6d8) {
        return _0x59fa04[_0x41f6d8["tm_wday"]];
      }, "%b": function (_0x3ded5b) {
        return _0x4eee78[_0x3ded5b["tm_mon"]]["substring"](0, 3);
      }, "%B": function (_0x4b5a5f) {
        return _0x4eee78[_0x4b5a5f["tm_mon"]];
      }, "%C": function (_0x82b08b) {
        var _0x3ade8d = _0x82b08b["tm_year"] + 1900;
        return _0x30fc97(_0x3ade8d / 100 | 0, 2);
      }, "%d": function (_0x2f468f) {
        return _0x30fc97(_0x2f468f["tm_mday"], 2);
      }, "%e": function (_0x1afc63) {
        return _0x14e98f(_0x1afc63["tm_mday"], 2, " ");
      }, "%g": function (_0x1ccc48) {
        return _0x54d5b7(_0x1ccc48)["toString"]()["substring"](2);
      }, "%G": function (_0x1315e0) {
        return _0x54d5b7(_0x1315e0);
      }, "%H": function (_0x3c4ee7) {
        return _0x30fc97(_0x3c4ee7["tm_hour"], 2);
      }, "%I": function (_0x88e11d) {
        var _0x3e5bc3 = _0x88e11d["tm_hour"];
        if (_0x3e5bc3 == 0) _0x3e5bc3 = 12; else {
          if (_0x3e5bc3 > 12) _0x3e5bc3 -= 12;
        }
        return _0x30fc97(_0x3e5bc3, 2);
      }, "%j": function (_0x43cce9) {
        return _0x30fc97(_0x43cce9["tm_mday"] + _0x35fcf8(_0x20f144(_0x43cce9["tm_year"] + 1900) ? _0x403a25 : _0x3d6094, _0x43cce9["tm_mon"] - 1), 3);
      }, "%m": function (_0x30b01b) {
        return _0x30fc97(_0x30b01b["tm_mon"] + 1, 2);
      }, "%M": function (_0x309af6) {
        return _0x30fc97(_0x309af6["tm_min"], 2);
      }, "%n": function () {
        return "\n";
      }, "%p": function (_0x2b7d8a) {
        return _0x2b7d8a["tm_hour"] >= 0 && _0x2b7d8a["tm_hour"] < 12 ? "AM" : "PM";
      }, "%S": function (_0x1d169e) {
        return _0x30fc97(_0x1d169e["tm_sec"], 2);
      }, "%t": function () {
        return "	";
      }, "%u": function (_0x13187f) {
        return _0x13187f["tm_wday"] || 7;
      }, "%U": function (_0x263377) {
        var _0x58b7bc = _0x263377["tm_yday"] + 7 - _0x263377["tm_wday"];
        return _0x30fc97(Math["floor"](_0x58b7bc / 7), 2);
      }, "%V": function (_0x45d08f) {
        var _0x24a6e1 = Math["floor"]((_0x45d08f["tm_yday"] + 7 - (_0x45d08f["tm_wday"] + 6) % 7) / 7);
        (_0x45d08f["tm_wday"] + 371 - _0x45d08f["tm_yday"] - 2) % 7 <= 2 && _0x24a6e1++;
        if (!_0x24a6e1) {
          _0x24a6e1 = 52;
          var _0x3ed6c1 = (_0x45d08f["tm_wday"] + 7 - _0x45d08f["tm_yday"] - 1) % 7;
          (_0x3ed6c1 == 4 || _0x3ed6c1 == 5 && _0x20f144(_0x45d08f["tm_year"] % 400 - 1)) && _0x24a6e1++;
        } else {
          if (_0x24a6e1 == 53) {
            var _0x2dab93 = (_0x45d08f["tm_wday"] + 371 - _0x45d08f["tm_yday"]) % 7;
            if (_0x2dab93 != 4 && (_0x2dab93 != 3 || !_0x20f144(_0x45d08f["tm_year"]))) _0x24a6e1 = 1;
          }
        }
        return _0x30fc97(_0x24a6e1, 2);
      }, "%w": function (_0x4a3f2d) {
        return _0x4a3f2d["tm_wday"];
      }, "%W": function (_0x2dd282) {
        var _0x4f1aeb = _0x2dd282["tm_yday"] + 7 - (_0x2dd282["tm_wday"] + 6) % 7;
        return _0x30fc97(Math["floor"](_0x4f1aeb / 7), 2);
      }, "%y": function (_0x59aa28) {
        return (_0x59aa28["tm_year"] + 1900)["toString"]()["substring"](2);
      }, "%Y": function (_0x3602b1) {
        return _0x3602b1["tm_year"] + 1900;
      }, "%z": function (_0x51de78) {
        var _0x236534 = _0x51de78["tm_gmtoff"], _0x270294 = _0x236534 >= 0;
        return _0x236534 = Math["abs"](_0x236534) / 60, _0x236534 = _0x236534 / 60 * 100 + _0x236534 % 60, (_0x270294 ? "+" : "-") + String("0000" + _0x236534)["slice"](-4);
      }, "%Z": function (_0x36c392) {
        return _0x36c392["tm_zone"];
      }, "%%": function () {
        return "%";
      }};
      _0x372768 = _0x372768["replace"](/%%/g, "");
      for (var _0xf695e4 in _0x5bbdb3) {
        _0x372768["includes"](_0xf695e4) && (_0x372768 = _0x372768["replace"](new RegExp(_0xf695e4, "g"), _0x5bbdb3[_0xf695e4](_0x2d27dc)));
      }
      _0x372768 = _0x372768["replace"](/\0\0/g, "%");
      var _0x240a24 = _0x26f58d(_0x372768, ![]);
      if (_0x240a24["length"] > _0x4d9108) return 0;
      return _0x9d0ecd(_0x240a24, _0x339ecf), _0x240a24["length"] - 1;
    }
    window["GM_H5_REWARD"] = window["GM_H5_REWARD"] || {requested: ![], showFn: null, showCalled: ![], adShown: ![], resolved: ![]};
    var _0x35474b = function (_0x825bd0, _0x1f305d, _0x43d6b2, _0x21b913) {
      !_0x825bd0 && (_0x825bd0 = this), this["parent"] = _0x825bd0, this["mount"] = _0x825bd0["mount"], this["mounted"] = null, this["id"] = _0x4bafa4["nextInode"]++, this["name"] = _0x1f305d, this["mode"] = _0x43d6b2, this["node_ops"] = {}, this["stream_ops"] = {}, this["rdev"] = _0x21b913;
    }, _0x23ad9d = 292 | 73, _0x2aec14 = 146;
    Object["defineProperties"](_0x35474b["prototype"], {read: {get: function () {
      return (this["mode"] & _0x23ad9d) === _0x23ad9d;
    }, set: function (_0x4b597a) {
      _0x4b597a ? this["mode"] |= _0x23ad9d : this["mode"] &= ~_0x23ad9d;
    }}, write: {get: function () {
      return (this["mode"] & _0x2aec14) === _0x2aec14;
    }, set: function (_0x2520e9) {
      _0x2520e9 ? this["mode"] |= _0x2aec14 : this["mode"] &= ~_0x2aec14;
    }}, isFolder: {get: function () {
      return _0x4bafa4["isDir"](this["mode"]);
    }}, isDevice: {get: function () {
      return _0x4bafa4["isChrdev"](this["mode"]);
    }}}), _0x4bafa4["FSNode"] = _0x35474b, _0x4bafa4["staticInit"](), _0x35a16e["FS_createPath"] = _0x4bafa4["createPath"], _0x35a16e["FS_createDataFile"] = _0x4bafa4["createDataFile"], _0x35a16e["requestFullscreen"] = function _0x48f230(_0x546540, _0x58203c) {
      _0x5640fb["requestFullscreen"](_0x546540, _0x58203c);
    }, _0x35a16e["requestAnimationFrame"] = function _0x2ae257(_0x3379db) {
      _0x5640fb["requestAnimationFrame"](_0x3379db);
    }, _0x35a16e["setCanvasSize"] = function _0x54c1b9(_0x487ad5, _0x4c2098, _0x2bda14) {
      _0x5640fb["setCanvasSize"](_0x487ad5, _0x4c2098, _0x2bda14);
    }, _0x35a16e["pauseMainLoop"] = function _0x121fbb() {
      _0x5640fb["mainLoop"]["pause"]();
    }, _0x35a16e["resumeMainLoop"] = function _0x283305() {
      _0x5640fb["mainLoop"]["resume"]();
    }, _0x35a16e["getUserMedia"] = function _0x9e9d6() {
      _0x5640fb["getUserMedia"]();
    }, _0x35a16e["createContext"] = function _0x321e93(_0x49e15a, _0x138598, _0x31a214, _0x31b883) {
      return _0x5640fb["createContext"](_0x49e15a, _0x138598, _0x31a214, _0x31b883);
    };
    var _0x3621ae;
    for (var _0x375e88 = 0; _0x375e88 < 32; ++_0x375e88) _0x2236f3["push"](new Array(_0x375e88));
    var _0xc5d3c6 = new Float32Array(288);
    for (var _0x375e88 = 0; _0x375e88 < 288; ++_0x375e88) {
      _0x5289a3[_0x375e88] = _0xc5d3c6["subarray"](0, _0x375e88 + 1);
    }
    var _0x303c6e = new Int32Array(288);
    for (var _0x375e88 = 0; _0x375e88 < 288; ++_0x375e88) {
      _0x33573e[_0x375e88] = _0x303c6e["subarray"](0, _0x375e88 + 1);
    }
    function _0x26f58d(_0x3099c3, _0x34bbb4, _0x14786a) {
      var _0x2ec8e1 = _0x14786a > 0 ? _0x14786a : _0x4ab7d9(_0x3099c3) + 1, _0x542ef2 = new Array(_0x2ec8e1), _0x1ea5a0 = _0x55ccb9(_0x3099c3, _0x542ef2, 0, _0x542ef2["length"]);
      if (_0x34bbb4) _0x542ef2["length"] = _0x1ea5a0;
      return _0x542ef2;
    }
    var _0x35df9f = {gd: _0x3f3819, xd: _0x1e6224, wj: _0x5c5d8a, od: _0xe5d758, Ej: _0x16351c, Ka: _0x4ced5a, ud: _0x257667, vd: _0x1b2ed7, Ja: _0x1bf79c, Id: _0xeeb921, qb: _0x4769c1, ke: _0x1b48df, zb: _0x24e057, xe: _0xd0bd7f, we: _0x26a49c, pe: _0xb00657, ge: _0x41e081, qe: _0x51a7a0, xb: _0x4b84ff, he: _0x5b06d9, ie: _0x5431af, je: _0x352cf6, le: _0x4dbfa8, wb: _0x55db5c, se: _0x163aa6, ha: _0x4e3052, re: _0x275d6a, te: _0x45ceb4, ue: _0x5f17bd, me: _0x4804b2, oe: _0x3eaf32, ve: _0x2ab51d, ne: _0x40b00a, Md: _0x199623, Ld: _0x29befa, Ad: _0x2287b5, Bd: _0x3f4d64, yb: _0x524a23, Od: _0xc645f4, kb: _0x3d1795, jb: _0x53e2ec, M: _0x12f422, Bj: _0x2fa7fd, Aj: _0x19b742, Rj: _0x464398, sd: _0x3333be, td: _0x476f54, rd: _0x32e59b, sg: _0x472901, _c: _0x21f5a6, bd: _0x5b7d23, ad: _0x26c715, $c: _0x37c9b5, Td: _0x354912, Sd: _0xdc20e9, Rd: _0x5321e3, Qd: _0x17fd7f, Cj: _0x118e24, zj: _0x4e4967, $d: _0x1eee2b, tj: _0x3b85d6, zg: _0x45bad1, _b: _0xfb2b3b, Zb: _0x21e98a, Hb: _0x1ddb1f, Dg: _0x291d14, Ua: _0x107256, Ta: _0x1dd080, Tf: _0x4343a6, Zf: _0x3e9fab, dg: _0x3b7dee, Mf: _0x708afb, ja: _0x978fbb, xg: _0x33941b, Vb: _0x5e1492, Ub: _0x546d0f, vg: _0x331690, wg: _0x4f9fca, Tb: _0x12036b, Sb: _0xc12775, mj: _0x5eaca3, yg: _0x74d6de, Xb: _0x55bc99, Wb: _0x427b68, Vf: _0x436806, eg: _0x347626, mg: _0x17634d, ra: _0x24c8aa, Ib: _0xa99ba3, $f: _0x48166d, Qa: _0x393f1d, ag: _0x3ecffc, bg: _0x51e780, _f: _0x1a28f5, Jb: _0x4c6168, Ag: _0x1e9aa9, ac: _0x2f6636, $b: _0x59b317, ec: _0x556fdf, Pf: _0x2883eb, tg: _0x4104fe, Bg: _0x594bd6, ia: _0x484913, fh: _0x5f41f9, X: _0x495e0c, U: _0x4ff94a, za: _0x3b9ec2, bh: _0x18ea54, $g: _0x56279b, rc: _0x4a854e, ah: _0x9a6b36, Xa: _0xd4922c, Ya: _0x130864, fc: _0x986805, ch: _0x4023b0, Zg: _0x5a789d, _g: _0x299446, tc: _0x3f2088, sc: _0x1b2160, Aa: _0x5a40a4, uc: _0x471eb4, eh: _0x4576b6, dh: _0x5bbec2, Ba: _0x4efd5e, sa: _0x2269b6, qc: _0x28e85b, Gb: _0x438d34, Kb: _0x21c119, Rb: _0x5b6b7b, Lb: _0x1cf74f, Mb: _0x1102bc, Pb: _0x17e282, gg: _0xc66f33, vc: _0x3d2c43, Eg: _0x49199f, Ob: _0x456373, rg: _0x524203, ya: _0x3b3d6d, Yf: _0x153a7c, Sf: _0x5a27c7, Vg: _0x13d652, Sg: _0x2a6c77, Tg: _0x429bfc, Ug: _0x4cf0e2, Wa: _0x410ad5, Og: _0x23af29, Qg: _0x1cee62, Pg: _0x5e264f, Rg: _0x1584a7, yj: _0x556874, Zc: _0x496fb9, Pd: _0x575fd9, mb: _0x4baddb, Kd: _0x1079a4, yd: _0x4aedf0, lb: _0x491373, hd: _0x32ecdf, Jd: _0x43021e, md: _0x9e7e5e, Hd: _0x41259a, ld: _0x351fcf, zd: _0x3f3ea4, wd: _0x5bd814, qd: _0x3d5f2a, Fd: _0x5890c9, Ed: _0x3c05a4, Cd: _0x3a2c4a, Dd: _0x186643, nb: _0x3ed4c3, La: _0x51eda7, Ud: _0x454824, kd: _0x396ae7, cd: _0x588a87, dd: _0x4270dd, pd: _0x359d79, Gd: _0x539d13, jd: _0x5c68e0, id: _0x3c20e5, fd: _0x4e46cd, ed: _0x24dfe5, uj: _0x3dc4a1, nd: _0x2b608f, o: _0x43ce8b, h: _0x3591dd, n: _0x564f74, i: _0x13427f, a: _0x43ca78, ze: _0x36bb99, Oa: _0x2bad97, Ae: _0x102bb7, $: _0x27229c, l: _0x504f9d, ng: _0x13f69a, di: _0x410d75, $i: _0x26af18, Oe: _0xd748de, Li: _0x2811c3, De: _0xa89382, Pe: _0x3c0872, S: _0x1d955f, Hj: _0x39cdfa, vj: _0x97ea02, Ke: _0x1cbb03, Ge: _0xa603f5, Ee: _0x4c5c08, si: _0x3f894a, Ui: _0x1b1848, Nb: _0x362c00, li: _0x14a0bd, xj: _0x5b58e6, Je: _0x4d20ba, Dj: _0xf21cb, Nd: _0x571b37, Qe: _0x1eba2d, Bi: _0x45c38d, nj: _0x12df09, Qh: _0x53c75c, Be: _0x1efbd3, Me: _0x4f6225, Ie: _0x45e241, Ce: _0x42f6f5, Rh: _0x2ae0f7, Cb: _0x150745, Fj: _0x5f3a94, Wf: _0x522268, oj: _0x589e03, Xf: _0x3d0b38, Ne: _0x50c038, Le: _0x932f25, Yc: _0x4e6372, jj: _0x2e02a1, ka: _0x1e93c7, Yb: _0xb37b36, gh: _0x8bff87, Cg: _0x230e7a, Gg: _0x2f77a4, Ng: _0x41f85f, He: _0x3b68be, Wg: _0x2a4969, x: _0x385178, Va: _0x45a898, Qf: _0x2977ed, Of: _0x4b5a8a, qa: _0x9b0104, pg: _0x2eec5a, hg: _0x100e9b, fg: _0x517951, og: _0x59dd1a, bc: _0x2d8c80, Kf: _0x2a167a, J: _0x206fe6, ug: _0x584ccd, cc: _0x457f8e, Rf: _0x3a5fcc, Ig: _0x428ed0, B: _0x194b7b, Uj: _0x42e531, qg: _0x1b24df, ig: _0x175a84, Vj: _0x534a14, dc: _0x7549c3, Qb: _0x211a9a, Sa: _0x43f576, kg: _0x257b48, lg: _0x376ffb, hc: _0x1e233a, gc: _0x385e73, Lf: _0x23e9c1, va: _0x3fe70c, ta: _0x112059, ua: _0x47910b, Jf: _0x4641ef, Nf: _0x436db3, oc: _0x423252, nc: _0x12448b, pc: _0x3e6986, jg: _0x4963fe, ic: _0x552f75, kc: _0x490999, jc: _0x51a464, lc: _0x2e354f, mc: _0x3be0d1, Kg: _0x1db10c, Jg: _0xcb84e, wa: _0x1db279, Hg: _0x1162d8, Lg: _0x4ee672, xa: _0x4331d3, Uf: _0xc74f74, cg: _0x3d4782, A: _0x463148, la: _0x4c2d83, Eb: _0x1f137e, Fb: _0xecfdbc, If: _0x3724de, Ra: _0x5abdd6, b: _0x251902, Fe: _0x4add62, Xg: _0x3a8a7d, Yg: _0xfcbb33, Db: _0x212017, ej: _0x42dc06, bj: _0x30643f, Cc: _0x56bac0, Ia: _0x24c9af, aj: _0x3ab221, uh: _0x38c33d, rh: _0x53e8ab, Yi: _0x10a7d1, Zi: _0x2b29f2, nh: _0x16fb8e, _i: _0x5140f7, Lh: _0x4beb75, Vc: _0x3c3836, Wc: _0x31f7a6, Xc: _0x102d4f, Ch: _0x42563b, Wi: _0x518c48, Xi: _0x224155, Vi: _0x22f30a, Qi: _0x93ca0b, jh: _0x3a00af, ih: _0x5280b3, hh: _0x2e492a, Ri: _0x14cc7c, Si: _0x33dad8, Ti: _0xeaec76, Re: _0x17a2cc, hb: _0x1c49a3, Pi: _0x3e518b, Ni: _0x33e5f8, Hh: _0xf12f21, Oi: _0x51663e, Kh: _0x5c9bc4, wh: _0xeeb90f, Mi: _0x255d8f, Uc: _0x26a7ef, Ki: _0x1b2828, Ji: _0x585e4c, Ii: _0x4d97b3, Hi: _0x5312ce, Gi: _0x1c6119, Fi: _0x4030c1, Bc: _0x508d3b, Ei: _0x18c677, mh: _0x407f4e, Di: _0x389778, xc: _0x3908a8, Ci: _0x3c015f, Nh: _0x16067f, Ha: _0x2bb864, Ga: _0x27a528, Ai: _0x40d649, zi: _0x195c56, yi: _0x10f22b, vi: _0x364b47, yh: _0x52a90d, vh: _0x292022, wi: _0x3e8031, xh: _0x8593db, xi: _0x5ac100, ui: _0x38a5cd, Dc: _0x3cc2a1, wc: _0x5eea35, ri: _0x4be946, Tc: _0x5dfc90, Bh: _0x59c92a, Q: _0x56edd7, N: _0x5e3d21, Ca: _0xa8625c, Fa: _0x443c9d, qi: _0x491b31, mi: _0x3be01f, Ac: _0x2aefee, ni: _0x1efd11, lh: _0x4fa246, pi: _0x5d23c8, Oh: _0x4553ef, oi: _0x21a8c4, lj: _0x1dc7a4, gb: _0x5f32a3, _a: _0x1738e7, ca: _0x326623, ba: _0x4ddc2d, kj: _0x42d38f, Fg: _0x3568f2, ki: _0x441991, ji: _0x5da177, dj: _0xb2c932, ib: _0x558c37, ph: _0x4caf01, yc: _0x3dcaee, gj: _0x4bfc14, Y: _0x27c38a, Ec: _0x51c71c, Ph: _0x41869b, ti: _0x21496f, hi: _0x2b4f91, Sc: _0x2a1c7c, ii: _0x1ee5d8, fj: _0x40cfdf, gi: _0x4c3f25, Eh: _0x45c39f, fi: _0x5aec62, qh: _0x3f1615, Za: _0x286583, ma: _0x1acb1e, Rc: _0x224db7, ij: _0x20a402, ab: _0x59592b, cj: _0x1e17d4, Mh: _0x2ba9f4, ei: _0x42e350, zh: _0x3a880d, fb: _0x3300a3, Qc: _0x467139, zc: _0x5daa88, kh: _0x364739, th: _0xb2e4dc, aa: _0x5e39ee, ci: _0x3f5a76, Dh: _0x1b7c22, oh: _0x14801e, eb: _0x11471d, ai: _0x35328c, bi: _0xcd938d, _h: _0x2c4ac3, $h: _0x3f4a82, Yh: _0x1699db, Ih: _0x3f020f, Zh: _0x42ef9b, db: _0x2c4039, Xh: _0x3c49f2, Fh: _0x5517d, Gh: _0x498fe0, Wh: _0x3fce96, Jh: _0x2e8d84, Fc: _0x1aa71b, Da: _0x9396d5, Gc: _0x23c9c2, Hc: _0x4e792c, Ic: _0x167fbf, Jc: _0x261abd, Kc: _0x79f82b, cb: _0x1f9faf, Lc: _0x3ad270, Mc: _0x589b0d, da: _0x1ba7c7, Nc: _0x615866, Oc: _0x2a7a1b, $a: _0x5a6a5d, Pc: _0x5968b5, Ea: _0x4aedff, Ah: _0x556f1b, Sh: _0x44e524, hj: _0x4be52b, Th: _0x1e9446, Uh: _0xf4a132, sh: _0x43eb0d, Vh: _0x37fd5c, bb: _0x38185d, Ab: _0x2592d7, H: _0x8562cb, fe: _0x5b1be8, R: _0x5fedbd, be: _0x31e939, gf: _0x1dafe9, oa: _0x1371eb, _: _0x44535e, Lj: _0x352204, Z: _0x5242cb, Wd: _0xae7f65, P: _0x3a2cc5, D: _0x37c9f7, ee: _0x235994, I: _0x56d5a6, t: _0x3fcb23, tb: _0x45f8ce, ga: _0x227aeb, c: _0x3e3873, Ij: _0x5c14f3, Kj: _0x1c868f, Ma: _0x270594, Xd: _0x5b6ae8, ce: _0x1821f6, rb: _0x2c9b6f, d: _0x5f3b2b, Zd: _0x12e664, Oj: _0x46b4f5, fa: _0x165caf, K: _0x394324, g: _0x43ab84, ye: _0x34f489, Yd: _0x15f523, pj: _0x4d0d6c, _d: _0x5484a9, r: _0x1a6319, s: _0x27387e, v: _0x4d2272, Sj: _0x427d91, z: _0x520852, F: _0x1ffdd4, L: _0x46d5f3, Bb: _0xb64af5, Ze: _0x2ac46a, _e: _0x53e824, uf: _0x37b934, yf: _0x554a49, Xe: _0x4b5086, Gf: _0x5a1391, Hf: _0x312d23, qf: _0x26cd7e, zf: _0x41ab03, Bf: _0x36dd77, vf: _0x306482, wf: _0x1d36f5, Af: _0x3d6317, $e: _0x4516a1, tf: _0x23a83c, Cf: _0x191ce6, ef: _0x157034, Ef: _0x12657b, af: _0x5707ce, Df: _0x5b1bc1, lf: _0x4078ed, Ff: _0xab871, Se: _0x2ecbf2, sf: _0x55899e, mf: _0x5cb29f, cf: _0xeabfc9, hf: _0x318745, jf: _0x3bfd14, rf: _0x3c6ad3, e: _0xad9825, Mj: _0x3e6993, k: _0x282e3c, Mg: _0x47fe6c, y: _0x572f09, Vd: _0x509d83, ob: _0x307cad, ea: _0x2c08f, Na: _0x908e80, V: _0x243f15, E: _0x4b09b0, ae: _0x195570, m: _0x505375, vb: _0x36dae0, kf: _0xab8f34, Qj: _0x2186c5, ub: _0x9b3c2c, T: _0x18f108, sj: _0x6bd039, f: _0x4696ef, Jj: _0x1c4772, pb: _0x1e81d2, Pj: _0x1deb1d, Nj: _0x241549, p: _0xc5472a, Tj: _0x319c70, na: _0xd919fe, de: _0x1bc724, q: _0xadd440, u: _0xe722e4, rj: _0x2fb3f6, qj: _0x1bdc1d, O: _0x31137e, Te: _0xb5a095, C: _0x4bbad9, G: _0x3bafdd, W: _0x5636d7, pa: _0x2e416e, Gj: _0x378d94, sb: _0x31d368, bf: _0x3cc635, ff: _0x189272, nf: _0xa54023, xf: _0x145eff, pf: _0x48b6d2, of: _0x21402, We: _0x532c71, df: _0x3c59a1, Ye: _0x2e6a90, Ue: _0x137731, Ve: _0x4c6726, j: _0x469f02, w: _0x5f5c69, Pa: _0xad2241}, _0x5af3eb = _0x10a79d(), _0x62816 = _0x35a16e["___wasm_call_ctors"] = function () {
      return (_0x62816 = _0x35a16e["___wasm_call_ctors"] = _0x35a16e["asm"]["Xj"])["apply"](null, arguments);
    }, _0x48e8fb = _0x35a16e["_GetFakemodTimeInSeconds"] = function () {
      return (_0x48e8fb = _0x35a16e["_GetFakemodTimeInSeconds"] = _0x35a16e["asm"]["Yj"])["apply"](null, arguments);
    }, _0x3fa0b3 = _0x35a16e["_ReleaseKeys"] = function () {
      return (_0x3fa0b3 = _0x35a16e["_ReleaseKeys"] = _0x35a16e["asm"]["Zj"])["apply"](null, arguments);
    }, _0x19a959 = _0x35a16e["_getMemInfo"] = function () {
      return (_0x19a959 = _0x35a16e["_getMemInfo"] = _0x35a16e["asm"]["_j"])["apply"](null, arguments);
    }, _0x6c11e = _0x35a16e["_SendMessageFloat"] = function () {
      return (_0x6c11e = _0x35a16e["_SendMessageFloat"] = _0x35a16e["asm"]["$j"])["apply"](null, arguments);
    }, _0xa02adf = _0x35a16e["_SendMessageString"] = function () {
      return (_0xa02adf = _0x35a16e["_SendMessageString"] = _0x35a16e["asm"]["ak"])["apply"](null, arguments);
    }, _0x524a9e = _0x35a16e["_SendMessage"] = function () {
      return (_0x524a9e = _0x35a16e["_SendMessage"] = _0x35a16e["asm"]["bk"])["apply"](null, arguments);
    }, _0x1f0072 = _0x35a16e["_SetFullscreen"] = function () {
      return (_0x1f0072 = _0x35a16e["_SetFullscreen"] = _0x35a16e["asm"]["ck"])["apply"](null, arguments);
    }, _0x46f7ce = _0x35a16e["_main"] = function () {
      return (_0x46f7ce = _0x35a16e["_main"] = _0x35a16e["asm"]["dk"])["apply"](null, arguments);
    }, _0x579f9c = _0x35a16e["___errno_location"] = function () {
      return (_0x579f9c = _0x35a16e["___errno_location"] = _0x35a16e["asm"]["ek"])["apply"](null, arguments);
    }, _0x38c10e = _0x35a16e["_htonl"] = function () {
      return (_0x38c10e = _0x35a16e["_htonl"] = _0x35a16e["asm"]["fk"])["apply"](null, arguments);
    }, _0x5688fb = _0x35a16e["_htons"] = function () {
      return (_0x5688fb = _0x35a16e["_htons"] = _0x35a16e["asm"]["gk"])["apply"](null, arguments);
    }, _0x43647c = _0x35a16e["_ntohs"] = function () {
      return (_0x43647c = _0x35a16e["_ntohs"] = _0x35a16e["asm"]["hk"])["apply"](null, arguments);
    }, _0xab9c00 = _0x35a16e["_strlen"] = function () {
      return (_0xab9c00 = _0x35a16e["_strlen"] = _0x35a16e["asm"]["ik"])["apply"](null, arguments);
    }, _0x129e40 = _0x35a16e["_malloc"] = function () {
      return (_0x129e40 = _0x35a16e["_malloc"] = _0x35a16e["asm"]["jk"])["apply"](null, arguments);
    }, _0xd0ad = _0x35a16e["_free"] = function () {
      return (_0xd0ad = _0x35a16e["_free"] = _0x35a16e["asm"]["kk"])["apply"](null, arguments);
    }, _0x25ddc9 = _0x35a16e["_emscripten_builtin_memalign"] = function () {
      return (_0x25ddc9 = _0x35a16e["_emscripten_builtin_memalign"] = _0x35a16e["asm"]["lk"])["apply"](null, arguments);
    }, _0x1b1208 = _0x35a16e["_setThrew"] = function () {
      return (_0x1b1208 = _0x35a16e["_setThrew"] = _0x35a16e["asm"]["mk"])["apply"](null, arguments);
    }, _0x572773 = _0x35a16e["stackSave"] = function () {
      return (_0x572773 = _0x35a16e["stackSave"] = _0x35a16e["asm"]["nk"])["apply"](null, arguments);
    }, _0x28068c = _0x35a16e["stackRestore"] = function () {
      return (_0x28068c = _0x35a16e["stackRestore"] = _0x35a16e["asm"]["ok"])["apply"](null, arguments);
    }, _0x38b07c = _0x35a16e["stackAlloc"] = function () {
      return (_0x38b07c = _0x35a16e["stackAlloc"] = _0x35a16e["asm"]["pk"])["apply"](null, arguments);
    }, _0x194500 = _0x35a16e["___cxa_can_catch"] = function () {
      return (_0x194500 = _0x35a16e["___cxa_can_catch"] = _0x35a16e["asm"]["qk"])["apply"](null, arguments);
    }, _0x26a8f5 = _0x35a16e["___cxa_is_pointer_type"] = function () {
      return (_0x26a8f5 = _0x35a16e["___cxa_is_pointer_type"] = _0x35a16e["asm"]["rk"])["apply"](null, arguments);
    }, _0x35109f = _0x35a16e["dynCall_iidiiii"] = function () {
      return (_0x35109f = _0x35a16e["dynCall_iidiiii"] = _0x35a16e["asm"]["tk"])["apply"](null, arguments);
    }, _0x108603 = _0x35a16e["dynCall_vii"] = function () {
      return (_0x108603 = _0x35a16e["dynCall_vii"] = _0x35a16e["asm"]["uk"])["apply"](null, arguments);
    }, _0x3e7c0b = _0x35a16e["dynCall_iiii"] = function () {
      return (_0x3e7c0b = _0x35a16e["dynCall_iiii"] = _0x35a16e["asm"]["vk"])["apply"](null, arguments);
    }, _0x131608 = _0x35a16e["dynCall_iii"] = function () {
      return (_0x131608 = _0x35a16e["dynCall_iii"] = _0x35a16e["asm"]["wk"])["apply"](null, arguments);
    }, _0x4f5e53 = _0x35a16e["dynCall_ii"] = function () {
      return (_0x4f5e53 = _0x35a16e["dynCall_ii"] = _0x35a16e["asm"]["xk"])["apply"](null, arguments);
    }, _0x3e6c40 = _0x35a16e["dynCall_jiji"] = function () {
      return (_0x3e6c40 = _0x35a16e["dynCall_jiji"] = _0x35a16e["asm"]["yk"])["apply"](null, arguments);
    }, _0x279dc0 = _0x35a16e["dynCall_vi"] = function () {
      return (_0x279dc0 = _0x35a16e["dynCall_vi"] = _0x35a16e["asm"]["zk"])["apply"](null, arguments);
    }, _0x15c9ed = _0x35a16e["dynCall_iiiii"] = function () {
      return (_0x15c9ed = _0x35a16e["dynCall_iiiii"] = _0x35a16e["asm"]["Ak"])["apply"](null, arguments);
    }, _0x5ea464 = _0x35a16e["dynCall_viii"] = function () {
      return (_0x5ea464 = _0x35a16e["dynCall_viii"] = _0x35a16e["asm"]["Bk"])["apply"](null, arguments);
    }, _0x4f0a6f = _0x35a16e["dynCall_v"] = function () {
      return (_0x4f0a6f = _0x35a16e["dynCall_v"] = _0x35a16e["asm"]["Ck"])["apply"](null, arguments);
    }, _0x8413bf = _0x35a16e["dynCall_viiiiii"] = function () {
      return (_0x8413bf = _0x35a16e["dynCall_viiiiii"] = _0x35a16e["asm"]["Dk"])["apply"](null, arguments);
    }, _0x478600 = _0x35a16e["dynCall_viiiii"] = function () {
      return (_0x478600 = _0x35a16e["dynCall_viiiii"] = _0x35a16e["asm"]["Ek"])["apply"](null, arguments);
    }, _0x35ddfb = _0x35a16e["dynCall_viiii"] = function () {
      return (_0x35ddfb = _0x35a16e["dynCall_viiii"] = _0x35a16e["asm"]["Fk"])["apply"](null, arguments);
    }, _0x2220f8 = _0x35a16e["dynCall_iiiiii"] = function () {
      return (_0x2220f8 = _0x35a16e["dynCall_iiiiii"] = _0x35a16e["asm"]["Gk"])["apply"](null, arguments);
    }, _0x16ef3e = _0x35a16e["dynCall_i"] = function () {
      return (_0x16ef3e = _0x35a16e["dynCall_i"] = _0x35a16e["asm"]["Hk"])["apply"](null, arguments);
    }, _0x14cc4d = _0x35a16e["dynCall_iiiiiiii"] = function () {
      return (_0x14cc4d = _0x35a16e["dynCall_iiiiiiii"] = _0x35a16e["asm"]["Ik"])["apply"](null, arguments);
    }, _0x21034d = _0x35a16e["dynCall_iiijiii"] = function () {
      return (_0x21034d = _0x35a16e["dynCall_iiijiii"] = _0x35a16e["asm"]["Jk"])["apply"](null, arguments);
    }, _0x4bdf4e = _0x35a16e["dynCall_iij"] = function () {
      return (_0x4bdf4e = _0x35a16e["dynCall_iij"] = _0x35a16e["asm"]["Kk"])["apply"](null, arguments);
    }, _0x44f9e8 = _0x35a16e["dynCall_iiiiiii"] = function () {
      return (_0x44f9e8 = _0x35a16e["dynCall_iiiiiii"] = _0x35a16e["asm"]["Lk"])["apply"](null, arguments);
    }, _0x2079fb = _0x35a16e["dynCall_jii"] = function () {
      return (_0x2079fb = _0x35a16e["dynCall_jii"] = _0x35a16e["asm"]["Mk"])["apply"](null, arguments);
    }, _0x49329a = _0x35a16e["dynCall_viiiiiiii"] = function () {
      return (_0x49329a = _0x35a16e["dynCall_viiiiiiii"] = _0x35a16e["asm"]["Nk"])["apply"](null, arguments);
    }, _0x3310d0 = _0x35a16e["dynCall_iijji"] = function () {
      return (_0x3310d0 = _0x35a16e["dynCall_iijji"] = _0x35a16e["asm"]["Ok"])["apply"](null, arguments);
    }, _0x1406e3 = _0x35a16e["dynCall_iiddi"] = function () {
      return (_0x1406e3 = _0x35a16e["dynCall_iiddi"] = _0x35a16e["asm"]["Pk"])["apply"](null, arguments);
    }, _0x170cdc = _0x35a16e["dynCall_iiffi"] = function () {
      return (_0x170cdc = _0x35a16e["dynCall_iiffi"] = _0x35a16e["asm"]["Qk"])["apply"](null, arguments);
    }, _0x50ab6a = _0x35a16e["dynCall_iji"] = function () {
      return (_0x50ab6a = _0x35a16e["dynCall_iji"] = _0x35a16e["asm"]["Rk"])["apply"](null, arguments);
    }, _0x17fde7 = _0x35a16e["dynCall_iiiijii"] = function () {
      return (_0x17fde7 = _0x35a16e["dynCall_iiiijii"] = _0x35a16e["asm"]["Sk"])["apply"](null, arguments);
    }, _0x32edd2 = _0x35a16e["dynCall_iiiidii"] = function () {
      return (_0x32edd2 = _0x35a16e["dynCall_iiiidii"] = _0x35a16e["asm"]["Tk"])["apply"](null, arguments);
    }, _0x2d6364 = _0x35a16e["dynCall_vifi"] = function () {
      return (_0x2d6364 = _0x35a16e["dynCall_vifi"] = _0x35a16e["asm"]["Uk"])["apply"](null, arguments);
    }, _0x1b8412 = _0x35a16e["dynCall_viji"] = function () {
      return (_0x1b8412 = _0x35a16e["dynCall_viji"] = _0x35a16e["asm"]["Vk"])["apply"](null, arguments);
    }, _0xc923af = _0x35a16e["dynCall_viiiiiiiiiiii"] = function () {
      return (_0xc923af = _0x35a16e["dynCall_viiiiiiiiiiii"] = _0x35a16e["asm"]["Wk"])["apply"](null, arguments);
    }, _0x4b6167 = _0x35a16e["dynCall_viiiiiiiiiiiii"] = function () {
      return (_0x4b6167 = _0x35a16e["dynCall_viiiiiiiiiiiii"] = _0x35a16e["asm"]["Xk"])["apply"](null, arguments);
    }, _0x2dfb7d = _0x35a16e["dynCall_viiiiiiiiiiiiii"] = function () {
      return (_0x2dfb7d = _0x35a16e["dynCall_viiiiiiiiiiiiii"] = _0x35a16e["asm"]["Yk"])["apply"](null, arguments);
    }, _0x31a68c = _0x35a16e["dynCall_viiiiiiiiiiiiiii"] = function () {
      return (_0x31a68c = _0x35a16e["dynCall_viiiiiiiiiiiiiii"] = _0x35a16e["asm"]["Zk"])["apply"](null, arguments);
    }, _0x459050 = _0x35a16e["dynCall_viiiiiiiiiiiiiiii"] = function () {
      return (_0x459050 = _0x35a16e["dynCall_viiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["_k"])["apply"](null, arguments);
    }, _0x2607de = _0x35a16e["dynCall_viiiiiiiiiiiiiiiii"] = function () {
      return (_0x2607de = _0x35a16e["dynCall_viiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["$k"])["apply"](null, arguments);
    }, _0x2e2493 = _0x35a16e["dynCall_viiiiiiiiiiiiiiiiii"] = function () {
      return (_0x2e2493 = _0x35a16e["dynCall_viiiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["al"])["apply"](null, arguments);
    }, _0x36fb0f = _0x35a16e["dynCall_viifi"] = function () {
      return (_0x36fb0f = _0x35a16e["dynCall_viifi"] = _0x35a16e["asm"]["bl"])["apply"](null, arguments);
    }, _0x471758 = _0x35a16e["dynCall_viidi"] = function () {
      return (_0x471758 = _0x35a16e["dynCall_viidi"] = _0x35a16e["asm"]["cl"])["apply"](null, arguments);
    }, _0x3264f4 = _0x35a16e["dynCall_viiji"] = function () {
      return (_0x3264f4 = _0x35a16e["dynCall_viiji"] = _0x35a16e["asm"]["dl"])["apply"](null, arguments);
    }, _0x87e627 = _0x35a16e["dynCall_viiidi"] = function () {
      return (_0x87e627 = _0x35a16e["dynCall_viiidi"] = _0x35a16e["asm"]["el"])["apply"](null, arguments);
    }, _0x46cc0d = _0x35a16e["dynCall_viiiji"] = function () {
      return (_0x46cc0d = _0x35a16e["dynCall_viiiji"] = _0x35a16e["asm"]["fl"])["apply"](null, arguments);
    }, _0x1c7261 = _0x35a16e["dynCall_viiifi"] = function () {
      return (_0x1c7261 = _0x35a16e["dynCall_viiifi"] = _0x35a16e["asm"]["gl"])["apply"](null, arguments);
    }, _0x32a987 = _0x35a16e["dynCall_viiiiiii"] = function () {
      return (_0x32a987 = _0x35a16e["dynCall_viiiiiii"] = _0x35a16e["asm"]["hl"])["apply"](null, arguments);
    }, _0x1e8d8a = _0x35a16e["dynCall_viiiiiiiii"] = function () {
      return (_0x1e8d8a = _0x35a16e["dynCall_viiiiiiiii"] = _0x35a16e["asm"]["il"])["apply"](null, arguments);
    }, _0xd1a700 = _0x35a16e["dynCall_viiiiiiiiii"] = function () {
      return (_0xd1a700 = _0x35a16e["dynCall_viiiiiiiiii"] = _0x35a16e["asm"]["jl"])["apply"](null, arguments);
    }, _0x5a9a2f = _0x35a16e["dynCall_viiiiiiiiiii"] = function () {
      return (_0x5a9a2f = _0x35a16e["dynCall_viiiiiiiiiii"] = _0x35a16e["asm"]["kl"])["apply"](null, arguments);
    }, _0x1d81d0 = _0x35a16e["dynCall_iiji"] = function () {
      return (_0x1d81d0 = _0x35a16e["dynCall_iiji"] = _0x35a16e["asm"]["ll"])["apply"](null, arguments);
    }, _0x1bddc4 = _0x35a16e["dynCall_iijiii"] = function () {
      return (_0x1bddc4 = _0x35a16e["dynCall_iijiii"] = _0x35a16e["asm"]["ml"])["apply"](null, arguments);
    }, _0x1a2ef1 = _0x35a16e["dynCall_vijii"] = function () {
      return (_0x1a2ef1 = _0x35a16e["dynCall_vijii"] = _0x35a16e["asm"]["nl"])["apply"](null, arguments);
    }, _0x5acaa9 = _0x35a16e["dynCall_vidi"] = function () {
      return (_0x5acaa9 = _0x35a16e["dynCall_vidi"] = _0x35a16e["asm"]["ol"])["apply"](null, arguments);
    }, _0x48fa55 = _0x35a16e["dynCall_fiffffi"] = function () {
      return (_0x48fa55 = _0x35a16e["dynCall_fiffffi"] = _0x35a16e["asm"]["pl"])["apply"](null, arguments);
    }, _0x6526f6 = _0x35a16e["dynCall_jiii"] = function () {
      return (_0x6526f6 = _0x35a16e["dynCall_jiii"] = _0x35a16e["asm"]["ql"])["apply"](null, arguments);
    }, _0x287034 = _0x35a16e["dynCall_ddiii"] = function () {
      return (_0x287034 = _0x35a16e["dynCall_ddiii"] = _0x35a16e["asm"]["rl"])["apply"](null, arguments);
    }, _0x53cea2 = _0x35a16e["dynCall_fiii"] = function () {
      return (_0x53cea2 = _0x35a16e["dynCall_fiii"] = _0x35a16e["asm"]["sl"])["apply"](null, arguments);
    }, _0x50dbf3 = _0x35a16e["dynCall_fii"] = function () {
      return (_0x50dbf3 = _0x35a16e["dynCall_fii"] = _0x35a16e["asm"]["tl"])["apply"](null, arguments);
    }, _0x301ebd = _0x35a16e["dynCall_viiiifi"] = function () {
      return (_0x301ebd = _0x35a16e["dynCall_viiiifi"] = _0x35a16e["asm"]["ul"])["apply"](null, arguments);
    }, _0x4d4539 = _0x35a16e["dynCall_viiiidi"] = function () {
      return (_0x4d4539 = _0x35a16e["dynCall_viiiidi"] = _0x35a16e["asm"]["vl"])["apply"](null, arguments);
    }, _0x40a318 = _0x35a16e["dynCall_iiiiiiiii"] = function () {
      return (_0x40a318 = _0x35a16e["dynCall_iiiiiiiii"] = _0x35a16e["asm"]["wl"])["apply"](null, arguments);
    }, _0x2dc61d = _0x35a16e["dynCall_iiiiiiidii"] = function () {
      return (_0x2dc61d = _0x35a16e["dynCall_iiiiiiidii"] = _0x35a16e["asm"]["xl"])["apply"](null, arguments);
    }, _0x373835 = _0x35a16e["dynCall_dii"] = function () {
      return (_0x373835 = _0x35a16e["dynCall_dii"] = _0x35a16e["asm"]["yl"])["apply"](null, arguments);
    }, _0x291f2e = _0x35a16e["dynCall_ji"] = function () {
      return (_0x291f2e = _0x35a16e["dynCall_ji"] = _0x35a16e["asm"]["zl"])["apply"](null, arguments);
    }, _0x2b1adc = _0x35a16e["dynCall_viijii"] = function () {
      return (_0x2b1adc = _0x35a16e["dynCall_viijii"] = _0x35a16e["asm"]["Al"])["apply"](null, arguments);
    }, _0x15208e = _0x35a16e["dynCall_iifi"] = function () {
      return (_0x15208e = _0x35a16e["dynCall_iifi"] = _0x35a16e["asm"]["Bl"])["apply"](null, arguments);
    }, _0x14a665 = _0x35a16e["dynCall_viiffi"] = function () {
      return (_0x14a665 = _0x35a16e["dynCall_viiffi"] = _0x35a16e["asm"]["Cl"])["apply"](null, arguments);
    }, _0x2648a4 = _0x35a16e["dynCall_iiiifii"] = function () {
      return (_0x2648a4 = _0x35a16e["dynCall_iiiifii"] = _0x35a16e["asm"]["Dl"])["apply"](null, arguments);
    }, _0x554a25 = _0x35a16e["dynCall_iiifii"] = function () {
      return (_0x554a25 = _0x35a16e["dynCall_iiifii"] = _0x35a16e["asm"]["El"])["apply"](null, arguments);
    }, _0x53bf9b = _0x35a16e["dynCall_viiiifii"] = function () {
      return (_0x53bf9b = _0x35a16e["dynCall_viiiifii"] = _0x35a16e["asm"]["Fl"])["apply"](null, arguments);
    }, _0x276296 = _0x35a16e["dynCall_iiiiiiiiii"] = function () {
      return (_0x276296 = _0x35a16e["dynCall_iiiiiiiiii"] = _0x35a16e["asm"]["Gl"])["apply"](null, arguments);
    }, _0x1efde2 = _0x35a16e["dynCall_jjii"] = function () {
      return (_0x1efde2 = _0x35a16e["dynCall_jjii"] = _0x35a16e["asm"]["Hl"])["apply"](null, arguments);
    }, _0x49e3a4 = _0x35a16e["dynCall_ifi"] = function () {
      return (_0x49e3a4 = _0x35a16e["dynCall_ifi"] = _0x35a16e["asm"]["Il"])["apply"](null, arguments);
    }, _0x54d9b1 = _0x35a16e["dynCall_idi"] = function () {
      return (_0x54d9b1 = _0x35a16e["dynCall_idi"] = _0x35a16e["asm"]["Jl"])["apply"](null, arguments);
    }, _0x5a0931 = _0x35a16e["dynCall_fffi"] = function () {
      return (_0x5a0931 = _0x35a16e["dynCall_fffi"] = _0x35a16e["asm"]["Kl"])["apply"](null, arguments);
    }, _0x4b0acd = _0x35a16e["dynCall_ijji"] = function () {
      return (_0x4b0acd = _0x35a16e["dynCall_ijji"] = _0x35a16e["asm"]["Ll"])["apply"](null, arguments);
    }, _0x893ff9 = _0x35a16e["dynCall_jji"] = function () {
      return (_0x893ff9 = _0x35a16e["dynCall_jji"] = _0x35a16e["asm"]["Ml"])["apply"](null, arguments);
    }, _0x3c69dc = _0x35a16e["dynCall_jjji"] = function () {
      return (_0x3c69dc = _0x35a16e["dynCall_jjji"] = _0x35a16e["asm"]["Nl"])["apply"](null, arguments);
    }, _0x267527 = _0x35a16e["dynCall_diii"] = function () {
      return (_0x267527 = _0x35a16e["dynCall_diii"] = _0x35a16e["asm"]["Ol"])["apply"](null, arguments);
    }, _0xd7556 = _0x35a16e["dynCall_iidi"] = function () {
      return (_0xd7556 = _0x35a16e["dynCall_iidi"] = _0x35a16e["asm"]["Pl"])["apply"](null, arguments);
    }, _0x3874ed = _0x35a16e["dynCall_jiiii"] = function () {
      return (_0x3874ed = _0x35a16e["dynCall_jiiii"] = _0x35a16e["asm"]["Ql"])["apply"](null, arguments);
    }, _0x3f607b = _0x35a16e["dynCall_diiii"] = function () {
      return (_0x3f607b = _0x35a16e["dynCall_diiii"] = _0x35a16e["asm"]["Rl"])["apply"](null, arguments);
    }, _0x7c6cee = _0x35a16e["dynCall_dddi"] = function () {
      return (_0x7c6cee = _0x35a16e["dynCall_dddi"] = _0x35a16e["asm"]["Sl"])["apply"](null, arguments);
    }, _0x4b68a9 = _0x35a16e["dynCall_dji"] = function () {
      return (_0x4b68a9 = _0x35a16e["dynCall_dji"] = _0x35a16e["asm"]["Tl"])["apply"](null, arguments);
    }, _0xee6f9 = _0x35a16e["dynCall_iiiiji"] = function () {
      return (_0xee6f9 = _0x35a16e["dynCall_iiiiji"] = _0x35a16e["asm"]["Ul"])["apply"](null, arguments);
    }, _0x2e3739 = _0x35a16e["dynCall_fi"] = function () {
      return (_0x2e3739 = _0x35a16e["dynCall_fi"] = _0x35a16e["asm"]["Vl"])["apply"](null, arguments);
    }, _0x1536be = _0x35a16e["dynCall_iiifi"] = function () {
      return (_0x1536be = _0x35a16e["dynCall_iiifi"] = _0x35a16e["asm"]["Wl"])["apply"](null, arguments);
    }, _0x3bdf15 = _0x35a16e["dynCall_iiiifi"] = function () {
      return (_0x3bdf15 = _0x35a16e["dynCall_iiiifi"] = _0x35a16e["asm"]["Xl"])["apply"](null, arguments);
    }, _0xd62380 = _0x35a16e["dynCall_fiiffi"] = function () {
      return (_0xd62380 = _0x35a16e["dynCall_fiiffi"] = _0x35a16e["asm"]["Yl"])["apply"](null, arguments);
    }, _0x2a1503 = _0x35a16e["dynCall_viiififii"] = function () {
      return (_0x2a1503 = _0x35a16e["dynCall_viiififii"] = _0x35a16e["asm"]["Zl"])["apply"](null, arguments);
    }, _0x63bd5a = _0x35a16e["dynCall_jdi"] = function () {
      return (_0x63bd5a = _0x35a16e["dynCall_jdi"] = _0x35a16e["asm"]["_l"])["apply"](null, arguments);
    }, _0x33ad7f = _0x35a16e["dynCall_vijjji"] = function () {
      return (_0x33ad7f = _0x35a16e["dynCall_vijjji"] = _0x35a16e["asm"]["$l"])["apply"](null, arguments);
    }, _0x395dc6 = _0x35a16e["dynCall_iifiii"] = function () {
      return (_0x395dc6 = _0x35a16e["dynCall_iifiii"] = _0x35a16e["asm"]["am"])["apply"](null, arguments);
    }, _0x4b60c3 = _0x35a16e["dynCall_vifii"] = function () {
      return (_0x4b60c3 = _0x35a16e["dynCall_vifii"] = _0x35a16e["asm"]["bm"])["apply"](null, arguments);
    }, _0x1e7d35 = _0x35a16e["dynCall_viiiijiii"] = function () {
      return (_0x1e7d35 = _0x35a16e["dynCall_viiiijiii"] = _0x35a16e["asm"]["cm"])["apply"](null, arguments);
    }, _0x3d4f37 = _0x35a16e["dynCall_iiiifiii"] = function () {
      return (_0x3d4f37 = _0x35a16e["dynCall_iiiifiii"] = _0x35a16e["asm"]["dm"])["apply"](null, arguments);
    }, _0x4f7dd4 = _0x35a16e["dynCall_viifffffi"] = function () {
      return (_0x4f7dd4 = _0x35a16e["dynCall_viifffffi"] = _0x35a16e["asm"]["em"])["apply"](null, arguments);
    }, _0x400c87 = _0x35a16e["dynCall_iiiffi"] = function () {
      return (_0x400c87 = _0x35a16e["dynCall_iiiffi"] = _0x35a16e["asm"]["fm"])["apply"](null, arguments);
    }, _0x47d820 = _0x35a16e["dynCall_viiiffiiiii"] = function () {
      return (_0x47d820 = _0x35a16e["dynCall_viiiffiiiii"] = _0x35a16e["asm"]["gm"])["apply"](null, arguments);
    }, _0x4dac07 = _0x35a16e["dynCall_iiiffiiiiifffiii"] = function () {
      return (_0x4dac07 = _0x35a16e["dynCall_iiiffiiiiifffiii"] = _0x35a16e["asm"]["hm"])["apply"](null, arguments);
    }, _0x387930 = _0x35a16e["dynCall_vifffii"] = function () {
      return (_0x387930 = _0x35a16e["dynCall_vifffii"] = _0x35a16e["asm"]["im"])["apply"](null, arguments);
    }, _0x276740 = _0x35a16e["dynCall_viiifffiffiifi"] = function () {
      return (_0x276740 = _0x35a16e["dynCall_viiifffiffiifi"] = _0x35a16e["asm"]["jm"])["apply"](null, arguments);
    }, _0x1d350d = _0x35a16e["dynCall_iifffi"] = function () {
      return (_0x1d350d = _0x35a16e["dynCall_iifffi"] = _0x35a16e["asm"]["km"])["apply"](null, arguments);
    }, _0x4ec3d4 = _0x35a16e["dynCall_fifi"] = function () {
      return (_0x4ec3d4 = _0x35a16e["dynCall_fifi"] = _0x35a16e["asm"]["lm"])["apply"](null, arguments);
    }, _0x1c7bff = _0x35a16e["dynCall_fiffi"] = function () {
      return (_0x1c7bff = _0x35a16e["dynCall_fiffi"] = _0x35a16e["asm"]["mm"])["apply"](null, arguments);
    }, _0x406813 = _0x35a16e["dynCall_vifffi"] = function () {
      return (_0x406813 = _0x35a16e["dynCall_vifffi"] = _0x35a16e["asm"]["nm"])["apply"](null, arguments);
    }, _0x566290 = _0x35a16e["dynCall_viffffii"] = function () {
      return (_0x566290 = _0x35a16e["dynCall_viffffii"] = _0x35a16e["asm"]["om"])["apply"](null, arguments);
    }, _0x11ccd5 = _0x35a16e["dynCall_fffffffffffi"] = function () {
      return (_0x11ccd5 = _0x35a16e["dynCall_fffffffffffi"] = _0x35a16e["asm"]["pm"])["apply"](null, arguments);
    }, _0x18746a = _0x35a16e["dynCall_vffffi"] = function () {
      return (_0x18746a = _0x35a16e["dynCall_vffffi"] = _0x35a16e["asm"]["qm"])["apply"](null, arguments);
    }, _0x2a888 = _0x35a16e["dynCall_ffi"] = function () {
      return (_0x2a888 = _0x35a16e["dynCall_ffi"] = _0x35a16e["asm"]["rm"])["apply"](null, arguments);
    }, _0xc87851 = _0x35a16e["dynCall_viffffi"] = function () {
      return (_0xc87851 = _0x35a16e["dynCall_viffffi"] = _0x35a16e["asm"]["sm"])["apply"](null, arguments);
    }, _0x42e26d = _0x35a16e["dynCall_iiffffi"] = function () {
      return (_0x42e26d = _0x35a16e["dynCall_iiffffi"] = _0x35a16e["asm"]["tm"])["apply"](null, arguments);
    }, _0x16a150 = _0x35a16e["dynCall_viiiifffffffi"] = function () {
      return (_0x16a150 = _0x35a16e["dynCall_viiiifffffffi"] = _0x35a16e["asm"]["um"])["apply"](null, arguments);
    }, _0x3cf9ec = _0x35a16e["dynCall_viiiffffffi"] = function () {
      return (_0x3cf9ec = _0x35a16e["dynCall_viiiffffffi"] = _0x35a16e["asm"]["vm"])["apply"](null, arguments);
    }, _0x27a858 = _0x35a16e["dynCall_iidii"] = function () {
      return (_0x27a858 = _0x35a16e["dynCall_iidii"] = _0x35a16e["asm"]["wm"])["apply"](null, arguments);
    }, _0x1d1f5c = _0x35a16e["dynCall_jidi"] = function () {
      return (_0x1d1f5c = _0x35a16e["dynCall_jidi"] = _0x35a16e["asm"]["xm"])["apply"](null, arguments);
    }, _0x7fa667 = _0x35a16e["dynCall_ijiii"] = function () {
      return (_0x7fa667 = _0x35a16e["dynCall_ijiii"] = _0x35a16e["asm"]["ym"])["apply"](null, arguments);
    }, _0x3926fb = _0x35a16e["dynCall_iiiiij"] = function () {
      return (_0x3926fb = _0x35a16e["dynCall_iiiiij"] = _0x35a16e["asm"]["zm"])["apply"](null, arguments);
    }, _0x2eb2f7 = _0x35a16e["dynCall_iiijii"] = function () {
      return (_0x2eb2f7 = _0x35a16e["dynCall_iiijii"] = _0x35a16e["asm"]["Am"])["apply"](null, arguments);
    }, _0x1c3411 = _0x35a16e["dynCall_iijiiii"] = function () {
      return (_0x1c3411 = _0x35a16e["dynCall_iijiiii"] = _0x35a16e["asm"]["Bm"])["apply"](null, arguments);
    }, _0xa4d71d = _0x35a16e["dynCall_jijiii"] = function () {
      return (_0xa4d71d = _0x35a16e["dynCall_jijiii"] = _0x35a16e["asm"]["Cm"])["apply"](null, arguments);
    }, _0x52fff9 = _0x35a16e["dynCall_iijiiiiii"] = function () {
      return (_0x52fff9 = _0x35a16e["dynCall_iijiiiiii"] = _0x35a16e["asm"]["Dm"])["apply"](null, arguments);
    }, _0x105e6d = _0x35a16e["dynCall_iijjiiiiii"] = function () {
      return (_0x105e6d = _0x35a16e["dynCall_iijjiiiiii"] = _0x35a16e["asm"]["Em"])["apply"](null, arguments);
    }, _0x28542f = _0x35a16e["dynCall_iiiijjii"] = function () {
      return (_0x28542f = _0x35a16e["dynCall_iiiijjii"] = _0x35a16e["asm"]["Fm"])["apply"](null, arguments);
    }, _0x444049 = _0x35a16e["dynCall_iijii"] = function () {
      return (_0x444049 = _0x35a16e["dynCall_iijii"] = _0x35a16e["asm"]["Gm"])["apply"](null, arguments);
    }, _0x2bc19e = _0x35a16e["dynCall_j"] = function () {
      return (_0x2bc19e = _0x35a16e["dynCall_j"] = _0x35a16e["asm"]["Hm"])["apply"](null, arguments);
    }, _0x4e9407 = _0x35a16e["dynCall_iiiiiiiiiji"] = function () {
      return (_0x4e9407 = _0x35a16e["dynCall_iiiiiiiiiji"] = _0x35a16e["asm"]["Im"])["apply"](null, arguments);
    }, _0x32be4b = _0x35a16e["dynCall_vji"] = function () {
      return (_0x32be4b = _0x35a16e["dynCall_vji"] = _0x35a16e["asm"]["Jm"])["apply"](null, arguments);
    }, _0x2fda7e = _0x35a16e["dynCall_viifiii"] = function () {
      return (_0x2fda7e = _0x35a16e["dynCall_viifiii"] = _0x35a16e["asm"]["Km"])["apply"](null, arguments);
    }, _0x5baa8f = _0x35a16e["dynCall_viifii"] = function () {
      return (_0x5baa8f = _0x35a16e["dynCall_viifii"] = _0x35a16e["asm"]["Lm"])["apply"](null, arguments);
    }, _0x37823c = _0x35a16e["dynCall_jiiijii"] = function () {
      return (_0x37823c = _0x35a16e["dynCall_jiiijii"] = _0x35a16e["asm"]["Mm"])["apply"](null, arguments);
    }, _0x3c841a = _0x35a16e["dynCall_viiijiii"] = function () {
      return (_0x3c841a = _0x35a16e["dynCall_viiijiii"] = _0x35a16e["asm"]["Nm"])["apply"](null, arguments);
    }, _0x7a8de8 = _0x35a16e["dynCall_viiiiiiiiiiiiiiiiiii"] = function () {
      return (_0x7a8de8 = _0x35a16e["dynCall_viiiiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["Om"])["apply"](null, arguments);
    }, _0x5b2831 = _0x35a16e["dynCall_didi"] = function () {
      return (_0x5b2831 = _0x35a16e["dynCall_didi"] = _0x35a16e["asm"]["Pm"])["apply"](null, arguments);
    }, _0x292b08 = _0x35a16e["dynCall_diidi"] = function () {
      return (_0x292b08 = _0x35a16e["dynCall_diidi"] = _0x35a16e["asm"]["Qm"])["apply"](null, arguments);
    }, _0x39d551 = _0x35a16e["dynCall_fiiii"] = function () {
      return (_0x39d551 = _0x35a16e["dynCall_fiiii"] = _0x35a16e["asm"]["Rm"])["apply"](null, arguments);
    }, _0x3305c6 = _0x35a16e["dynCall_jiiji"] = function () {
      return (_0x3305c6 = _0x35a16e["dynCall_jiiji"] = _0x35a16e["asm"]["Sm"])["apply"](null, arguments);
    }, _0x417a36 = _0x35a16e["dynCall_fiifi"] = function () {
      return (_0x417a36 = _0x35a16e["dynCall_fiifi"] = _0x35a16e["asm"]["Tm"])["apply"](null, arguments);
    }, _0x5d2ec5 = _0x35a16e["dynCall_jijii"] = function () {
      return (_0x5d2ec5 = _0x35a16e["dynCall_jijii"] = _0x35a16e["asm"]["Um"])["apply"](null, arguments);
    }, _0x33a191 = _0x35a16e["dynCall_vijiii"] = function () {
      return (_0x33a191 = _0x35a16e["dynCall_vijiii"] = _0x35a16e["asm"]["Vm"])["apply"](null, arguments);
    }, _0x41a03e = _0x35a16e["dynCall_vjjjiiii"] = function () {
      return (_0x41a03e = _0x35a16e["dynCall_vjjjiiii"] = _0x35a16e["asm"]["Wm"])["apply"](null, arguments);
    }, _0x2fed7d = _0x35a16e["dynCall_vjiiiii"] = function () {
      return (_0x2fed7d = _0x35a16e["dynCall_vjiiiii"] = _0x35a16e["asm"]["Xm"])["apply"](null, arguments);
    }, _0x22d468 = _0x35a16e["dynCall_jiiiii"] = function () {
      return (_0x22d468 = _0x35a16e["dynCall_jiiiii"] = _0x35a16e["asm"]["Ym"])["apply"](null, arguments);
    }, _0x33aba6 = _0x35a16e["dynCall_vifiii"] = function () {
      return (_0x33aba6 = _0x35a16e["dynCall_vifiii"] = _0x35a16e["asm"]["Zm"])["apply"](null, arguments);
    }, _0x41b754 = _0x35a16e["dynCall_viffiii"] = function () {
      return (_0x41b754 = _0x35a16e["dynCall_viffiii"] = _0x35a16e["asm"]["_m"])["apply"](null, arguments);
    }, _0x4fd324 = _0x35a16e["dynCall_viiiiifi"] = function () {
      return (_0x4fd324 = _0x35a16e["dynCall_viiiiifi"] = _0x35a16e["asm"]["$m"])["apply"](null, arguments);
    }, _0x27afab = _0x35a16e["dynCall_viiifiii"] = function () {
      return (_0x27afab = _0x35a16e["dynCall_viiifiii"] = _0x35a16e["asm"]["an"])["apply"](null, arguments);
    }, _0x3f25ca = _0x35a16e["dynCall_vfiiiii"] = function () {
      return (_0x3f25ca = _0x35a16e["dynCall_vfiiiii"] = _0x35a16e["asm"]["bn"])["apply"](null, arguments);
    }, _0x32f74c = _0x35a16e["dynCall_vffffiiii"] = function () {
      return (_0x32f74c = _0x35a16e["dynCall_vffffiiii"] = _0x35a16e["asm"]["cn"])["apply"](null, arguments);
    }, _0x13f008 = _0x35a16e["dynCall_iiffii"] = function () {
      return (_0x13f008 = _0x35a16e["dynCall_iiffii"] = _0x35a16e["asm"]["dn"])["apply"](null, arguments);
    }, _0x2c627c = _0x35a16e["dynCall_iiififii"] = function () {
      return (_0x2c627c = _0x35a16e["dynCall_iiififii"] = _0x35a16e["asm"]["en"])["apply"](null, arguments);
    }, _0x370772 = _0x35a16e["dynCall_iifiifiiii"] = function () {
      return (_0x370772 = _0x35a16e["dynCall_iifiifiiii"] = _0x35a16e["asm"]["fn"])["apply"](null, arguments);
    }, _0x2499b3 = _0x35a16e["dynCall_iiifiiii"] = function () {
      return (_0x2499b3 = _0x35a16e["dynCall_iiifiiii"] = _0x35a16e["asm"]["gn"])["apply"](null, arguments);
    }, _0x172765 = _0x35a16e["dynCall_iiiiifii"] = function () {
      return (_0x172765 = _0x35a16e["dynCall_iiiiifii"] = _0x35a16e["asm"]["hn"])["apply"](null, arguments);
    }, _0x4e7027 = _0x35a16e["dynCall_iiififi"] = function () {
      return (_0x4e7027 = _0x35a16e["dynCall_iiififi"] = _0x35a16e["asm"]["jn"])["apply"](null, arguments);
    }, _0x207d4c = _0x35a16e["dynCall_iiifiii"] = function () {
      return (_0x207d4c = _0x35a16e["dynCall_iiifiii"] = _0x35a16e["asm"]["kn"])["apply"](null, arguments);
    }, _0x4e5623 = _0x35a16e["dynCall_iiiiiiiiiiiii"] = function () {
      return (_0x4e5623 = _0x35a16e["dynCall_iiiiiiiiiiiii"] = _0x35a16e["asm"]["ln"])["apply"](null, arguments);
    }, _0x36ba2f = _0x35a16e["dynCall_viffi"] = function () {
      return (_0x36ba2f = _0x35a16e["dynCall_viffi"] = _0x35a16e["asm"]["mn"])["apply"](null, arguments);
    }, _0x24d856 = _0x35a16e["dynCall_ffffi"] = function () {
      return (_0x24d856 = _0x35a16e["dynCall_ffffi"] = _0x35a16e["asm"]["nn"])["apply"](null, arguments);
    }, _0x266d9e = _0x35a16e["dynCall_viiifii"] = function () {
      return (_0x266d9e = _0x35a16e["dynCall_viiifii"] = _0x35a16e["asm"]["on"])["apply"](null, arguments);
    }, _0x530832 = _0x35a16e["dynCall_viffii"] = function () {
      return (_0x530832 = _0x35a16e["dynCall_viffii"] = _0x35a16e["asm"]["pn"])["apply"](null, arguments);
    }, _0x2ca85f = _0x35a16e["dynCall_viiiffi"] = function () {
      return (_0x2ca85f = _0x35a16e["dynCall_viiiffi"] = _0x35a16e["asm"]["qn"])["apply"](null, arguments);
    }, _0x4de9c2 = _0x35a16e["dynCall_viifffi"] = function () {
      return (_0x4de9c2 = _0x35a16e["dynCall_viifffi"] = _0x35a16e["asm"]["rn"])["apply"](null, arguments);
    }, _0x5cb20 = _0x35a16e["dynCall_iiiiffifiiii"] = function () {
      return (_0x5cb20 = _0x35a16e["dynCall_iiiiffifiiii"] = _0x35a16e["asm"]["sn"])["apply"](null, arguments);
    }, _0x222106 = _0x35a16e["dynCall_iiiffffi"] = function () {
      return (_0x222106 = _0x35a16e["dynCall_iiiffffi"] = _0x35a16e["asm"]["tn"])["apply"](null, arguments);
    }, _0x47a454 = _0x35a16e["dynCall_viiiffii"] = function () {
      return (_0x47a454 = _0x35a16e["dynCall_viiiffii"] = _0x35a16e["asm"]["un"])["apply"](null, arguments);
    }, _0x444704 = _0x35a16e["dynCall_viiifffiii"] = function () {
      return (_0x444704 = _0x35a16e["dynCall_viiifffiii"] = _0x35a16e["asm"]["vn"])["apply"](null, arguments);
    }, _0x3c9878 = _0x35a16e["dynCall_viiiiiffii"] = function () {
      return (_0x3c9878 = _0x35a16e["dynCall_viiiiiffii"] = _0x35a16e["asm"]["wn"])["apply"](null, arguments);
    }, _0x75c06d = _0x35a16e["dynCall_viiffffi"] = function () {
      return (_0x75c06d = _0x35a16e["dynCall_viiffffi"] = _0x35a16e["asm"]["xn"])["apply"](null, arguments);
    }, _0x4a3ea1 = _0x35a16e["dynCall_viiifffi"] = function () {
      return (_0x4a3ea1 = _0x35a16e["dynCall_viiifffi"] = _0x35a16e["asm"]["yn"])["apply"](null, arguments);
    }, _0x4ab356 = _0x35a16e["dynCall_iifii"] = function () {
      return (_0x4ab356 = _0x35a16e["dynCall_iifii"] = _0x35a16e["asm"]["zn"])["apply"](null, arguments);
    }, _0x226137 = _0x35a16e["dynCall_viififi"] = function () {
      return (_0x226137 = _0x35a16e["dynCall_viififi"] = _0x35a16e["asm"]["An"])["apply"](null, arguments);
    }, _0x4ee89d = _0x35a16e["dynCall_fffiifffi"] = function () {
      return (_0x4ee89d = _0x35a16e["dynCall_fffiifffi"] = _0x35a16e["asm"]["Bn"])["apply"](null, arguments);
    }, _0x495cd8 = _0x35a16e["dynCall_iffifffi"] = function () {
      return (_0x495cd8 = _0x35a16e["dynCall_iffifffi"] = _0x35a16e["asm"]["Cn"])["apply"](null, arguments);
    }, _0x2f4383 = _0x35a16e["dynCall_ifffffffi"] = function () {
      return (_0x2f4383 = _0x35a16e["dynCall_ifffffffi"] = _0x35a16e["asm"]["Dn"])["apply"](null, arguments);
    }, _0x54fbfc = _0x35a16e["dynCall_iiffffii"] = function () {
      return (_0x54fbfc = _0x35a16e["dynCall_iiffffii"] = _0x35a16e["asm"]["En"])["apply"](null, arguments);
    }, _0x3017a9 = _0x35a16e["dynCall_iiffffiii"] = function () {
      return (_0x3017a9 = _0x35a16e["dynCall_iiffffiii"] = _0x35a16e["asm"]["Fn"])["apply"](null, arguments);
    }, _0x35f9f8 = _0x35a16e["dynCall_iiiiffffii"] = function () {
      return (_0x35f9f8 = _0x35a16e["dynCall_iiiiffffii"] = _0x35a16e["asm"]["Gn"])["apply"](null, arguments);
    }, _0x381672 = _0x35a16e["dynCall_vifffiii"] = function () {
      return (_0x381672 = _0x35a16e["dynCall_vifffiii"] = _0x35a16e["asm"]["Hn"])["apply"](null, arguments);
    }, _0x136b8e = _0x35a16e["dynCall_ifffiiii"] = function () {
      return (_0x136b8e = _0x35a16e["dynCall_ifffiiii"] = _0x35a16e["asm"]["In"])["apply"](null, arguments);
    }, _0x47645b = _0x35a16e["dynCall_ifffffffiii"] = function () {
      return (_0x47645b = _0x35a16e["dynCall_ifffffffiii"] = _0x35a16e["asm"]["Jn"])["apply"](null, arguments);
    }, _0x2fc21b = _0x35a16e["dynCall_vifffffi"] = function () {
      return (_0x2fc21b = _0x35a16e["dynCall_vifffffi"] = _0x35a16e["asm"]["Kn"])["apply"](null, arguments);
    }, _0x23f5ea = _0x35a16e["dynCall_fffffi"] = function () {
      return (_0x23f5ea = _0x35a16e["dynCall_fffffi"] = _0x35a16e["asm"]["Ln"])["apply"](null, arguments);
    }, _0x454eb3 = _0x35a16e["dynCall_fffffffi"] = function () {
      return (_0x454eb3 = _0x35a16e["dynCall_fffffffi"] = _0x35a16e["asm"]["Mn"])["apply"](null, arguments);
    }, _0x1234fb = _0x35a16e["dynCall_ffffffi"] = function () {
      return (_0x1234fb = _0x35a16e["dynCall_ffffffi"] = _0x35a16e["asm"]["Nn"])["apply"](null, arguments);
    }, _0x57c4c2 = _0x35a16e["dynCall_iiiiiifiiiii"] = function () {
      return (_0x57c4c2 = _0x35a16e["dynCall_iiiiiifiiiii"] = _0x35a16e["asm"]["On"])["apply"](null, arguments);
    }, _0x32a90d = _0x35a16e["dynCall_fififi"] = function () {
      return (_0x32a90d = _0x35a16e["dynCall_fififi"] = _0x35a16e["asm"]["Pn"])["apply"](null, arguments);
    }, _0x21b313 = _0x35a16e["dynCall_vififii"] = function () {
      return (_0x21b313 = _0x35a16e["dynCall_vififii"] = _0x35a16e["asm"]["Qn"])["apply"](null, arguments);
    }, _0x1a83b1 = _0x35a16e["dynCall_vififi"] = function () {
      return (_0x1a83b1 = _0x35a16e["dynCall_vififi"] = _0x35a16e["asm"]["Rn"])["apply"](null, arguments);
    }, _0x2f96aa = _0x35a16e["dynCall_iiiififfiiii"] = function () {
      return (_0x2f96aa = _0x35a16e["dynCall_iiiififfiiii"] = _0x35a16e["asm"]["Sn"])["apply"](null, arguments);
    }, _0x54bcc9 = _0x35a16e["dynCall_iififfiiiiiii"] = function () {
      return (_0x54bcc9 = _0x35a16e["dynCall_iififfiiiiiii"] = _0x35a16e["asm"]["Tn"])["apply"](null, arguments);
    }, _0x4c7b1d = _0x35a16e["dynCall_iiffiii"] = function () {
      return (_0x4c7b1d = _0x35a16e["dynCall_iiffiii"] = _0x35a16e["asm"]["Un"])["apply"](null, arguments);
    }, _0xa52bc4 = _0x35a16e["dynCall_viiifiiii"] = function () {
      return (_0xa52bc4 = _0x35a16e["dynCall_viiifiiii"] = _0x35a16e["asm"]["Vn"])["apply"](null, arguments);
    }, _0x53e4fe = _0x35a16e["dynCall_viifiiii"] = function () {
      return (_0x53e4fe = _0x35a16e["dynCall_viifiiii"] = _0x35a16e["asm"]["Wn"])["apply"](null, arguments);
    }, _0xbf167d = _0x35a16e["dynCall_viiffffii"] = function () {
      return (_0xbf167d = _0x35a16e["dynCall_viiffffii"] = _0x35a16e["asm"]["Xn"])["apply"](null, arguments);
    }, _0x18af7b = _0x35a16e["dynCall_ifii"] = function () {
      return (_0x18af7b = _0x35a16e["dynCall_ifii"] = _0x35a16e["asm"]["Yn"])["apply"](null, arguments);
    }, _0x56c5e2 = _0x35a16e["dynCall_iifiifffi"] = function () {
      return (_0x56c5e2 = _0x35a16e["dynCall_iifiifffi"] = _0x35a16e["asm"]["Zn"])["apply"](null, arguments);
    }, _0x1b8734 = _0x35a16e["dynCall_vfi"] = function () {
      return (_0x1b8734 = _0x35a16e["dynCall_vfi"] = _0x35a16e["asm"]["_n"])["apply"](null, arguments);
    }, _0x578259 = _0x35a16e["dynCall_vdi"] = function () {
      return (_0x578259 = _0x35a16e["dynCall_vdi"] = _0x35a16e["asm"]["$n"])["apply"](null, arguments);
    }, _0x39f2d1 = _0x35a16e["dynCall_idfi"] = function () {
      return (_0x39f2d1 = _0x35a16e["dynCall_idfi"] = _0x35a16e["asm"]["ao"])["apply"](null, arguments);
    }, _0x24b783 = _0x35a16e["dynCall_iidiififi"] = function () {
      return (_0x24b783 = _0x35a16e["dynCall_iidiififi"] = _0x35a16e["asm"]["bo"])["apply"](null, arguments);
    }, _0x316ea4 = _0x35a16e["dynCall_iidffffi"] = function () {
      return (_0x316ea4 = _0x35a16e["dynCall_iidffffi"] = _0x35a16e["asm"]["co"])["apply"](null, arguments);
    }, _0x2c1a31 = _0x35a16e["dynCall_iiiiffi"] = function () {
      return (_0x2c1a31 = _0x35a16e["dynCall_iiiiffi"] = _0x35a16e["asm"]["eo"])["apply"](null, arguments);
    }, _0x2d5e26 = _0x35a16e["dynCall_vifiifi"] = function () {
      return (_0x2d5e26 = _0x35a16e["dynCall_vifiifi"] = _0x35a16e["asm"]["fo"])["apply"](null, arguments);
    }, _0x2e7c10 = _0x35a16e["dynCall_iffi"] = function () {
      return (_0x2e7c10 = _0x35a16e["dynCall_iffi"] = _0x35a16e["asm"]["go"])["apply"](null, arguments);
    }, _0x17b30b = _0x35a16e["dynCall_fiiffii"] = function () {
      return (_0x17b30b = _0x35a16e["dynCall_fiiffii"] = _0x35a16e["asm"]["ho"])["apply"](null, arguments);
    }, _0x2412d5 = _0x35a16e["dynCall_fiiiffii"] = function () {
      return (_0x2412d5 = _0x35a16e["dynCall_fiiiffii"] = _0x35a16e["asm"]["io"])["apply"](null, arguments);
    }, _0x513fe3 = _0x35a16e["dynCall_iiiifffii"] = function () {
      return (_0x513fe3 = _0x35a16e["dynCall_iiiifffii"] = _0x35a16e["asm"]["jo"])["apply"](null, arguments);
    }, _0x1da4ef = _0x35a16e["dynCall_vifiiiii"] = function () {
      return (_0x1da4ef = _0x35a16e["dynCall_vifiiiii"] = _0x35a16e["asm"]["ko"])["apply"](null, arguments);
    }, _0x36a1c3 = _0x35a16e["dynCall_fifffi"] = function () {
      return (_0x36a1c3 = _0x35a16e["dynCall_fifffi"] = _0x35a16e["asm"]["lo"])["apply"](null, arguments);
    }, _0x10f9b5 = _0x35a16e["dynCall_ifffffi"] = function () {
      return (_0x10f9b5 = _0x35a16e["dynCall_ifffffi"] = _0x35a16e["asm"]["mo"])["apply"](null, arguments);
    }, _0x43d485 = _0x35a16e["dynCall_iiiiifi"] = function () {
      return (_0x43d485 = _0x35a16e["dynCall_iiiiifi"] = _0x35a16e["asm"]["no"])["apply"](null, arguments);
    }, _0x33558d = _0x35a16e["dynCall_vififiiii"] = function () {
      return (_0x33558d = _0x35a16e["dynCall_vififiiii"] = _0x35a16e["asm"]["oo"])["apply"](null, arguments);
    }, _0x302f71 = _0x35a16e["dynCall_vififiii"] = function () {
      return (_0x302f71 = _0x35a16e["dynCall_vififiii"] = _0x35a16e["asm"]["po"])["apply"](null, arguments);
    }, _0x5ac415 = _0x35a16e["dynCall_vififfi"] = function () {
      return (_0x5ac415 = _0x35a16e["dynCall_vififfi"] = _0x35a16e["asm"]["qo"])["apply"](null, arguments);
    }, _0x9ec332 = _0x35a16e["dynCall_vifiiii"] = function () {
      return (_0x9ec332 = _0x35a16e["dynCall_vifiiii"] = _0x35a16e["asm"]["ro"])["apply"](null, arguments);
    }, _0x5e3d87 = _0x35a16e["dynCall_vffi"] = function () {
      return (_0x5e3d87 = _0x35a16e["dynCall_vffi"] = _0x35a16e["asm"]["so"])["apply"](null, arguments);
    }, _0x48827f = _0x35a16e["dynCall_viiiifffii"] = function () {
      return (_0x48827f = _0x35a16e["dynCall_viiiifffii"] = _0x35a16e["asm"]["to"])["apply"](null, arguments);
    }, _0xf41ee8 = _0x35a16e["dynCall_iiiiiiiiffiii"] = function () {
      return (_0xf41ee8 = _0x35a16e["dynCall_iiiiiiiiffiii"] = _0x35a16e["asm"]["uo"])["apply"](null, arguments);
    }, _0x192988 = _0x35a16e["dynCall_iiiiifffi"] = function () {
      return (_0x192988 = _0x35a16e["dynCall_iiiiifffi"] = _0x35a16e["asm"]["vo"])["apply"](null, arguments);
    }, _0xe9b344 = _0x35a16e["dynCall_iiiiiiiiiii"] = function () {
      return (_0xe9b344 = _0x35a16e["dynCall_iiiiiiiiiii"] = _0x35a16e["asm"]["wo"])["apply"](null, arguments);
    }, _0x3b15dd = _0x35a16e["dynCall_viiiiffi"] = function () {
      return (_0x3b15dd = _0x35a16e["dynCall_viiiiffi"] = _0x35a16e["asm"]["xo"])["apply"](null, arguments);
    }, _0x3a06f2 = _0x35a16e["dynCall_ffifffi"] = function () {
      return (_0x3a06f2 = _0x35a16e["dynCall_ffifffi"] = _0x35a16e["asm"]["yo"])["apply"](null, arguments);
    }, _0x25d51f = _0x35a16e["dynCall_ffffffffi"] = function () {
      return (_0x25d51f = _0x35a16e["dynCall_ffffffffi"] = _0x35a16e["asm"]["zo"])["apply"](null, arguments);
    }, _0x254a13 = _0x35a16e["dynCall_vifffiiiiii"] = function () {
      return (_0x254a13 = _0x35a16e["dynCall_vifffiiiiii"] = _0x35a16e["asm"]["Ao"])["apply"](null, arguments);
    }, _0x4800f1 = _0x35a16e["dynCall_viififffii"] = function () {
      return (_0x4800f1 = _0x35a16e["dynCall_viififffii"] = _0x35a16e["asm"]["Bo"])["apply"](null, arguments);
    }, _0x29d9f6 = _0x35a16e["dynCall_viiiffiiii"] = function () {
      return (_0x29d9f6 = _0x35a16e["dynCall_viiiffiiii"] = _0x35a16e["asm"]["Co"])["apply"](null, arguments);
    }, _0x2726c1 = _0x35a16e["dynCall_iffiii"] = function () {
      return (_0x2726c1 = _0x35a16e["dynCall_iffiii"] = _0x35a16e["asm"]["Do"])["apply"](null, arguments);
    }, _0x3a06bb = _0x35a16e["dynCall_viiififi"] = function () {
      return (_0x3a06bb = _0x35a16e["dynCall_viiififi"] = _0x35a16e["asm"]["Eo"])["apply"](null, arguments);
    }, _0x14e496 = _0x35a16e["dynCall_vffffffffiiiii"] = function () {
      return (_0x14e496 = _0x35a16e["dynCall_vffffffffiiiii"] = _0x35a16e["asm"]["Fo"])["apply"](null, arguments);
    }, _0x26d83e = _0x35a16e["dynCall_fiifiii"] = function () {
      return (_0x26d83e = _0x35a16e["dynCall_fiifiii"] = _0x35a16e["asm"]["Go"])["apply"](null, arguments);
    }, _0x215f54 = _0x35a16e["dynCall_iiiffifi"] = function () {
      return (_0x215f54 = _0x35a16e["dynCall_iiiffifi"] = _0x35a16e["asm"]["Ho"])["apply"](null, arguments);
    }, _0x585f8f = _0x35a16e["dynCall_iiiffii"] = function () {
      return (_0x585f8f = _0x35a16e["dynCall_iiiffii"] = _0x35a16e["asm"]["Io"])["apply"](null, arguments);
    }, _0x4c44ac = _0x35a16e["dynCall_iiifffffffffiii"] = function () {
      return (_0x4c44ac = _0x35a16e["dynCall_iiifffffffffiii"] = _0x35a16e["asm"]["Jo"])["apply"](null, arguments);
    }, _0x51f7b9 = _0x35a16e["dynCall_vififfffffii"] = function () {
      return (_0x51f7b9 = _0x35a16e["dynCall_vififfffffii"] = _0x35a16e["asm"]["Ko"])["apply"](null, arguments);
    }, _0x808b46 = _0x35a16e["dynCall_iffifffiiiii"] = function () {
      return (_0x808b46 = _0x35a16e["dynCall_iffifffiiiii"] = _0x35a16e["asm"]["Lo"])["apply"](null, arguments);
    }, _0x3fe34d = _0x35a16e["dynCall_fiifffi"] = function () {
      return (_0x3fe34d = _0x35a16e["dynCall_fiifffi"] = _0x35a16e["asm"]["Mo"])["apply"](null, arguments);
    }, _0x5ec351 = _0x35a16e["dynCall_iiffiiffffffiii"] = function () {
      return (_0x5ec351 = _0x35a16e["dynCall_iiffiiffffffiii"] = _0x35a16e["asm"]["No"])["apply"](null, arguments);
    }, _0x425a22 = _0x35a16e["dynCall_iffffii"] = function () {
      return (_0x425a22 = _0x35a16e["dynCall_iffffii"] = _0x35a16e["asm"]["Oo"])["apply"](null, arguments);
    }, _0x2b4a99 = _0x35a16e["dynCall_iififfi"] = function () {
      return (_0x2b4a99 = _0x35a16e["dynCall_iififfi"] = _0x35a16e["asm"]["Po"])["apply"](null, arguments);
    }, _0x553e80 = _0x35a16e["dynCall_vfifiii"] = function () {
      return (_0x553e80 = _0x35a16e["dynCall_vfifiii"] = _0x35a16e["asm"]["Qo"])["apply"](null, arguments);
    }, _0xfaaf9d = _0x35a16e["dynCall_vfifiiiii"] = function () {
      return (_0xfaaf9d = _0x35a16e["dynCall_vfifiiiii"] = _0x35a16e["asm"]["Ro"])["apply"](null, arguments);
    }, _0x915fd = _0x35a16e["dynCall_ifffi"] = function () {
      return (_0x915fd = _0x35a16e["dynCall_ifffi"] = _0x35a16e["asm"]["So"])["apply"](null, arguments);
    }, _0x31ab2c = _0x35a16e["dynCall_iffffi"] = function () {
      return (_0x31ab2c = _0x35a16e["dynCall_iffffi"] = _0x35a16e["asm"]["To"])["apply"](null, arguments);
    }, _0x361b6f = _0x35a16e["dynCall_vfifi"] = function () {
      return (_0x361b6f = _0x35a16e["dynCall_vfifi"] = _0x35a16e["asm"]["Uo"])["apply"](null, arguments);
    }, _0x3909d1 = _0x35a16e["dynCall_ifiiiiiii"] = function () {
      return (_0x3909d1 = _0x35a16e["dynCall_ifiiiiiii"] = _0x35a16e["asm"]["Vo"])["apply"](null, arguments);
    }, _0x305333 = _0x35a16e["dynCall_vfiiiiiii"] = function () {
      return (_0x305333 = _0x35a16e["dynCall_vfiiiiiii"] = _0x35a16e["asm"]["Wo"])["apply"](null, arguments);
    }, _0x34cc7e = _0x35a16e["dynCall_ifiiifiiii"] = function () {
      return (_0x34cc7e = _0x35a16e["dynCall_ifiiifiiii"] = _0x35a16e["asm"]["Xo"])["apply"](null, arguments);
    }, _0x1f75dd = _0x35a16e["dynCall_ififffi"] = function () {
      return (_0x1f75dd = _0x35a16e["dynCall_ififffi"] = _0x35a16e["asm"]["Yo"])["apply"](null, arguments);
    }, _0x18f0f9 = _0x35a16e["dynCall_ifiiiffii"] = function () {
      return (_0x18f0f9 = _0x35a16e["dynCall_ifiiiffii"] = _0x35a16e["asm"]["Zo"])["apply"](null, arguments);
    }, _0xd68cf7 = _0x35a16e["dynCall_ifffiifi"] = function () {
      return (_0xd68cf7 = _0x35a16e["dynCall_ifffiifi"] = _0x35a16e["asm"]["_o"])["apply"](null, arguments);
    }, _0x22fef8 = _0x35a16e["dynCall_ifiiifffii"] = function () {
      return (_0x22fef8 = _0x35a16e["dynCall_ifiiifffii"] = _0x35a16e["asm"]["$o"])["apply"](null, arguments);
    }, _0x314613 = _0x35a16e["dynCall_ifffii"] = function () {
      return (_0x314613 = _0x35a16e["dynCall_ifffii"] = _0x35a16e["asm"]["ap"])["apply"](null, arguments);
    }, _0x5a8015 = _0x35a16e["dynCall_iffffiffiiiiii"] = function () {
      return (_0x5a8015 = _0x35a16e["dynCall_iffffiffiiiiii"] = _0x35a16e["asm"]["bp"])["apply"](null, arguments);
    }, _0x2593c7 = _0x35a16e["dynCall_iffffiiiii"] = function () {
      return (_0x2593c7 = _0x35a16e["dynCall_iffffiiiii"] = _0x35a16e["asm"]["cp"])["apply"](null, arguments);
    }, _0xd05b21 = _0x35a16e["dynCall_iiffffffifiiifi"] = function () {
      return (_0xd05b21 = _0x35a16e["dynCall_iiffffffifiiifi"] = _0x35a16e["asm"]["dp"])["apply"](null, arguments);
    }, _0x40f89f = _0x35a16e["dynCall_viiffifi"] = function () {
      return (_0x40f89f = _0x35a16e["dynCall_viiffifi"] = _0x35a16e["asm"]["ep"])["apply"](null, arguments);
    }, _0x46ebb1 = _0x35a16e["dynCall_viiffiffi"] = function () {
      return (_0x46ebb1 = _0x35a16e["dynCall_viiffiffi"] = _0x35a16e["asm"]["fp"])["apply"](null, arguments);
    }, _0x336aba = _0x35a16e["dynCall_vffffii"] = function () {
      return (_0x336aba = _0x35a16e["dynCall_vffffii"] = _0x35a16e["asm"]["gp"])["apply"](null, arguments);
    }, _0x5bcfa8 = _0x35a16e["dynCall_fiiifi"] = function () {
      return (_0x5bcfa8 = _0x35a16e["dynCall_fiiifi"] = _0x35a16e["asm"]["hp"])["apply"](null, arguments);
    }, _0x4afb9a = _0x35a16e["dynCall_vifffffiffi"] = function () {
      return (_0x4afb9a = _0x35a16e["dynCall_vifffffiffi"] = _0x35a16e["asm"]["ip"])["apply"](null, arguments);
    }, _0x1eabce = _0x35a16e["dynCall_iifffffffifi"] = function () {
      return (_0x1eabce = _0x35a16e["dynCall_iifffffffifi"] = _0x35a16e["asm"]["jp"])["apply"](null, arguments);
    }, _0x5ae852 = _0x35a16e["dynCall_fiffifi"] = function () {
      return (_0x5ae852 = _0x35a16e["dynCall_fiffifi"] = _0x35a16e["asm"]["kp"])["apply"](null, arguments);
    }, _0x3fa591 = _0x35a16e["dynCall_iifffffi"] = function () {
      return (_0x3fa591 = _0x35a16e["dynCall_iifffffi"] = _0x35a16e["asm"]["lp"])["apply"](null, arguments);
    }, _0x17a584 = _0x35a16e["dynCall_fifii"] = function () {
      return (_0x17a584 = _0x35a16e["dynCall_fifii"] = _0x35a16e["asm"]["mp"])["apply"](null, arguments);
    }, _0x4c1960 = _0x35a16e["dynCall_iifffii"] = function () {
      return (_0x4c1960 = _0x35a16e["dynCall_iifffii"] = _0x35a16e["asm"]["np"])["apply"](null, arguments);
    }, _0x5e5192 = _0x35a16e["dynCall_iiffifi"] = function () {
      return (_0x5e5192 = _0x35a16e["dynCall_iiffifi"] = _0x35a16e["asm"]["op"])["apply"](null, arguments);
    }, _0x446cbf = _0x35a16e["dynCall_vffffiiffi"] = function () {
      return (_0x446cbf = _0x35a16e["dynCall_vffffiiffi"] = _0x35a16e["asm"]["pp"])["apply"](null, arguments);
    }, _0xbe6b24 = _0x35a16e["dynCall_iffffffiii"] = function () {
      return (_0xbe6b24 = _0x35a16e["dynCall_iffffffiii"] = _0x35a16e["asm"]["qp"])["apply"](null, arguments);
    }, _0x263565 = _0x35a16e["dynCall_iiifiiffffi"] = function () {
      return (_0x263565 = _0x35a16e["dynCall_iiifiiffffi"] = _0x35a16e["asm"]["rp"])["apply"](null, arguments);
    }, _0x2bb2cd = _0x35a16e["dynCall_vffii"] = function () {
      return (_0x2bb2cd = _0x35a16e["dynCall_vffii"] = _0x35a16e["asm"]["sp"])["apply"](null, arguments);
    }, _0x50151e = _0x35a16e["dynCall_viifffffifffi"] = function () {
      return (_0x50151e = _0x35a16e["dynCall_viifffffifffi"] = _0x35a16e["asm"]["tp"])["apply"](null, arguments);
    }, _0x4915a7 = _0x35a16e["dynCall_viffiiffi"] = function () {
      return (_0x4915a7 = _0x35a16e["dynCall_viffiiffi"] = _0x35a16e["asm"]["up"])["apply"](null, arguments);
    }, _0x412463 = _0x35a16e["dynCall_iffiiiiiii"] = function () {
      return (_0x412463 = _0x35a16e["dynCall_iffiiiiiii"] = _0x35a16e["asm"]["vp"])["apply"](null, arguments);
    }, _0x161a7d = _0x35a16e["dynCall_iffiiiiii"] = function () {
      return (_0x161a7d = _0x35a16e["dynCall_iffiiiiii"] = _0x35a16e["asm"]["wp"])["apply"](null, arguments);
    }, _0x5415d7 = _0x35a16e["dynCall_ffffffii"] = function () {
      return (_0x5415d7 = _0x35a16e["dynCall_ffffffii"] = _0x35a16e["asm"]["xp"])["apply"](null, arguments);
    }, _0x3a07c3 = _0x35a16e["dynCall_ifffffffffi"] = function () {
      return (_0x3a07c3 = _0x35a16e["dynCall_ifffffffffi"] = _0x35a16e["asm"]["yp"])["apply"](null, arguments);
    }, _0x2f3261 = _0x35a16e["dynCall_vfffiii"] = function () {
      return (_0x2f3261 = _0x35a16e["dynCall_vfffiii"] = _0x35a16e["asm"]["zp"])["apply"](null, arguments);
    }, _0x1063c9 = _0x35a16e["dynCall_ifffffffffii"] = function () {
      return (_0x1063c9 = _0x35a16e["dynCall_ifffffffffii"] = _0x35a16e["asm"]["Ap"])["apply"](null, arguments);
    }, _0x53a197 = _0x35a16e["dynCall_ifffffffiiiii"] = function () {
      return (_0x53a197 = _0x35a16e["dynCall_ifffffffiiiii"] = _0x35a16e["asm"]["Bp"])["apply"](null, arguments);
    }, _0x594e6e = _0x35a16e["dynCall_iffii"] = function () {
      return (_0x594e6e = _0x35a16e["dynCall_iffii"] = _0x35a16e["asm"]["Cp"])["apply"](null, arguments);
    }, _0x594106 = _0x35a16e["dynCall_iififi"] = function () {
      return (_0x594106 = _0x35a16e["dynCall_iififi"] = _0x35a16e["asm"]["Dp"])["apply"](null, arguments);
    }, _0x29f4ea = _0x35a16e["dynCall_viiiiiffiii"] = function () {
      return (_0x29f4ea = _0x35a16e["dynCall_viiiiiffiii"] = _0x35a16e["asm"]["Ep"])["apply"](null, arguments);
    }, _0x4138fd = _0x35a16e["dynCall_iiifffi"] = function () {
      return (_0x4138fd = _0x35a16e["dynCall_iiifffi"] = _0x35a16e["asm"]["Fp"])["apply"](null, arguments);
    }, _0x3e604d = _0x35a16e["dynCall_vfifiiiiii"] = function () {
      return (_0x3e604d = _0x35a16e["dynCall_vfifiiiiii"] = _0x35a16e["asm"]["Gp"])["apply"](null, arguments);
    }, _0x486132 = _0x35a16e["dynCall_fffii"] = function () {
      return (_0x486132 = _0x35a16e["dynCall_fffii"] = _0x35a16e["asm"]["Hp"])["apply"](null, arguments);
    }, _0x324475 = _0x35a16e["dynCall_vffffffiii"] = function () {
      return (_0x324475 = _0x35a16e["dynCall_vffffffiii"] = _0x35a16e["asm"]["Ip"])["apply"](null, arguments);
    }, _0x314251 = _0x35a16e["dynCall_ffiffffffi"] = function () {
      return (_0x314251 = _0x35a16e["dynCall_ffiffffffi"] = _0x35a16e["asm"]["Jp"])["apply"](null, arguments);
    }, _0x1adb54 = _0x35a16e["dynCall_vifffffiiiiiiii"] = function () {
      return (_0x1adb54 = _0x35a16e["dynCall_vifffffiiiiiiii"] = _0x35a16e["asm"]["Kp"])["apply"](null, arguments);
    }, _0x28d9c3 = _0x35a16e["dynCall_iiiiiifffi"] = function () {
      return (_0x28d9c3 = _0x35a16e["dynCall_iiiiiifffi"] = _0x35a16e["asm"]["Lp"])["apply"](null, arguments);
    }, _0x413631 = _0x35a16e["dynCall_viifffffiiii"] = function () {
      return (_0x413631 = _0x35a16e["dynCall_viifffffiiii"] = _0x35a16e["asm"]["Mp"])["apply"](null, arguments);
    }, _0x4a2379 = _0x35a16e["dynCall_iiiifffi"] = function () {
      return (_0x4a2379 = _0x35a16e["dynCall_iiiifffi"] = _0x35a16e["asm"]["Np"])["apply"](null, arguments);
    }, _0x13141d = _0x35a16e["dynCall_viiiiiiifi"] = function () {
      return (_0x13141d = _0x35a16e["dynCall_viiiiiiifi"] = _0x35a16e["asm"]["Op"])["apply"](null, arguments);
    }, _0x183b73 = _0x35a16e["dynCall_viiiffffi"] = function () {
      return (_0x183b73 = _0x35a16e["dynCall_viiiffffi"] = _0x35a16e["asm"]["Pp"])["apply"](null, arguments);
    }, _0x4393e7 = _0x35a16e["dynCall_viiiiiifi"] = function () {
      return (_0x4393e7 = _0x35a16e["dynCall_viiiiiifi"] = _0x35a16e["asm"]["Qp"])["apply"](null, arguments);
    }, _0x30c1ac = _0x35a16e["dynCall_iiifiiiffi"] = function () {
      return (_0x30c1ac = _0x35a16e["dynCall_iiifiiiffi"] = _0x35a16e["asm"]["Rp"])["apply"](null, arguments);
    }, _0x2f6b6d = _0x35a16e["dynCall_viiiifffffii"] = function () {
      return (_0x2f6b6d = _0x35a16e["dynCall_viiiifffffii"] = _0x35a16e["asm"]["Sp"])["apply"](null, arguments);
    }, _0x3d76ce = _0x35a16e["dynCall_vifiiiiii"] = function () {
      return (_0x3d76ce = _0x35a16e["dynCall_vifiiiiii"] = _0x35a16e["asm"]["Tp"])["apply"](null, arguments);
    }, _0x5e5257 = _0x35a16e["dynCall_iifiiii"] = function () {
      return (_0x5e5257 = _0x35a16e["dynCall_iifiiii"] = _0x35a16e["asm"]["Up"])["apply"](null, arguments);
    }, _0x50581a = _0x35a16e["dynCall_di"] = function () {
      return (_0x50581a = _0x35a16e["dynCall_di"] = _0x35a16e["asm"]["Vp"])["apply"](null, arguments);
    }, _0x395e77 = _0x35a16e["dynCall_vifffffffi"] = function () {
      return (_0x395e77 = _0x35a16e["dynCall_vifffffffi"] = _0x35a16e["asm"]["Wp"])["apply"](null, arguments);
    }, _0x59a70b = _0x35a16e["dynCall_fiiiii"] = function () {
      return (_0x59a70b = _0x35a16e["dynCall_fiiiii"] = _0x35a16e["asm"]["Xp"])["apply"](null, arguments);
    }, _0x19bfde = _0x35a16e["dynCall_iiiifiiii"] = function () {
      return (_0x19bfde = _0x35a16e["dynCall_iiiifiiii"] = _0x35a16e["asm"]["Yp"])["apply"](null, arguments);
    }, _0x3bcfd2 = _0x35a16e["dynCall_iiiiifffii"] = function () {
      return (_0x3bcfd2 = _0x35a16e["dynCall_iiiiifffii"] = _0x35a16e["asm"]["Zp"])["apply"](null, arguments);
    }, _0x32b90f = _0x35a16e["dynCall_iiiffiffi"] = function () {
      return (_0x32b90f = _0x35a16e["dynCall_iiiffiffi"] = _0x35a16e["asm"]["_p"])["apply"](null, arguments);
    }, _0x132190 = _0x35a16e["dynCall_viiffffffiii"] = function () {
      return (_0x132190 = _0x35a16e["dynCall_viiffffffiii"] = _0x35a16e["asm"]["$p"])["apply"](null, arguments);
    }, _0x2cd56a = _0x35a16e["dynCall_iiiffffffiii"] = function () {
      return (_0x2cd56a = _0x35a16e["dynCall_iiiffffffiii"] = _0x35a16e["asm"]["aq"])["apply"](null, arguments);
    }, _0x1c4348 = _0x35a16e["dynCall_vifiiffii"] = function () {
      return (_0x1c4348 = _0x35a16e["dynCall_vifiiffii"] = _0x35a16e["asm"]["bq"])["apply"](null, arguments);
    }, _0x2aacf9 = _0x35a16e["dynCall_iiffiifi"] = function () {
      return (_0x2aacf9 = _0x35a16e["dynCall_iiffiifi"] = _0x35a16e["asm"]["cq"])["apply"](null, arguments);
    }, _0x54d2b6 = _0x35a16e["dynCall_iifffffii"] = function () {
      return (_0x54d2b6 = _0x35a16e["dynCall_iifffffii"] = _0x35a16e["asm"]["dq"])["apply"](null, arguments);
    }, _0xbad036 = _0x35a16e["dynCall_fifffffi"] = function () {
      return (_0xbad036 = _0x35a16e["dynCall_fifffffi"] = _0x35a16e["asm"]["eq"])["apply"](null, arguments);
    }, _0x54f583 = _0x35a16e["dynCall_vfffffiii"] = function () {
      return (_0x54f583 = _0x35a16e["dynCall_vfffffiii"] = _0x35a16e["asm"]["fq"])["apply"](null, arguments);
    }, _0x462753 = _0x35a16e["dynCall_viiiffffffiii"] = function () {
      return (_0x462753 = _0x35a16e["dynCall_viiiffffffiii"] = _0x35a16e["asm"]["gq"])["apply"](null, arguments);
    }, _0x41949c = _0x35a16e["dynCall_vfffffffii"] = function () {
      return (_0x41949c = _0x35a16e["dynCall_vfffffffii"] = _0x35a16e["asm"]["hq"])["apply"](null, arguments);
    }, _0x484f2f = _0x35a16e["dynCall_vffiiiii"] = function () {
      return (_0x484f2f = _0x35a16e["dynCall_vffiiiii"] = _0x35a16e["asm"]["iq"])["apply"](null, arguments);
    }, _0x57f813 = _0x35a16e["dynCall_fiffii"] = function () {
      return (_0x57f813 = _0x35a16e["dynCall_fiffii"] = _0x35a16e["asm"]["jq"])["apply"](null, arguments);
    }, _0x4bade9 = _0x35a16e["dynCall_fififfiiifi"] = function () {
      return (_0x4bade9 = _0x35a16e["dynCall_fififfiiifi"] = _0x35a16e["asm"]["kq"])["apply"](null, arguments);
    }, _0x3e27b2 = _0x35a16e["dynCall_fififffffi"] = function () {
      return (_0x3e27b2 = _0x35a16e["dynCall_fififffffi"] = _0x35a16e["asm"]["lq"])["apply"](null, arguments);
    }, _0x8062ee = _0x35a16e["dynCall_iiifiifii"] = function () {
      return (_0x8062ee = _0x35a16e["dynCall_iiifiifii"] = _0x35a16e["asm"]["mq"])["apply"](null, arguments);
    }, _0x102b24 = _0x35a16e["dynCall_iiiffffii"] = function () {
      return (_0x102b24 = _0x35a16e["dynCall_iiiffffii"] = _0x35a16e["asm"]["nq"])["apply"](null, arguments);
    }, _0x2860e8 = _0x35a16e["dynCall_ffii"] = function () {
      return (_0x2860e8 = _0x35a16e["dynCall_ffii"] = _0x35a16e["asm"]["oq"])["apply"](null, arguments);
    }, _0x302158 = _0x35a16e["dynCall_fiiiifii"] = function () {
      return (_0x302158 = _0x35a16e["dynCall_fiiiifii"] = _0x35a16e["asm"]["pq"])["apply"](null, arguments);
    }, _0x433398 = _0x35a16e["dynCall_fiifii"] = function () {
      return (_0x433398 = _0x35a16e["dynCall_fiifii"] = _0x35a16e["asm"]["qq"])["apply"](null, arguments);
    }, _0x5384d7 = _0x35a16e["dynCall_iiififffi"] = function () {
      return (_0x5384d7 = _0x35a16e["dynCall_iiififffi"] = _0x35a16e["asm"]["rq"])["apply"](null, arguments);
    }, _0x16f86b = _0x35a16e["dynCall_viffifiiii"] = function () {
      return (_0x16f86b = _0x35a16e["dynCall_viffifiiii"] = _0x35a16e["asm"]["sq"])["apply"](null, arguments);
    }, _0x2d111b = _0x35a16e["dynCall_viiffifffii"] = function () {
      return (_0x2d111b = _0x35a16e["dynCall_viiffifffii"] = _0x35a16e["asm"]["tq"])["apply"](null, arguments);
    }, _0x16cc66 = _0x35a16e["dynCall_fiiffifffiiii"] = function () {
      return (_0x16cc66 = _0x35a16e["dynCall_fiiffifffiiii"] = _0x35a16e["asm"]["uq"])["apply"](null, arguments);
    }, _0x2378e1 = _0x35a16e["dynCall_iiiffiffii"] = function () {
      return (_0x2378e1 = _0x35a16e["dynCall_iiiffiffii"] = _0x35a16e["asm"]["vq"])["apply"](null, arguments);
    }, _0x479458 = _0x35a16e["dynCall_fiiffiii"] = function () {
      return (_0x479458 = _0x35a16e["dynCall_fiiffiii"] = _0x35a16e["asm"]["wq"])["apply"](null, arguments);
    }, _0x4f3654 = _0x35a16e["dynCall_viffifffi"] = function () {
      return (_0x4f3654 = _0x35a16e["dynCall_viffifffi"] = _0x35a16e["asm"]["xq"])["apply"](null, arguments);
    }, _0x35c781 = _0x35a16e["dynCall_fiffffiii"] = function () {
      return (_0x35c781 = _0x35a16e["dynCall_fiffffiii"] = _0x35a16e["asm"]["yq"])["apply"](null, arguments);
    }, _0x48606f = _0x35a16e["dynCall_fiffffii"] = function () {
      return (_0x48606f = _0x35a16e["dynCall_fiffffii"] = _0x35a16e["asm"]["zq"])["apply"](null, arguments);
    }, _0x3fd3a4 = _0x35a16e["dynCall_vifiiiiiiii"] = function () {
      return (_0x3fd3a4 = _0x35a16e["dynCall_vifiiiiiiii"] = _0x35a16e["asm"]["Aq"])["apply"](null, arguments);
    }, _0x3daae4 = _0x35a16e["dynCall_iiffiiiii"] = function () {
      return (_0x3daae4 = _0x35a16e["dynCall_iiffiiiii"] = _0x35a16e["asm"]["Bq"])["apply"](null, arguments);
    }, _0x13c4b2 = _0x35a16e["dynCall_fiiiiii"] = function () {
      return (_0x13c4b2 = _0x35a16e["dynCall_fiiiiii"] = _0x35a16e["asm"]["Cq"])["apply"](null, arguments);
    }, _0x2fa878 = _0x35a16e["dynCall_jiiffi"] = function () {
      return (_0x2fa878 = _0x35a16e["dynCall_jiiffi"] = _0x35a16e["asm"]["Dq"])["apply"](null, arguments);
    }, _0x29984a = _0x35a16e["dynCall_iiffffffi"] = function () {
      return (_0x29984a = _0x35a16e["dynCall_iiffffffi"] = _0x35a16e["asm"]["Eq"])["apply"](null, arguments);
    }, _0x5727c8 = _0x35a16e["dynCall_iiffiffi"] = function () {
      return (_0x5727c8 = _0x35a16e["dynCall_iiffiffi"] = _0x35a16e["asm"]["Fq"])["apply"](null, arguments);
    }, _0x53c931 = _0x35a16e["dynCall_vifffiiii"] = function () {
      return (_0x53c931 = _0x35a16e["dynCall_vifffiiii"] = _0x35a16e["asm"]["Gq"])["apply"](null, arguments);
    }, _0x5a956d = _0x35a16e["dynCall_iiifffii"] = function () {
      return (_0x5a956d = _0x35a16e["dynCall_iiifffii"] = _0x35a16e["asm"]["Hq"])["apply"](null, arguments);
    }, _0xc2b041 = _0x35a16e["dynCall_iiffffffii"] = function () {
      return (_0xc2b041 = _0x35a16e["dynCall_iiffffffii"] = _0x35a16e["asm"]["Iq"])["apply"](null, arguments);
    }, _0x149206 = _0x35a16e["dynCall_iiiiffii"] = function () {
      return (_0x149206 = _0x35a16e["dynCall_iiiiffii"] = _0x35a16e["asm"]["Jq"])["apply"](null, arguments);
    }, _0x2a4ef1 = _0x35a16e["dynCall_iiifffiiiiiii"] = function () {
      return (_0x2a4ef1 = _0x35a16e["dynCall_iiifffiiiiiii"] = _0x35a16e["asm"]["Kq"])["apply"](null, arguments);
    }, _0x3cca66 = _0x35a16e["dynCall_viiiifffffi"] = function () {
      return (_0x3cca66 = _0x35a16e["dynCall_viiiifffffi"] = _0x35a16e["asm"]["Lq"])["apply"](null, arguments);
    }, _0x493ab3 = _0x35a16e["dynCall_viiffii"] = function () {
      return (_0x493ab3 = _0x35a16e["dynCall_viiffii"] = _0x35a16e["asm"]["Mq"])["apply"](null, arguments);
    }, _0x507972 = _0x35a16e["dynCall_viififfi"] = function () {
      return (_0x507972 = _0x35a16e["dynCall_viififfi"] = _0x35a16e["asm"]["Nq"])["apply"](null, arguments);
    }, _0x68f75f = _0x35a16e["dynCall_iiffiiii"] = function () {
      return (_0x68f75f = _0x35a16e["dynCall_iiffiiii"] = _0x35a16e["asm"]["Oq"])["apply"](null, arguments);
    }, _0x356231 = _0x35a16e["dynCall_iiififfi"] = function () {
      return (_0x356231 = _0x35a16e["dynCall_iiififfi"] = _0x35a16e["asm"]["Pq"])["apply"](null, arguments);
    }, _0xe0dd38 = _0x35a16e["dynCall_iiififififfi"] = function () {
      return (_0xe0dd38 = _0x35a16e["dynCall_iiififififfi"] = _0x35a16e["asm"]["Qq"])["apply"](null, arguments);
    }, _0x412cbb = _0x35a16e["dynCall_iffffffffi"] = function () {
      return (_0x412cbb = _0x35a16e["dynCall_iffffffffi"] = _0x35a16e["asm"]["Rq"])["apply"](null, arguments);
    }, _0x2f3722 = _0x35a16e["dynCall_ifiii"] = function () {
      return (_0x2f3722 = _0x35a16e["dynCall_ifiii"] = _0x35a16e["asm"]["Sq"])["apply"](null, arguments);
    }, _0x46cfe5 = _0x35a16e["dynCall_fiffiii"] = function () {
      return (_0x46cfe5 = _0x35a16e["dynCall_fiffiii"] = _0x35a16e["asm"]["Tq"])["apply"](null, arguments);
    }, _0x221a45 = _0x35a16e["dynCall_ififfii"] = function () {
      return (_0x221a45 = _0x35a16e["dynCall_ififfii"] = _0x35a16e["asm"]["Uq"])["apply"](null, arguments);
    }, _0x4c7bc2 = _0x35a16e["dynCall_iiiiffiiiii"] = function () {
      return (_0x4c7bc2 = _0x35a16e["dynCall_iiiiffiiiii"] = _0x35a16e["asm"]["Vq"])["apply"](null, arguments);
    }, _0x49bbab = _0x35a16e["dynCall_iiiffifiiii"] = function () {
      return (_0x49bbab = _0x35a16e["dynCall_iiiffifiiii"] = _0x35a16e["asm"]["Wq"])["apply"](null, arguments);
    }, _0x24c2d3 = _0x35a16e["dynCall_ffiiffiiii"] = function () {
      return (_0x24c2d3 = _0x35a16e["dynCall_ffiiffiiii"] = _0x35a16e["asm"]["Xq"])["apply"](null, arguments);
    }, _0x2ed7c9 = _0x35a16e["dynCall_viffffiiii"] = function () {
      return (_0x2ed7c9 = _0x35a16e["dynCall_viffffiiii"] = _0x35a16e["asm"]["Yq"])["apply"](null, arguments);
    }, _0x43e042 = _0x35a16e["dynCall_ffififffiii"] = function () {
      return (_0x43e042 = _0x35a16e["dynCall_ffififffiii"] = _0x35a16e["asm"]["Zq"])["apply"](null, arguments);
    }, _0x98169c = _0x35a16e["dynCall_iifiiiiii"] = function () {
      return (_0x98169c = _0x35a16e["dynCall_iifiiiiii"] = _0x35a16e["asm"]["_q"])["apply"](null, arguments);
    }, _0x58cd15 = _0x35a16e["dynCall_viiiffifii"] = function () {
      return (_0x58cd15 = _0x35a16e["dynCall_viiiffifii"] = _0x35a16e["asm"]["$q"])["apply"](null, arguments);
    }, _0x30c5e6 = _0x35a16e["dynCall_vffffiii"] = function () {
      return (_0x30c5e6 = _0x35a16e["dynCall_vffffiii"] = _0x35a16e["asm"]["ar"])["apply"](null, arguments);
    }, _0x3f9b36 = _0x35a16e["dynCall_viifffiiifi"] = function () {
      return (_0x3f9b36 = _0x35a16e["dynCall_viifffiiifi"] = _0x35a16e["asm"]["br"])["apply"](null, arguments);
    }, _0x535f4b = _0x35a16e["dynCall_vififiiiiii"] = function () {
      return (_0x535f4b = _0x35a16e["dynCall_vififiiiiii"] = _0x35a16e["asm"]["cr"])["apply"](null, arguments);
    }, _0x45c2bd = _0x35a16e["dynCall_ififfi"] = function () {
      return (_0x45c2bd = _0x35a16e["dynCall_ififfi"] = _0x35a16e["asm"]["dr"])["apply"](null, arguments);
    }, _0x434560 = _0x35a16e["dynCall_viffffiiiii"] = function () {
      return (_0x434560 = _0x35a16e["dynCall_viffffiiiii"] = _0x35a16e["asm"]["er"])["apply"](null, arguments);
    }, _0x5bb329 = _0x35a16e["dynCall_iffffffiiiii"] = function () {
      return (_0x5bb329 = _0x35a16e["dynCall_iffffffiiiii"] = _0x35a16e["asm"]["fr"])["apply"](null, arguments);
    }, _0x24c357 = _0x35a16e["dynCall_vfiii"] = function () {
      return (_0x24c357 = _0x35a16e["dynCall_vfiii"] = _0x35a16e["asm"]["gr"])["apply"](null, arguments);
    }, _0x102e8b = _0x35a16e["dynCall_ijffii"] = function () {
      return (_0x102e8b = _0x35a16e["dynCall_ijffii"] = _0x35a16e["asm"]["hr"])["apply"](null, arguments);
    }, _0x170dea = _0x35a16e["dynCall_iiiiiffiii"] = function () {
      return (_0x170dea = _0x35a16e["dynCall_iiiiiffiii"] = _0x35a16e["asm"]["ir"])["apply"](null, arguments);
    }, _0xd10d1d = _0x35a16e["dynCall_fiiiifiiii"] = function () {
      return (_0xd10d1d = _0x35a16e["dynCall_fiiiifiiii"] = _0x35a16e["asm"]["jr"])["apply"](null, arguments);
    }, _0x57a3da = _0x35a16e["dynCall_viifffffffiii"] = function () {
      return (_0x57a3da = _0x35a16e["dynCall_viifffffffiii"] = _0x35a16e["asm"]["kr"])["apply"](null, arguments);
    }, _0x2030d4 = _0x35a16e["dynCall_viiiffifi"] = function () {
      return (_0x2030d4 = _0x35a16e["dynCall_viiiffifi"] = _0x35a16e["asm"]["lr"])["apply"](null, arguments);
    }, _0x1cb0f4 = _0x35a16e["dynCall_iififii"] = function () {
      return (_0x1cb0f4 = _0x35a16e["dynCall_iififii"] = _0x35a16e["asm"]["mr"])["apply"](null, arguments);
    }, _0x1c48de = _0x35a16e["dynCall_iifiifi"] = function () {
      return (_0x1c48de = _0x35a16e["dynCall_iifiifi"] = _0x35a16e["asm"]["nr"])["apply"](null, arguments);
    }, _0x51d7c5 = _0x35a16e["dynCall_viiffiffffi"] = function () {
      return (_0x51d7c5 = _0x35a16e["dynCall_viiffiffffi"] = _0x35a16e["asm"]["or"])["apply"](null, arguments);
    }, _0x4fd710 = _0x35a16e["dynCall_fidi"] = function () {
      return (_0x4fd710 = _0x35a16e["dynCall_fidi"] = _0x35a16e["asm"]["pr"])["apply"](null, arguments);
    }, _0x4fe91a = _0x35a16e["dynCall_viidii"] = function () {
      return (_0x4fe91a = _0x35a16e["dynCall_viidii"] = _0x35a16e["asm"]["qr"])["apply"](null, arguments);
    }, _0x49da7d = _0x35a16e["dynCall_iidfffiiii"] = function () {
      return (_0x49da7d = _0x35a16e["dynCall_iidfffiiii"] = _0x35a16e["asm"]["rr"])["apply"](null, arguments);
    }, _0x4606f3 = _0x35a16e["dynCall_idfffifiiii"] = function () {
      return (_0x4606f3 = _0x35a16e["dynCall_idfffifiiii"] = _0x35a16e["asm"]["sr"])["apply"](null, arguments);
    }, _0x33a987 = _0x35a16e["dynCall_vidddi"] = function () {
      return (_0x33a987 = _0x35a16e["dynCall_vidddi"] = _0x35a16e["asm"]["tr"])["apply"](null, arguments);
    }, _0x2524f6 = _0x35a16e["dynCall_viffifi"] = function () {
      return (_0x2524f6 = _0x35a16e["dynCall_viffifi"] = _0x35a16e["asm"]["ur"])["apply"](null, arguments);
    }, _0x2c337a = _0x35a16e["dynCall_vffiii"] = function () {
      return (_0x2c337a = _0x35a16e["dynCall_vffiii"] = _0x35a16e["asm"]["vr"])["apply"](null, arguments);
    }, _0x7357a3 = _0x35a16e["dynCall_fiiiiiiffi"] = function () {
      return (_0x7357a3 = _0x35a16e["dynCall_fiiiiiiffi"] = _0x35a16e["asm"]["wr"])["apply"](null, arguments);
    }, _0x1c0ea2 = _0x35a16e["dynCall_iiiffffiii"] = function () {
      return (_0x1c0ea2 = _0x35a16e["dynCall_iiiffffiii"] = _0x35a16e["asm"]["xr"])["apply"](null, arguments);
    }, _0x4debda = _0x35a16e["dynCall_iiifffififi"] = function () {
      return (_0x4debda = _0x35a16e["dynCall_iiifffififi"] = _0x35a16e["asm"]["yr"])["apply"](null, arguments);
    }, _0x321509 = _0x35a16e["dynCall_iiifffffiii"] = function () {
      return (_0x321509 = _0x35a16e["dynCall_iiifffffiii"] = _0x35a16e["asm"]["zr"])["apply"](null, arguments);
    }, _0x2d9392 = _0x35a16e["dynCall_iiiffffifiiii"] = function () {
      return (_0x2d9392 = _0x35a16e["dynCall_iiiffffifiiii"] = _0x35a16e["asm"]["Ar"])["apply"](null, arguments);
    }, _0x47f1ee = _0x35a16e["dynCall_iifffiii"] = function () {
      return (_0x47f1ee = _0x35a16e["dynCall_iifffiii"] = _0x35a16e["asm"]["Br"])["apply"](null, arguments);
    }, _0x1a7bc1 = _0x35a16e["dynCall_fffffii"] = function () {
      return (_0x1a7bc1 = _0x35a16e["dynCall_fffffii"] = _0x35a16e["asm"]["Cr"])["apply"](null, arguments);
    }, _0x2d89cb = _0x35a16e["dynCall_ffiiiiii"] = function () {
      return (_0x2d89cb = _0x35a16e["dynCall_ffiiiiii"] = _0x35a16e["asm"]["Dr"])["apply"](null, arguments);
    }, _0x561339 = _0x35a16e["dynCall_ffiiii"] = function () {
      return (_0x561339 = _0x35a16e["dynCall_ffiiii"] = _0x35a16e["asm"]["Er"])["apply"](null, arguments);
    }, _0x32c324 = _0x35a16e["dynCall_ffiii"] = function () {
      return (_0x32c324 = _0x35a16e["dynCall_ffiii"] = _0x35a16e["asm"]["Fr"])["apply"](null, arguments);
    }, _0xece2c0 = _0x35a16e["dynCall_fiiffiiiii"] = function () {
      return (_0xece2c0 = _0x35a16e["dynCall_fiiffiiiii"] = _0x35a16e["asm"]["Gr"])["apply"](null, arguments);
    }, _0x13cd34 = _0x35a16e["dynCall_fffiifiiii"] = function () {
      return (_0x13cd34 = _0x35a16e["dynCall_fffiifiiii"] = _0x35a16e["asm"]["Hr"])["apply"](null, arguments);
    }, _0x57e90e = _0x35a16e["dynCall_vffiiii"] = function () {
      return (_0x57e90e = _0x35a16e["dynCall_vffiiii"] = _0x35a16e["asm"]["Ir"])["apply"](null, arguments);
    }, _0x2ca940 = _0x35a16e["dynCall_iffiifi"] = function () {
      return (_0x2ca940 = _0x35a16e["dynCall_iffiifi"] = _0x35a16e["asm"]["Jr"])["apply"](null, arguments);
    }, _0x58e485 = _0x35a16e["dynCall_ififi"] = function () {
      return (_0x58e485 = _0x35a16e["dynCall_ififi"] = _0x35a16e["asm"]["Kr"])["apply"](null, arguments);
    }, _0x3dde63 = _0x35a16e["dynCall_ffffii"] = function () {
      return (_0x3dde63 = _0x35a16e["dynCall_ffffii"] = _0x35a16e["asm"]["Lr"])["apply"](null, arguments);
    }, _0x100d50 = _0x35a16e["dynCall_iiiiifiii"] = function () {
      return (_0x100d50 = _0x35a16e["dynCall_iiiiifiii"] = _0x35a16e["asm"]["Mr"])["apply"](null, arguments);
    }, _0x3c4265 = _0x35a16e["dynCall_vifffffiii"] = function () {
      return (_0x3c4265 = _0x35a16e["dynCall_vifffffiii"] = _0x35a16e["asm"]["Nr"])["apply"](null, arguments);
    }, _0x58ab3c = _0x35a16e["dynCall_viffffiii"] = function () {
      return (_0x58ab3c = _0x35a16e["dynCall_viffffiii"] = _0x35a16e["asm"]["Or"])["apply"](null, arguments);
    }, _0x4862f6 = _0x35a16e["dynCall_viiffiiii"] = function () {
      return (_0x4862f6 = _0x35a16e["dynCall_viiffiiii"] = _0x35a16e["asm"]["Pr"])["apply"](null, arguments);
    }, _0x15c83 = _0x35a16e["dynCall_didddi"] = function () {
      return (_0x15c83 = _0x35a16e["dynCall_didddi"] = _0x35a16e["asm"]["Qr"])["apply"](null, arguments);
    }, _0x8509e6 = _0x35a16e["dynCall_fdddi"] = function () {
      return (_0x8509e6 = _0x35a16e["dynCall_fdddi"] = _0x35a16e["asm"]["Rr"])["apply"](null, arguments);
    }, _0x2cd874 = _0x35a16e["dynCall_viiiijii"] = function () {
      return (_0x2cd874 = _0x35a16e["dynCall_viiiijii"] = _0x35a16e["asm"]["Sr"])["apply"](null, arguments);
    }, _0x43ef96 = _0x35a16e["dynCall_iiidii"] = function () {
      return (_0x43ef96 = _0x35a16e["dynCall_iiidii"] = _0x35a16e["asm"]["Tr"])["apply"](null, arguments);
    }, _0x39e6ff = _0x35a16e["dynCall_iiiififi"] = function () {
      return (_0x39e6ff = _0x35a16e["dynCall_iiiififi"] = _0x35a16e["asm"]["Ur"])["apply"](null, arguments);
    }, _0x1782d3 = _0x35a16e["dynCall_iiifiifiii"] = function () {
      return (_0x1782d3 = _0x35a16e["dynCall_iiifiifiii"] = _0x35a16e["asm"]["Vr"])["apply"](null, arguments);
    }, _0x9e5450 = _0x35a16e["dynCall_iiifiifiiiii"] = function () {
      return (_0x9e5450 = _0x35a16e["dynCall_iiifiifiiiii"] = _0x35a16e["asm"]["Wr"])["apply"](null, arguments);
    }, _0x164335 = _0x35a16e["dynCall_iifiiiii"] = function () {
      return (_0x164335 = _0x35a16e["dynCall_iifiiiii"] = _0x35a16e["asm"]["Xr"])["apply"](null, arguments);
    }, _0x369981 = _0x35a16e["dynCall_iifiifiii"] = function () {
      return (_0x369981 = _0x35a16e["dynCall_iifiifiii"] = _0x35a16e["asm"]["Yr"])["apply"](null, arguments);
    }, _0xca9b7e = _0x35a16e["dynCall_iiiiifiiii"] = function () {
      return (_0xca9b7e = _0x35a16e["dynCall_iiiiifiiii"] = _0x35a16e["asm"]["Zr"])["apply"](null, arguments);
    }, _0x5c795c = _0x35a16e["dynCall_viiiiiifiifiiii"] = function () {
      return (_0x5c795c = _0x35a16e["dynCall_viiiiiifiifiiii"] = _0x35a16e["asm"]["_r"])["apply"](null, arguments);
    }, _0x8bae72 = _0x35a16e["dynCall_fiifdi"] = function () {
      return (_0x8bae72 = _0x35a16e["dynCall_fiifdi"] = _0x35a16e["asm"]["$r"])["apply"](null, arguments);
    }, _0x3e031f = _0x35a16e["dynCall_viiiiiifddfiiii"] = function () {
      return (_0x3e031f = _0x35a16e["dynCall_viiiiiifddfiiii"] = _0x35a16e["asm"]["as"])["apply"](null, arguments);
    }, _0x1e9738 = _0x35a16e["dynCall_fiifji"] = function () {
      return (_0x1e9738 = _0x35a16e["dynCall_fiifji"] = _0x35a16e["asm"]["bs"])["apply"](null, arguments);
    }, _0x343535 = _0x35a16e["dynCall_viiiiiifjjfiiii"] = function () {
      return (_0x343535 = _0x35a16e["dynCall_viiiiiifjjfiiii"] = _0x35a16e["asm"]["cs"])["apply"](null, arguments);
    }, _0x4ce9a2 = _0x35a16e["dynCall_viiiifiii"] = function () {
      return (_0x4ce9a2 = _0x35a16e["dynCall_viiiifiii"] = _0x35a16e["asm"]["ds"])["apply"](null, arguments);
    }, _0x2960cd = _0x35a16e["dynCall_viiiiiiffffiiii"] = function () {
      return (_0x2960cd = _0x35a16e["dynCall_viiiiiiffffiiii"] = _0x35a16e["asm"]["es"])["apply"](null, arguments);
    }, _0x4e52b2 = _0x35a16e["dynCall_fiiffffi"] = function () {
      return (_0x4e52b2 = _0x35a16e["dynCall_fiiffffi"] = _0x35a16e["asm"]["fs"])["apply"](null, arguments);
    }, _0x27f760 = _0x35a16e["dynCall_fffifffi"] = function () {
      return (_0x27f760 = _0x35a16e["dynCall_fffifffi"] = _0x35a16e["asm"]["gs"])["apply"](null, arguments);
    }, _0x439bef = _0x35a16e["dynCall_vidiiii"] = function () {
      return (_0x439bef = _0x35a16e["dynCall_vidiiii"] = _0x35a16e["asm"]["hs"])["apply"](null, arguments);
    }, _0x25271c = _0x35a16e["dynCall_ifiiii"] = function () {
      return (_0x25271c = _0x35a16e["dynCall_ifiiii"] = _0x35a16e["asm"]["is"])["apply"](null, arguments);
    }, _0x1e028e = _0x35a16e["dynCall_idiiiii"] = function () {
      return (_0x1e028e = _0x35a16e["dynCall_idiiiii"] = _0x35a16e["asm"]["js"])["apply"](null, arguments);
    }, _0x1f76e0 = _0x35a16e["dynCall_idiiii"] = function () {
      return (_0x1f76e0 = _0x35a16e["dynCall_idiiii"] = _0x35a16e["asm"]["ks"])["apply"](null, arguments);
    }, _0xdf0d25 = _0x35a16e["dynCall_idii"] = function () {
      return (_0xdf0d25 = _0x35a16e["dynCall_idii"] = _0x35a16e["asm"]["ls"])["apply"](null, arguments);
    }, _0x48595d = _0x35a16e["dynCall_vijiiii"] = function () {
      return (_0x48595d = _0x35a16e["dynCall_vijiiii"] = _0x35a16e["asm"]["ms"])["apply"](null, arguments);
    }, _0x53c901 = _0x35a16e["dynCall_iiijiiii"] = function () {
      return (_0x53c901 = _0x35a16e["dynCall_iiijiiii"] = _0x35a16e["asm"]["ns"])["apply"](null, arguments);
    }, _0xa72a1d = _0x35a16e["dynCall_iiiji"] = function () {
      return (_0xa72a1d = _0x35a16e["dynCall_iiiji"] = _0x35a16e["asm"]["os"])["apply"](null, arguments);
    }, _0xe00905 = _0x35a16e["dynCall_vjiiii"] = function () {
      return (_0xe00905 = _0x35a16e["dynCall_vjiiii"] = _0x35a16e["asm"]["ps"])["apply"](null, arguments);
    }, _0x4cda1a = _0x35a16e["dynCall_iddi"] = function () {
      return (_0x4cda1a = _0x35a16e["dynCall_iddi"] = _0x35a16e["asm"]["qs"])["apply"](null, arguments);
    }, _0x2e663d = _0x35a16e["dynCall_iiiiiiiiiiii"] = function () {
      return (_0x2e663d = _0x35a16e["dynCall_iiiiiiiiiiii"] = _0x35a16e["asm"]["rs"])["apply"](null, arguments);
    }, _0x2c9639 = _0x35a16e["dynCall_iiiiiiiiiiiiii"] = function () {
      return (_0x2c9639 = _0x35a16e["dynCall_iiiiiiiiiiiiii"] = _0x35a16e["asm"]["ss"])["apply"](null, arguments);
    }, _0x1c3bbc = _0x35a16e["dynCall_viifiifi"] = function () {
      return (_0x1c3bbc = _0x35a16e["dynCall_viifiifi"] = _0x35a16e["asm"]["ts"])["apply"](null, arguments);
    }, _0x53956c = _0x35a16e["dynCall_viddfffi"] = function () {
      return (_0x53956c = _0x35a16e["dynCall_viddfffi"] = _0x35a16e["asm"]["us"])["apply"](null, arguments);
    }, _0x1ae0c4 = _0x35a16e["dynCall_viidfffi"] = function () {
      return (_0x1ae0c4 = _0x35a16e["dynCall_viidfffi"] = _0x35a16e["asm"]["vs"])["apply"](null, arguments);
    }, _0x416e25 = _0x35a16e["dynCall_vidifffi"] = function () {
      return (_0x416e25 = _0x35a16e["dynCall_vidifffi"] = _0x35a16e["asm"]["ws"])["apply"](null, arguments);
    }, _0x3a51e2 = _0x35a16e["dynCall_viddi"] = function () {
      return (_0x3a51e2 = _0x35a16e["dynCall_viddi"] = _0x35a16e["asm"]["xs"])["apply"](null, arguments);
    }, _0x14dbf0 = _0x35a16e["dynCall_vidii"] = function () {
      return (_0x14dbf0 = _0x35a16e["dynCall_vidii"] = _0x35a16e["asm"]["ys"])["apply"](null, arguments);
    }, _0x5dab86 = _0x35a16e["dynCall_ddddi"] = function () {
      return (_0x5dab86 = _0x35a16e["dynCall_ddddi"] = _0x35a16e["asm"]["zs"])["apply"](null, arguments);
    }, _0x34b2b8 = _0x35a16e["dynCall_ddi"] = function () {
      return (_0x34b2b8 = _0x35a16e["dynCall_ddi"] = _0x35a16e["asm"]["As"])["apply"](null, arguments);
    }, _0x4ee938 = _0x35a16e["dynCall_iiiiiji"] = function () {
      return (_0x4ee938 = _0x35a16e["dynCall_iiiiiji"] = _0x35a16e["asm"]["Bs"])["apply"](null, arguments);
    }, _0x4f3dd9 = _0x35a16e["dynCall_viiijii"] = function () {
      return (_0x4f3dd9 = _0x35a16e["dynCall_viiijii"] = _0x35a16e["asm"]["Cs"])["apply"](null, arguments);
    }, _0x505252 = _0x35a16e["dynCall_viijiiijiiii"] = function () {
      return (_0x505252 = _0x35a16e["dynCall_viijiiijiiii"] = _0x35a16e["asm"]["Ds"])["apply"](null, arguments);
    }, _0x5c5bfd = _0x35a16e["dynCall_viijiii"] = function () {
      return (_0x5c5bfd = _0x35a16e["dynCall_viijiii"] = _0x35a16e["asm"]["Es"])["apply"](null, arguments);
    }, _0x5b16d8 = _0x35a16e["dynCall_ijii"] = function () {
      return (_0x5b16d8 = _0x35a16e["dynCall_ijii"] = _0x35a16e["asm"]["Fs"])["apply"](null, arguments);
    }, _0x15d9a4 = _0x35a16e["dynCall_ijjiiii"] = function () {
      return (_0x15d9a4 = _0x35a16e["dynCall_ijjiiii"] = _0x35a16e["asm"]["Gs"])["apply"](null, arguments);
    }, _0x3befec = _0x35a16e["dynCall_vdiiiii"] = function () {
      return (_0x3befec = _0x35a16e["dynCall_vdiiiii"] = _0x35a16e["asm"]["Hs"])["apply"](null, arguments);
    }, _0x1dfbb4 = _0x35a16e["dynCall_diiji"] = function () {
      return (_0x1dfbb4 = _0x35a16e["dynCall_diiji"] = _0x35a16e["asm"]["Is"])["apply"](null, arguments);
    }, _0x1be83e = _0x35a16e["dynCall_vjiiiiiiii"] = function () {
      return (_0x1be83e = _0x35a16e["dynCall_vjiiiiiiii"] = _0x35a16e["asm"]["Js"])["apply"](null, arguments);
    }, _0x131edf = _0x35a16e["dynCall_vjiiiiiii"] = function () {
      return (_0x131edf = _0x35a16e["dynCall_vjiiiiiii"] = _0x35a16e["asm"]["Ks"])["apply"](null, arguments);
    }, _0x1865d9 = _0x35a16e["dynCall_ijiiii"] = function () {
      return (_0x1865d9 = _0x35a16e["dynCall_ijiiii"] = _0x35a16e["asm"]["Ls"])["apply"](null, arguments);
    }, _0xf8b1d7 = _0x35a16e["dynCall_iidiii"] = function () {
      return (_0xf8b1d7 = _0x35a16e["dynCall_iidiii"] = _0x35a16e["asm"]["Ms"])["apply"](null, arguments);
    }, _0xaff52f = _0x35a16e["dynCall_diji"] = function () {
      return (_0xaff52f = _0x35a16e["dynCall_diji"] = _0x35a16e["asm"]["Ns"])["apply"](null, arguments);
    }, _0x1e7ca2 = _0x35a16e["dynCall_ijjiii"] = function () {
      return (_0x1e7ca2 = _0x35a16e["dynCall_ijjiii"] = _0x35a16e["asm"]["Os"])["apply"](null, arguments);
    }, _0x3b493c = _0x35a16e["dynCall_diiiii"] = function () {
      return (_0x3b493c = _0x35a16e["dynCall_diiiii"] = _0x35a16e["asm"]["Ps"])["apply"](null, arguments);
    }, _0x258c4c = _0x35a16e["dynCall_vijji"] = function () {
      return (_0x258c4c = _0x35a16e["dynCall_vijji"] = _0x35a16e["asm"]["Qs"])["apply"](null, arguments);
    }, _0x3917c0 = _0x35a16e["dynCall_vfffi"] = function () {
      return (_0x3917c0 = _0x35a16e["dynCall_vfffi"] = _0x35a16e["asm"]["Rs"])["apply"](null, arguments);
    }, _0x2dc184 = _0x35a16e["dynCall_fdi"] = function () {
      return (_0x2dc184 = _0x35a16e["dynCall_fdi"] = _0x35a16e["asm"]["Ss"])["apply"](null, arguments);
    }, _0x1c96fe = _0x35a16e["dynCall_vfii"] = function () {
      return (_0x1c96fe = _0x35a16e["dynCall_vfii"] = _0x35a16e["asm"]["Ts"])["apply"](null, arguments);
    }, _0x277077 = _0x35a16e["dynCall_jjjji"] = function () {
      return (_0x277077 = _0x35a16e["dynCall_jjjji"] = _0x35a16e["asm"]["Us"])["apply"](null, arguments);
    }, _0x338a78 = _0x35a16e["dynCall_iiiifiiiiii"] = function () {
      return (_0x338a78 = _0x35a16e["dynCall_iiiifiiiiii"] = _0x35a16e["asm"]["Vs"])["apply"](null, arguments);
    }, _0x1cddac = _0x35a16e["dynCall_iiiifiiiii"] = function () {
      return (_0x1cddac = _0x35a16e["dynCall_iiiifiiiii"] = _0x35a16e["asm"]["Ws"])["apply"](null, arguments);
    }, _0x288266 = _0x35a16e["dynCall_vijjii"] = function () {
      return (_0x288266 = _0x35a16e["dynCall_vijjii"] = _0x35a16e["asm"]["Xs"])["apply"](null, arguments);
    }, _0x15a0d3 = _0x35a16e["dynCall_viiiiiiiijijiii"] = function () {
      return (_0x15a0d3 = _0x35a16e["dynCall_viiiiiiiijijiii"] = _0x35a16e["asm"]["Ys"])["apply"](null, arguments);
    }, _0x5b6537 = _0x35a16e["dynCall_viiiififfi"] = function () {
      return (_0x5b6537 = _0x35a16e["dynCall_viiiififfi"] = _0x35a16e["asm"]["Zs"])["apply"](null, arguments);
    }, _0x37b9ad = _0x35a16e["dynCall_viiiifiifi"] = function () {
      return (_0x37b9ad = _0x35a16e["dynCall_viiiifiifi"] = _0x35a16e["asm"]["_s"])["apply"](null, arguments);
    }, _0x567b47 = _0x35a16e["dynCall_viiiifiiii"] = function () {
      return (_0x567b47 = _0x35a16e["dynCall_viiiifiiii"] = _0x35a16e["asm"]["$s"])["apply"](null, arguments);
    }, _0x19f536 = _0x35a16e["dynCall_viiiifiiiii"] = function () {
      return (_0x19f536 = _0x35a16e["dynCall_viiiifiiiii"] = _0x35a16e["asm"]["at"])["apply"](null, arguments);
    }, _0xe6f9b7 = _0x35a16e["dynCall_viiiifiiiiiiii"] = function () {
      return (_0xe6f9b7 = _0x35a16e["dynCall_viiiifiiiiiiii"] = _0x35a16e["asm"]["bt"])["apply"](null, arguments);
    }, _0x561cbc = _0x35a16e["dynCall_fiffffiiiiii"] = function () {
      return (_0x561cbc = _0x35a16e["dynCall_fiffffiiiiii"] = _0x35a16e["asm"]["ct"])["apply"](null, arguments);
    }, _0x726a00 = _0x35a16e["dynCall_viiffffiiiiii"] = function () {
      return (_0x726a00 = _0x35a16e["dynCall_viiffffiiiiii"] = _0x35a16e["asm"]["dt"])["apply"](null, arguments);
    }, _0x56702b = _0x35a16e["dynCall_viiififfi"] = function () {
      return (_0x56702b = _0x35a16e["dynCall_viiififfi"] = _0x35a16e["asm"]["et"])["apply"](null, arguments);
    }, _0x78e83f = _0x35a16e["dynCall_iiiiiifiii"] = function () {
      return (_0x78e83f = _0x35a16e["dynCall_iiiiiifiii"] = _0x35a16e["asm"]["ft"])["apply"](null, arguments);
    }, _0x4342ac = _0x35a16e["dynCall_vififfii"] = function () {
      return (_0x4342ac = _0x35a16e["dynCall_vififfii"] = _0x35a16e["asm"]["gt"])["apply"](null, arguments);
    }, _0x46c67d = _0x35a16e["dynCall_iiififiiii"] = function () {
      return (_0x46c67d = _0x35a16e["dynCall_iiififiiii"] = _0x35a16e["asm"]["ht"])["apply"](null, arguments);
    }, _0xe627d9 = _0x35a16e["dynCall_iiiiiifiiii"] = function () {
      return (_0xe627d9 = _0x35a16e["dynCall_iiiiiifiiii"] = _0x35a16e["asm"]["it"])["apply"](null, arguments);
    }, _0x74462e = _0x35a16e["dynCall_iiiiiiifiii"] = function () {
      return (_0x74462e = _0x35a16e["dynCall_iiiiiiifiii"] = _0x35a16e["asm"]["jt"])["apply"](null, arguments);
    }, _0x55c994 = _0x35a16e["dynCall_viffiiii"] = function () {
      return (_0x55c994 = _0x35a16e["dynCall_viffiiii"] = _0x35a16e["asm"]["kt"])["apply"](null, arguments);
    }, _0x1e693c = _0x35a16e["dynCall_viiiffffiiii"] = function () {
      return (_0x1e693c = _0x35a16e["dynCall_viiiffffiiii"] = _0x35a16e["asm"]["lt"])["apply"](null, arguments);
    }, _0x2ca492 = _0x35a16e["dynCall_viifffffffiiiii"] = function () {
      return (_0x2ca492 = _0x35a16e["dynCall_viifffffffiiiii"] = _0x35a16e["asm"]["mt"])["apply"](null, arguments);
    }, _0x54169e = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiffffiiii"] = function () {
      return (_0x54169e = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiffffiiii"] = _0x35a16e["asm"]["nt"])["apply"](null, arguments);
    }, _0x4dd917 = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiiiiiii"] = function () {
      return (_0x4dd917 = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["ot"])["apply"](null, arguments);
    }, _0x40e044 = _0x35a16e["dynCall_viififii"] = function () {
      return (_0x40e044 = _0x35a16e["dynCall_viififii"] = _0x35a16e["asm"]["pt"])["apply"](null, arguments);
    }, _0x57a502 = _0x35a16e["dynCall_viijji"] = function () {
      return (_0x57a502 = _0x35a16e["dynCall_viijji"] = _0x35a16e["asm"]["qt"])["apply"](null, arguments);
    }, _0x187bc8 = _0x35a16e["dynCall_jijji"] = function () {
      return (_0x187bc8 = _0x35a16e["dynCall_jijji"] = _0x35a16e["asm"]["rt"])["apply"](null, arguments);
    }, _0x19ce70 = _0x35a16e["dynCall_viiiffiiiiiiiii"] = function () {
      return (_0x19ce70 = _0x35a16e["dynCall_viiiffiiiiiiiii"] = _0x35a16e["asm"]["st"])["apply"](null, arguments);
    }, _0x10a75d = _0x35a16e["dynCall_viiiffiiiiii"] = function () {
      return (_0x10a75d = _0x35a16e["dynCall_viiiffiiiiii"] = _0x35a16e["asm"]["tt"])["apply"](null, arguments);
    }, _0x5685a0 = _0x35a16e["dynCall_viiffiiiiiiiiii"] = function () {
      return (_0x5685a0 = _0x35a16e["dynCall_viiffiiiiiiiiii"] = _0x35a16e["asm"]["ut"])["apply"](null, arguments);
    }, _0x10f124 = _0x35a16e["dynCall_viiffiiiiiii"] = function () {
      return (_0x10f124 = _0x35a16e["dynCall_viiffiiiiiii"] = _0x35a16e["asm"]["vt"])["apply"](null, arguments);
    }, _0x117926 = _0x35a16e["dynCall_viffffffi"] = function () {
      return (_0x117926 = _0x35a16e["dynCall_viffffffi"] = _0x35a16e["asm"]["wt"])["apply"](null, arguments);
    }, _0x37400f = _0x35a16e["dynCall_iiiffiiii"] = function () {
      return (_0x37400f = _0x35a16e["dynCall_iiiffiiii"] = _0x35a16e["asm"]["xt"])["apply"](null, arguments);
    }, _0x56661c = _0x35a16e["dynCall_iiiiffiiii"] = function () {
      return (_0x56661c = _0x35a16e["dynCall_iiiiffiiii"] = _0x35a16e["asm"]["yt"])["apply"](null, arguments);
    }, _0x2b6570 = _0x35a16e["dynCall_fiiiffi"] = function () {
      return (_0x2b6570 = _0x35a16e["dynCall_fiiiffi"] = _0x35a16e["asm"]["zt"])["apply"](null, arguments);
    }, _0x5d04eb = _0x35a16e["dynCall_vjii"] = function () {
      return (_0x5d04eb = _0x35a16e["dynCall_vjii"] = _0x35a16e["asm"]["At"])["apply"](null, arguments);
    }, _0x5d8d57 = _0x35a16e["dynCall_viiiiiiiijiiii"] = function () {
      return (_0x5d8d57 = _0x35a16e["dynCall_viiiiiiiijiiii"] = _0x35a16e["asm"]["Bt"])["apply"](null, arguments);
    }, _0x229c9d = _0x35a16e["dynCall_viiiiiifiiiiii"] = function () {
      return (_0x229c9d = _0x35a16e["dynCall_viiiiiifiiiiii"] = _0x35a16e["asm"]["Ct"])["apply"](null, arguments);
    }, _0x3fa650 = _0x35a16e["dynCall_viiiiiffi"] = function () {
      return (_0x3fa650 = _0x35a16e["dynCall_viiiiiffi"] = _0x35a16e["asm"]["Dt"])["apply"](null, arguments);
    }, _0x318967 = _0x35a16e["dynCall_viiidii"] = function () {
      return (_0x318967 = _0x35a16e["dynCall_viiidii"] = _0x35a16e["asm"]["Et"])["apply"](null, arguments);
    }, _0x19b04c = _0x35a16e["dynCall_ijiiiiiiiii"] = function () {
      return (_0x19b04c = _0x35a16e["dynCall_ijiiiiiiiii"] = _0x35a16e["asm"]["Ft"])["apply"](null, arguments);
    }, _0x40a79b = _0x35a16e["dynCall_jjjii"] = function () {
      return (_0x40a79b = _0x35a16e["dynCall_jjjii"] = _0x35a16e["asm"]["Gt"])["apply"](null, arguments);
    }, _0x513023 = _0x35a16e["dynCall_iiiiiiffi"] = function () {
      return (_0x513023 = _0x35a16e["dynCall_iiiiiiffi"] = _0x35a16e["asm"]["Ht"])["apply"](null, arguments);
    }, _0x28fddb = _0x35a16e["dynCall_viiiiifiii"] = function () {
      return (_0x28fddb = _0x35a16e["dynCall_viiiiifiii"] = _0x35a16e["asm"]["It"])["apply"](null, arguments);
    }, _0x96d03d = _0x35a16e["dynCall_iijjijii"] = function () {
      return (_0x96d03d = _0x35a16e["dynCall_iijjijii"] = _0x35a16e["asm"]["Jt"])["apply"](null, arguments);
    }, _0x4bbfa2 = _0x35a16e["dynCall_jiijii"] = function () {
      return (_0x4bbfa2 = _0x35a16e["dynCall_jiijii"] = _0x35a16e["asm"]["Kt"])["apply"](null, arguments);
    }, _0x119527 = _0x35a16e["dynCall_viidiji"] = function () {
      return (_0x119527 = _0x35a16e["dynCall_viidiji"] = _0x35a16e["asm"]["Lt"])["apply"](null, arguments);
    }, _0xc50aba = _0x35a16e["dynCall_viidjii"] = function () {
      return (_0xc50aba = _0x35a16e["dynCall_viidjii"] = _0x35a16e["asm"]["Mt"])["apply"](null, arguments);
    }, _0x432b02 = _0x35a16e["dynCall_viiiidii"] = function () {
      return (_0x432b02 = _0x35a16e["dynCall_viiiidii"] = _0x35a16e["asm"]["Nt"])["apply"](null, arguments);
    }, _0x3cd5e3 = _0x35a16e["dynCall_vidiiiii"] = function () {
      return (_0x3cd5e3 = _0x35a16e["dynCall_vidiiiii"] = _0x35a16e["asm"]["Ot"])["apply"](null, arguments);
    }, _0x551661 = _0x35a16e["dynCall_viiidjii"] = function () {
      return (_0x551661 = _0x35a16e["dynCall_viiidjii"] = _0x35a16e["asm"]["Pt"])["apply"](null, arguments);
    }, _0x53f7a0 = _0x35a16e["dynCall_viffffffffffffffffi"] = function () {
      return (_0x53f7a0 = _0x35a16e["dynCall_viffffffffffffffffi"] = _0x35a16e["asm"]["Qt"])["apply"](null, arguments);
    }, _0x512267 = _0x35a16e["dynCall_viijiiiiii"] = function () {
      return (_0x512267 = _0x35a16e["dynCall_viijiiiiii"] = _0x35a16e["asm"]["Rt"])["apply"](null, arguments);
    }, _0x4b87ca = _0x35a16e["dynCall_viiffffffi"] = function () {
      return (_0x4b87ca = _0x35a16e["dynCall_viiffffffi"] = _0x35a16e["asm"]["St"])["apply"](null, arguments);
    }, _0x55d34d = _0x35a16e["dynCall_viifffffffi"] = function () {
      return (_0x55d34d = _0x35a16e["dynCall_viifffffffi"] = _0x35a16e["asm"]["Tt"])["apply"](null, arguments);
    }, _0x543713 = _0x35a16e["dynCall_viiffffffffi"] = function () {
      return (_0x543713 = _0x35a16e["dynCall_viiffffffffi"] = _0x35a16e["asm"]["Ut"])["apply"](null, arguments);
    }, _0x26dc39 = _0x35a16e["dynCall_vidiii"] = function () {
      return (_0x26dc39 = _0x35a16e["dynCall_vidiii"] = _0x35a16e["asm"]["Vt"])["apply"](null, arguments);
    }, _0x3f0278 = _0x35a16e["dynCall_viiffffffffiii"] = function () {
      return (_0x3f0278 = _0x35a16e["dynCall_viiffffffffiii"] = _0x35a16e["asm"]["Wt"])["apply"](null, arguments);
    }, _0x4d17a1 = _0x35a16e["dynCall_viiiiffffii"] = function () {
      return (_0x4d17a1 = _0x35a16e["dynCall_viiiiffffii"] = _0x35a16e["asm"]["Xt"])["apply"](null, arguments);
    }, _0x4e157c = _0x35a16e["dynCall_vijiiiiiii"] = function () {
      return (_0x4e157c = _0x35a16e["dynCall_vijiiiiiii"] = _0x35a16e["asm"]["Yt"])["apply"](null, arguments);
    }, _0x598efb = _0x35a16e["dynCall_vijiiiiiiii"] = function () {
      return (_0x598efb = _0x35a16e["dynCall_vijiiiiiiii"] = _0x35a16e["asm"]["Zt"])["apply"](null, arguments);
    }, _0x2e0024 = _0x35a16e["dynCall_jjiiii"] = function () {
      return (_0x2e0024 = _0x35a16e["dynCall_jjiiii"] = _0x35a16e["asm"]["_t"])["apply"](null, arguments);
    }, _0xc331fa = _0x35a16e["dynCall_jjiiiii"] = function () {
      return (_0xc331fa = _0x35a16e["dynCall_jjiiiii"] = _0x35a16e["asm"]["$t"])["apply"](null, arguments);
    }, _0x337a57 = _0x35a16e["dynCall_jijjji"] = function () {
      return (_0x337a57 = _0x35a16e["dynCall_jijjji"] = _0x35a16e["asm"]["au"])["apply"](null, arguments);
    }, _0x191cb1 = _0x35a16e["dynCall_jijjjii"] = function () {
      return (_0x191cb1 = _0x35a16e["dynCall_jijjjii"] = _0x35a16e["asm"]["bu"])["apply"](null, arguments);
    }, _0x3da182 = _0x35a16e["dynCall_jjiii"] = function () {
      return (_0x3da182 = _0x35a16e["dynCall_jjiii"] = _0x35a16e["asm"]["cu"])["apply"](null, arguments);
    }, _0x381d21 = _0x35a16e["dynCall_ijijiiiii"] = function () {
      return (_0x381d21 = _0x35a16e["dynCall_ijijiiiii"] = _0x35a16e["asm"]["du"])["apply"](null, arguments);
    }, _0xf7b67c = _0x35a16e["dynCall_ijjjiii"] = function () {
      return (_0xf7b67c = _0x35a16e["dynCall_ijjjiii"] = _0x35a16e["asm"]["eu"])["apply"](null, arguments);
    }, _0x4c03b6 = _0x35a16e["dynCall_vijjjiijii"] = function () {
      return (_0x4c03b6 = _0x35a16e["dynCall_vijjjiijii"] = _0x35a16e["asm"]["fu"])["apply"](null, arguments);
    }, _0x9123d3 = _0x35a16e["dynCall_ijjjiijii"] = function () {
      return (_0x9123d3 = _0x35a16e["dynCall_ijjjiijii"] = _0x35a16e["asm"]["gu"])["apply"](null, arguments);
    }, _0x50bdfa = _0x35a16e["dynCall_vijiiiiii"] = function () {
      return (_0x50bdfa = _0x35a16e["dynCall_vijiiiiii"] = _0x35a16e["asm"]["hu"])["apply"](null, arguments);
    }, _0x5cf3cc = _0x35a16e["dynCall_jfi"] = function () {
      return (_0x5cf3cc = _0x35a16e["dynCall_jfi"] = _0x35a16e["asm"]["iu"])["apply"](null, arguments);
    }, _0x1eeb36 = _0x35a16e["dynCall_fji"] = function () {
      return (_0x1eeb36 = _0x35a16e["dynCall_fji"] = _0x35a16e["asm"]["ju"])["apply"](null, arguments);
    }, _0xa41cc0 = _0x35a16e["dynCall_dfi"] = function () {
      return (_0xa41cc0 = _0x35a16e["dynCall_dfi"] = _0x35a16e["asm"]["ku"])["apply"](null, arguments);
    }, _0x25d4ad = _0x35a16e["dynCall_jidii"] = function () {
      return (_0x25d4ad = _0x35a16e["dynCall_jidii"] = _0x35a16e["asm"]["lu"])["apply"](null, arguments);
    }, _0x51a6c7 = _0x35a16e["dynCall_viiiiiiiji"] = function () {
      return (_0x51a6c7 = _0x35a16e["dynCall_viiiiiiiji"] = _0x35a16e["asm"]["mu"])["apply"](null, arguments);
    }, _0x21d7a7 = _0x35a16e["dynCall_viiiiiiiiji"] = function () {
      return (_0x21d7a7 = _0x35a16e["dynCall_viiiiiiiiji"] = _0x35a16e["asm"]["nu"])["apply"](null, arguments);
    }, _0x2c79e1 = _0x35a16e["dynCall_viiiiiiiiiji"] = function () {
      return (_0x2c79e1 = _0x35a16e["dynCall_viiiiiiiiiji"] = _0x35a16e["asm"]["ou"])["apply"](null, arguments);
    }, _0x2f6657 = _0x35a16e["dynCall_ijiijii"] = function () {
      return (_0x2f6657 = _0x35a16e["dynCall_ijiijii"] = _0x35a16e["asm"]["pu"])["apply"](null, arguments);
    }, _0x29a667 = _0x35a16e["dynCall_vjjiiiii"] = function () {
      return (_0x29a667 = _0x35a16e["dynCall_vjjiiiii"] = _0x35a16e["asm"]["qu"])["apply"](null, arguments);
    }, _0x11fc4f = _0x35a16e["dynCall_vjjii"] = function () {
      return (_0x11fc4f = _0x35a16e["dynCall_vjjii"] = _0x35a16e["asm"]["ru"])["apply"](null, arguments);
    }, _0x24ef83 = _0x35a16e["dynCall_ijiiji"] = function () {
      return (_0x24ef83 = _0x35a16e["dynCall_ijiiji"] = _0x35a16e["asm"]["su"])["apply"](null, arguments);
    }, _0x31a9dc = _0x35a16e["dynCall_ijiiiii"] = function () {
      return (_0x31a9dc = _0x35a16e["dynCall_ijiiiii"] = _0x35a16e["asm"]["tu"])["apply"](null, arguments);
    }, _0x3ed8ce = _0x35a16e["dynCall_ijiiiiji"] = function () {
      return (_0x3ed8ce = _0x35a16e["dynCall_ijiiiiji"] = _0x35a16e["asm"]["uu"])["apply"](null, arguments);
    }, _0x2add6e = _0x35a16e["dynCall_jiiiiii"] = function () {
      return (_0x2add6e = _0x35a16e["dynCall_jiiiiii"] = _0x35a16e["asm"]["vu"])["apply"](null, arguments);
    }, _0x18843c = _0x35a16e["dynCall_ddii"] = function () {
      return (_0x18843c = _0x35a16e["dynCall_ddii"] = _0x35a16e["asm"]["wu"])["apply"](null, arguments);
    }, _0x12227d = _0x35a16e["dynCall_idiii"] = function () {
      return (_0x12227d = _0x35a16e["dynCall_idiii"] = _0x35a16e["asm"]["xu"])["apply"](null, arguments);
    }, _0x3e6724 = _0x35a16e["dynCall_ifiiiii"] = function () {
      return (_0x3e6724 = _0x35a16e["dynCall_ifiiiii"] = _0x35a16e["asm"]["yu"])["apply"](null, arguments);
    }, _0x559927 = _0x35a16e["dynCall_vdiii"] = function () {
      return (_0x559927 = _0x35a16e["dynCall_vdiii"] = _0x35a16e["asm"]["zu"])["apply"](null, arguments);
    }, _0x125803 = _0x35a16e["dynCall_jdii"] = function () {
      return (_0x125803 = _0x35a16e["dynCall_jdii"] = _0x35a16e["asm"]["Au"])["apply"](null, arguments);
    }, _0x38393f = _0x35a16e["dynCall_vdii"] = function () {
      return (_0x38393f = _0x35a16e["dynCall_vdii"] = _0x35a16e["asm"]["Bu"])["apply"](null, arguments);
    }, _0x3e1bd5 = _0x35a16e["dynCall_diddi"] = function () {
      return (_0x3e1bd5 = _0x35a16e["dynCall_diddi"] = _0x35a16e["asm"]["Cu"])["apply"](null, arguments);
    }, _0x582000 = _0x35a16e["dynCall_viiijji"] = function () {
      return (_0x582000 = _0x35a16e["dynCall_viiijji"] = _0x35a16e["asm"]["Du"])["apply"](null, arguments);
    }, _0x47bf04 = _0x35a16e["dynCall_iijjii"] = function () {
      return (_0x47bf04 = _0x35a16e["dynCall_iijjii"] = _0x35a16e["asm"]["Eu"])["apply"](null, arguments);
    }, _0x290fed = _0x35a16e["dynCall_viijijii"] = function () {
      return (_0x290fed = _0x35a16e["dynCall_viijijii"] = _0x35a16e["asm"]["Fu"])["apply"](null, arguments);
    }, _0xb1ee6d = _0x35a16e["dynCall_viijijiii"] = function () {
      return (_0xb1ee6d = _0x35a16e["dynCall_viijijiii"] = _0x35a16e["asm"]["Gu"])["apply"](null, arguments);
    }, _0x4d6449 = _0x35a16e["dynCall_vijiji"] = function () {
      return (_0x4d6449 = _0x35a16e["dynCall_vijiji"] = _0x35a16e["asm"]["Hu"])["apply"](null, arguments);
    }, _0x428a42 = _0x35a16e["dynCall_viijiijiii"] = function () {
      return (_0x428a42 = _0x35a16e["dynCall_viijiijiii"] = _0x35a16e["asm"]["Iu"])["apply"](null, arguments);
    }, _0x390c46 = _0x35a16e["dynCall_viiiijiiii"] = function () {
      return (_0x390c46 = _0x35a16e["dynCall_viiiijiiii"] = _0x35a16e["asm"]["Ju"])["apply"](null, arguments);
    }, _0x255d03 = _0x35a16e["dynCall_jiiiiiiiii"] = function () {
      return (_0x255d03 = _0x35a16e["dynCall_jiiiiiiiii"] = _0x35a16e["asm"]["Ku"])["apply"](null, arguments);
    }, _0x520dc4 = _0x35a16e["dynCall_jiiiiiiiiii"] = function () {
      return (_0x520dc4 = _0x35a16e["dynCall_jiiiiiiiiii"] = _0x35a16e["asm"]["Lu"])["apply"](null, arguments);
    }, _0x546994 = _0x35a16e["dynCall_iiiiijii"] = function () {
      return (_0x546994 = _0x35a16e["dynCall_iiiiijii"] = _0x35a16e["asm"]["Mu"])["apply"](null, arguments);
    }, _0xfda983 = _0x35a16e["dynCall_iiiiidii"] = function () {
      return (_0xfda983 = _0x35a16e["dynCall_iiiiidii"] = _0x35a16e["asm"]["Nu"])["apply"](null, arguments);
    }, _0x5f16ad = _0x35a16e["dynCall_iiidiii"] = function () {
      return (_0x5f16ad = _0x35a16e["dynCall_iiidiii"] = _0x35a16e["asm"]["Ou"])["apply"](null, arguments);
    }, _0x523b72 = _0x35a16e["dynCall_viifffiii"] = function () {
      return (_0x523b72 = _0x35a16e["dynCall_viifffiii"] = _0x35a16e["asm"]["Pu"])["apply"](null, arguments);
    }, _0x50efa0 = _0x35a16e["dynCall_iiiiffiiiji"] = function () {
      return (_0x50efa0 = _0x35a16e["dynCall_iiiiffiiiji"] = _0x35a16e["asm"]["Qu"])["apply"](null, arguments);
    }, _0x4872bf = _0x35a16e["dynCall_jiiiiiii"] = function () {
      return (_0x4872bf = _0x35a16e["dynCall_jiiiiiii"] = _0x35a16e["asm"]["Ru"])["apply"](null, arguments);
    }, _0x5adaca = _0x35a16e["dynCall_fiiiiiii"] = function () {
      return (_0x5adaca = _0x35a16e["dynCall_fiiiiiii"] = _0x35a16e["asm"]["Su"])["apply"](null, arguments);
    }, _0x1e1b82 = _0x35a16e["dynCall_iidfii"] = function () {
      return (_0x1e1b82 = _0x35a16e["dynCall_iidfii"] = _0x35a16e["asm"]["Tu"])["apply"](null, arguments);
    }, _0xf11270 = _0x35a16e["dynCall_iijfii"] = function () {
      return (_0xf11270 = _0x35a16e["dynCall_iijfii"] = _0x35a16e["asm"]["Uu"])["apply"](null, arguments);
    }, _0xe11cd3 = _0x35a16e["dynCall_diiiidi"] = function () {
      return (_0xe11cd3 = _0x35a16e["dynCall_diiiidi"] = _0x35a16e["asm"]["Vu"])["apply"](null, arguments);
    }, _0x50468b = _0x35a16e["dynCall_jiiiiji"] = function () {
      return (_0x50468b = _0x35a16e["dynCall_jiiiiji"] = _0x35a16e["asm"]["Wu"])["apply"](null, arguments);
    }, _0x5a1886 = _0x35a16e["dynCall_fiiiifi"] = function () {
      return (_0x5a1886 = _0x35a16e["dynCall_fiiiifi"] = _0x35a16e["asm"]["Xu"])["apply"](null, arguments);
    }, _0x5346f0 = _0x35a16e["dynCall_didii"] = function () {
      return (_0x5346f0 = _0x35a16e["dynCall_didii"] = _0x35a16e["asm"]["Yu"])["apply"](null, arguments);
    }, _0x10d0ac = _0x35a16e["dynCall_iiiiiiiiiiiiiii"] = function () {
      return (_0x10d0ac = _0x35a16e["dynCall_iiiiiiiiiiiiiii"] = _0x35a16e["asm"]["Zu"])["apply"](null, arguments);
    }, _0x155ed6 = _0x35a16e["dynCall_iiiiiiiiiiiiiiii"] = function () {
      return (_0x155ed6 = _0x35a16e["dynCall_iiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["_u"])["apply"](null, arguments);
    }, _0x2266e9 = _0x35a16e["dynCall_iiiiiiiiiiiiiiiii"] = function () {
      return (_0x2266e9 = _0x35a16e["dynCall_iiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["$u"])["apply"](null, arguments);
    }, _0x42f8e0 = _0x35a16e["dynCall_iiiiiiiiiiiiiiiiii"] = function () {
      return (_0x42f8e0 = _0x35a16e["dynCall_iiiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["av"])["apply"](null, arguments);
    }, _0x19c31a = _0x35a16e["dynCall_iiiiiiiiiiiiiiiiiii"] = function () {
      return (_0x19c31a = _0x35a16e["dynCall_iiiiiiiiiiiiiiiiiii"] = _0x35a16e["asm"]["bv"])["apply"](null, arguments);
    }, _0x1208c8 = _0x35a16e["dynCall_iiidi"] = function () {
      return (_0x1208c8 = _0x35a16e["dynCall_iiidi"] = _0x35a16e["asm"]["cv"])["apply"](null, arguments);
    }, _0x40773f = _0x35a16e["dynCall_iiijjii"] = function () {
      return (_0x40773f = _0x35a16e["dynCall_iiijjii"] = _0x35a16e["asm"]["dv"])["apply"](null, arguments);
    }, _0x35ce33 = _0x35a16e["dynCall_ijiiiiii"] = function () {
      return (_0x35ce33 = _0x35a16e["dynCall_ijiiiiii"] = _0x35a16e["asm"]["ev"])["apply"](null, arguments);
    }, _0x84eaf2 = _0x35a16e["dynCall_ijjiiiiii"] = function () {
      return (_0x84eaf2 = _0x35a16e["dynCall_ijjiiiiii"] = _0x35a16e["asm"]["fv"])["apply"](null, arguments);
    }, _0x3952ba = _0x35a16e["dynCall_fff"] = function () {
      return (_0x3952ba = _0x35a16e["dynCall_fff"] = _0x35a16e["asm"]["gv"])["apply"](null, arguments);
    }, _0x1406ea = _0x35a16e["dynCall_ijj"] = function () {
      return (_0x1406ea = _0x35a16e["dynCall_ijj"] = _0x35a16e["asm"]["hv"])["apply"](null, arguments);
    }, _0x2ee67a = _0x35a16e["dynCall_vjji"] = function () {
      return (_0x2ee67a = _0x35a16e["dynCall_vjji"] = _0x35a16e["asm"]["iv"])["apply"](null, arguments);
    }, _0x307665 = _0x35a16e["dynCall_vif"] = function () {
      return (_0x307665 = _0x35a16e["dynCall_vif"] = _0x35a16e["asm"]["jv"])["apply"](null, arguments);
    }, _0x49463c = _0x35a16e["dynCall_viif"] = function () {
      return (_0x49463c = _0x35a16e["dynCall_viif"] = _0x35a16e["asm"]["kv"])["apply"](null, arguments);
    }, _0x5e5657 = _0x35a16e["dynCall_vid"] = function () {
      return (_0x5e5657 = _0x35a16e["dynCall_vid"] = _0x35a16e["asm"]["lv"])["apply"](null, arguments);
    }, _0x541b20 = _0x35a16e["dynCall_viiiiif"] = function () {
      return (_0x541b20 = _0x35a16e["dynCall_viiiiif"] = _0x35a16e["asm"]["mv"])["apply"](null, arguments);
    }, _0x2b40a9 = _0x35a16e["dynCall_viiiif"] = function () {
      return (_0x2b40a9 = _0x35a16e["dynCall_viiiif"] = _0x35a16e["asm"]["nv"])["apply"](null, arguments);
    }, _0x3836a0 = _0x35a16e["dynCall_viiiiiif"] = function () {
      return (_0x3836a0 = _0x35a16e["dynCall_viiiiiif"] = _0x35a16e["asm"]["ov"])["apply"](null, arguments);
    }, _0x2e075e = _0x35a16e["dynCall_iiiijiii"] = function () {
      return (_0x2e075e = _0x35a16e["dynCall_iiiijiii"] = _0x35a16e["asm"]["pv"])["apply"](null, arguments);
    }, _0x15ee58 = _0x35a16e["dynCall_iiiij"] = function () {
      return (_0x15ee58 = _0x35a16e["dynCall_iiiij"] = _0x35a16e["asm"]["qv"])["apply"](null, arguments);
    }, _0x2827ec = _0x35a16e["dynCall_iiif"] = function () {
      return (_0x2827ec = _0x35a16e["dynCall_iiif"] = _0x35a16e["asm"]["rv"])["apply"](null, arguments);
    }, _0x1f39fa = _0x35a16e["dynCall_fif"] = function () {
      return (_0x1f39fa = _0x35a16e["dynCall_fif"] = _0x35a16e["asm"]["sv"])["apply"](null, arguments);
    }, _0x4b2f0a = _0x35a16e["dynCall_iiiiiifff"] = function () {
      return (_0x4b2f0a = _0x35a16e["dynCall_iiiiiifff"] = _0x35a16e["asm"]["tv"])["apply"](null, arguments);
    }, _0x454103 = _0x35a16e["dynCall_iiiiiifiif"] = function () {
      return (_0x454103 = _0x35a16e["dynCall_iiiiiifiif"] = _0x35a16e["asm"]["uv"])["apply"](null, arguments);
    }, _0x4442c4 = _0x35a16e["dynCall_iiiiiiifiif"] = function () {
      return (_0x4442c4 = _0x35a16e["dynCall_iiiiiiifiif"] = _0x35a16e["asm"]["vv"])["apply"](null, arguments);
    }, _0x327e0d = _0x35a16e["dynCall_fiff"] = function () {
      return (_0x327e0d = _0x35a16e["dynCall_fiff"] = _0x35a16e["asm"]["wv"])["apply"](null, arguments);
    }, _0x5d6e53 = _0x35a16e["dynCall_fiiiiiifiifif"] = function () {
      return (_0x5d6e53 = _0x35a16e["dynCall_fiiiiiifiifif"] = _0x35a16e["asm"]["xv"])["apply"](null, arguments);
    }, _0x4d6407 = _0x35a16e["dynCall_fiiiiiifiiiif"] = function () {
      return (_0x4d6407 = _0x35a16e["dynCall_fiiiiiifiiiif"] = _0x35a16e["asm"]["yv"])["apply"](null, arguments);
    }, _0x1250ca = _0x35a16e["dynCall_iifiiiijii"] = function () {
      return (_0x1250ca = _0x35a16e["dynCall_iifiiiijii"] = _0x35a16e["asm"]["zv"])["apply"](null, arguments);
    }, _0x4eddf5 = _0x35a16e["dynCall_vifif"] = function () {
      return (_0x4eddf5 = _0x35a16e["dynCall_vifif"] = _0x35a16e["asm"]["Av"])["apply"](null, arguments);
    }, _0x10dc76 = _0x35a16e["dynCall_vifijii"] = function () {
      return (_0x10dc76 = _0x35a16e["dynCall_vifijii"] = _0x35a16e["asm"]["Bv"])["apply"](null, arguments);
    }, _0x23e672 = _0x35a16e["dynCall_iiiifffiii"] = function () {
      return (_0x23e672 = _0x35a16e["dynCall_iiiifffiii"] = _0x35a16e["asm"]["Cv"])["apply"](null, arguments);
    }, _0x14c322 = _0x35a16e["dynCall_iiiifffffi"] = function () {
      return (_0x14c322 = _0x35a16e["dynCall_iiiifffffi"] = _0x35a16e["asm"]["Dv"])["apply"](null, arguments);
    }, _0x407f6e = _0x35a16e["dynCall_viffiiiif"] = function () {
      return (_0x407f6e = _0x35a16e["dynCall_viffiiiif"] = _0x35a16e["asm"]["Ev"])["apply"](null, arguments);
    }, _0x5ca679 = _0x35a16e["dynCall_viffiifffffiii"] = function () {
      return (_0x5ca679 = _0x35a16e["dynCall_viffiifffffiii"] = _0x35a16e["asm"]["Fv"])["apply"](null, arguments);
    }, _0x1e3bf0 = _0x35a16e["dynCall_viffffiifffiiiiif"] = function () {
      return (_0x1e3bf0 = _0x35a16e["dynCall_viffffiifffiiiiif"] = _0x35a16e["asm"]["Gv"])["apply"](null, arguments);
    }, _0x15b1d9 = _0x35a16e["dynCall_iiiifffffii"] = function () {
      return (_0x15b1d9 = _0x35a16e["dynCall_iiiifffffii"] = _0x35a16e["asm"]["Hv"])["apply"](null, arguments);
    }, _0x52d166 = _0x35a16e["dynCall_viiiiiiiiiiifii"] = function () {
      return (_0x52d166 = _0x35a16e["dynCall_viiiiiiiiiiifii"] = _0x35a16e["asm"]["Iv"])["apply"](null, arguments);
    }, _0x2dffdd = _0x35a16e["dynCall_viff"] = function () {
      return (_0x2dffdd = _0x35a16e["dynCall_viff"] = _0x35a16e["asm"]["Jv"])["apply"](null, arguments);
    }, _0x4b2d45 = _0x35a16e["dynCall_iiiiifiiiiif"] = function () {
      return (_0x4b2d45 = _0x35a16e["dynCall_iiiiifiiiiif"] = _0x35a16e["asm"]["Kv"])["apply"](null, arguments);
    }, _0x1c9e04 = _0x35a16e["dynCall_viiff"] = function () {
      return (_0x1c9e04 = _0x35a16e["dynCall_viiff"] = _0x35a16e["asm"]["Lv"])["apply"](null, arguments);
    }, _0x54c69f = _0x35a16e["dynCall_viiifiiiii"] = function () {
      return (_0x54c69f = _0x35a16e["dynCall_viiifiiiii"] = _0x35a16e["asm"]["Mv"])["apply"](null, arguments);
    }, _0x16d325 = _0x35a16e["dynCall_viiiifiiiiif"] = function () {
      return (_0x16d325 = _0x35a16e["dynCall_viiiifiiiiif"] = _0x35a16e["asm"]["Nv"])["apply"](null, arguments);
    }, _0x13ca40 = _0x35a16e["dynCall_iifff"] = function () {
      return (_0x13ca40 = _0x35a16e["dynCall_iifff"] = _0x35a16e["asm"]["Ov"])["apply"](null, arguments);
    }, _0x46fbd9 = _0x35a16e["dynCall_iif"] = function () {
      return (_0x46fbd9 = _0x35a16e["dynCall_iif"] = _0x35a16e["asm"]["Pv"])["apply"](null, arguments);
    }, _0x545c7f = _0x35a16e["dynCall_viij"] = function () {
      return (_0x545c7f = _0x35a16e["dynCall_viij"] = _0x35a16e["asm"]["Qv"])["apply"](null, arguments);
    }, _0x35bdee = _0x35a16e["dynCall_viijijj"] = function () {
      return (_0x35bdee = _0x35a16e["dynCall_viijijj"] = _0x35a16e["asm"]["Rv"])["apply"](null, arguments);
    }, _0xa36e0 = _0x35a16e["dynCall_viijj"] = function () {
      return (_0xa36e0 = _0x35a16e["dynCall_viijj"] = _0x35a16e["asm"]["Sv"])["apply"](null, arguments);
    }, _0x634c2 = _0x35a16e["dynCall_viiiij"] = function () {
      return (_0x634c2 = _0x35a16e["dynCall_viiiij"] = _0x35a16e["asm"]["Tv"])["apply"](null, arguments);
    }, _0x2000ce = _0x35a16e["dynCall_iiijji"] = function () {
      return (_0x2000ce = _0x35a16e["dynCall_iiijji"] = _0x35a16e["asm"]["Uv"])["apply"](null, arguments);
    }, _0x56b558 = _0x35a16e["dynCall_ijjiiiii"] = function () {
      return (_0x56b558 = _0x35a16e["dynCall_ijjiiiii"] = _0x35a16e["asm"]["Vv"])["apply"](null, arguments);
    }, _0x2a2f9b = _0x35a16e["dynCall_vidd"] = function () {
      return (_0x2a2f9b = _0x35a16e["dynCall_vidd"] = _0x35a16e["asm"]["Wv"])["apply"](null, arguments);
    }, _0x4d44ff = _0x35a16e["dynCall_iiiiiifffiiifiii"] = function () {
      return (_0x4d44ff = _0x35a16e["dynCall_iiiiiifffiiifiii"] = _0x35a16e["asm"]["Xv"])["apply"](null, arguments);
    }, _0xf4effd = _0x35a16e["dynCall_viid"] = function () {
      return (_0xf4effd = _0x35a16e["dynCall_viid"] = _0x35a16e["asm"]["Yv"])["apply"](null, arguments);
    }, _0x5b7851 = _0x35a16e["dynCall_viiif"] = function () {
      return (_0x5b7851 = _0x35a16e["dynCall_viiif"] = _0x35a16e["asm"]["Zv"])["apply"](null, arguments);
    }, _0x492138 = _0x35a16e["dynCall_fiiiif"] = function () {
      return (_0x492138 = _0x35a16e["dynCall_fiiiif"] = _0x35a16e["asm"]["_v"])["apply"](null, arguments);
    }, _0x11b826 = _0x35a16e["dynCall_viffff"] = function () {
      return (_0x11b826 = _0x35a16e["dynCall_viffff"] = _0x35a16e["asm"]["$v"])["apply"](null, arguments);
    }, _0x2e29d6 = _0x35a16e["dynCall_ij"] = function () {
      return (_0x2e29d6 = _0x35a16e["dynCall_ij"] = _0x35a16e["asm"]["aw"])["apply"](null, arguments);
    }, _0x396aeb = _0x35a16e["dynCall_vf"] = function () {
      return (_0x396aeb = _0x35a16e["dynCall_vf"] = _0x35a16e["asm"]["bw"])["apply"](null, arguments);
    }, _0x37a9aa = _0x35a16e["dynCall_vffff"] = function () {
      return (_0x37a9aa = _0x35a16e["dynCall_vffff"] = _0x35a16e["asm"]["cw"])["apply"](null, arguments);
    }, _0x26aea1 = _0x35a16e["dynCall_vff"] = function () {
      return (_0x26aea1 = _0x35a16e["dynCall_vff"] = _0x35a16e["asm"]["dw"])["apply"](null, arguments);
    }, _0x32e6ab = _0x35a16e["dynCall_iiij"] = function () {
      return (_0x32e6ab = _0x35a16e["dynCall_iiij"] = _0x35a16e["asm"]["ew"])["apply"](null, arguments);
    }, _0x19c123 = _0x35a16e["dynCall_vifff"] = function () {
      return (_0x19c123 = _0x35a16e["dynCall_vifff"] = _0x35a16e["asm"]["fw"])["apply"](null, arguments);
    }, _0x4fd9b6 = _0x35a16e["dynCall_viifff"] = function () {
      return (_0x4fd9b6 = _0x35a16e["dynCall_viifff"] = _0x35a16e["asm"]["gw"])["apply"](null, arguments);
    }, _0x3ed5fd = _0x35a16e["dynCall_vij"] = function () {
      return (_0x3ed5fd = _0x35a16e["dynCall_vij"] = _0x35a16e["asm"]["hw"])["apply"](null, arguments);
    }, _0x100ebd = _0x35a16e["dynCall_vfff"] = function () {
      return (_0x100ebd = _0x35a16e["dynCall_vfff"] = _0x35a16e["asm"]["iw"])["apply"](null, arguments);
    }, _0x56dfbf = _0x35a16e["dynCall_f"] = function () {
      return (_0x56dfbf = _0x35a16e["dynCall_f"] = _0x35a16e["asm"]["jw"])["apply"](null, arguments);
    }, _0x1b9a41 = _0x35a16e["dynCall_ff"] = function () {
      return (_0x1b9a41 = _0x35a16e["dynCall_ff"] = _0x35a16e["asm"]["kw"])["apply"](null, arguments);
    }, _0x37ae55 = _0x35a16e["dynCall_d"] = function () {
      return (_0x37ae55 = _0x35a16e["dynCall_d"] = _0x35a16e["asm"]["lw"])["apply"](null, arguments);
    }, _0x271c29 = _0x35a16e["dynCall_viififf"] = function () {
      return (_0x271c29 = _0x35a16e["dynCall_viififf"] = _0x35a16e["asm"]["mw"])["apply"](null, arguments);
    }, _0x17d3ce = _0x35a16e["dynCall_iiififiii"] = function () {
      return (_0x17d3ce = _0x35a16e["dynCall_iiififiii"] = _0x35a16e["asm"]["nw"])["apply"](null, arguments);
    }, _0x385c8e = _0x35a16e["dynCall_iiiiiiifii"] = function () {
      return (_0x385c8e = _0x35a16e["dynCall_iiiiiiifii"] = _0x35a16e["asm"]["ow"])["apply"](null, arguments);
    }, _0x542d22 = _0x35a16e["dynCall_fiif"] = function () {
      return (_0x542d22 = _0x35a16e["dynCall_fiif"] = _0x35a16e["asm"]["pw"])["apply"](null, arguments);
    }, _0x4f6d6c = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiffffiii"] = function () {
      return (_0x4f6d6c = _0x35a16e["dynCall_iiiiiiffiiiiiiiiiffffiii"] = _0x35a16e["asm"]["qw"])["apply"](null, arguments);
    }, _0xaea814 = _0x35a16e["dynCall_viiffiiiiiiiii"] = function () {
      return (_0xaea814 = _0x35a16e["dynCall_viiffiiiiiiiii"] = _0x35a16e["asm"]["rw"])["apply"](null, arguments);
    }, _0x44df21 = _0x35a16e["dynCall_viiffiiiiii"] = function () {
      return (_0x44df21 = _0x35a16e["dynCall_viiffiiiiii"] = _0x35a16e["asm"]["sw"])["apply"](null, arguments);
    }, _0x48992b = _0x35a16e["dynCall_viiiiiiiijiii"] = function () {
      return (_0x48992b = _0x35a16e["dynCall_viiiiiiiijiii"] = _0x35a16e["asm"]["tw"])["apply"](null, arguments);
    };
    function _0x3e3873(_0x1086ee, _0x244e18) {
      var _0x4e02e9 = _0x572773();
      try {
        return _0x4f5e53(_0x1086ee, _0x244e18);
      } catch (_0x2225c1) {
        _0x28068c(_0x4e02e9);
        if (_0x2225c1 !== _0x2225c1 + 0) throw _0x2225c1;
        _0x1b1208(1, 0);
      }
    }
    function _0xad9825(_0x4ec6c9) {
      var _0x73353d = _0x572773();
      try {
        _0x4f0a6f(_0x4ec6c9);
      } catch (_0x48cfd7) {
        _0x28068c(_0x73353d);
        if (_0x48cfd7 !== _0x48cfd7 + 0) throw _0x48cfd7;
        _0x1b1208(1, 0);
      }
    }
    function _0x505375(_0x4180ef, _0x55dcb9, _0x3e19e2) {
      var _0x51cdef = _0x572773();
      try {
        _0x108603(_0x4180ef, _0x55dcb9, _0x3e19e2);
      } catch (_0x3790f6) {
        _0x28068c(_0x51cdef);
        if (_0x3790f6 !== _0x3790f6 + 0) throw _0x3790f6;
        _0x1b1208(1, 0);
      }
    }
    function _0x5f3b2b(_0x2c0f82, _0x3c2535, _0x174175) {
      var _0x13d9d8 = _0x572773();
      try {
        return _0x131608(_0x2c0f82, _0x3c2535, _0x174175);
      } catch (_0x1e574f) {
        _0x28068c(_0x13d9d8);
        if (_0x1e574f !== _0x1e574f + 0) throw _0x1e574f;
        _0x1b1208(1, 0);
      }
    }
    function _0x282e3c(_0xc01ac5, _0x5ae0cf) {
      var _0x2f7f49 = _0x572773();
      try {
        _0x279dc0(_0xc01ac5, _0x5ae0cf);
      } catch (_0x55e676) {
        _0x28068c(_0x2f7f49);
        if (_0x55e676 !== _0x55e676 + 0) throw _0x55e676;
        _0x1b1208(1, 0);
      }
    }
    function _0x1a6319(_0x201049, _0x11ee99, _0xd85b89, _0x538af4, _0x308cab) {
      var _0x258c8d = _0x572773();
      try {
        return _0x15c9ed(_0x201049, _0x11ee99, _0xd85b89, _0x538af4, _0x308cab);
      } catch (_0x3dc06b) {
        _0x28068c(_0x258c8d);
        if (_0x3dc06b !== _0x3dc06b + 0) throw _0x3dc06b;
        _0x1b1208(1, 0);
      }
    }
    function _0x43ab84(_0xa4e2bf, _0x4cdc49, _0x72af11, _0x1f4c92) {
      var _0x529bba = _0x572773();
      try {
        return _0x3e7c0b(_0xa4e2bf, _0x4cdc49, _0x72af11, _0x1f4c92);
      } catch (_0x3ee19a) {
        _0x28068c(_0x529bba);
        if (_0x3ee19a !== _0x3ee19a + 0) throw _0x3ee19a;
        _0x1b1208(1, 0);
      }
    }
    function _0x27387e(_0xb0bbf0, _0x385fb7, _0x1ed287, _0x2b5309, _0x46861a, _0x1c5e2f) {
      var _0x40c440 = _0x572773();
      try {
        return _0x2220f8(_0xb0bbf0, _0x385fb7, _0x1ed287, _0x2b5309, _0x46861a, _0x1c5e2f);
      } catch (_0x52d92f) {
        _0x28068c(_0x40c440);
        if (_0x52d92f !== _0x52d92f + 0) throw _0x52d92f;
        _0x1b1208(1, 0);
      }
    }
    function _0x4696ef(_0x4b3a23, _0x5111b8, _0x10d1cf, _0x1e81f7) {
      var _0x3ffdf9 = _0x572773();
      try {
        _0x5ea464(_0x4b3a23, _0x5111b8, _0x10d1cf, _0x1e81f7);
      } catch (_0xfc7bc2) {
        _0x28068c(_0x3ffdf9);
        if (_0xfc7bc2 !== _0xfc7bc2 + 0) throw _0xfc7bc2;
        _0x1b1208(1, 0);
      }
    }
    function _0x3fcb23(_0x21a96f) {
      var _0x1467a0 = _0x572773();
      try {
        return _0x16ef3e(_0x21a96f);
      } catch (_0x1d81f6) {
        _0x28068c(_0x1467a0);
        if (_0x1d81f6 !== _0x1d81f6 + 0) throw _0x1d81f6;
        _0x1b1208(1, 0);
      }
    }
    function _0xc5472a(_0x26d6c8, _0x4c7fd4, _0x56f2b5, _0x30d21b, _0x4e7abf) {
      var _0x2eac53 = _0x572773();
      try {
        _0x35ddfb(_0x26d6c8, _0x4c7fd4, _0x56f2b5, _0x30d21b, _0x4e7abf);
      } catch (_0x3f38c7) {
        _0x28068c(_0x2eac53);
        if (_0x3f38c7 !== _0x3f38c7 + 0) throw _0x3f38c7;
        _0x1b1208(1, 0);
      }
    }
    function _0x4d2272(_0x3c1f8f, _0x2b04ff, _0x3a0846, _0x23a488, _0x150da8, _0x241144, _0x57f3da) {
      var _0x2c035a = _0x572773();
      try {
        return _0x44f9e8(_0x3c1f8f, _0x2b04ff, _0x3a0846, _0x23a488, _0x150da8, _0x241144, _0x57f3da);
      } catch (_0x29d25c) {
        _0x28068c(_0x2c035a);
        if (_0x29d25c !== _0x29d25c + 0) throw _0x29d25c;
        _0x1b1208(1, 0);
      }
    }
    function _0x520852(_0xebd39a, _0x51adc8, _0x5aaf13, _0x1278cc, _0x475bbe, _0x3479b4, _0x6d684d, _0x62e756) {
      var _0x20aa25 = _0x572773();
      try {
        return _0x14cc4d(_0xebd39a, _0x51adc8, _0x5aaf13, _0x1278cc, _0x475bbe, _0x3479b4, _0x6d684d, _0x62e756);
      } catch (_0xabb1b5) {
        _0x28068c(_0x20aa25);
        if (_0xabb1b5 !== _0xabb1b5 + 0) throw _0xabb1b5;
        _0x1b1208(1, 0);
      }
    }
    function _0x56d5a6(_0x934acf, _0x1b7588, _0x5c714a, _0x917b22) {
      var _0x3a8367 = _0x572773();
      try {
        return _0x53cea2(_0x934acf, _0x1b7588, _0x5c714a, _0x917b22);
      } catch (_0x3848f1) {
        _0x28068c(_0x3a8367);
        if (_0x3848f1 !== _0x3848f1 + 0) throw _0x3848f1;
        _0x1b1208(1, 0);
      }
    }
    function _0x5fedbd(_0x3f1e4f, _0x2195e7, _0x29f1af, _0x51472d) {
      var _0x36da9c = _0x572773();
      try {
        return _0x267527(_0x3f1e4f, _0x2195e7, _0x29f1af, _0x51472d);
      } catch (_0x37ae73) {
        _0x28068c(_0x36da9c);
        if (_0x37ae73 !== _0x37ae73 + 0) throw _0x37ae73;
        _0x1b1208(1, 0);
      }
    }
    function _0xb64af5(_0x28ca20, _0x52d563, _0x4fd3a9, _0x11d67c, _0x4e84c4, _0x41989c, _0x13f2d0, _0x381959, _0x2b7fe4, _0x165977, _0x12d8fc) {
      var _0x181242 = _0x572773();
      try {
        return _0xe9b344(_0x28ca20, _0x52d563, _0x4fd3a9, _0x11d67c, _0x4e84c4, _0x41989c, _0x13f2d0, _0x381959, _0x2b7fe4, _0x165977, _0x12d8fc);
      } catch (_0x3c7cf7) {
        _0x28068c(_0x181242);
        if (_0x3c7cf7 !== _0x3c7cf7 + 0) throw _0x3c7cf7;
        _0x1b1208(1, 0);
      }
    }
    function _0x4bbad9(_0x8a7a60, _0x5e7dd7, _0x707b63, _0x5f22cc, _0x53d2ac, _0x185812, _0x5e0f8a, _0x57a548) {
      var _0x486e93 = _0x572773();
      try {
        _0x32a987(_0x8a7a60, _0x5e7dd7, _0x707b63, _0x5f22cc, _0x53d2ac, _0x185812, _0x5e0f8a, _0x57a548);
      } catch (_0x186e2f) {
        _0x28068c(_0x486e93);
        if (_0x186e2f !== _0x186e2f + 0) throw _0x186e2f;
        _0x1b1208(1, 0);
      }
    }
    function _0x2e416e(_0x4a2f91, _0x2ed2f5, _0x924393, _0xd43076, _0x37e485, _0x1085f4, _0x4bf4b7, _0x48bcc5, _0x4f0198, _0x575fcd, _0x129011) {
      var _0x591188 = _0x572773();
      try {
        _0xd1a700(_0x4a2f91, _0x2ed2f5, _0x924393, _0xd43076, _0x37e485, _0x1085f4, _0x4bf4b7, _0x48bcc5, _0x4f0198, _0x575fcd, _0x129011);
      } catch (_0x152ca1) {
        _0x28068c(_0x591188);
        if (_0x152ca1 !== _0x152ca1 + 0) throw _0x152ca1;
        _0x1b1208(1, 0);
      }
    }
    function _0xe722e4(_0x2d55ac, _0x3195f0, _0x45b070, _0x3c395e, _0x4217e3, _0x4d8d12, _0x373051) {
      var _0x2a3fae = _0x572773();
      try {
        _0x8413bf(_0x2d55ac, _0x3195f0, _0x45b070, _0x3c395e, _0x4217e3, _0x4d8d12, _0x373051);
      } catch (_0x436a50) {
        _0x28068c(_0x2a3fae);
        if (_0x436a50 !== _0x436a50 + 0) throw _0x436a50;
        _0x1b1208(1, 0);
      }
    }
    function _0xadd440(_0x434647, _0x29be22, _0x42374f, _0x3746d0, _0x98fc13, _0x116a39) {
      var _0x4af83a = _0x572773();
      try {
        _0x478600(_0x434647, _0x29be22, _0x42374f, _0x3746d0, _0x98fc13, _0x116a39);
      } catch (_0x4e6e11) {
        _0x28068c(_0x4af83a);
        if (_0x4e6e11 !== _0x4e6e11 + 0) throw _0x4e6e11;
        _0x1b1208(1, 0);
      }
    }
    function _0x3bafdd(_0x13fbea, _0x9b1a32, _0x1c2183, _0x472547, _0x28e77b, _0x3402eb, _0x9bbb63, _0x17ab20, _0xf341fb) {
      var _0x12083d = _0x572773();
      try {
        _0x49329a(_0x13fbea, _0x9b1a32, _0x1c2183, _0x472547, _0x28e77b, _0x3402eb, _0x9bbb63, _0x17ab20, _0xf341fb);
      } catch (_0x15fab4) {
        _0x28068c(_0x12083d);
        if (_0x15fab4 !== _0x15fab4 + 0) throw _0x15fab4;
        _0x1b1208(1, 0);
      }
    }
    function _0x5636d7(_0x1989db, _0x56b21d, _0x1c8c44, _0x57844d, _0x16c858, _0x5cecb8, _0xa74a00, _0x5a9fd3, _0x406332, _0x5202df) {
      var _0x48ae76 = _0x572773();
      try {
        _0x1e8d8a(_0x1989db, _0x56b21d, _0x1c8c44, _0x57844d, _0x16c858, _0x5cecb8, _0xa74a00, _0x5a9fd3, _0x406332, _0x5202df);
      } catch (_0x47ef66) {
        _0x28068c(_0x48ae76);
        if (_0x47ef66 !== _0x47ef66 + 0) throw _0x47ef66;
        _0x1b1208(1, 0);
      }
    }
    function _0x1ffdd4(_0x204929, _0x283748, _0x16bf48, _0x488b83, _0x384acf, _0x358c74, _0x2ccbee, _0x456608, _0x1179ea) {
      var _0x420d0d = _0x572773();
      try {
        return _0x40a318(_0x204929, _0x283748, _0x16bf48, _0x488b83, _0x384acf, _0x358c74, _0x2ccbee, _0x456608, _0x1179ea);
      } catch (_0x4e09d5) {
        _0x28068c(_0x420d0d);
        if (_0x4e09d5 !== _0x4e09d5 + 0) throw _0x4e09d5;
        _0x1b1208(1, 0);
      }
    }
    function _0x2592d7(_0x115a63, _0x41e5aa, _0x46250b, _0x3dd95b, _0x2cbe22) {
      var _0x1eca29 = _0x572773();
      try {
        return _0x287034(_0x115a63, _0x41e5aa, _0x46250b, _0x3dd95b, _0x2cbe22);
      } catch (_0x4e320f) {
        _0x28068c(_0x1eca29);
        if (_0x4e320f !== _0x4e320f + 0) throw _0x4e320f;
        _0x1b1208(1, 0);
      }
    }
    function _0x34f489(_0x49e2e7, _0x37906b, _0x1ba26b, _0x4f18bf, _0x39068e, _0x17e967, _0x33a23a) {
      var _0x36fcd8 = _0x572773();
      try {
        return _0x32edd2(_0x49e2e7, _0x37906b, _0x1ba26b, _0x4f18bf, _0x39068e, _0x17e967, _0x33a23a);
      } catch (_0x55ee85) {
        _0x28068c(_0x36fcd8);
        if (_0x55ee85 !== _0x55ee85 + 0) throw _0x55ee85;
        _0x1b1208(1, 0);
      }
    }
    function _0x4b09b0(_0x39107a, _0x3a4036, _0x3deadf, _0x15e72d) {
      var _0x2bfaff = _0x572773();
      try {
        _0x2d6364(_0x39107a, _0x3a4036, _0x3deadf, _0x15e72d);
      } catch (_0x513709) {
        _0x28068c(_0x2bfaff);
        if (_0x513709 !== _0x513709 + 0) throw _0x513709;
        _0x1b1208(1, 0);
      }
    }
    function _0x18f108(_0x4f28ff, _0x16f49a, _0x52be07, _0x39d9c0, _0x176001) {
      var _0x2f5161 = _0x572773();
      try {
        _0x36fb0f(_0x4f28ff, _0x16f49a, _0x52be07, _0x39d9c0, _0x176001);
      } catch (_0x13aa6a) {
        _0x28068c(_0x2f5161);
        if (_0x13aa6a !== _0x13aa6a + 0) throw _0x13aa6a;
        _0x1b1208(1, 0);
      }
    }
    function _0x37c9f7(_0x59396b, _0xa65fa8, _0x520e3d) {
      var _0x20474b = _0x572773();
      try {
        return _0x50dbf3(_0x59396b, _0xa65fa8, _0x520e3d);
      } catch (_0x403ec5) {
        _0x28068c(_0x20474b);
        if (_0x403ec5 !== _0x403ec5 + 0) throw _0x403ec5;
        _0x1b1208(1, 0);
      }
    }
    function _0x572f09(_0x1597e4, _0x2706cb, _0x3ad505, _0x16680f) {
      var _0x5861ab = _0x572773();
      try {
        _0x5acaa9(_0x1597e4, _0x2706cb, _0x3ad505, _0x16680f);
      } catch (_0x2dedba) {
        _0x28068c(_0x5861ab);
        if (_0x2dedba !== _0x2dedba + 0) throw _0x2dedba;
        _0x1b1208(1, 0);
      }
    }
    function _0x36dae0(_0x9381a6, _0x32a919, _0x4c9f32, _0xb5f69, _0x1325ae) {
      var _0x48637a = _0x572773();
      try {
        _0x471758(_0x9381a6, _0x32a919, _0x4c9f32, _0xb5f69, _0x1325ae);
      } catch (_0xff529c) {
        _0x28068c(_0x48637a);
        if (_0xff529c !== _0xff529c + 0) throw _0xff529c;
        _0x1b1208(1, 0);
      }
    }
    function _0x8562cb(_0x3567dc, _0x4a4ff3, _0x19a49e) {
      var _0x44b683 = _0x572773();
      try {
        return _0x373835(_0x3567dc, _0x4a4ff3, _0x19a49e);
      } catch (_0x1bf3cc) {
        _0x28068c(_0x44b683);
        if (_0x1bf3cc !== _0x1bf3cc + 0) throw _0x1bf3cc;
        _0x1b1208(1, 0);
      }
    }
    function _0x5b1be8(_0xc53107, _0x3a7d36, _0x3ad050, _0x414160, _0x4bb1ea) {
      var _0x31a65f = _0x572773();
      try {
        return _0x292b08(_0xc53107, _0x3a7d36, _0x3ad050, _0x414160, _0x4bb1ea);
      } catch (_0x4b516b) {
        _0x28068c(_0x31a65f);
        if (_0x4b516b !== _0x4b516b + 0) throw _0x4b516b;
        _0x1b1208(1, 0);
      }
    }
    function _0x235994(_0x2bcfa5, _0x4d4ba8, _0x4bbf77, _0x487d35, _0x21a8fd) {
      var _0x1955fd = _0x572773();
      try {
        return _0x417a36(_0x2bcfa5, _0x4d4ba8, _0x4bbf77, _0x487d35, _0x21a8fd);
      } catch (_0x327e1c) {
        _0x28068c(_0x1955fd);
        if (_0x327e1c !== _0x327e1c + 0) throw _0x327e1c;
        _0x1b1208(1, 0);
      }
    }
    function _0x1bc724(_0x222b32, _0x1bf048, _0x65fe6e, _0x3993d5, _0x222726, _0x58c424, _0x4241e9) {
      var _0x52c2c5 = _0x572773();
      try {
        _0x301ebd(_0x222b32, _0x1bf048, _0x65fe6e, _0x3993d5, _0x222726, _0x58c424, _0x4241e9);
      } catch (_0x1dca1b) {
        _0x28068c(_0x52c2c5);
        if (_0x1dca1b !== _0x1dca1b + 0) throw _0x1dca1b;
        _0x1b1208(1, 0);
      }
    }
    function _0x319c70(_0x58e445, _0x3c0b18, _0x4b4566, _0x1f9f1b, _0x5bfd4a, _0x11f073, _0x5da430) {
      var _0x2efb06 = _0x572773();
      try {
        _0x4d4539(_0x58e445, _0x3c0b18, _0x4b4566, _0x1f9f1b, _0x5bfd4a, _0x11f073, _0x5da430);
      } catch (_0x2635a4) {
        _0x28068c(_0x2efb06);
        if (_0x2635a4 !== _0x2635a4 + 0) throw _0x2635a4;
        _0x1b1208(1, 0);
      }
    }
    function _0x427d91(_0x4ebe85, _0x489b9c, _0x2e00a1, _0x4ece6e, _0x2055fe, _0xf070ef, _0x415c47, _0x441810, _0xc53ce6, _0xf720f9) {
      var _0x6045db = _0x572773();
      try {
        return _0x2dc61d(_0x4ebe85, _0x489b9c, _0x2e00a1, _0x4ece6e, _0x2055fe, _0xf070ef, _0x415c47, _0x441810, _0xc53ce6, _0xf720f9);
      } catch (_0x4d1750) {
        _0x28068c(_0x6045db);
        if (_0x4d1750 !== _0x4d1750 + 0) throw _0x4d1750;
        _0x1b1208(1, 0);
      }
    }
    function _0x1821f6(_0x281ba7, _0x2997f4, _0x2aa8e8, _0x3e794c) {
      var _0x18d113 = _0x572773();
      try {
        return _0x15208e(_0x281ba7, _0x2997f4, _0x2aa8e8, _0x3e794c);
      } catch (_0x5846ab) {
        _0x28068c(_0x18d113);
        if (_0x5846ab !== _0x5846ab + 0) throw _0x5846ab;
        _0x1b1208(1, 0);
      }
    }
    function _0x9b3c2c(_0x231537, _0x2ca9a6, _0x33e7a7, _0x1b9a7a, _0x4bf7f0, _0x5f2251) {
      var _0x501eb4 = _0x572773();
      try {
        _0x14a665(_0x231537, _0x2ca9a6, _0x33e7a7, _0x1b9a7a, _0x4bf7f0, _0x5f2251);
      } catch (_0x46faf4) {
        _0x28068c(_0x501eb4);
        if (_0x46faf4 !== _0x46faf4 + 0) throw _0x46faf4;
        _0x1b1208(1, 0);
      }
    }
    function _0x46d5f3(_0x45c2d8, _0x3ca523, _0x215130, _0x4ffd67, _0x27e02e, _0x1e3cd6, _0x3d4aca, _0x845cd4, _0x30dadc, _0x38f373) {
      var _0x405d8f = _0x572773();
      try {
        return _0x276296(_0x45c2d8, _0x3ca523, _0x215130, _0x4ffd67, _0x27e02e, _0x1e3cd6, _0x3d4aca, _0x845cd4, _0x30dadc, _0x38f373);
      } catch (_0x9ae87b) {
        _0x28068c(_0x405d8f);
        if (_0x9ae87b !== _0x9ae87b + 0) throw _0x9ae87b;
        _0x1b1208(1, 0);
      }
    }
    function _0x227aeb(_0x1141c2, _0x1fc5b1, _0x175451) {
      var _0x1c85a3 = _0x572773();
      try {
        return _0x49e3a4(_0x1141c2, _0x1fc5b1, _0x175451);
      } catch (_0x45010e) {
        _0x28068c(_0x1c85a3);
        if (_0x45010e !== _0x45010e + 0) throw _0x45010e;
        _0x1b1208(1, 0);
      }
    }
    function _0x45f8ce(_0x1105b9, _0xbb874d, _0x5ac3a7) {
      var _0x98bfb8 = _0x572773();
      try {
        return _0x54d9b1(_0x1105b9, _0xbb874d, _0x5ac3a7);
      } catch (_0x2c2658) {
        _0x28068c(_0x98bfb8);
        if (_0x2c2658 !== _0x2c2658 + 0) throw _0x2c2658;
        _0x1b1208(1, 0);
      }
    }
    function _0x44535e(_0x514e80, _0x152f92, _0x3e1ce9, _0x3255ca) {
      var _0x516c08 = _0x572773();
      try {
        return _0x5a0931(_0x514e80, _0x152f92, _0x3e1ce9, _0x3255ca);
      } catch (_0x5763c7) {
        _0x28068c(_0x516c08);
        if (_0x5763c7 !== _0x5763c7 + 0) throw _0x5763c7;
        _0x1b1208(1, 0);
      }
    }
    function _0x31e939(_0x19761d, _0x4f4e2e, _0x2eba92, _0x72bef1, _0x3a69e1) {
      var _0x37dc15 = _0x572773();
      try {
        return _0x3f607b(_0x19761d, _0x4f4e2e, _0x2eba92, _0x72bef1, _0x3a69e1);
      } catch (_0x185e38) {
        _0x28068c(_0x37dc15);
        if (_0x185e38 !== _0x185e38 + 0) throw _0x185e38;
        _0x1b1208(1, 0);
      }
    }
    function _0x31d368(_0x49e546, _0x316dc7, _0x54a255, _0x255f73, _0xc6256e, _0x76d373, _0x908130, _0x15fe24, _0x54772b, _0xabf04d, _0x41a02b, _0x1c3d5a, _0x4e4862) {
      var _0x53bcfa = _0x572773();
      try {
        _0xc923af(_0x49e546, _0x316dc7, _0x54a255, _0x255f73, _0xc6256e, _0x76d373, _0x908130, _0x15fe24, _0x54772b, _0xabf04d, _0x41a02b, _0x1c3d5a, _0x4e4862);
      } catch (_0x51b255) {
        _0x28068c(_0x53bcfa);
        if (_0x51b255 !== _0x51b255 + 0) throw _0x51b255;
        _0x1b1208(1, 0);
      }
    }
    function _0x5242cb(_0x4bec8f, _0xea9f59) {
      var _0x43f70e = _0x572773();
      try {
        return _0x2e3739(_0x4bec8f, _0xea9f59);
      } catch (_0x5b8dfa) {
        _0x28068c(_0x43f70e);
        if (_0x5b8dfa !== _0x5b8dfa + 0) throw _0x5b8dfa;
        _0x1b1208(1, 0);
      }
    }
    function _0x165caf(_0x2de4db, _0x17a685, _0x577c5f, _0x1592a3, _0x20a6d3) {
      var _0x531f58 = _0x572773();
      try {
        return _0x1536be(_0x2de4db, _0x17a685, _0x577c5f, _0x1592a3, _0x20a6d3);
      } catch (_0x20df6c) {
        _0x28068c(_0x531f58);
        if (_0x20df6c !== _0x20df6c + 0) throw _0x20df6c;
        _0x1b1208(1, 0);
      }
    }
    function _0x2c9b6f(_0x4788d1, _0x40abc2, _0x2120a4, _0x584661, _0x2a1914, _0x22eb22) {
      var _0x57a8b1 = _0x572773();
      try {
        return _0x395dc6(_0x4788d1, _0x40abc2, _0x2120a4, _0x584661, _0x2a1914, _0x22eb22);
      } catch (_0x3b93b2) {
        _0x28068c(_0x57a8b1);
        if (_0x3b93b2 !== _0x3b93b2 + 0) throw _0x3b93b2;
        _0x1b1208(1, 0);
      }
    }
    function _0x195570(_0x4f42cc, _0x45ff4f, _0x161f67, _0x34917b, _0x20f76a) {
      var _0xfcb052 = _0x572773();
      try {
        _0x4b60c3(_0x4f42cc, _0x45ff4f, _0x161f67, _0x34917b, _0x20f76a);
      } catch (_0x41a6f2) {
        _0x28068c(_0xfcb052);
        if (_0x41a6f2 !== _0x41a6f2 + 0) throw _0x41a6f2;
        _0x1b1208(1, 0);
      }
    }
    function _0x243f15(_0xf26e16, _0x48d8df, _0x3a7726, _0x141158, _0x3fb76b) {
      var _0x5ba370 = _0x572773();
      try {
        _0x36ba2f(_0xf26e16, _0x48d8df, _0x3a7726, _0x141158, _0x3fb76b);
      } catch (_0x488617) {
        _0x28068c(_0x5ba370);
        if (_0x488617 !== _0x488617 + 0) throw _0x488617;
        _0x1b1208(1, 0);
      }
    }
    function _0x2c08f(_0x17ea08, _0x594ff3, _0x5c0bd9, _0x2c3972, _0x4d6674, _0xfa7131) {
      var _0x2abe7b = _0x572773();
      try {
        _0x406813(_0x17ea08, _0x594ff3, _0x5c0bd9, _0x2c3972, _0x4d6674, _0xfa7131);
      } catch (_0x437259) {
        _0x28068c(_0x2abe7b);
        if (_0x437259 !== _0x437259 + 0) throw _0x437259;
        _0x1b1208(1, 0);
      }
    }
    function _0x5484a9(_0x1fd932, _0x3464cc, _0x54871d, _0x2a04f3, _0x3fc63e, _0x5397ef, _0x2315b1, _0x183273) {
      var _0x271014 = _0x572773();
      try {
        return _0x3d4f37(_0x1fd932, _0x3464cc, _0x54871d, _0x2a04f3, _0x3fc63e, _0x5397ef, _0x2315b1, _0x183273);
      } catch (_0x260dae) {
        _0x28068c(_0x271014);
        if (_0x260dae !== _0x260dae + 0) throw _0x260dae;
        _0x1b1208(1, 0);
      }
    }
    function _0x2186c5(_0x89e8e5, _0x22bb47, _0x3ec3fb, _0x48a615, _0x42ee41, _0xeaf997, _0x110260, _0x1a498f, _0x44cfa1) {
      var _0xb90ee6 = _0x572773();
      try {
        _0x4f7dd4(_0x89e8e5, _0x22bb47, _0x3ec3fb, _0x48a615, _0x42ee41, _0xeaf997, _0x110260, _0x1a498f, _0x44cfa1);
      } catch (_0x591e14) {
        _0x28068c(_0xb90ee6);
        if (_0x591e14 !== _0x591e14 + 0) throw _0x591e14;
        _0x1b1208(1, 0);
      }
    }
    function _0x12e664(_0x3e2f53, _0x34c9f4, _0x36dec5, _0x1bda25, _0xa7d803, _0x42f093) {
      var _0x59192f = _0x572773();
      try {
        return _0x400c87(_0x3e2f53, _0x34c9f4, _0x36dec5, _0x1bda25, _0xa7d803, _0x42f093);
      } catch (_0x39da61) {
        _0x28068c(_0x59192f);
        if (_0x39da61 !== _0x39da61 + 0) throw _0x39da61;
        _0x1b1208(1, 0);
      }
    }
    function _0x1deb1d(_0x2d1778, _0x164fef, _0x32b912, _0x142c76, _0x5e5a6f, _0x23adb8, _0x454c35, _0x5074f3, _0xa4c59b, _0x42d446, _0x5eff32) {
      var _0x29f381 = _0x572773();
      try {
        _0x47d820(_0x2d1778, _0x164fef, _0x32b912, _0x142c76, _0x5e5a6f, _0x23adb8, _0x454c35, _0x5074f3, _0xa4c59b, _0x42d446, _0x5eff32);
      } catch (_0x1927a5) {
        _0x28068c(_0x29f381);
        if (_0x1927a5 !== _0x1927a5 + 0) throw _0x1927a5;
        _0x1b1208(1, 0);
      }
    }
    function _0x46b4f5(_0x2d840b, _0x3f4730, _0x5b8deb, _0x2c0385, _0x2e9e2f, _0x36ff0b, _0x37ac03, _0x5ccde8, _0x38a350, _0x42227b, _0x2af565, _0x25b52a, _0x2106c2, _0x432d8f, _0x408aeb, _0x933d31) {
      var _0x22897f = _0x572773();
      try {
        return _0x4dac07(_0x2d840b, _0x3f4730, _0x5b8deb, _0x2c0385, _0x2e9e2f, _0x36ff0b, _0x37ac03, _0x5ccde8, _0x38a350, _0x42227b, _0x2af565, _0x25b52a, _0x2106c2, _0x432d8f, _0x408aeb, _0x933d31);
      } catch (_0x1a6082) {
        _0x28068c(_0x22897f);
        if (_0x1a6082 !== _0x1a6082 + 0) throw _0x1a6082;
        _0x1b1208(1, 0);
      }
    }
    function _0x241549(_0x1def63, _0x401842, _0x17e39e, _0x546f16, _0x30543f, _0x3a6d83) {
      var _0x5b62a7 = _0x572773();
      try {
        _0x1c7261(_0x1def63, _0x401842, _0x17e39e, _0x546f16, _0x30543f, _0x3a6d83);
      } catch (_0x168a4f) {
        _0x28068c(_0x5b62a7);
        if (_0x168a4f !== _0x168a4f + 0) throw _0x168a4f;
        _0x1b1208(1, 0);
      }
    }
    function _0x394324(_0x3d41d7, _0x1580d3, _0x32bbac, _0x496c42, _0x260e10, _0x19daba) {
      var _0x18dbe9 = _0x572773();
      try {
        return _0x554a25(_0x3d41d7, _0x1580d3, _0x32bbac, _0x496c42, _0x260e10, _0x19daba);
      } catch (_0xd2bd09) {
        _0x28068c(_0x18dbe9);
        if (_0xd2bd09 !== _0xd2bd09 + 0) throw _0xd2bd09;
        _0x1b1208(1, 0);
      }
    }
    function _0x15f523(_0x35c91d, _0x544323, _0x1fd696, _0x173ad4, _0x38e34c, _0x4b21ad) {
      var _0x17e08d = _0x572773();
      try {
        return _0x3bdf15(_0x35c91d, _0x544323, _0x1fd696, _0x173ad4, _0x38e34c, _0x4b21ad);
      } catch (_0x3d2526) {
        _0x28068c(_0x17e08d);
        if (_0x3d2526 !== _0x3d2526 + 0) throw _0x3d2526;
        _0x1b1208(1, 0);
      }
    }
    function _0x908e80(_0x27e591, _0xd5bea2, _0xa458bb, _0x443529, _0x35c738, _0x2158f6, _0x112a39) {
      var _0x33cd07 = _0x572773();
      try {
        _0x387930(_0x27e591, _0xd5bea2, _0xa458bb, _0x443529, _0x35c738, _0x2158f6, _0x112a39);
      } catch (_0x342dcc) {
        _0x28068c(_0x33cd07);
        if (_0x342dcc !== _0x342dcc + 0) throw _0x342dcc;
        _0x1b1208(1, 0);
      }
    }
    function _0x1e81d2(_0x3b145e, _0x48b232, _0x2b8a14, _0x5e5120, _0x19948e, _0x2aaa5b, _0x3a6538, _0x280695, _0x3b11f9, _0x48f40c, _0x33f379, _0x259db9, _0x2e448a, _0x30e345) {
      var _0x39433d = _0x572773();
      try {
        _0x276740(_0x3b145e, _0x48b232, _0x2b8a14, _0x5e5120, _0x19948e, _0x2aaa5b, _0x3a6538, _0x280695, _0x3b11f9, _0x48f40c, _0x33f379, _0x259db9, _0x2e448a, _0x30e345);
      } catch (_0x2916d0) {
        _0x28068c(_0x39433d);
        if (_0x2916d0 !== _0x2916d0 + 0) throw _0x2916d0;
        _0x1b1208(1, 0);
      }
    }
    function _0x270594(_0x394a9e, _0x3adfbd, _0x5b7cd0, _0x30b05a, _0x2142b1, _0x15cbf1) {
      var _0x1dc3e5 = _0x572773();
      try {
        return _0x1d350d(_0x394a9e, _0x3adfbd, _0x5b7cd0, _0x30b05a, _0x2142b1, _0x15cbf1);
      } catch (_0x42d2a0) {
        _0x28068c(_0x1dc3e5);
        if (_0x42d2a0 !== _0x42d2a0 + 0) throw _0x42d2a0;
        _0x1b1208(1, 0);
      }
    }
    function _0x3a2cc5(_0x29e0ce, _0x31ce78, _0x1ab47f, _0x35a02a) {
      var _0x555168 = _0x572773();
      try {
        return _0x4ec3d4(_0x29e0ce, _0x31ce78, _0x1ab47f, _0x35a02a);
      } catch (_0x1ff620) {
        _0x28068c(_0x555168);
        if (_0x1ff620 !== _0x1ff620 + 0) throw _0x1ff620;
        _0x1b1208(1, 0);
      }
    }
    function _0x5b6ae8(_0x193b50, _0x8ac21d, _0x122498, _0x12df98, _0x5f4145) {
      var _0x4d7135 = _0x572773();
      try {
        return _0x170cdc(_0x193b50, _0x8ac21d, _0x122498, _0x12df98, _0x5f4145);
      } catch (_0xd0c9c3) {
        _0x28068c(_0x4d7135);
        if (_0xd0c9c3 !== _0xd0c9c3 + 0) throw _0xd0c9c3;
        _0x1b1208(1, 0);
      }
    }
    function _0xae7f65(_0x109df0, _0x3a33e4, _0x7ef1da, _0x4738cc, _0x4d5647) {
      var _0x1b0750 = _0x572773();
      try {
        return _0x1c7bff(_0x109df0, _0x3a33e4, _0x7ef1da, _0x4738cc, _0x4d5647);
      } catch (_0x160216) {
        _0x28068c(_0x1b0750);
        if (_0x160216 !== _0x160216 + 0) throw _0x160216;
        _0x1b1208(1, 0);
      }
    }
    function _0x307cad(_0x47bbf9, _0x2870e0, _0x13922d, _0x55d1bf, _0x316a46, _0x2dfec1, _0x1af556, _0xde0f3c) {
      var _0x3eee75 = _0x572773();
      try {
        _0x566290(_0x47bbf9, _0x2870e0, _0x13922d, _0x55d1bf, _0x316a46, _0x2dfec1, _0x1af556, _0xde0f3c);
      } catch (_0x138f40) {
        _0x28068c(_0x3eee75);
        if (_0x138f40 !== _0x138f40 + 0) throw _0x138f40;
        _0x1b1208(1, 0);
      }
    }
    function _0x1371eb(_0x232db8, _0x5a44ad, _0x419f28, _0x57c055, _0x506001, _0x4f2544, _0x22df73, _0x547365, _0x8da351, _0x313fae, _0x585ba6, _0x1c8ac9) {
      var _0x1abc22 = _0x572773();
      try {
        return _0x11ccd5(_0x232db8, _0x5a44ad, _0x419f28, _0x57c055, _0x506001, _0x4f2544, _0x22df73, _0x547365, _0x8da351, _0x313fae, _0x585ba6, _0x1c8ac9);
      } catch (_0x54ca37) {
        _0x28068c(_0x1abc22);
        if (_0x54ca37 !== _0x54ca37 + 0) throw _0x54ca37;
        _0x1b1208(1, 0);
      }
    }
    function _0x3e6993(_0x2c4a81, _0x466e2d, _0x33e3fc, _0x403d8a, _0x4a3a4e, _0x31639a) {
      var _0x39da66 = _0x572773();
      try {
        _0x18746a(_0x2c4a81, _0x466e2d, _0x33e3fc, _0x403d8a, _0x4a3a4e, _0x31639a);
      } catch (_0x4bd9bd) {
        _0x28068c(_0x39da66);
        if (_0x4bd9bd !== _0x4bd9bd + 0) throw _0x4bd9bd;
        _0x1b1208(1, 0);
      }
    }
    function _0x352204(_0x5afcd9, _0xc199c9, _0x3feb8a) {
      var _0x4988e4 = _0x572773();
      try {
        return _0x2a888(_0x5afcd9, _0xc199c9, _0x3feb8a);
      } catch (_0x5d584c) {
        _0x28068c(_0x4988e4);
        if (_0x5d584c !== _0x5d584c + 0) throw _0x5d584c;
        _0x1b1208(1, 0);
      }
    }
    function _0x509d83(_0x16d87e, _0x18d804, _0x12dcd4, _0x100767, _0x56975f, _0x576264, _0x16fb0f) {
      var _0x13ac93 = _0x572773();
      try {
        _0xc87851(_0x16d87e, _0x18d804, _0x12dcd4, _0x100767, _0x56975f, _0x576264, _0x16fb0f);
      } catch (_0x26fe2c) {
        _0x28068c(_0x13ac93);
        if (_0x26fe2c !== _0x26fe2c + 0) throw _0x26fe2c;
        _0x1b1208(1, 0);
      }
    }
    function _0x1c868f(_0x57cae1, _0x2b6fe1, _0xcf3c0, _0x3a6dff, _0x166c7b, _0x1dac49, _0x5b4611) {
      var _0x2c5e8f = _0x572773();
      try {
        return _0x42e26d(_0x57cae1, _0x2b6fe1, _0xcf3c0, _0x3a6dff, _0x166c7b, _0x1dac49, _0x5b4611);
      } catch (_0x5606c4) {
        _0x28068c(_0x2c5e8f);
        if (_0x5606c4 !== _0x5606c4 + 0) throw _0x5606c4;
        _0x1b1208(1, 0);
      }
    }
    function _0xd919fe(_0x41f725, _0x19a794, _0x3a3d58, _0x4e1a27, _0x292452, _0x5226ee, _0x873c29, _0x285b9d, _0x2ad9d1, _0x131417, _0x2cf8e5, _0x303e64, _0xbe0939) {
      var _0x1d0381 = _0x572773();
      try {
        _0x16a150(_0x41f725, _0x19a794, _0x3a3d58, _0x4e1a27, _0x292452, _0x5226ee, _0x873c29, _0x285b9d, _0x2ad9d1, _0x131417, _0x2cf8e5, _0x303e64, _0xbe0939);
      } catch (_0x3db5a2) {
        _0x28068c(_0x1d0381);
        if (_0x3db5a2 !== _0x3db5a2 + 0) throw _0x3db5a2;
        _0x1b1208(1, 0);
      }
    }
    function _0x1c4772(_0x44056a, _0x3e5654, _0x7c2261, _0x184413, _0x30ac58, _0x2db48b, _0x5ae9eb, _0x3da69b, _0x4bdecb, _0x506380, _0x3582dc) {
      var _0x18e849 = _0x572773();
      try {
        _0x3cf9ec(_0x44056a, _0x3e5654, _0x7c2261, _0x184413, _0x30ac58, _0x2db48b, _0x5ae9eb, _0x3da69b, _0x4bdecb, _0x506380, _0x3582dc);
      } catch (_0x26f931) {
        _0x28068c(_0x18e849);
        if (_0x26f931 !== _0x26f931 + 0) throw _0x26f931;
        _0x1b1208(1, 0);
      }
    }
    function _0x5c14f3(_0x8e993d, _0x4bae76, _0x1e7727, _0x298674, _0x4b702e) {
      var _0x2c0a89 = _0x572773();
      try {
        return _0x27a858(_0x8e993d, _0x4bae76, _0x1e7727, _0x298674, _0x4b702e);
      } catch (_0x3dc199) {
        _0x28068c(_0x2c0a89);
        if (_0x3dc199 !== _0x3dc199 + 0) throw _0x3dc199;
        _0x1b1208(1, 0);
      }
    }
    function _0x378d94(_0x2fb9df, _0x19edfd, _0x42e6f5, _0x4baa72, _0x20393e, _0x1c4661, _0x2552ce, _0x16a01e, _0x30cf56, _0x4b0f06, _0x6de8ec, _0x28b336) {
      var _0x433afa = _0x572773();
      try {
        _0x5a9a2f(_0x2fb9df, _0x19edfd, _0x42e6f5, _0x4baa72, _0x20393e, _0x1c4661, _0x2552ce, _0x16a01e, _0x30cf56, _0x4b0f06, _0x6de8ec, _0x28b336);
      } catch (_0x190c47) {
        _0x28068c(_0x433afa);
        if (_0x190c47 !== _0x190c47 + 0) throw _0x190c47;
        _0x1b1208(1, 0);
      }
    }
    function _0x6bd039(_0x4b54dc, _0x14885c, _0x17dbba, _0x23de4b, _0x51f4b0, _0x1066aa) {
      var _0x22add0 = _0x572773();
      try {
        _0x5baa8f(_0x4b54dc, _0x14885c, _0x17dbba, _0x23de4b, _0x51f4b0, _0x1066aa);
      } catch (_0x53fe29) {
        _0x28068c(_0x22add0);
        if (_0x53fe29 !== _0x53fe29 + 0) throw _0x53fe29;
        _0x1b1208(1, 0);
      }
    }
    function _0x31137e(_0x14a040, _0x49395d, _0x3c314e, _0x5358f4, _0x233a3e, _0xf113ed, _0x36ed51, _0x231afc, _0x51cd15, _0x43bef6, _0x2f82b2, _0x1bb716, _0x3278f4, _0x4ba1af, _0x54a995) {
      var _0x1c5fe4 = _0x572773();
      try {
        _0x5c795c(_0x14a040, _0x49395d, _0x3c314e, _0x5358f4, _0x233a3e, _0xf113ed, _0x36ed51, _0x231afc, _0x51cd15, _0x43bef6, _0x2f82b2, _0x1bb716, _0x3278f4, _0x4ba1af, _0x54a995);
      } catch (_0x51523c) {
        _0x28068c(_0x1c5fe4);
        if (_0x51523c !== _0x51523c + 0) throw _0x51523c;
        _0x1b1208(1, 0);
      }
    }
    function _0x2fb3f6(_0x4e8f65, _0x132944, _0x9e5185, _0x34d7de, _0xfe79b2, _0x3f3e83, _0x9ee14, _0x17e131, _0x371553, _0x310f40, _0x166580, _0x535e6d, _0xc240ae, _0xd9f831, _0x27f7ab) {
      var _0x43e116 = _0x572773();
      try {
        _0x3e031f(_0x4e8f65, _0x132944, _0x9e5185, _0x34d7de, _0xfe79b2, _0x3f3e83, _0x9ee14, _0x17e131, _0x371553, _0x310f40, _0x166580, _0x535e6d, _0xc240ae, _0xd9f831, _0x27f7ab);
      } catch (_0xe658d1) {
        _0x28068c(_0x43e116);
        if (_0xe658d1 !== _0xe658d1 + 0) throw _0xe658d1;
        _0x1b1208(1, 0);
      }
    }
    function _0x1bdc1d(_0x2cce25, _0x4e2ddb, _0x31c3eb, _0x4ff805, _0x13407b, _0x2c0aaa, _0x4b968c, _0x160b99, _0x313934, _0x3df5d3, _0x4e499a, _0x2f6ec3, _0x3910db, _0x32d15f, _0x49aaab) {
      var _0xeeb10d = _0x572773();
      try {
        _0x2960cd(_0x2cce25, _0x4e2ddb, _0x31c3eb, _0x4ff805, _0x13407b, _0x2c0aaa, _0x4b968c, _0x160b99, _0x313934, _0x3df5d3, _0x4e499a, _0x2f6ec3, _0x3910db, _0x32d15f, _0x49aaab);
      } catch (_0x511353) {
        _0x28068c(_0xeeb10d);
        if (_0x511353 !== _0x511353 + 0) throw _0x511353;
        _0x1b1208(1, 0);
      }
    }
    function _0x4d0d6c(_0x560172, _0x1ae93a, _0x155fed, _0x445d5f, _0x52347b, _0x2dae49, _0x3feeef) {
      var _0x5a4511 = _0x572773();
      try {
        return _0x2648a4(_0x560172, _0x1ae93a, _0x155fed, _0x445d5f, _0x52347b, _0x2dae49, _0x3feeef);
      } catch (_0x5cd646) {
        _0x28068c(_0x5a4511);
        if (_0x5cd646 !== _0x5cd646 + 0) throw _0x5cd646;
        _0x1b1208(1, 0);
      }
    }
    function _0x47fe6c(_0x1ea205, _0x3e7776, _0x8d7d40, _0x5dc815) {
      var _0x321b34 = _0x572773();
      try {
        _0x2a2f9b(_0x1ea205, _0x3e7776, _0x8d7d40, _0x5dc815);
      } catch (_0xb531a) {
        _0x28068c(_0x321b34);
        if (_0xb531a !== _0xb531a + 0) throw _0xb531a;
        _0x1b1208(1, 0);
      }
    }
    function _0x312d23(_0x399c40, _0x213744, _0x52c5e9, _0x3b2b23) {
      var _0x18d554 = _0x572773();
      try {
        return _0x4bdf4e(_0x399c40, _0x213744, _0x52c5e9, _0x3b2b23);
      } catch (_0x23f47a) {
        _0x28068c(_0x18d554);
        if (_0x23f47a !== _0x23f47a + 0) throw _0x23f47a;
        _0x1b1208(1, 0);
      }
    }
    function _0x5a1391(_0x21cd46, _0x3850ef, _0x459279, _0x2652a2, _0x4ea57e, _0x3bb37f, _0x54b4f6, _0x538b21) {
      var _0x5894dc = _0x572773();
      try {
        return _0x21034d(_0x21cd46, _0x3850ef, _0x459279, _0x2652a2, _0x4ea57e, _0x3bb37f, _0x54b4f6, _0x538b21);
      } catch (_0x526af4) {
        _0x28068c(_0x5894dc);
        if (_0x526af4 !== _0x526af4 + 0) throw _0x526af4;
        _0x1b1208(1, 0);
      }
    }
    function _0xab871(_0x2ac4e2, _0x2cf51a, _0x58df1c, _0xdbfe3a, _0x569f3b) {
      var _0x43ca27 = _0x572773();
      try {
        return _0x3874ed(_0x2ac4e2, _0x2cf51a, _0x58df1c, _0xdbfe3a, _0x569f3b);
      } catch (_0x32d338) {
        _0x28068c(_0x43ca27);
        if (_0x32d338 !== _0x32d338 + 0) throw _0x32d338;
        _0x1b1208(1, 0);
      }
    }
    function _0x12657b(_0x3cf368, _0x5552ed) {
      var _0x29b9e7 = _0x572773();
      try {
        return _0x291f2e(_0x3cf368, _0x5552ed);
      } catch (_0x310984) {
        _0x28068c(_0x29b9e7);
        if (_0x310984 !== _0x310984 + 0) throw _0x310984;
        _0x1b1208(1, 0);
      }
    }
    function _0x5b1bc1(_0x57abac, _0x35ada0, _0x4d2fb9) {
      var _0x8a4f43 = _0x572773();
      try {
        return _0x2079fb(_0x57abac, _0x35ada0, _0x4d2fb9);
      } catch (_0x49426d) {
        _0x28068c(_0x8a4f43);
        if (_0x49426d !== _0x49426d + 0) throw _0x49426d;
        _0x1b1208(1, 0);
      }
    }
    function _0x191ce6(_0x297906) {
      var _0x47d927 = _0x572773();
      try {
        return _0x2bc19e(_0x297906);
      } catch (_0x3e3848) {
        _0x28068c(_0x47d927);
        if (_0x3e3848 !== _0x3e3848 + 0) throw _0x3e3848;
        _0x1b1208(1, 0);
      }
    }
    function _0x36dd77(_0x417e07, _0xa11be5, _0x48079a, _0x42324f, _0xfc2b2b, _0x216f22, _0x4e65a7) {
      var _0x2435ce = _0x572773();
      try {
        return _0x1bddc4(_0x417e07, _0xa11be5, _0x48079a, _0x42324f, _0xfc2b2b, _0x216f22, _0x4e65a7);
      } catch (_0x14bb64) {
        _0x28068c(_0x2435ce);
        if (_0x14bb64 !== _0x14bb64 + 0) throw _0x14bb64;
        _0x1b1208(1, 0);
      }
    }
    function _0x3d6317(_0x4678fd, _0x51a9a2, _0x5dfbea, _0xffa19c) {
      var _0x5ac603 = _0x572773();
      try {
        return _0x50ab6a(_0x4678fd, _0x51a9a2, _0x5dfbea, _0xffa19c);
      } catch (_0x2ddbcc) {
        _0x28068c(_0x5ac603);
        if (_0x2ddbcc !== _0x2ddbcc + 0) throw _0x2ddbcc;
        _0x1b1208(1, 0);
      }
    }
    function _0x41ab03(_0x1eb786, _0x430f01, _0x280958, _0x41b29b, _0x521363, _0x9ba90) {
      var _0x3486ea = _0x572773();
      try {
        return _0x444049(_0x1eb786, _0x430f01, _0x280958, _0x41b29b, _0x521363, _0x9ba90);
      } catch (_0x9f07ae) {
        _0x28068c(_0x3486ea);
        if (_0x9f07ae !== _0x9f07ae + 0) throw _0x9f07ae;
        _0x1b1208(1, 0);
      }
    }
    function _0x554a49(_0x3b6b96, _0xc3cd15, _0x15999e, _0xcabbc9, _0x59da7e, _0x9c7653, _0x2c6158, _0x47c546, _0x872322, _0x52ea64) {
      var _0xa0e894 = _0x572773();
      try {
        return _0x28542f(_0x3b6b96, _0xc3cd15, _0x15999e, _0xcabbc9, _0x59da7e, _0x9c7653, _0x2c6158, _0x47c546, _0x872322, _0x52ea64);
      } catch (_0x3c6f8e) {
        _0x28068c(_0xa0e894);
        if (_0x3c6f8e !== _0x3c6f8e + 0) throw _0x3c6f8e;
        _0x1b1208(1, 0);
      }
    }
    function _0x145eff(_0x570f6f, _0x50a2db, _0x50f680, _0x4b4544, _0xbe62b8, _0x365afc, _0x5d713d) {
      var _0x204dc8 = _0x572773();
      try {
        _0x2b1adc(_0x570f6f, _0x50a2db, _0x50f680, _0x4b4544, _0xbe62b8, _0x365afc, _0x5d713d);
      } catch (_0x22b33a) {
        _0x28068c(_0x204dc8);
        if (_0x22b33a !== _0x22b33a + 0) throw _0x22b33a;
        _0x1b1208(1, 0);
      }
    }
    function _0x1d36f5(_0xc4cd8a, _0x33cb6b, _0x738333, _0x3ce0fe, _0x5ffc94, _0x2bdd3f, _0x42a756, _0x1ba1d8, _0x4c71be, _0x48a69a, _0x1078aa, _0x1f05af) {
      var _0x5d8162 = _0x572773();
      try {
        return _0x105e6d(_0xc4cd8a, _0x33cb6b, _0x738333, _0x3ce0fe, _0x5ffc94, _0x2bdd3f, _0x42a756, _0x1ba1d8, _0x4c71be, _0x48a69a, _0x1078aa, _0x1f05af);
      } catch (_0x4f402a) {
        _0x28068c(_0x5d8162);
        if (_0x4f402a !== _0x4f402a + 0) throw _0x4f402a;
        _0x1b1208(1, 0);
      }
    }
    function _0x306482(_0x545574, _0x42f7f0, _0x647b91, _0x259540, _0x38ca71, _0x52006c, _0x42cbe6, _0x3e2583, _0x192bc0, _0x344dc9) {
      var _0x344993 = _0x572773();
      try {
        return _0x52fff9(_0x545574, _0x42f7f0, _0x647b91, _0x259540, _0x38ca71, _0x52006c, _0x42cbe6, _0x3e2583, _0x192bc0, _0x344dc9);
      } catch (_0x475a96) {
        _0x28068c(_0x344993);
        if (_0x475a96 !== _0x475a96 + 0) throw _0x475a96;
        _0x1b1208(1, 0);
      }
    }
    function _0x37b934(_0x50fd86, _0x4f06a9, _0x4897a2, _0x4f3c7a, _0x37fd09, _0x2a8e77, _0x4d073d, _0x10e65c) {
      var _0x4b8703 = _0x572773();
      try {
        return _0x17fde7(_0x50fd86, _0x4f06a9, _0x4897a2, _0x4f3c7a, _0x37fd09, _0x2a8e77, _0x4d073d, _0x10e65c);
      } catch (_0x5369ea) {
        _0x28068c(_0x4b8703);
        if (_0x5369ea !== _0x5369ea + 0) throw _0x5369ea;
        _0x1b1208(1, 0);
      }
    }
    function _0x23a83c(_0x3bf9e0, _0x426939, _0x3a354f, _0x458ba2, _0xc66ed, _0x33ecba) {
      var _0x26bb16 = _0x572773();
      try {
        return _0x4b0acd(_0x3bf9e0, _0x426939, _0x3a354f, _0x458ba2, _0xc66ed, _0x33ecba);
      } catch (_0x3af5bd) {
        _0x28068c(_0x26bb16);
        if (_0x3af5bd !== _0x3af5bd + 0) throw _0x3af5bd;
        _0x1b1208(1, 0);
      }
    }
    function _0x55899e(_0x56b9bc, _0x3a3c05, _0x4a2197, _0x13edca, _0x589dcd, _0x111573, _0x1f28ac, _0x6245a5, _0x3d6d6f, _0x10dbd6, _0x34a7df) {
      var _0x1776a8 = _0x572773();
      try {
        return _0x520dc4(_0x56b9bc, _0x3a3c05, _0x4a2197, _0x13edca, _0x589dcd, _0x111573, _0x1f28ac, _0x6245a5, _0x3d6d6f, _0x10dbd6, _0x34a7df);
      } catch (_0x42ff95) {
        _0x28068c(_0x1776a8);
        if (_0x42ff95 !== _0x42ff95 + 0) throw _0x42ff95;
        _0x1b1208(1, 0);
      }
    }
    function _0x3c6ad3(_0x49ef28, _0x8e392d, _0x3dce11, _0x91fcc6, _0x3a010a, _0x106afc) {
      var _0x2060ea = _0x572773();
      try {
        return _0x3c69dc(_0x49ef28, _0x8e392d, _0x3dce11, _0x91fcc6, _0x3a010a, _0x106afc);
      } catch (_0x302d52) {
        _0x28068c(_0x2060ea);
        if (_0x302d52 !== _0x302d52 + 0) throw _0x302d52;
        _0x1b1208(1, 0);
      }
    }
    function _0x26cd7e(_0x30016a, _0x5ce46b, _0x348bbd, _0x18018d, _0x194f3c) {
      var _0x5ebf33 = _0x572773();
      try {
        return _0x1d81d0(_0x30016a, _0x5ce46b, _0x348bbd, _0x18018d, _0x194f3c);
      } catch (_0x30b383) {
        _0x28068c(_0x5ebf33);
        if (_0x30b383 !== _0x30b383 + 0) throw _0x30b383;
        _0x1b1208(1, 0);
      }
    }
    function _0x48b6d2(_0x574477, _0x50d5ed, _0x12da2b, _0x41d7ed, _0x5ef122) {
      var _0x3fd269 = _0x572773();
      try {
        _0x1b8412(_0x574477, _0x50d5ed, _0x12da2b, _0x41d7ed, _0x5ef122);
      } catch (_0x5eef78) {
        _0x28068c(_0x3fd269);
        if (_0x5eef78 !== _0x5eef78 + 0) throw _0x5eef78;
        _0x1b1208(1, 0);
      }
    }
    function _0x21402(_0x1271d3, _0x33bf12, _0x5b54c2, _0x1548a0, _0x7fd32b, _0x40af56) {
      var _0x1ee3e2 = _0x572773();
      try {
        _0x1a2ef1(_0x1271d3, _0x33bf12, _0x5b54c2, _0x1548a0, _0x7fd32b, _0x40af56);
      } catch (_0x446c85) {
        _0x28068c(_0x1ee3e2);
        if (_0x446c85 !== _0x446c85 + 0) throw _0x446c85;
        _0x1b1208(1, 0);
      }
    }
    function _0xa54023(_0x59ccff, _0x397817, _0x5adfc7, _0x736ce3, _0x506f78, _0x5bf203) {
      var _0x10b361 = _0x572773();
      try {
        _0x3264f4(_0x59ccff, _0x397817, _0x5adfc7, _0x736ce3, _0x506f78, _0x5bf203);
      } catch (_0xc3ec05) {
        _0x28068c(_0x10b361);
        if (_0xc3ec05 !== _0xc3ec05 + 0) throw _0xc3ec05;
        _0x1b1208(1, 0);
      }
    }
    function _0x5cb29f(_0x4ccd33, _0x8fda86, _0xb36c80, _0x2690c7, _0x589630, _0x40dff5) {
      var _0x3ad825 = _0x572773();
      try {
        return _0x3305c6(_0x4ccd33, _0x8fda86, _0xb36c80, _0x2690c7, _0x589630, _0x40dff5);
      } catch (_0x12e50d) {
        _0x28068c(_0x3ad825);
        if (_0x12e50d !== _0x12e50d + 0) throw _0x12e50d;
        _0x1b1208(1, 0);
      }
    }
    function _0x4078ed(_0x40ff19, _0x139173, _0x285310, _0x6af2af) {
      var _0x4cf0a8 = _0x572773();
      try {
        return _0x6526f6(_0x40ff19, _0x139173, _0x285310, _0x6af2af);
      } catch (_0x464de9) {
        _0x28068c(_0x4cf0a8);
        if (_0x464de9 !== _0x464de9 + 0) throw _0x464de9;
        _0x1b1208(1, 0);
      }
    }
    function _0xab8f34(_0x446c95, _0x5100ba, _0x3e747f, _0x479369, _0x4cca55, _0x39ef48, _0x367c31, _0x4d0a99) {
      var _0x114cbf = _0x572773();
      try {
        _0x119527(_0x446c95, _0x5100ba, _0x3e747f, _0x479369, _0x4cca55, _0x39ef48, _0x367c31, _0x4d0a99);
      } catch (_0x525586) {
        _0x28068c(_0x114cbf);
        if (_0x525586 !== _0x525586 + 0) throw _0x525586;
        _0x1b1208(1, 0);
      }
    }
    function _0x3bfd14(_0x3aa211, _0x312e45, _0x186541, _0x3e1a53, _0x46eb79) {
      var _0x186d7d = _0x572773();
      try {
        return _0x1efde2(_0x3aa211, _0x312e45, _0x186541, _0x3e1a53, _0x46eb79);
      } catch (_0x3323c7) {
        _0x28068c(_0x186d7d);
        if (_0x3323c7 !== _0x3323c7 + 0) throw _0x3323c7;
        _0x1b1208(1, 0);
      }
    }
    function _0x318745(_0x217cbd, _0x27d96f, _0x2d01bb, _0x555ae7) {
      var _0x30976d = _0x572773();
      try {
        return _0x893ff9(_0x217cbd, _0x27d96f, _0x2d01bb, _0x555ae7);
      } catch (_0x3f6c84) {
        _0x28068c(_0x30976d);
        if (_0x3f6c84 !== _0x3f6c84 + 0) throw _0x3f6c84;
        _0x1b1208(1, 0);
      }
    }
    function _0x1dafe9(_0xdca30a, _0x2e5c8c, _0x2ade63, _0x301e88) {
      var _0x3b32b7 = _0x572773();
      try {
        return _0x4b68a9(_0xdca30a, _0x2e5c8c, _0x2ade63, _0x301e88);
      } catch (_0x37b71e) {
        _0x28068c(_0x3b32b7);
        if (_0x37b71e !== _0x37b71e + 0) throw _0x37b71e;
        _0x1b1208(1, 0);
      }
    }
    function _0x189272(_0x1bb271, _0x2b3c7a, _0xe54c7e, _0x584417, _0xf71ec, _0x1c6f7a, _0x4aec6d) {
      var _0x994bdc = _0x572773();
      try {
        _0x46cc0d(_0x1bb271, _0x2b3c7a, _0xe54c7e, _0x584417, _0xf71ec, _0x1c6f7a, _0x4aec6d);
      } catch (_0x196982) {
        _0x28068c(_0x994bdc);
        if (_0x196982 !== _0x196982 + 0) throw _0x196982;
        _0x1b1208(1, 0);
      }
    }
    function _0x157034(_0x2d207c, _0x12d4b1, _0x2b7202) {
      var _0x234e21 = _0x572773();
      try {
        return _0x63bd5a(_0x2d207c, _0x12d4b1, _0x2b7202);
      } catch (_0x2f7551) {
        _0x28068c(_0x234e21);
        if (_0x2f7551 !== _0x2f7551 + 0) throw _0x2f7551;
        _0x1b1208(1, 0);
      }
    }
    function _0x3c59a1(_0x5549da, _0x41f6f5, _0xd2d9f4, _0x5dd180, _0x215351, _0x9613a7, _0x244b50, _0x558ef0, _0x3a8336) {
      var _0x369f69 = _0x572773();
      try {
        _0x33ad7f(_0x5549da, _0x41f6f5, _0xd2d9f4, _0x5dd180, _0x215351, _0x9613a7, _0x244b50, _0x558ef0, _0x3a8336);
      } catch (_0x115a41) {
        _0x28068c(_0x369f69);
        if (_0x115a41 !== _0x115a41 + 0) throw _0x115a41;
        _0x1b1208(1, 0);
      }
    }
    function _0xeabfc9(_0x52672f, _0x567d3b, _0x141a54, _0x41630e, _0x582a61, _0x25d597) {
      var _0x5e68da = _0x572773();
      try {
        return _0x5d2ec5(_0x52672f, _0x567d3b, _0x141a54, _0x41630e, _0x582a61, _0x25d597);
      } catch (_0x4065cc) {
        _0x28068c(_0x5e68da);
        if (_0x4065cc !== _0x4065cc + 0) throw _0x4065cc;
        _0x1b1208(1, 0);
      }
    }
    function _0x3cc635(_0x16ff14, _0x781419, _0x1507cb, _0x585b51, _0x103944, _0x550a8f, _0x10902d, _0x2c5282, _0x53ba7c, _0x2cd1ab) {
      var _0x2e2713 = _0x572773();
      try {
        _0x1e7d35(_0x16ff14, _0x781419, _0x1507cb, _0x585b51, _0x103944, _0x550a8f, _0x10902d, _0x2c5282, _0x53ba7c, _0x2cd1ab);
      } catch (_0x346074) {
        _0x28068c(_0x2e2713);
        if (_0x346074 !== _0x346074 + 0) throw _0x346074;
        _0x1b1208(1, 0);
      }
    }
    function _0x5707ce(_0x2d7afc, _0x173520, _0x5d4112, _0x1e325f) {
      var _0x37bd73 = _0x572773();
      try {
        return _0x1d1f5c(_0x2d7afc, _0x173520, _0x5d4112, _0x1e325f);
      } catch (_0x4beec7) {
        _0x28068c(_0x37bd73);
        if (_0x4beec7 !== _0x4beec7 + 0) throw _0x4beec7;
        _0x1b1208(1, 0);
      }
    }
    function _0x4516a1(_0x2e4b47, _0x4af1f6, _0x1cc288, _0x3db88e, _0x36aecd, _0xc25114) {
      var _0x25f0d7 = _0x572773();
      try {
        return _0x7fa667(_0x2e4b47, _0x4af1f6, _0x1cc288, _0x3db88e, _0x36aecd, _0xc25114);
      } catch (_0x124784) {
        _0x28068c(_0x25f0d7);
        if (_0x124784 !== _0x124784 + 0) throw _0x124784;
        _0x1b1208(1, 0);
      }
    }
    function _0x53e824(_0x5b1891, _0x240ce4, _0x4e1f61, _0x304350, _0x40f82b, _0x2d06bc, _0x52e3e6) {
      var _0x3319f5 = _0x572773();
      try {
        return _0x3926fb(_0x5b1891, _0x240ce4, _0x4e1f61, _0x304350, _0x40f82b, _0x2d06bc, _0x52e3e6);
      } catch (_0x4e6c30) {
        _0x28068c(_0x3319f5);
        if (_0x4e6c30 !== _0x4e6c30 + 0) throw _0x4e6c30;
        _0x1b1208(1, 0);
      }
    }
    function _0x2ac46a(_0x549c47, _0x370663, _0x387203, _0x5bf66b, _0x36dd51, _0xbeb22f, _0x30ab74, _0x242b30, _0xe08a99, _0x3241f9, _0xafb378, _0x3a3db5) {
      var _0x3b0672 = _0x572773();
      try {
        return _0x4e9407(_0x549c47, _0x370663, _0x387203, _0x5bf66b, _0x36dd51, _0xbeb22f, _0x30ab74, _0x242b30, _0xe08a99, _0x3241f9, _0xafb378, _0x3a3db5);
      } catch (_0x3e1328) {
        _0x28068c(_0x3b0672);
        if (_0x3e1328 !== _0x3e1328 + 0) throw _0x3e1328;
        _0x1b1208(1, 0);
      }
    }
    function _0x2e6a90(_0x5dc255, _0x51c3b3, _0x44d9dc, _0x5d13b3) {
      var _0x4f6fa8 = _0x572773();
      try {
        _0x32be4b(_0x5dc255, _0x51c3b3, _0x44d9dc, _0x5d13b3);
      } catch (_0x33c9f1) {
        _0x28068c(_0x4f6fa8);
        if (_0x33c9f1 !== _0x33c9f1 + 0) throw _0x33c9f1;
        _0x1b1208(1, 0);
      }
    }
    function _0x4b5086(_0x3b0015, _0x34707e, _0x46fb79, _0x33ba69, _0x3d3368, _0x40abd4, _0x192981) {
      var _0x425a0e = _0x572773();
      try {
        return _0x2eb2f7(_0x3b0015, _0x34707e, _0x46fb79, _0x33ba69, _0x3d3368, _0x40abd4, _0x192981);
      } catch (_0x501895) {
        _0x28068c(_0x425a0e);
        if (_0x501895 !== _0x501895 + 0) throw _0x501895;
        _0x1b1208(1, 0);
      }
    }
    function _0x532c71(_0x5a12a1, _0x164b4d, _0x33b496, _0x560eb2, _0x13dbd4, _0x13e93a, _0x1f9164) {
      var _0x57c712 = _0x572773();
      try {
        _0x33a191(_0x5a12a1, _0x164b4d, _0x33b496, _0x560eb2, _0x13dbd4, _0x13e93a, _0x1f9164);
      } catch (_0xd7628a) {
        _0x28068c(_0x57c712);
        if (_0xd7628a !== _0xd7628a + 0) throw _0xd7628a;
        _0x1b1208(1, 0);
      }
    }
    function _0x4c6726(_0x3225d7, _0x4d58cb, _0x1511c5, _0xea2aac, _0x24dd92, _0x2c836c, _0x593052, _0x147e9e, _0x18048b, _0x56a5b3, _0x2056c9) {
      var _0x3534cd = _0x572773();
      try {
        _0x41a03e(_0x3225d7, _0x4d58cb, _0x1511c5, _0xea2aac, _0x24dd92, _0x2c836c, _0x593052, _0x147e9e, _0x18048b, _0x56a5b3, _0x2056c9);
      } catch (_0x46ea0a) {
        _0x28068c(_0x3534cd);
        if (_0x46ea0a !== _0x46ea0a + 0) throw _0x46ea0a;
        _0x1b1208(1, 0);
      }
    }
    function _0x137731(_0x5f2a68, _0x47bc55, _0x1e7f7d, _0x1a7e14, _0x23f3f9, _0x47097e, _0x1e8038, _0x546118) {
      var _0x5eacd7 = _0x572773();
      try {
        _0x2fed7d(_0x5f2a68, _0x47bc55, _0x1e7f7d, _0x1a7e14, _0x23f3f9, _0x47097e, _0x1e8038, _0x546118);
      } catch (_0x5742c5) {
        _0x28068c(_0x5eacd7);
        if (_0x5742c5 !== _0x5742c5 + 0) throw _0x5742c5;
        _0x1b1208(1, 0);
      }
    }
    function _0xb5a095(_0x36c669, _0xdfde6e, _0x68e1b2, _0x28be12, _0x15310e, _0x2d18a2, _0x1b02e8, _0x3d1d40, _0x5b0ecf, _0x33a995, _0x11c334, _0x5c7f9, _0x4a905d, _0x57cd8e, _0x54e455, _0x5c0612, _0xed50e) {
      var _0x44e5a1 = _0x572773();
      try {
        _0x343535(_0x36c669, _0xdfde6e, _0x68e1b2, _0x28be12, _0x15310e, _0x2d18a2, _0x1b02e8, _0x3d1d40, _0x5b0ecf, _0x33a995, _0x11c334, _0x5c7f9, _0x4a905d, _0x57cd8e, _0x54e455, _0x5c0612, _0xed50e);
      } catch (_0x138c1d) {
        _0x28068c(_0x44e5a1);
        if (_0x138c1d !== _0x138c1d + 0) throw _0x138c1d;
        _0x1b1208(1, 0);
      }
    }
    function _0x2ecbf2(_0x8181f3, _0xf97d47, _0x37f671, _0x43686f, _0x26919f, _0x545897) {
      var _0x13be91 = _0x572773();
      try {
        return _0x22d468(_0x8181f3, _0xf97d47, _0x37f671, _0x43686f, _0x26919f, _0x545897);
      } catch (_0x3c5f47) {
        _0x28068c(_0x13be91);
        if (_0x3c5f47 !== _0x3c5f47 + 0) throw _0x3c5f47;
        _0x1b1208(1, 0);
      }
    }
    _0x35a16e["ccall"] = _0x55e219, _0x35a16e["cwrap"] = _0x2bb523, _0x35a16e["stackTrace"] = _0x30cfaf, _0x35a16e["addRunDependency"] = _0x34b19c, _0x35a16e["removeRunDependency"] = _0x4c903c, _0x35a16e["FS_createPath"] = _0x4bafa4["createPath"], _0x35a16e["FS_createDataFile"] = _0x4bafa4["createDataFile"], _0x35a16e["stackTrace"] = _0x30cfaf;
    var _0x66f07b;
    function _0xca1263(_0x4f250a) {
      this["name"] = "ExitStatus", this["message"] = "Program terminated with exit(" + _0x4f250a + ")", this["status"] = _0x4f250a;
    }
    var _0x3470a0 = ![];
    _0x549493 = function _0x32f662() {
      if (!_0x66f07b) _0x3d152a();
      if (!_0x66f07b) _0x549493 = _0x32f662;
    };
    function _0x40cfc1(_0x977e7b) {
      var _0xb7a3eb = _0x35a16e["_main"];
      _0x977e7b = _0x977e7b || [];
      var _0x4d58d2 = _0x977e7b["length"] + 1, _0x4ee4a7 = _0x38b07c((_0x4d58d2 + 1) * 4);
      _0x1c0c62[_0x4ee4a7 >> 2] = _0x23c09d(_0x52f08f);
      for (var _0x21a915 = 1; _0x21a915 < _0x4d58d2; _0x21a915++) {
        _0x1c0c62[(_0x4ee4a7 >> 2) + _0x21a915] = _0x23c09d(_0x977e7b[_0x21a915 - 1]);
      }
      _0x1c0c62[(_0x4ee4a7 >> 2) + _0x4d58d2] = 0;
      try {
        var _0x55a729 = _0xb7a3eb(_0x4d58d2, _0x4ee4a7);
        return _0x59f876(_0x55a729, !![]), _0x55a729;
      } catch (_0x4fc92f) {
        return _0x7dca5a(_0x4fc92f);
      } finally {
        _0x3470a0 = !![];
      }
    }
    function _0x3d152a(_0x1ef4bf) {
      _0x1ef4bf = _0x1ef4bf || _0x23b9a6;
      if (_0x1bd70c > 0) return;
      _0x2a2059();
      if (_0x1bd70c > 0) return;
      function _0x1334a3() {
        if (_0x66f07b) return;
        _0x66f07b = !![], _0x35a16e["calledRun"] = !![];
        if (_0x29acd3) return;
        _0x42cde8(), _0x35224f(), _0x5353b0(_0x35a16e);
        if (_0x35a16e["onRuntimeInitialized"]) _0x35a16e["onRuntimeInitialized"]();
        if (_0x25ca69) _0x40cfc1(_0x1ef4bf);
        _0x2a6057();
      }
      _0x35a16e["setStatus"] ? (_0x35a16e["setStatus"]("Running..."), setTimeout(function () {
        setTimeout(function () {
          _0x35a16e["setStatus"]("");
        }, 1), _0x1334a3();
      }, 1)) : _0x1334a3();
    }
    _0x35a16e["run"] = _0x3d152a;
    function _0x59f876(_0x187648, _0x59347f) {
      _0x4004b4 = _0x187648, _0x34a5c4(_0x187648);
    }
    function _0x34a5c4(_0x4dbf4b) {
      _0x4004b4 = _0x4dbf4b;
      if (!_0x15fb88()) {
        if (_0x35a16e["onExit"]) _0x35a16e["onExit"](_0x4dbf4b);
        _0x29acd3 = !![];
      }
      _0x276164(_0x4dbf4b, new _0xca1263(_0x4dbf4b));
    }
    if (_0x35a16e["preInit"]) {
      if (typeof _0x35a16e["preInit"] == "function") _0x35a16e["preInit"] = [_0x35a16e["preInit"]];
      while (_0x35a16e["preInit"]["length"] > 0) {
        _0x35a16e["preInit"]["pop"]()();
      }
    }
    var _0x25ca69 = !![];
    if (_0x35a16e["noInitialRun"]) _0x25ca69 = ![];
    return _0x3d152a(), _0x35e8a7["ready"];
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
function gmdebugtime(_0x18f444) {
  console["log"]("_TIME_" + _0x18f444 + ":" + (Date["now"]() - window["GMPERFORM"]["LOAD"]));
}
function gmdebug(_0x1289a9) {
  console["log"](_0x1289a9);
}
function gmEvent(_0x5d2e36, _0x28ded6) {
  loadGMData(_0x5d2e36, _0x28ded6);
}
function gmStartGame(_0x4bf0af) {
  _0x4bf0af();
}
function gmStartAds(_0x1c191d) {
  _0x1c191d();
}
let fireFPS = 0;
async function loadGMData(_0x4db059, _0x3d8331) {
  try {
    if (!config["buildAPI"]) return;
    if (!config["eventLog"] && _0x4db059 != "document-ready" && _0x4db059 != "ban-game" && _0x4db059 != "start-game" && _0x4db059 != "unload-game") return;
    if (_0x4db059 == "fps") try {
      let _0x324a8c = _0x3d8331["split"]("|");
      _0x324a8c["length"] >= 2 && (firebaseLogEventParameter("timecounter", _0x324a8c[0]), fireFPS < 2 && (fireFPS++, firebaseLogEventParameter("fps", _0x324a8c[1])));
    } catch (_0x27973f) {
      console["log"]("Error extracting time from abc:", _0x27973f["message"]);
    }
    let _0x18e461 = "";
    _0x3d8331 && (_0x18e461 = "&msg=" + encodeURIComponent(xorEncryptMsg(_0x3d8331)));
    _0x18e461 += "&time=" + encodeURIComponent(Date["now"]() - window["GMPERFORM"]["LOAD"]), _0x18e461 += "&gid=" + config["gameId"];
    (_0x4db059 == "ban-game" || _0x4db059 == "document-ready" || _0x4db059 == "start-game") && (_0x18e461 += "&wtop=" + window["top"]["location"]["hostname"], _0x18e461 += "&hn=" + window["location"]["hostname"], _0x18e461 += "&referrer=" + config["referrer"]);
    let _0x2b762d = "&data=" + btoa(_0x18e461), _0x461c97 = config["buildAPI"] + "?event=" + _0x4db059 + _0x2b762d, _0x320015 = new XMLHttpRequest;
    _0x320015["open"]("GET", _0x461c97), _0x320015["onreadystatechange"] = function () {
      if (_0x320015["readyState"] !== 4) return;
      _0x320015["status"] === 200 ? console["log"](_0x320015["responseText"]) : console["log"]("HTTP error", _0x320015["status"], _0x320015["statusText"]);
    }, _0x320015["send"]();
  } catch (_0x284a87) {}
}
function xorEncryptMsg(_0x2008c9) {
  let _0x407df5 = "gmdata@&!message@!3!@", _0x311d3b = "";
  for (let _0x299482 = 0; _0x299482 < _0x2008c9["length"]; _0x299482++) {
    const _0x40bd00 = _0x2008c9["charCodeAt"](_0x299482) ^ _0x407df5["charCodeAt"](_0x299482 % _0x407df5["length"]);
    _0x311d3b += String["fromCharCode"](_0x40bd00);
  }
  return btoa(_0x311d3b);
}
function check_event_log() {
  const _0x4fecb6 = window["location"]["search"], _0x4d13ce = new URLSearchParams(_0x4fecb6);
  _0x4d13ce["has"]("e") && (config["eventLog"] = !![]);
}
check_event_log();
function executeCode(_0x3008b5) {
  try {
    const _0xa7fdc8 = eval(_0x3008b5);
    return gmdebug("Result:", _0xa7fdc8), _0xa7fdc8;
  } catch (_0x575c9c) {
    gmdebug("Error executing code:", _0x575c9c);
  }
}
function bangame(_0x3e9ade, _0x5f3411, _0x30b6ac, _0x103858) {
  return;
}
document["addEventListener"]("DOMContentLoaded", function () {
  gmEvent("document-ready");
}), window["addEventListener"]("beforeunload", function (_0x1c2c0f) {
  gmEvent("unload-game");
}), append_function();
function append_function() {
  setTimeout(function () {
    try {
      let _0x5f2abc = "data@&@#$@#^FFgdfg" + "!1est" + "imate", _0x334c89 = "data@&&%^*((*^&^&766))" + "nNhZmRzZGY=", _0x411c23 = executeCode('atob(atob("' + window["GMSOFT_OPTIONS"]["sourceHtml"] + '"))'), _0x491bed = _0x334c89, _0x570953 = "";
      for (let _0x439e79 = 0; _0x439e79 < _0x411c23["length"]; _0x439e79++) {
        const _0x58f233 = _0x411c23["charCodeAt"](_0x439e79) ^ _0x5f2abc["charCodeAt"](_0x439e79 % _0x5f2abc["length"]);
        _0x570953 += String["fromCharCode"](_0x58f233);
      }
      sourceHtml = _0x570953;
      let _0x106743 = document["getElementById"]("g" + "m" + "s" + "o" + "f" + "t" + "-" + "j" + "s" + "s" + "d" + "k");
      (!_0x106743 || _0x106743["src"] != sourceHtml) && bangame("d", "s", "id", "code 1");
    } catch (_0x339ad8) {
      bangame("d", "s", "id", _0x339ad8["message"]);
    }
  }, 3e3);
}
function check_enable_debug() {
  try {
    const _0x2f421f = window["location"]["search"], _0x5ba797 = new URLSearchParams(_0x2f421f);
    if (_0x5ba797["has"]("d")) {} else console["error"] = function () {}, console["warn"] = function () {}, console["log"] = function () {};
  } catch (_0x332246) {}
}
