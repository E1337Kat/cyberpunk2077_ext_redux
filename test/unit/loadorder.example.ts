import path from "path";
import { LoadOrder, ModList } from "../../src/load_order.types";
import { VortexLoadOrderEntry } from "../../src/vortex-wrapper";


export const vortexLoadOrder: VortexLoadOrderEntry[] = [{
  id: `#POPPY DRESS`,
  enabled: true,
  name: `✅ #POPPY DRESS (V2077 Autoconverted) 0.0.1-V2077+V2077RED (from #POPPY DRESS.zip )`,
  data: {
    ownerVortexProfileId: `xyZzyZx`,
    vortexId: `#POPPY DRESS`,
    vortexModVersion: ``,
    vortexEnabled: true,
    redmodInfo: {
      name: `#POPPY DRESS (V2077 Autoconverted)`,
      version: `0.0.1-V2077+V2077RED`,
      relativePath: path.join(`mods`, `#POPPY DRESS (V2077 Autoconverted)`),
      vortexModId: `#POPPY DRESS (V2077)`,
    },
  },
},
{
  id: `Guinevere's Always-On Chrome v1.0.0`,
  enabled: true,
  name: `✅ AuskaWorks - Guinevere's Always-On Chrome 1.0 (from AuskaWorks Guinevere's Always-On Chrome v1.0.0 - nim's extra more head slots - slot08 enabled )`,
  data: {
    ownerVortexProfileId: `xyZzyZx`,
    vortexId: `Guinevere's Always-On Chrome v1.0.0`,
    vortexModVersion: ``,
    vortexEnabled: true,
    redmodInfo: {
      name: `AuskaWorks - Guinevere's Always-On Chrome`,
      version: `1.0`,
      relativePath: path.join(`mods`, `AuskaWorks - Guinevere's Always-On Chrome`),
      vortexModId: `Guinevere's Always-On Chrome v1.0.0 (V2077)`,
    },
  },
},
{
  id: `redmod version-5401-1-e3-1664115429`,
  modId: `5401`,
  enabled: true,
  name: `✅ Better_Apartment_Views 1.e3 (from Better Apartment Views - redmod version 1.e3)`,
  data: {
    ownerVortexProfileId: `xyZzyZx`,
    vortexId: `redmod version-5401-1-e3-1664115429`,
    vortexModId: `5401`,
    vortexModVersion: `1.e3`,
    vortexEnabled: true,
    redmodInfo: {
      name: `Better_Apartment_Views`,
      version: `1.e3`,
      relativePath: path.join(`mods`, `Better_Apartment_Views`),
      vortexModId: `5401`,
    },
  },
},
{
  id: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950`,
  modId: `4626`,
  enabled: true,
  name: `✅ PanamRomancedEnhanced 1.4 (from Panam Romanced Enhanced v1.4 REDmod 1.4)`,
  data: {
    ownerVortexProfileId: `xyZzyZx`,
    vortexId: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950`,
    vortexModId: `4626`,
    vortexModVersion: `1.4`,
    vortexEnabled: true,
    redmodInfo: {
      name: `PanamRomancedEnhanced`,
      version: `1.4`,
      relativePath: path.join(`mods`, `PanamRomancedEnhanced`),
      vortexModId: `4626`,
    },
  },
},
{
  id: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950-V2077-1`,
  modId: `4626-V2077-1`,
  enabled: true,
  name: `✅ PanamRomancedEnhancedPrivacy 1.4 (from Panam Romanced Enhanced v1.4 REDmod 1.4)`,
  data: {
    ownerVortexProfileId: `xyZzyZx`,
    vortexId: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950`,
    vortexModId: `4626`,
    vortexModVersion: `1.4`,
    vortexEnabled: true,
    redmodInfo: {
      name: `PanamRomancedEnhancedPrivacy`,
      version: `1.4`,
      relativePath: path.join(`mods`, `PanamRomancedEnhancedPrivacy`),
      vortexModId: `4626`,
    },
  },
},
];

export const v2077LoadOrder: LoadOrder = {
  loadOrderFormatVersion: `1.0.0`,
  ownerVortexProfileId: `xyZzyZx`,
  generatedAt: `2022-11-11T06:43:55.038Z`,
  entriesInOrderWithEarlierWinning: [
    {
      vortexId: `#POPPY DRESS`,
      vortexModVersion: ``,
      redmodName: `#POPPY DRESS (V2077 Autoconverted)`,
      redmodVersion: `0.0.1-V2077+V2077RED`,
      redmodPath: path.join(`mods`, `#POPPY DRESS (V2077 Autoconverted)`),
      enabled: true,
    },
    {
      vortexId: `Guinevere's Always-On Chrome v1.0.0`,
      vortexModVersion: ``,
      redmodName: `AuskaWorks - Guinevere's Always-On Chrome`,
      redmodVersion: `1.0`,
      redmodPath: path.join(`mods`, `AuskaWorks - Guinevere's Always-On Chrome`),
      enabled: true,
    },
    {
      vortexId: `redmod version-5401-1-e3-1664115429`,
      vortexModId: `5401`,
      vortexModVersion: `1.e3`,
      redmodName: `Better_Apartment_Views`,
      redmodVersion: `1.e3`,
      redmodPath: path.join(`mods`, `Better_Apartment_Views`),
      enabled: true,
    },
    {
      vortexId: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950`,
      vortexModId: `4626`,
      vortexModVersion: `1.4`,
      redmodName: `PanamRomancedEnhanced`,
      redmodVersion: `1.4`,
      redmodPath: path.join(`mods`, `PanamRomancedEnhanced`),
      enabled: true,
    },
    {
      vortexId: `Panam Romanced Enhanced v1.4 REDmod-4626-1-4-1663254950`,
      vortexModId: `4626`,
      vortexModVersion: `1.4`,
      redmodName: `PanamRomancedEnhancedPrivacy`,
      redmodVersion: `1.4`,
      redmodPath: path.join(`mods`, `PanamRomancedEnhancedPrivacy`),
      enabled: true,
    },
  ],
};

export const v2077ModList: ModList = [
  `#POPPY DRESS (V2077 Autoconverted)`,
  `AuskaWorks - Guinevere's Always-On Chrome`,
  `Better_Apartment_Views`,
  `PanamRomancedEnhanced`,
  `PanamRomancedEnhancedPrivacy`,
];

export const emptyV2077ModList: ModList = [
];
