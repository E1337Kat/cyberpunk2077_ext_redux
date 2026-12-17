import path from "path";
import { fileTreeFromPaths } from "../../src/filetree";
import { testForCetCore } from "../../src/installer.core";
import { testForCoreRedscript } from "../../src/installer.core.redscript";
import { testForCoreTweakXL } from "../../src/installer.core-tweak-xl";
import { testForCoreInputLoader } from "../../src/installer.core.inputloader";
import { testForCoreModSettings } from "../../src/installer.core.modsettings";
import { V2077TestFunc } from "../../src/installers.types";
import { VortexApi } from "../../src/vortex-wrapper";

//
// Vortex hands installers archive paths using the host's separator: `\` on
// Windows, `/` on the native Linux build. Core mod detection has to match in
// both cases, so these fixtures are built with `path.join` rather than
// hardcoded separators. Run without the win32 path shim (plain `jest`) to
// exercise the posix case.
//

const native = (...segments: string[]): string => path.join(...segments);

const api = undefined as unknown as VortexApi;

const cases: [string, V2077TestFunc, string[]][] = [
  [
    `CET core`,
    testForCetCore,
    [
      native(`bin`, `x64`, `global.ini`),
      native(`bin`, `x64`, `version.dll`),
      native(`bin`, `x64`, `plugins`, `cyber_engine_tweaks.asi`),
      native(`bin`, `x64`, `plugins`, `cyber_engine_tweaks`, `ThirdParty_LICENSES`),
    ],
  ],
  [
    `redscript core`,
    testForCoreRedscript,
    [
      native(`engine`, `config`, `base`, `scripts.ini`),
      native(`engine`, `tools`, `scc.exe`),
      native(`engine`, `tools`, `scc_lib.dll`),
      native(`r6`, `config`, `cybercmd`, `scc.toml`),
    ],
  ],
  [
    `TweakXL core`,
    testForCoreTweakXL,
    [
      native(`red4ext`, `plugins`, `TweakXL`, `TweakXL.dll`),
      native(`r6`, `scripts`, `TweakXL`, `TweakXL.reds`),
    ],
  ],
  [
    `Input Loader core`,
    testForCoreInputLoader,
    [
      native(`red4ext`, `plugins`, `input_loader`, `input_loader.dll`),
      native(`r6`, `input`, `input_loader.xml`),
    ],
  ],
  [
    `Mod Settings core`,
    testForCoreModSettings,
    [
      native(`red4ext`, `plugins`, `mod_settings`, `mod_settings.dll`),
      native(`red4ext`, `plugins`, `mod_settings`, `module.archive`),
    ],
  ],
];

describe(`core mod detection with host-native path separators`, () => {
  test.each(cases)(`detects %s`, async (_name, testFunc, files) => {
    const result = await testFunc(api, fileTreeFromPaths(files));
    expect(result.supported).toBe(true);
  });
});
