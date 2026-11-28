import { DecorRenderKind, RoomSceneType } from '../components/GlcWallPreview';

export type DecorCategoryId =
  | 'wood_mdf'
  | 'wood_ps'
  | 'wood_pvc'
  | 'marble_sheets'
  | 'stone_panels'
  | 'chipboard'
  | 'pvc_boxes'
  | 'angles_trim'
  | 'plant_tiles'
  | 'stencils'
  | 'stickers_frosted'
  | 'decor_tools';

export type DecorBrandId =
  | 'decor_wood_mdf'
  | 'decor_wood_ps'
  | 'decor_wood_pvc'
  | 'decor_marble'
  | 'decor_stone'
  | 'decor_chipboard'
  | 'decor_pvc_boxes'
  | 'decor_angles'
  | 'decor_plants'
  | 'decor_stencils'
  | 'decor_stickers'
  | 'decor_tools';

export interface DecorSeriesOption {
  id: string;
  labelAr: string;
  count: number;
}

export interface DecorCategoryMeta {
  id: DecorCategoryId;
  brandId: DecorBrandId;
  nameAr: string;
  shortAr: string;
  subtitleAr: string;
  defaultScene: RoomSceneType;
  renderKind: DecorRenderKind;
  swatchHex: string;
  count: number;
  seriesList: DecorSeriesOption[];
}

export interface DecorCatalogItem {
  id: string;
  categoryId: DecorCategoryId;
  brandId: DecorBrandId;
  series: string;
  subAr: string;
  code: string;
  dimensionsAr: string;
  imageUrl: string;
  textureUrl?: string;
  maskUrl?: string;
}

export const DECOR_CATEGORIES: DecorCategoryMeta[] = [
  {
    "id": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "nameAr": "بديل خشب MDF تركي",
    "shortAr": "خشب MDF",
    "subtitleAr": "ألواح بديل خشب MDF تركي فلات ومضلع بعرض 12 و 20 و 24 سم × ارتفاع 280 سم",
    "defaultScene": "living",
    "renderKind": "wood_slat",
    "swatchHex": "#8B5E3C",
    "count": 44,
    "seriesList": [
      {
        "id": "mdf_08",
        "labelAr": "12 سم",
        "count": 22
      },
      {
        "id": "mdf_09",
        "labelAr": "20 سم",
        "count": 14
      },
      {
        "id": "mdf_10",
        "labelAr": "فلات 24 سم",
        "count": 8
      }
    ]
  },
  {
    "id": "wood_ps",
    "brandId": "decor_wood_ps",
    "nameAr": "بديل خشب PS",
    "shortAr": "خشب PS",
    "subtitleAr": "شرائح بديل خشب PS مستوردة (12 / 17 / 20 / 30 سم — فيلم كامل وبومبيه وهرمي وبروفايل ليد)",
    "defaultScene": "salon",
    "renderKind": "wood_slat",
    "swatchHex": "#7A5236",
    "count": 102,
    "seriesList": [
      {
        "id": "pswood_11",
        "labelAr": "17 سم فيلم كامل",
        "count": 10
      },
      {
        "id": "pswood_12",
        "labelAr": "20 سم فيلم كامل",
        "count": 7
      },
      {
        "id": "pswood_13",
        "labelAr": "12 سم PS",
        "count": 17
      },
      {
        "id": "pswood_14",
        "labelAr": "12 سم بروفايل ليد",
        "count": 18
      },
      {
        "id": "pswood_15",
        "labelAr": "12 سم صوابع",
        "count": 7
      },
      {
        "id": "pswood_16",
        "labelAr": "17 سم PS",
        "count": 17
      },
      {
        "id": "pswood_17",
        "labelAr": "17 سم بومبيه",
        "count": 10
      },
      {
        "id": "pswood_18",
        "labelAr": "17 سم هرمي",
        "count": 8
      },
      {
        "id": "pswood_19",
        "labelAr": "30 سم فلات",
        "count": 8
      }
    ]
  },
  {
    "id": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "nameAr": "بديل خشب PVC",
    "shortAr": "خشب PVC",
    "subtitleAr": "بديل خشب PVC مقاوم للرطوبة والماء (17 و 20 سم فلات وبومبيه داخلي)",
    "defaultScene": "living",
    "renderKind": "wood_slat",
    "swatchHex": "#966B48",
    "count": 98,
    "seriesList": [
      {
        "id": "pvcwood_20",
        "labelAr": "17 سم PVC",
        "count": 32
      },
      {
        "id": "pvcwood_21",
        "labelAr": "17 سم بومبيه داخلي",
        "count": 16
      },
      {
        "id": "pvcwood_22",
        "labelAr": "20 سم PVC",
        "count": 32
      },
      {
        "id": "pvcwood_23",
        "labelAr": "20 سم فلات PVC",
        "count": 18
      }
    ]
  },
  {
    "id": "marble_sheets",
    "brandId": "decor_marble",
    "nameAr": "بديل الرخام",
    "shortAr": "بديل الرخام",
    "subtitleAr": "ألواح بديل الرخام UV وبديل الرخام ريزن بلمعة فائقة مقاس 122×280 سم",
    "defaultScene": "living",
    "renderKind": "marble",
    "swatchHex": "#D6D3CD",
    "count": 90,
    "seriesList": [
      {
        "id": "marble_std",
        "labelAr": "بديل رخام UV",
        "count": 82
      },
      {
        "id": "marble_resin",
        "labelAr": "بديل رخام ريزن (بلمعة فائقة)",
        "count": 8
      }
    ]
  },
  {
    "id": "stone_panels",
    "brandId": "decor_stone",
    "nameAr": "بديل الحجر",
    "shortAr": "بديل الحجر",
    "subtitleAr": "بلاطات بديل الحجر الديكوري الخفيف القابل للدهان وبألوان حجرية طبيعية",
    "defaultScene": "exterior",
    "renderKind": "stone",
    "swatchHex": "#9A968E",
    "count": 4,
    "seriesList": [
      {
        "id": "stone",
        "labelAr": "بلاطة حجر بارز 50×80 سم (أبيض قابل للدهان)",
        "count": 4
      }
    ]
  },
  {
    "id": "chipboard",
    "brandId": "decor_chipboard",
    "nameAr": "الشيبورد واكسسواراته",
    "shortAr": "شيبورد",
    "subtitleAr": "ألواح شيبورد مستوردة ضد الرطوبة مقاس 122×280 سم مع زوايا وفواصل ونهايات الألواح",
    "defaultScene": "bedroom",
    "renderKind": "chipboard",
    "swatchHex": "#A47E58",
    "count": 56,
    "seriesList": [
      {
        "id": "chipboard_cat",
        "labelAr": "شيبورد مستورد ضد الرطوبة",
        "count": 47
      },
      {
        "id": "chipboard_real",
        "labelAr": "شيبورد عرض طبيعي — مقاس كامل",
        "count": 5
      },
      {
        "id": "chipboard_acc",
        "labelAr": "زاوية عمود شيبورد خارجية وداخلية",
        "count": 4
      }
    ]
  },
  {
    "id": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "nameAr": "علب وبارتشن PVC",
    "shortAr": "علب PVC",
    "subtitleAr": "علب بارتشن PVC مقاس 5×10 سم وعلب بيور 5×5 سم بارتفاع 280 سم",
    "defaultScene": "living",
    "renderKind": "pvc_box",
    "swatchHex": "#5C4033",
    "count": 10,
    "seriesList": [
      {
        "id": "pvc_5x10",
        "labelAr": "بارتشن علب PVC مقاس 5×10 سم",
        "count": 4
      },
      {
        "id": "pvc_5x5",
        "labelAr": "علبة بيور PVC مقاس 5×5 سم",
        "count": 6
      }
    ]
  },
  {
    "id": "angles_trim",
    "brandId": "decor_angles",
    "nameAr": "زوايا PS و PVC",
    "shortAr": "الزوايا",
    "subtitleAr": "زوايا حماية وتشطيب PS مقاس 3×3 سم وزوايا PVC بارتفاع 280 سم",
    "defaultScene": "wall",
    "renderKind": "angle",
    "swatchHex": "#B89758",
    "count": 42,
    "seriesList": [
      {
        "id": "angles_26",
        "labelAr": "زاوية PS 3×3",
        "count": 19
      },
      {
        "id": "angles_27",
        "labelAr": "زوايا PVC جديدة",
        "count": 9
      },
      {
        "id": "angles_28",
        "labelAr": "زوايا PVC",
        "count": 14
      }
    ]
  },
  {
    "id": "plant_tiles",
    "brandId": "decor_plants",
    "nameAr": "بلاطات الزرع",
    "shortAr": "بلاطات زرع",
    "subtitleAr": "بلاطات زرع صناعي للديكور الداخلي والخارجي مقاس 40×60 سم",
    "defaultScene": "living",
    "renderKind": "plant",
    "swatchHex": "#2E7D32",
    "count": 4,
    "seriesList": [
      {
        "id": "plants",
        "labelAr": "بلاطة زرع صناعي للديكور",
        "count": 4
      }
    ]
  },
  {
    "id": "stencils",
    "brandId": "decor_stencils",
    "nameAr": "الستانسل الزخرفي",
    "shortAr": "الستانسل",
    "subtitleAr": "اسطمبات ستانسل للرسم على الحوائط بمقاسات 20×30 و 40×60 و 60×100 سم",
    "defaultScene": "wall",
    "renderKind": "stencil",
    "swatchHex": "#334155",
    "count": 82,
    "seriesList": [
      {
        "id": "stencil_00",
        "labelAr": "استنسل مقاس 20 × 30 سم",
        "count": 14
      },
      {
        "id": "stencil_01",
        "labelAr": "استنسل مقاس 40 × 60 سم",
        "count": 28
      },
      {
        "id": "stencil_02",
        "labelAr": "استنسل مقاس 60 × 100 سم",
        "count": 40
      }
    ]
  },
  {
    "id": "stickers_frosted",
    "brandId": "decor_stickers",
    "nameAr": "استيكر زجاج وحراري",
    "shortAr": "الاستيكر",
    "subtitleAr": "استيكر زجاج مصنفر، استيكر حراري مقاوم للماء والدهون، واستيكر رخامي وخشابي",
    "defaultScene": "kitchen",
    "renderKind": "sticker",
    "swatchHex": "#94A3B8",
    "count": 79,
    "seriesList": [
      {
        "id": "frosted",
        "labelAr": "استيكر زجاج مصنفر",
        "count": 6
      },
      {
        "id": "sticker_03",
        "labelAr": "استيكر حراري 60سم × 5م",
        "count": 18
      },
      {
        "id": "sticker_04",
        "labelAr": "استيكر حراري ذهبي وفضي 60سم × 5م",
        "count": 1
      },
      {
        "id": "sticker_05",
        "labelAr": "استيكر زجاج وخشابي 45سم × 10م",
        "count": 46
      },
      {
        "id": "sticker_06",
        "labelAr": "استيكر زجاج وخشابي 60سم × 10م",
        "count": 7
      },
      {
        "id": "sticker_07",
        "labelAr": "استيكر زجاج وخشابي 90سم × 10م",
        "count": 1
      }
    ]
  },
  {
    "id": "decor_tools",
    "brandId": "decor_tools",
    "nameAr": "عدد ومواد لصق الديكور",
    "shortAr": "عدد ولصق",
    "subtitleAr": "فرش ومشاحف وباغات ورولات التجزيع مع السيليكون العظمي ومعجون الشروخ",
    "defaultScene": "wall",
    "renderKind": "tool",
    "swatchHex": "#D97706",
    "count": 34,
    "seriesList": [
      {
        "id": "tools",
        "labelAr": "باغة ورق + ماسك لزق الورق",
        "count": 32
      },
      {
        "id": "adhesives",
        "labelAr": "سيليكون عظم فائق الجودة (رمادي / أبيض)",
        "count": 2
      }
    ]
  }
];

export const DECOR_CATEGORY_BY_BRAND_ID: Record<DecorBrandId, DecorCategoryMeta> =
  Object.fromEntries(
    DECOR_CATEGORIES.map((c) => [c.brandId, c])
  ) as Record<DecorBrandId, DecorCategoryMeta>;

export const DECOR_ITEMS: DecorCatalogItem[] = [
  {
    "id": "mdf_001",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-01",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m001.webp",
    "textureUrl": "/assets/decor/wood_mdf/m001_tex.webp"
  },
  {
    "id": "mdf_002",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-02",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m002.webp",
    "textureUrl": "/assets/decor/wood_mdf/m002_tex.webp"
  },
  {
    "id": "mdf_003",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-03",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m003.webp",
    "textureUrl": "/assets/decor/wood_mdf/m003_tex.webp"
  },
  {
    "id": "mdf_004",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-04",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m004.webp",
    "textureUrl": "/assets/decor/wood_mdf/m004_tex.webp"
  },
  {
    "id": "mdf_005",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-05",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m005.webp",
    "textureUrl": "/assets/decor/wood_mdf/m005_tex.webp"
  },
  {
    "id": "mdf_006",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-06",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m006.webp",
    "textureUrl": "/assets/decor/wood_mdf/m006_tex.webp"
  },
  {
    "id": "mdf_007",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-07",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m007.webp",
    "textureUrl": "/assets/decor/wood_mdf/m007_tex.webp"
  },
  {
    "id": "mdf_008",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-08",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m008.webp",
    "textureUrl": "/assets/decor/wood_mdf/m008_tex.webp"
  },
  {
    "id": "mdf_009",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-09",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m009.webp",
    "textureUrl": "/assets/decor/wood_mdf/m009_tex.webp"
  },
  {
    "id": "mdf_010",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-10",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m010.webp",
    "textureUrl": "/assets/decor/wood_mdf/m010_tex.webp"
  },
  {
    "id": "mdf_011",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-11",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m011.webp",
    "textureUrl": "/assets/decor/wood_mdf/m011_tex.webp"
  },
  {
    "id": "mdf_012",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-12",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m012.webp",
    "textureUrl": "/assets/decor/wood_mdf/m012_tex.webp"
  },
  {
    "id": "mdf_013",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-13",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m013.webp",
    "textureUrl": "/assets/decor/wood_mdf/m013_tex.webp"
  },
  {
    "id": "mdf_014",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-14",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m014.webp",
    "textureUrl": "/assets/decor/wood_mdf/m014_tex.webp"
  },
  {
    "id": "mdf_015",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-15",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m015.webp",
    "textureUrl": "/assets/decor/wood_mdf/m015_tex.webp"
  },
  {
    "id": "mdf_016",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-16",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m016.webp",
    "textureUrl": "/assets/decor/wood_mdf/m016_tex.webp"
  },
  {
    "id": "mdf_017",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-17",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m017.webp",
    "textureUrl": "/assets/decor/wood_mdf/m017_tex.webp"
  },
  {
    "id": "mdf_018",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-18",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m018.webp",
    "textureUrl": "/assets/decor/wood_mdf/m018_tex.webp"
  },
  {
    "id": "mdf_019",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-19",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m019.webp",
    "textureUrl": "/assets/decor/wood_mdf/m019_tex.webp"
  },
  {
    "id": "mdf_020",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-20",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m020.webp",
    "textureUrl": "/assets/decor/wood_mdf/m020_tex.webp"
  },
  {
    "id": "mdf_021",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-21",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m021.webp",
    "textureUrl": "/assets/decor/wood_mdf/m021_tex.webp"
  },
  {
    "id": "mdf_022",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_08",
    "subAr": "12 سم",
    "code": "MDF-12-22",
    "dimensionsAr": "عرض 12 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m022.webp",
    "textureUrl": "/assets/decor/wood_mdf/m022_tex.webp"
  },
  {
    "id": "mdf_023",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-23",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m023.webp",
    "textureUrl": "/assets/decor/wood_mdf/m023_tex.webp"
  },
  {
    "id": "mdf_024",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-24",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m024.webp",
    "textureUrl": "/assets/decor/wood_mdf/m024_tex.webp"
  },
  {
    "id": "mdf_025",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-25",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m025.webp",
    "textureUrl": "/assets/decor/wood_mdf/m025_tex.webp"
  },
  {
    "id": "mdf_026",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-26",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m026.webp",
    "textureUrl": "/assets/decor/wood_mdf/m026_tex.webp"
  },
  {
    "id": "mdf_027",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-27",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m027.webp",
    "textureUrl": "/assets/decor/wood_mdf/m027_tex.webp"
  },
  {
    "id": "mdf_028",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-28",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m028.webp",
    "textureUrl": "/assets/decor/wood_mdf/m028_tex.webp"
  },
  {
    "id": "mdf_029",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-29",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m029.webp",
    "textureUrl": "/assets/decor/wood_mdf/m029_tex.webp"
  },
  {
    "id": "mdf_030",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-30",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m030.webp",
    "textureUrl": "/assets/decor/wood_mdf/m030_tex.webp"
  },
  {
    "id": "mdf_031",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-31",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m031.webp",
    "textureUrl": "/assets/decor/wood_mdf/m031_tex.webp"
  },
  {
    "id": "mdf_032",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-32",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m032.webp",
    "textureUrl": "/assets/decor/wood_mdf/m032_tex.webp"
  },
  {
    "id": "mdf_033",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-33",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m033.webp",
    "textureUrl": "/assets/decor/wood_mdf/m033_tex.webp"
  },
  {
    "id": "mdf_034",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-34",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m034.webp",
    "textureUrl": "/assets/decor/wood_mdf/m034_tex.webp"
  },
  {
    "id": "mdf_035",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-35",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m035.webp",
    "textureUrl": "/assets/decor/wood_mdf/m035_tex.webp"
  },
  {
    "id": "mdf_036",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_09",
    "subAr": "20 سم",
    "code": "MDF-20-36",
    "dimensionsAr": "عرض 20 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m036.webp",
    "textureUrl": "/assets/decor/wood_mdf/m036_tex.webp"
  },
  {
    "id": "mdf_037",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-37",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m037.webp",
    "textureUrl": "/assets/decor/wood_mdf/m037_tex.webp"
  },
  {
    "id": "mdf_038",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-38",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m038.webp",
    "textureUrl": "/assets/decor/wood_mdf/m038_tex.webp"
  },
  {
    "id": "mdf_039",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-39",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m039.webp",
    "textureUrl": "/assets/decor/wood_mdf/m039_tex.webp"
  },
  {
    "id": "mdf_040",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-40",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m040.webp",
    "textureUrl": "/assets/decor/wood_mdf/m040_tex.webp"
  },
  {
    "id": "mdf_041",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-41",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m041.webp",
    "textureUrl": "/assets/decor/wood_mdf/m041_tex.webp"
  },
  {
    "id": "mdf_042",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-42",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m042.webp",
    "textureUrl": "/assets/decor/wood_mdf/m042_tex.webp"
  },
  {
    "id": "mdf_043",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-43",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m043.webp",
    "textureUrl": "/assets/decor/wood_mdf/m043_tex.webp"
  },
  {
    "id": "mdf_044",
    "categoryId": "wood_mdf",
    "brandId": "decor_wood_mdf",
    "series": "mdf_10",
    "subAr": "فلات 24 سم",
    "code": "MDF-فلات-44",
    "dimensionsAr": "عرض فلات 24 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_mdf/m044.webp",
    "textureUrl": "/assets/decor/wood_mdf/m044_tex.webp"
  },
  {
    "id": "ps_001",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-001",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps001.webp",
    "textureUrl": "/assets/decor/wood_ps/ps001_tex.webp"
  },
  {
    "id": "ps_002",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-002",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps002.webp",
    "textureUrl": "/assets/decor/wood_ps/ps002_tex.webp"
  },
  {
    "id": "ps_003",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-003",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps003.webp",
    "textureUrl": "/assets/decor/wood_ps/ps003_tex.webp"
  },
  {
    "id": "ps_004",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-004",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps004.webp",
    "textureUrl": "/assets/decor/wood_ps/ps004_tex.webp"
  },
  {
    "id": "ps_005",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-005",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps005.webp",
    "textureUrl": "/assets/decor/wood_ps/ps005_tex.webp"
  },
  {
    "id": "ps_006",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-006",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps006.webp",
    "textureUrl": "/assets/decor/wood_ps/ps006_tex.webp"
  },
  {
    "id": "ps_007",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-007",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps007.webp",
    "textureUrl": "/assets/decor/wood_ps/ps007_tex.webp"
  },
  {
    "id": "ps_008",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-008",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps008.webp",
    "textureUrl": "/assets/decor/wood_ps/ps008_tex.webp"
  },
  {
    "id": "ps_009",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-009",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps009.webp",
    "textureUrl": "/assets/decor/wood_ps/ps009_tex.webp"
  },
  {
    "id": "ps_010",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_11",
    "subAr": "17 سم فيلم كامل",
    "code": "PS-010",
    "dimensionsAr": "بديل خشب 17 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps010.webp",
    "textureUrl": "/assets/decor/wood_ps/ps010_tex.webp"
  },
  {
    "id": "ps_011",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-011",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps011.webp",
    "textureUrl": "/assets/decor/wood_ps/ps011_tex.webp"
  },
  {
    "id": "ps_012",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-012",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps012.webp",
    "textureUrl": "/assets/decor/wood_ps/ps012_tex.webp"
  },
  {
    "id": "ps_013",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-013",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps013.webp",
    "textureUrl": "/assets/decor/wood_ps/ps013_tex.webp"
  },
  {
    "id": "ps_014",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-014",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps014.webp",
    "textureUrl": "/assets/decor/wood_ps/ps014_tex.webp"
  },
  {
    "id": "ps_015",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-015",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps015.webp",
    "textureUrl": "/assets/decor/wood_ps/ps015_tex.webp"
  },
  {
    "id": "ps_016",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-016",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps016.webp",
    "textureUrl": "/assets/decor/wood_ps/ps016_tex.webp"
  },
  {
    "id": "ps_017",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_12",
    "subAr": "20 سم فيلم كامل",
    "code": "PS-017",
    "dimensionsAr": "بديل خشب 20 سم فيلم كامل × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps017.webp",
    "textureUrl": "/assets/decor/wood_ps/ps017_tex.webp"
  },
  {
    "id": "ps_018",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-018",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps018.webp",
    "textureUrl": "/assets/decor/wood_ps/ps018_tex.webp"
  },
  {
    "id": "ps_019",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-019",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps019.webp",
    "textureUrl": "/assets/decor/wood_ps/ps019_tex.webp"
  },
  {
    "id": "ps_020",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-020",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps020.webp",
    "textureUrl": "/assets/decor/wood_ps/ps020_tex.webp"
  },
  {
    "id": "ps_021",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-021",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps021.webp",
    "textureUrl": "/assets/decor/wood_ps/ps021_tex.webp"
  },
  {
    "id": "ps_022",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-022",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps022.webp",
    "textureUrl": "/assets/decor/wood_ps/ps022_tex.webp"
  },
  {
    "id": "ps_023",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-023",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps023.webp",
    "textureUrl": "/assets/decor/wood_ps/ps023_tex.webp"
  },
  {
    "id": "ps_024",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-024",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps024.webp",
    "textureUrl": "/assets/decor/wood_ps/ps024_tex.webp"
  },
  {
    "id": "ps_025",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-025",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps025.webp",
    "textureUrl": "/assets/decor/wood_ps/ps025_tex.webp"
  },
  {
    "id": "ps_026",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-026",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps026.webp",
    "textureUrl": "/assets/decor/wood_ps/ps026_tex.webp"
  },
  {
    "id": "ps_027",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-027",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps027.webp",
    "textureUrl": "/assets/decor/wood_ps/ps027_tex.webp"
  },
  {
    "id": "ps_028",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-028",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps028.webp",
    "textureUrl": "/assets/decor/wood_ps/ps028_tex.webp"
  },
  {
    "id": "ps_029",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-029",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps029.webp",
    "textureUrl": "/assets/decor/wood_ps/ps029_tex.webp"
  },
  {
    "id": "ps_030",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-030",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps030.webp",
    "textureUrl": "/assets/decor/wood_ps/ps030_tex.webp"
  },
  {
    "id": "ps_031",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-031",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps031.webp",
    "textureUrl": "/assets/decor/wood_ps/ps031_tex.webp"
  },
  {
    "id": "ps_032",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-032",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps032.webp",
    "textureUrl": "/assets/decor/wood_ps/ps032_tex.webp"
  },
  {
    "id": "ps_033",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-033",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps033.webp",
    "textureUrl": "/assets/decor/wood_ps/ps033_tex.webp"
  },
  {
    "id": "ps_034",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_13",
    "subAr": "12 سم PS",
    "code": "PS-034",
    "dimensionsAr": "بديل خشب 12 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps034.webp",
    "textureUrl": "/assets/decor/wood_ps/ps034_tex.webp"
  },
  {
    "id": "ps_035",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-035",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps035.webp",
    "textureUrl": "/assets/decor/wood_ps/ps035_tex.webp"
  },
  {
    "id": "ps_036",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-036",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps036.webp",
    "textureUrl": "/assets/decor/wood_ps/ps036_tex.webp"
  },
  {
    "id": "ps_037",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-037",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps037.webp",
    "textureUrl": "/assets/decor/wood_ps/ps037_tex.webp"
  },
  {
    "id": "ps_038",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-038",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps038.webp",
    "textureUrl": "/assets/decor/wood_ps/ps038_tex.webp"
  },
  {
    "id": "ps_039",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-039",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps039.webp",
    "textureUrl": "/assets/decor/wood_ps/ps039_tex.webp"
  },
  {
    "id": "ps_040",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-040",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps040.webp",
    "textureUrl": "/assets/decor/wood_ps/ps040_tex.webp"
  },
  {
    "id": "ps_041",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-041",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps041.webp",
    "textureUrl": "/assets/decor/wood_ps/ps041_tex.webp"
  },
  {
    "id": "ps_042",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-042",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps042.webp",
    "textureUrl": "/assets/decor/wood_ps/ps042_tex.webp"
  },
  {
    "id": "ps_043",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-043",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps043.webp",
    "textureUrl": "/assets/decor/wood_ps/ps043_tex.webp"
  },
  {
    "id": "ps_044",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-044",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps044.webp",
    "textureUrl": "/assets/decor/wood_ps/ps044_tex.webp"
  },
  {
    "id": "ps_045",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-045",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps045.webp",
    "textureUrl": "/assets/decor/wood_ps/ps045_tex.webp"
  },
  {
    "id": "ps_046",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-046",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps046.webp",
    "textureUrl": "/assets/decor/wood_ps/ps046_tex.webp"
  },
  {
    "id": "ps_047",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-047",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps047.webp",
    "textureUrl": "/assets/decor/wood_ps/ps047_tex.webp"
  },
  {
    "id": "ps_048",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-048",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps048.webp",
    "textureUrl": "/assets/decor/wood_ps/ps048_tex.webp"
  },
  {
    "id": "ps_049",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-049",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps049.webp",
    "textureUrl": "/assets/decor/wood_ps/ps049_tex.webp"
  },
  {
    "id": "ps_050",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-050",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps050.webp",
    "textureUrl": "/assets/decor/wood_ps/ps050_tex.webp"
  },
  {
    "id": "ps_051",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-051",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps051.webp",
    "textureUrl": "/assets/decor/wood_ps/ps051_tex.webp"
  },
  {
    "id": "ps_052",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_14",
    "subAr": "12 سم بروفايل ليد",
    "code": "PS-052",
    "dimensionsAr": "بديل خشب 12 سم بروفايل ليد × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps052.webp",
    "textureUrl": "/assets/decor/wood_ps/ps052_tex.webp"
  },
  {
    "id": "ps_053",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-053",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps053.webp",
    "textureUrl": "/assets/decor/wood_ps/ps053_tex.webp"
  },
  {
    "id": "ps_054",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-054",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps054.webp",
    "textureUrl": "/assets/decor/wood_ps/ps054_tex.webp"
  },
  {
    "id": "ps_055",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-055",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps055.webp",
    "textureUrl": "/assets/decor/wood_ps/ps055_tex.webp"
  },
  {
    "id": "ps_056",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-056",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps056.webp",
    "textureUrl": "/assets/decor/wood_ps/ps056_tex.webp"
  },
  {
    "id": "ps_057",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-057",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps057.webp",
    "textureUrl": "/assets/decor/wood_ps/ps057_tex.webp"
  },
  {
    "id": "ps_058",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-058",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps058.webp",
    "textureUrl": "/assets/decor/wood_ps/ps058_tex.webp"
  },
  {
    "id": "ps_059",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_15",
    "subAr": "12 سم صوابع",
    "code": "PS-059",
    "dimensionsAr": "بديل خشب 12 سم صوابع × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps059.webp",
    "textureUrl": "/assets/decor/wood_ps/ps059_tex.webp"
  },
  {
    "id": "ps_060",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-060",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps060.webp",
    "textureUrl": "/assets/decor/wood_ps/ps060_tex.webp"
  },
  {
    "id": "ps_061",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-061",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps061.webp",
    "textureUrl": "/assets/decor/wood_ps/ps061_tex.webp"
  },
  {
    "id": "ps_062",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-062",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps062.webp",
    "textureUrl": "/assets/decor/wood_ps/ps062_tex.webp"
  },
  {
    "id": "ps_063",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-063",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps063.webp",
    "textureUrl": "/assets/decor/wood_ps/ps063_tex.webp"
  },
  {
    "id": "ps_064",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-064",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps064.webp",
    "textureUrl": "/assets/decor/wood_ps/ps064_tex.webp"
  },
  {
    "id": "ps_065",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-065",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps065.webp",
    "textureUrl": "/assets/decor/wood_ps/ps065_tex.webp"
  },
  {
    "id": "ps_066",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-066",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps066.webp",
    "textureUrl": "/assets/decor/wood_ps/ps066_tex.webp"
  },
  {
    "id": "ps_067",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-067",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps067.webp",
    "textureUrl": "/assets/decor/wood_ps/ps067_tex.webp"
  },
  {
    "id": "ps_068",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-068",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps068.webp",
    "textureUrl": "/assets/decor/wood_ps/ps068_tex.webp"
  },
  {
    "id": "ps_069",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-069",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps069.webp",
    "textureUrl": "/assets/decor/wood_ps/ps069_tex.webp"
  },
  {
    "id": "ps_070",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-070",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps070.webp",
    "textureUrl": "/assets/decor/wood_ps/ps070_tex.webp"
  },
  {
    "id": "ps_071",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-071",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps071.webp",
    "textureUrl": "/assets/decor/wood_ps/ps071_tex.webp"
  },
  {
    "id": "ps_072",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-072",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps072.webp",
    "textureUrl": "/assets/decor/wood_ps/ps072_tex.webp"
  },
  {
    "id": "ps_073",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-073",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps073.webp",
    "textureUrl": "/assets/decor/wood_ps/ps073_tex.webp"
  },
  {
    "id": "ps_074",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-074",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps074.webp",
    "textureUrl": "/assets/decor/wood_ps/ps074_tex.webp"
  },
  {
    "id": "ps_075",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-075",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps075.webp",
    "textureUrl": "/assets/decor/wood_ps/ps075_tex.webp"
  },
  {
    "id": "ps_076",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_16",
    "subAr": "17 سم PS",
    "code": "PS-076",
    "dimensionsAr": "بديل خشب 17 سم PS × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps076.webp",
    "textureUrl": "/assets/decor/wood_ps/ps076_tex.webp"
  },
  {
    "id": "ps_077",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-077",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps077.webp",
    "textureUrl": "/assets/decor/wood_ps/ps077_tex.webp"
  },
  {
    "id": "ps_078",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-078",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps078.webp",
    "textureUrl": "/assets/decor/wood_ps/ps078_tex.webp"
  },
  {
    "id": "ps_079",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-079",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps079.webp",
    "textureUrl": "/assets/decor/wood_ps/ps079_tex.webp"
  },
  {
    "id": "ps_080",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-080",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps080.webp",
    "textureUrl": "/assets/decor/wood_ps/ps080_tex.webp"
  },
  {
    "id": "ps_081",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-081",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps081.webp",
    "textureUrl": "/assets/decor/wood_ps/ps081_tex.webp"
  },
  {
    "id": "ps_082",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-082",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps082.webp",
    "textureUrl": "/assets/decor/wood_ps/ps082_tex.webp"
  },
  {
    "id": "ps_083",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-083",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps083.webp",
    "textureUrl": "/assets/decor/wood_ps/ps083_tex.webp"
  },
  {
    "id": "ps_084",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-084",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps084.webp",
    "textureUrl": "/assets/decor/wood_ps/ps084_tex.webp"
  },
  {
    "id": "ps_085",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-085",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps085.webp",
    "textureUrl": "/assets/decor/wood_ps/ps085_tex.webp"
  },
  {
    "id": "ps_086",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_17",
    "subAr": "17 سم بومبيه",
    "code": "PS-086",
    "dimensionsAr": "بديل خشب 17 سم بومبيه × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps086.webp",
    "textureUrl": "/assets/decor/wood_ps/ps086_tex.webp"
  },
  {
    "id": "ps_087",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-087",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps087.webp",
    "textureUrl": "/assets/decor/wood_ps/ps087_tex.webp"
  },
  {
    "id": "ps_088",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-088",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps088.webp",
    "textureUrl": "/assets/decor/wood_ps/ps088_tex.webp"
  },
  {
    "id": "ps_089",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-089",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps089.webp",
    "textureUrl": "/assets/decor/wood_ps/ps089_tex.webp"
  },
  {
    "id": "ps_090",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-090",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps090.webp",
    "textureUrl": "/assets/decor/wood_ps/ps090_tex.webp"
  },
  {
    "id": "ps_091",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-091",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps091.webp",
    "textureUrl": "/assets/decor/wood_ps/ps091_tex.webp"
  },
  {
    "id": "ps_092",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-092",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps092.webp",
    "textureUrl": "/assets/decor/wood_ps/ps092_tex.webp"
  },
  {
    "id": "ps_093",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-093",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps093.webp",
    "textureUrl": "/assets/decor/wood_ps/ps093_tex.webp"
  },
  {
    "id": "ps_094",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_18",
    "subAr": "17 سم هرمي",
    "code": "PS-094",
    "dimensionsAr": "بديل خشب 17 سم هرمي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps094.webp",
    "textureUrl": "/assets/decor/wood_ps/ps094_tex.webp"
  },
  {
    "id": "ps_095",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-095",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps095.webp",
    "textureUrl": "/assets/decor/wood_ps/ps095_tex.webp"
  },
  {
    "id": "ps_096",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-096",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps096.webp",
    "textureUrl": "/assets/decor/wood_ps/ps096_tex.webp"
  },
  {
    "id": "ps_097",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-097",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps097.webp",
    "textureUrl": "/assets/decor/wood_ps/ps097_tex.webp"
  },
  {
    "id": "ps_098",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-098",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps098.webp",
    "textureUrl": "/assets/decor/wood_ps/ps098_tex.webp"
  },
  {
    "id": "ps_099",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-099",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps099.webp",
    "textureUrl": "/assets/decor/wood_ps/ps099_tex.webp"
  },
  {
    "id": "ps_100",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-100",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps100.webp",
    "textureUrl": "/assets/decor/wood_ps/ps100_tex.webp"
  },
  {
    "id": "ps_101",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-101",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps101.webp",
    "textureUrl": "/assets/decor/wood_ps/ps101_tex.webp"
  },
  {
    "id": "ps_102",
    "categoryId": "wood_ps",
    "brandId": "decor_wood_ps",
    "series": "pswood_19",
    "subAr": "30 سم فلات",
    "code": "PS-102",
    "dimensionsAr": "بديل خشب 30 سم فلات × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_ps/ps102.webp",
    "textureUrl": "/assets/decor/wood_ps/ps102_tex.webp"
  },
  {
    "id": "pvc_001",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-001",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc001.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc001_tex.webp"
  },
  {
    "id": "pvc_002",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-002",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc002.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc002_tex.webp"
  },
  {
    "id": "pvc_003",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-003",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc003.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc003_tex.webp"
  },
  {
    "id": "pvc_004",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-004",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc004.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc004_tex.webp"
  },
  {
    "id": "pvc_005",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-005",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc005.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc005_tex.webp"
  },
  {
    "id": "pvc_006",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-006",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc006.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc006_tex.webp"
  },
  {
    "id": "pvc_007",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-007",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc007.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc007_tex.webp"
  },
  {
    "id": "pvc_008",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-008",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc008.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc008_tex.webp"
  },
  {
    "id": "pvc_009",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-009",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc009.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc009_tex.webp"
  },
  {
    "id": "pvc_010",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-010",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc010.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc010_tex.webp"
  },
  {
    "id": "pvc_011",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-011",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc011.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc011_tex.webp"
  },
  {
    "id": "pvc_012",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-012",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc012.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc012_tex.webp"
  },
  {
    "id": "pvc_013",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-013",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc013.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc013_tex.webp"
  },
  {
    "id": "pvc_014",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-014",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc014.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc014_tex.webp"
  },
  {
    "id": "pvc_015",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-015",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc015.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc015_tex.webp"
  },
  {
    "id": "pvc_016",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-016",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc016.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc016_tex.webp"
  },
  {
    "id": "pvc_017",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-017",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc017.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc017_tex.webp"
  },
  {
    "id": "pvc_018",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-018",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc018.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc018_tex.webp"
  },
  {
    "id": "pvc_019",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-019",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc019.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc019_tex.webp"
  },
  {
    "id": "pvc_020",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-020",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc020.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc020_tex.webp"
  },
  {
    "id": "pvc_021",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-021",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc021.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc021_tex.webp"
  },
  {
    "id": "pvc_022",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-022",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc022.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc022_tex.webp"
  },
  {
    "id": "pvc_023",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-023",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc023.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc023_tex.webp"
  },
  {
    "id": "pvc_024",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-024",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc024.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc024_tex.webp"
  },
  {
    "id": "pvc_025",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-025",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc025.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc025_tex.webp"
  },
  {
    "id": "pvc_026",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-026",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc026.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc026_tex.webp"
  },
  {
    "id": "pvc_027",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-027",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc027.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc027_tex.webp"
  },
  {
    "id": "pvc_028",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-028",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc028.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc028_tex.webp"
  },
  {
    "id": "pvc_029",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-029",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc029.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc029_tex.webp"
  },
  {
    "id": "pvc_030",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-030",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc030.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc030_tex.webp"
  },
  {
    "id": "pvc_031",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-031",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc031.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc031_tex.webp"
  },
  {
    "id": "pvc_032",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_20",
    "subAr": "17 سم PVC",
    "code": "PVC-032",
    "dimensionsAr": "بديل خشب 17 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc032.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc032_tex.webp"
  },
  {
    "id": "pvc_033",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-033",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc033.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc033_tex.webp"
  },
  {
    "id": "pvc_034",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-034",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc034.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc034_tex.webp"
  },
  {
    "id": "pvc_035",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-035",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc035.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc035_tex.webp"
  },
  {
    "id": "pvc_036",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-036",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc036.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc036_tex.webp"
  },
  {
    "id": "pvc_037",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-037",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc037.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc037_tex.webp"
  },
  {
    "id": "pvc_038",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-038",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc038.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc038_tex.webp"
  },
  {
    "id": "pvc_039",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-039",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc039.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc039_tex.webp"
  },
  {
    "id": "pvc_040",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-040",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc040.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc040_tex.webp"
  },
  {
    "id": "pvc_041",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-041",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc041.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc041_tex.webp"
  },
  {
    "id": "pvc_042",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-042",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc042.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc042_tex.webp"
  },
  {
    "id": "pvc_043",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-043",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc043.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc043_tex.webp"
  },
  {
    "id": "pvc_044",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-044",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc044.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc044_tex.webp"
  },
  {
    "id": "pvc_045",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-045",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc045.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc045_tex.webp"
  },
  {
    "id": "pvc_046",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-046",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc046.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc046_tex.webp"
  },
  {
    "id": "pvc_047",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-047",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc047.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc047_tex.webp"
  },
  {
    "id": "pvc_048",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_21",
    "subAr": "17 سم بومبيه داخلي",
    "code": "PVC-048",
    "dimensionsAr": "بديل خشب 17 سم بومبيه داخلي × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc048.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc048_tex.webp"
  },
  {
    "id": "pvc_049",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-049",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc049.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc049_tex.webp"
  },
  {
    "id": "pvc_050",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-050",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc050.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc050_tex.webp"
  },
  {
    "id": "pvc_051",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-051",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc051.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc051_tex.webp"
  },
  {
    "id": "pvc_052",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-052",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc052.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc052_tex.webp"
  },
  {
    "id": "pvc_053",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-053",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc053.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc053_tex.webp"
  },
  {
    "id": "pvc_054",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-054",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc054.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc054_tex.webp"
  },
  {
    "id": "pvc_055",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-055",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc055.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc055_tex.webp"
  },
  {
    "id": "pvc_056",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-056",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc056.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc056_tex.webp"
  },
  {
    "id": "pvc_057",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-057",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc057.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc057_tex.webp"
  },
  {
    "id": "pvc_058",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-058",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc058.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc058_tex.webp"
  },
  {
    "id": "pvc_059",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-059",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc059.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc059_tex.webp"
  },
  {
    "id": "pvc_060",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-060",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc060.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc060_tex.webp"
  },
  {
    "id": "pvc_061",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-061",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc061.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc061_tex.webp"
  },
  {
    "id": "pvc_062",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-062",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc062.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc062_tex.webp"
  },
  {
    "id": "pvc_063",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-063",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc063.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc063_tex.webp"
  },
  {
    "id": "pvc_064",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-064",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc064.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc064_tex.webp"
  },
  {
    "id": "pvc_065",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-065",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc065.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc065_tex.webp"
  },
  {
    "id": "pvc_066",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-066",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc066.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc066_tex.webp"
  },
  {
    "id": "pvc_067",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-067",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc067.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc067_tex.webp"
  },
  {
    "id": "pvc_068",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-068",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc068.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc068_tex.webp"
  },
  {
    "id": "pvc_069",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-069",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc069.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc069_tex.webp"
  },
  {
    "id": "pvc_070",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-070",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc070.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc070_tex.webp"
  },
  {
    "id": "pvc_071",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-071",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc071.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc071_tex.webp"
  },
  {
    "id": "pvc_072",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-072",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc072.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc072_tex.webp"
  },
  {
    "id": "pvc_073",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-073",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc073.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc073_tex.webp"
  },
  {
    "id": "pvc_074",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-074",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc074.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc074_tex.webp"
  },
  {
    "id": "pvc_075",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-075",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc075.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc075_tex.webp"
  },
  {
    "id": "pvc_076",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-076",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc076.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc076_tex.webp"
  },
  {
    "id": "pvc_077",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-077",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc077.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc077_tex.webp"
  },
  {
    "id": "pvc_078",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-078",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc078.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc078_tex.webp"
  },
  {
    "id": "pvc_079",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-079",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc079.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc079_tex.webp"
  },
  {
    "id": "pvc_080",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_22",
    "subAr": "20 سم PVC",
    "code": "PVC-080",
    "dimensionsAr": "بديل خشب 20 سم PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc080.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc080_tex.webp"
  },
  {
    "id": "pvc_081",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-081",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc081.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc081_tex.webp"
  },
  {
    "id": "pvc_082",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-082",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc082.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc082_tex.webp"
  },
  {
    "id": "pvc_083",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-083",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc083.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc083_tex.webp"
  },
  {
    "id": "pvc_084",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-084",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc084.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc084_tex.webp"
  },
  {
    "id": "pvc_085",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-085",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc085.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc085_tex.webp"
  },
  {
    "id": "pvc_086",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-086",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc086.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc086_tex.webp"
  },
  {
    "id": "pvc_087",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-087",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc087.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc087_tex.webp"
  },
  {
    "id": "pvc_088",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-088",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc088.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc088_tex.webp"
  },
  {
    "id": "pvc_089",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-089",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc089.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc089_tex.webp"
  },
  {
    "id": "pvc_090",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-090",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc090.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc090_tex.webp"
  },
  {
    "id": "pvc_091",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-091",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc091.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc091_tex.webp"
  },
  {
    "id": "pvc_092",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-092",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc092.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc092_tex.webp"
  },
  {
    "id": "pvc_093",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-093",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc093.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc093_tex.webp"
  },
  {
    "id": "pvc_094",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-094",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc094.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc094_tex.webp"
  },
  {
    "id": "pvc_095",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-095",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc095.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc095_tex.webp"
  },
  {
    "id": "pvc_096",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-096",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc096.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc096_tex.webp"
  },
  {
    "id": "pvc_097",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-097",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc097.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc097_tex.webp"
  },
  {
    "id": "pvc_098",
    "categoryId": "wood_pvc",
    "brandId": "decor_wood_pvc",
    "series": "pvcwood_23",
    "subAr": "20 سم فلات PVC",
    "code": "PVC-098",
    "dimensionsAr": "بديل خشب 20 سم فلات PVC × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/wood_pvc/pvc098.webp",
    "textureUrl": "/assets/decor/wood_pvc/pvc098_tex.webp"
  },
  {
    "id": "mb_001",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-001",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb001.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb001_tex.webp"
  },
  {
    "id": "mb_002",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-002",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb002.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb002_tex.webp"
  },
  {
    "id": "mb_003",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-003",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb003.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb003_tex.webp"
  },
  {
    "id": "mb_004",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-004",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb004.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb004_tex.webp"
  },
  {
    "id": "mb_005",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-005",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb005.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb005_tex.webp"
  },
  {
    "id": "mb_006",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-006",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb006.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb006_tex.webp"
  },
  {
    "id": "mb_007",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-007",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb007.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb007_tex.webp"
  },
  {
    "id": "mb_008",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-008",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb008.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb008_tex.webp"
  },
  {
    "id": "mb_009",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-009",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb009.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb009_tex.webp"
  },
  {
    "id": "mb_010",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-010",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb010.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb010_tex.webp"
  },
  {
    "id": "mb_011",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-011",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb011.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb011_tex.webp"
  },
  {
    "id": "mb_012",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-012",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb012.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb012_tex.webp"
  },
  {
    "id": "mb_013",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-013",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb013.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb013_tex.webp"
  },
  {
    "id": "mb_014",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-014",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb014.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb014_tex.webp"
  },
  {
    "id": "mb_015",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-015",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb015.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb015_tex.webp"
  },
  {
    "id": "mb_016",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-016",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb016.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb016_tex.webp"
  },
  {
    "id": "mb_017",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-017",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb017.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb017_tex.webp"
  },
  {
    "id": "mb_018",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-018",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb018.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb018_tex.webp"
  },
  {
    "id": "mb_019",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-019",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb019.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb019_tex.webp"
  },
  {
    "id": "mb_020",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-020",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb020.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb020_tex.webp"
  },
  {
    "id": "mb_021",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-021",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb021.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb021_tex.webp"
  },
  {
    "id": "mb_022",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-022",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb022.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb022_tex.webp"
  },
  {
    "id": "mb_023",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-023",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb023.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb023_tex.webp"
  },
  {
    "id": "mb_024",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-024",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb024.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb024_tex.webp"
  },
  {
    "id": "mb_025",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-025",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb025.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb025_tex.webp"
  },
  {
    "id": "mb_026",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-026",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb026.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb026_tex.webp"
  },
  {
    "id": "mb_027",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-027",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb027.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb027_tex.webp"
  },
  {
    "id": "mb_028",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-028",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb028.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb028_tex.webp"
  },
  {
    "id": "mb_029",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-029",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb029.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb029_tex.webp"
  },
  {
    "id": "mb_030",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-030",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb030.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb030_tex.webp"
  },
  {
    "id": "mb_031",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-031",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb031.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb031_tex.webp"
  },
  {
    "id": "mb_032",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-032",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb032.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb032_tex.webp"
  },
  {
    "id": "mb_033",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-033",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb033.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb033_tex.webp"
  },
  {
    "id": "mb_034",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-034",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb034.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb034_tex.webp"
  },
  {
    "id": "mb_035",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-035",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb035.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb035_tex.webp"
  },
  {
    "id": "mb_036",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-036",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb036.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb036_tex.webp"
  },
  {
    "id": "mb_037",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-037",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb037.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb037_tex.webp"
  },
  {
    "id": "mb_038",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-038",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb038.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb038_tex.webp"
  },
  {
    "id": "mb_039",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-039",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb039.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb039_tex.webp"
  },
  {
    "id": "mb_040",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-040",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb040.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb040_tex.webp"
  },
  {
    "id": "mb_041",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-041",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb041.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb041_tex.webp"
  },
  {
    "id": "mb_042",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-042",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb042.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb042_tex.webp"
  },
  {
    "id": "mb_043",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-043",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb043.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb043_tex.webp"
  },
  {
    "id": "mb_044",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-044",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb044.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb044_tex.webp"
  },
  {
    "id": "mb_045",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-045",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb045.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb045_tex.webp"
  },
  {
    "id": "mb_046",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-046",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb046.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb046_tex.webp"
  },
  {
    "id": "mb_047",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-047",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb047.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb047_tex.webp"
  },
  {
    "id": "mb_048",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-048",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb048.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb048_tex.webp"
  },
  {
    "id": "mb_049",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-049",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb049.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb049_tex.webp"
  },
  {
    "id": "mb_050",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-050",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb050.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb050_tex.webp"
  },
  {
    "id": "mb_051",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-051",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb051.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb051_tex.webp"
  },
  {
    "id": "mb_052",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-052",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb052.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb052_tex.webp"
  },
  {
    "id": "mb_053",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-053",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb053.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb053_tex.webp"
  },
  {
    "id": "mb_054",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-054",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb054.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb054_tex.webp"
  },
  {
    "id": "mb_055",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-055",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb055.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb055_tex.webp"
  },
  {
    "id": "mb_056",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-056",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb056.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb056_tex.webp"
  },
  {
    "id": "mb_057",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-057",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb057.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb057_tex.webp"
  },
  {
    "id": "mb_058",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-058",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb058.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb058_tex.webp"
  },
  {
    "id": "mb_059",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-059",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb059.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb059_tex.webp"
  },
  {
    "id": "mb_060",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-060",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb060.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb060_tex.webp"
  },
  {
    "id": "mb_061",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-061",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb061.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb061_tex.webp"
  },
  {
    "id": "mb_062",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-062",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb062.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb062_tex.webp"
  },
  {
    "id": "mb_063",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-063",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb063.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb063_tex.webp"
  },
  {
    "id": "mb_064",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-064",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb064.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb064_tex.webp"
  },
  {
    "id": "mb_065",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-065",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb065.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb065_tex.webp"
  },
  {
    "id": "mb_066",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-066",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb066.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb066_tex.webp"
  },
  {
    "id": "mb_067",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-067",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb067.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb067_tex.webp"
  },
  {
    "id": "mb_068",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-068",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb068.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb068_tex.webp"
  },
  {
    "id": "mb_069",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-069",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb069.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb069_tex.webp"
  },
  {
    "id": "mb_070",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-070",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb070.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb070_tex.webp"
  },
  {
    "id": "mb_071",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-071",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb071.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb071_tex.webp"
  },
  {
    "id": "mb_072",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-072",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb072.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb072_tex.webp"
  },
  {
    "id": "mb_073",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-073",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb073.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb073_tex.webp"
  },
  {
    "id": "mb_074",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-074",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb074.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb074_tex.webp"
  },
  {
    "id": "mb_075",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-075",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb075.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb075_tex.webp"
  },
  {
    "id": "mb_076",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-076",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb076.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb076_tex.webp"
  },
  {
    "id": "mb_077",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-077",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb077.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb077_tex.webp"
  },
  {
    "id": "mb_078",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-078",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb078.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb078_tex.webp"
  },
  {
    "id": "mb_079",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-079",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb079.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb079_tex.webp"
  },
  {
    "id": "mb_080",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-080",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb080.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb080_tex.webp"
  },
  {
    "id": "mb_081",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-081",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb081.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb081_tex.webp"
  },
  {
    "id": "mb_082",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_std",
    "subAr": "بديل رخام UV",
    "code": "ML-082",
    "dimensionsAr": "122 × 280 سم — سمك 3 مم",
    "imageUrl": "/assets/decor/marble_sheets/mb082.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb082_tex.webp"
  },
  {
    "id": "mb_083",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50093",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb083.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb083_tex.webp"
  },
  {
    "id": "mb_084",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50094",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb084.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb084_tex.webp"
  },
  {
    "id": "mb_085",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50095",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb085.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb085_tex.webp"
  },
  {
    "id": "mb_086",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50096",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb086.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb086_tex.webp"
  },
  {
    "id": "mb_087",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50097",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb087.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb087_tex.webp"
  },
  {
    "id": "mb_088",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50098",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb088.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb088_tex.webp"
  },
  {
    "id": "mb_089",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50099",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb089.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb089_tex.webp"
  },
  {
    "id": "mb_090",
    "categoryId": "marble_sheets",
    "brandId": "decor_marble",
    "series": "marble_resin",
    "subAr": "بديل رخام ريزن (بلمعة فائقة)",
    "code": "ML-50100",
    "dimensionsAr": "122 × 280 سم — طبقة ريزن إضافية",
    "imageUrl": "/assets/decor/marble_sheets/mb090.webp",
    "textureUrl": "/assets/decor/marble_sheets/mb090_tex.webp"
  },
  {
    "id": "st01",
    "categoryId": "stone_panels",
    "brandId": "decor_stone",
    "series": "stone",
    "subAr": "بلاطة حجر بارز 50×80 سم (أبيض قابل للدهان)",
    "code": "ST-5080",
    "dimensionsAr": "ألواح بديل الحجر الخفيف",
    "imageUrl": "/assets/decor/stone_panels/st01.webp",
    "textureUrl": "/assets/decor/stone_panels/st01_tex.webp"
  },
  {
    "id": "st02",
    "categoryId": "stone_panels",
    "brandId": "decor_stone",
    "series": "stone",
    "subAr": "مجموعة بلاطات حجر طبيعي 60×120 (كود 430)",
    "code": "ST-430",
    "dimensionsAr": "ألواح بديل الحجر الخفيف",
    "imageUrl": "/assets/decor/stone_panels/st02.webp",
    "textureUrl": "/assets/decor/stone_panels/st02_tex.webp"
  },
  {
    "id": "st03",
    "categoryId": "stone_panels",
    "brandId": "decor_stone",
    "series": "stone",
    "subAr": "مجموعة بلاطات حجر طبيعي 60×120 (كود 130)",
    "code": "ST-130",
    "dimensionsAr": "ألواح بديل الحجر الخفيف",
    "imageUrl": "/assets/decor/stone_panels/st03.webp",
    "textureUrl": "/assets/decor/stone_panels/st03_tex.webp"
  },
  {
    "id": "st04",
    "categoryId": "stone_panels",
    "brandId": "decor_stone",
    "series": "stone",
    "subAr": "تشكيلة ألوان بديل الحجر 60×120 سم",
    "code": "ST-6012",
    "dimensionsAr": "ألواح بديل الحجر الخفيف",
    "imageUrl": "/assets/decor/stone_panels/st04.webp",
    "textureUrl": "/assets/decor/stone_panels/st04_tex.webp"
  },
  {
    "id": "cb_001",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-001",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb001.webp",
    "textureUrl": "/assets/decor/chipboard/cb001_tex.webp"
  },
  {
    "id": "cb_002",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-002",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb002.webp",
    "textureUrl": "/assets/decor/chipboard/cb002_tex.webp"
  },
  {
    "id": "cb_003",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-003",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb003.webp",
    "textureUrl": "/assets/decor/chipboard/cb003_tex.webp"
  },
  {
    "id": "cb_004",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-004",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb004.webp",
    "textureUrl": "/assets/decor/chipboard/cb004_tex.webp"
  },
  {
    "id": "cb_005",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-005",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb005.webp",
    "textureUrl": "/assets/decor/chipboard/cb005_tex.webp"
  },
  {
    "id": "cb_006",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-006",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb006.webp",
    "textureUrl": "/assets/decor/chipboard/cb006_tex.webp"
  },
  {
    "id": "cb_007",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-007",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb007.webp",
    "textureUrl": "/assets/decor/chipboard/cb007_tex.webp"
  },
  {
    "id": "cb_008",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-008",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb008.webp",
    "textureUrl": "/assets/decor/chipboard/cb008_tex.webp"
  },
  {
    "id": "cb_009",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-009",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb009.webp",
    "textureUrl": "/assets/decor/chipboard/cb009_tex.webp"
  },
  {
    "id": "cb_010",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-010",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb010.webp",
    "textureUrl": "/assets/decor/chipboard/cb010_tex.webp"
  },
  {
    "id": "cb_011",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-011",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb011.webp",
    "textureUrl": "/assets/decor/chipboard/cb011_tex.webp"
  },
  {
    "id": "cb_012",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-012",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb012.webp",
    "textureUrl": "/assets/decor/chipboard/cb012_tex.webp"
  },
  {
    "id": "cb_013",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-013",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb013.webp",
    "textureUrl": "/assets/decor/chipboard/cb013_tex.webp"
  },
  {
    "id": "cb_014",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-014",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb014.webp",
    "textureUrl": "/assets/decor/chipboard/cb014_tex.webp"
  },
  {
    "id": "cb_015",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-015",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb015.webp",
    "textureUrl": "/assets/decor/chipboard/cb015_tex.webp"
  },
  {
    "id": "cb_016",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-016",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb016.webp",
    "textureUrl": "/assets/decor/chipboard/cb016_tex.webp"
  },
  {
    "id": "cb_017",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-017",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb017.webp",
    "textureUrl": "/assets/decor/chipboard/cb017_tex.webp"
  },
  {
    "id": "cb_018",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-018",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb018.webp",
    "textureUrl": "/assets/decor/chipboard/cb018_tex.webp"
  },
  {
    "id": "cb_019",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-019",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb019.webp",
    "textureUrl": "/assets/decor/chipboard/cb019_tex.webp"
  },
  {
    "id": "cb_020",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-020",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb020.webp",
    "textureUrl": "/assets/decor/chipboard/cb020_tex.webp"
  },
  {
    "id": "cb_021",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-021",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb021.webp",
    "textureUrl": "/assets/decor/chipboard/cb021_tex.webp"
  },
  {
    "id": "cb_022",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-022",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb022.webp",
    "textureUrl": "/assets/decor/chipboard/cb022_tex.webp"
  },
  {
    "id": "cb_023",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-023",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb023.webp",
    "textureUrl": "/assets/decor/chipboard/cb023_tex.webp"
  },
  {
    "id": "cb_024",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-024",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb024.webp",
    "textureUrl": "/assets/decor/chipboard/cb024_tex.webp"
  },
  {
    "id": "cb_025",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-025",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb025.webp",
    "textureUrl": "/assets/decor/chipboard/cb025_tex.webp"
  },
  {
    "id": "cb_026",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-026",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb026.webp",
    "textureUrl": "/assets/decor/chipboard/cb026_tex.webp"
  },
  {
    "id": "cb_027",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-027",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb027.webp",
    "textureUrl": "/assets/decor/chipboard/cb027_tex.webp"
  },
  {
    "id": "cb_028",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-028",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb028.webp",
    "textureUrl": "/assets/decor/chipboard/cb028_tex.webp"
  },
  {
    "id": "cb_029",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-029",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb029.webp",
    "textureUrl": "/assets/decor/chipboard/cb029_tex.webp"
  },
  {
    "id": "cb_030",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-030",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb030.webp",
    "textureUrl": "/assets/decor/chipboard/cb030_tex.webp"
  },
  {
    "id": "cb_031",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-031",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb031.webp",
    "textureUrl": "/assets/decor/chipboard/cb031_tex.webp"
  },
  {
    "id": "cb_032",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-032",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb032.webp",
    "textureUrl": "/assets/decor/chipboard/cb032_tex.webp"
  },
  {
    "id": "cb_033",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-033",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb033.webp",
    "textureUrl": "/assets/decor/chipboard/cb033_tex.webp"
  },
  {
    "id": "cb_034",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-034",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb034.webp",
    "textureUrl": "/assets/decor/chipboard/cb034_tex.webp"
  },
  {
    "id": "cb_035",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-035",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb035.webp",
    "textureUrl": "/assets/decor/chipboard/cb035_tex.webp"
  },
  {
    "id": "cb_036",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-036",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb036.webp",
    "textureUrl": "/assets/decor/chipboard/cb036_tex.webp"
  },
  {
    "id": "cb_037",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-037",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb037.webp",
    "textureUrl": "/assets/decor/chipboard/cb037_tex.webp"
  },
  {
    "id": "cb_038",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-038",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb038.webp",
    "textureUrl": "/assets/decor/chipboard/cb038_tex.webp"
  },
  {
    "id": "cb_039",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-039",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb039.webp",
    "textureUrl": "/assets/decor/chipboard/cb039_tex.webp"
  },
  {
    "id": "cb_040",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-040",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb040.webp",
    "textureUrl": "/assets/decor/chipboard/cb040_tex.webp"
  },
  {
    "id": "cb_041",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-041",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb041.webp",
    "textureUrl": "/assets/decor/chipboard/cb041_tex.webp"
  },
  {
    "id": "cb_042",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-042",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb042.webp",
    "textureUrl": "/assets/decor/chipboard/cb042_tex.webp"
  },
  {
    "id": "cb_043",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-043",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb043.webp",
    "textureUrl": "/assets/decor/chipboard/cb043_tex.webp"
  },
  {
    "id": "cb_044",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-044",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb044.webp",
    "textureUrl": "/assets/decor/chipboard/cb044_tex.webp"
  },
  {
    "id": "cb_045",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-045",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb045.webp",
    "textureUrl": "/assets/decor/chipboard/cb045_tex.webp"
  },
  {
    "id": "cb_046",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-046",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb046.webp",
    "textureUrl": "/assets/decor/chipboard/cb046_tex.webp"
  },
  {
    "id": "cb_047",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_cat",
    "subAr": "شيبورد مستورد ضد الرطوبة",
    "code": "CB-047",
    "dimensionsAr": "لوح شيبورد 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb047.webp",
    "textureUrl": "/assets/decor/chipboard/cb047_tex.webp"
  },
  {
    "id": "cb048",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_real",
    "subAr": "شيبورد عرض طبيعي — مقاس كامل",
    "code": "968",
    "dimensionsAr": "لوح شيبورد كامل 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb048.webp",
    "textureUrl": "/assets/decor/chipboard/cb048_tex.webp"
  },
  {
    "id": "cb049",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_real",
    "subAr": "شيبورد عرض طبيعي — مقاس كامل",
    "code": "969",
    "dimensionsAr": "لوح شيبورد كامل 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb049.webp",
    "textureUrl": "/assets/decor/chipboard/cb049_tex.webp"
  },
  {
    "id": "cb050",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_real",
    "subAr": "شيبورد عرض طبيعي — مقاس كامل",
    "code": "970",
    "dimensionsAr": "لوح شيبورد كامل 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb050.webp",
    "textureUrl": "/assets/decor/chipboard/cb050_tex.webp"
  },
  {
    "id": "cb051",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_real",
    "subAr": "شيبورد عرض طبيعي — مقاس كامل",
    "code": "971",
    "dimensionsAr": "لوح شيبورد كامل 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb051.webp",
    "textureUrl": "/assets/decor/chipboard/cb051_tex.webp"
  },
  {
    "id": "cb052",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_real",
    "subAr": "شيبورد عرض طبيعي — مقاس كامل",
    "code": "972",
    "dimensionsAr": "لوح شيبورد كامل 122 × 280 سم",
    "imageUrl": "/assets/decor/chipboard/cb052.webp",
    "textureUrl": "/assets/decor/chipboard/cb052_tex.webp"
  },
  {
    "id": "cb_acc_1",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_acc",
    "subAr": "زاوية عمود شيبورد خارجية وداخلية",
    "code": "ACC-CORNER",
    "dimensionsAr": "ألوان: أسود / بيج / رمادي",
    "imageUrl": "/assets/decor/chipboard/acc01.webp"
  },
  {
    "id": "cb_acc_2",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_acc",
    "subAr": "اكسسوار نهاية اللوح الشيبورد",
    "code": "ACC-END",
    "dimensionsAr": "ألوان: أسود / بيج / رمادي",
    "imageUrl": "/assets/decor/chipboard/acc02.webp"
  },
  {
    "id": "cb_acc_3",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_acc",
    "subAr": "وصلة شيبورد غاطس (متوفر باللون الأسود)",
    "code": "ACC-GROOVE",
    "dimensionsAr": "خشبي / أسود",
    "imageUrl": "/assets/decor/chipboard/acc03.webp"
  },
  {
    "id": "cb_acc_4",
    "categoryId": "chipboard",
    "brandId": "decor_chipboard",
    "series": "chipboard_acc",
    "subAr": "فاصل بين لوحين شيبورد",
    "code": "ACC-JOIN",
    "dimensionsAr": "ألوان: أسود / بيج / رمادي",
    "imageUrl": "/assets/decor/chipboard/acc04.webp"
  },
  {
    "id": "box01",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x10",
    "subAr": "بارتشن علب PVC مقاس 5×10 سم",
    "code": "1001",
    "dimensionsAr": "مقاس 5×10 سم + طقم اكسسوار التركيب",
    "imageUrl": "/assets/decor/pvc_boxes/box01.webp"
  },
  {
    "id": "box02",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x10",
    "subAr": "بارتشن علب PVC مقاس 5×10 سم",
    "code": "1011",
    "dimensionsAr": "مقاس 5×10 سم + طقم اكسسوار التركيب",
    "imageUrl": "/assets/decor/pvc_boxes/box02.webp"
  },
  {
    "id": "box03",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x10",
    "subAr": "بارتشن علب PVC مقاس 5×10 سم",
    "code": "1017",
    "dimensionsAr": "مقاس 5×10 سم + طقم اكسسوار التركيب",
    "imageUrl": "/assets/decor/pvc_boxes/box03.webp"
  },
  {
    "id": "box04",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x10",
    "subAr": "بارتشن علب PVC مقاس 5×10 سم",
    "code": "1019",
    "dimensionsAr": "مقاس 5×10 سم + طقم اكسسوار التركيب",
    "imageUrl": "/assets/decor/pvc_boxes/box04.webp"
  },
  {
    "id": "box05",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "701",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box05.webp"
  },
  {
    "id": "box06",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "703",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box06.webp"
  },
  {
    "id": "box07",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "711",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box07.webp"
  },
  {
    "id": "box08",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "715",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box08.webp"
  },
  {
    "id": "box09",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "717",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box09.webp"
  },
  {
    "id": "box10",
    "categoryId": "pvc_boxes",
    "brandId": "decor_pvc_boxes",
    "series": "pvc_5x5",
    "subAr": "علبة بيور PVC مقاس 5×5 سم",
    "code": "719",
    "dimensionsAr": "مقاس 5×5 سم × ارتفاع 280 سم",
    "imageUrl": "/assets/decor/pvc_boxes/box10.webp"
  },
  {
    "id": "ang_001",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-001",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang001.webp"
  },
  {
    "id": "ang_002",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-002",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang002.webp"
  },
  {
    "id": "ang_003",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-003",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang003.webp"
  },
  {
    "id": "ang_004",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-004",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang004.webp"
  },
  {
    "id": "ang_005",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-005",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang005.webp"
  },
  {
    "id": "ang_006",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-006",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang006.webp"
  },
  {
    "id": "ang_007",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-007",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang007.webp"
  },
  {
    "id": "ang_008",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-008",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang008.webp"
  },
  {
    "id": "ang_009",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-009",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang009.webp"
  },
  {
    "id": "ang_010",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-010",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang010.webp"
  },
  {
    "id": "ang_011",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-011",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang011.webp"
  },
  {
    "id": "ang_012",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-012",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang012.webp"
  },
  {
    "id": "ang_013",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-013",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang013.webp"
  },
  {
    "id": "ang_014",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-014",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang014.webp"
  },
  {
    "id": "ang_015",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-015",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang015.webp"
  },
  {
    "id": "ang_016",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-016",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang016.webp"
  },
  {
    "id": "ang_017",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-017",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang017.webp"
  },
  {
    "id": "ang_018",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-018",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang018.webp"
  },
  {
    "id": "ang_019",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_26",
    "subAr": "زاوية PS 3×3",
    "code": "ANG-019",
    "dimensionsAr": "زاوية PS 3×3 — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang019.webp"
  },
  {
    "id": "ang_020",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-020",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang020.webp"
  },
  {
    "id": "ang_021",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-021",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang021.webp"
  },
  {
    "id": "ang_022",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-022",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang022.webp"
  },
  {
    "id": "ang_023",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-023",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang023.webp"
  },
  {
    "id": "ang_024",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-024",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang024.webp"
  },
  {
    "id": "ang_025",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-025",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang025.webp"
  },
  {
    "id": "ang_026",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-026",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang026.webp"
  },
  {
    "id": "ang_027",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-027",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang027.webp"
  },
  {
    "id": "ang_028",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_27",
    "subAr": "زوايا PVC جديدة",
    "code": "ANG-028",
    "dimensionsAr": "زوايا PVC جديدة — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang028.webp"
  },
  {
    "id": "ang_029",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-029",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang029.webp"
  },
  {
    "id": "ang_030",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-030",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang030.webp"
  },
  {
    "id": "ang_031",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-031",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang031.webp"
  },
  {
    "id": "ang_032",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-032",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang032.webp"
  },
  {
    "id": "ang_033",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-033",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang033.webp"
  },
  {
    "id": "ang_034",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-034",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang034.webp"
  },
  {
    "id": "ang_035",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-035",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang035.webp"
  },
  {
    "id": "ang_036",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-036",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang036.webp"
  },
  {
    "id": "ang_037",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-037",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang037.webp"
  },
  {
    "id": "ang_038",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-038",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang038.webp"
  },
  {
    "id": "ang_039",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-039",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang039.webp"
  },
  {
    "id": "ang_040",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-040",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang040.webp"
  },
  {
    "id": "ang_041",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-041",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang041.webp"
  },
  {
    "id": "ang_042",
    "categoryId": "angles_trim",
    "brandId": "decor_angles",
    "series": "angles_28",
    "subAr": "زوايا PVC",
    "code": "ANG-042",
    "dimensionsAr": "زوايا PVC — ارتفاع 280 سم",
    "imageUrl": "/assets/decor/angles_trim/ang042.webp"
  },
  {
    "id": "pl01",
    "categoryId": "plant_tiles",
    "brandId": "decor_plants",
    "series": "plants",
    "subAr": "بلاطة زرع صناعي للديكور",
    "code": "PL-004",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/plant_tiles/pl01.webp",
    "textureUrl": "/assets/decor/plant_tiles/pl01.webp"
  },
  {
    "id": "pl02",
    "categoryId": "plant_tiles",
    "brandId": "decor_plants",
    "series": "plants",
    "subAr": "بلاطة زرع صناعي للديكور",
    "code": "PL-008",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/plant_tiles/pl02.webp",
    "textureUrl": "/assets/decor/plant_tiles/pl02.webp"
  },
  {
    "id": "pl03",
    "categoryId": "plant_tiles",
    "brandId": "decor_plants",
    "series": "plants",
    "subAr": "بلاطة زرع صناعي للديكور",
    "code": "PL-027",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/plant_tiles/pl03.webp",
    "textureUrl": "/assets/decor/plant_tiles/pl03.webp"
  },
  {
    "id": "pl04",
    "categoryId": "plant_tiles",
    "brandId": "decor_plants",
    "series": "plants",
    "subAr": "بلاطة زرع صناعي للديكور",
    "code": "PL-031",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/plant_tiles/pl04.webp",
    "textureUrl": "/assets/decor/plant_tiles/pl04.webp"
  },
  {
    "id": "stn_001",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-001",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn001.webp",
    "maskUrl": "/assets/decor/stencils/stn001_mask.png"
  },
  {
    "id": "stn_002",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-002",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn002.webp",
    "maskUrl": "/assets/decor/stencils/stn002_mask.png"
  },
  {
    "id": "stn_003",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-003",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn003.webp",
    "maskUrl": "/assets/decor/stencils/stn003_mask.png"
  },
  {
    "id": "stn_004",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-004",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn004.webp",
    "maskUrl": "/assets/decor/stencils/stn004_mask.png"
  },
  {
    "id": "stn_005",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-005",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn005.webp",
    "maskUrl": "/assets/decor/stencils/stn005_mask.png"
  },
  {
    "id": "stn_006",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-006",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn006.webp",
    "maskUrl": "/assets/decor/stencils/stn006_mask.png"
  },
  {
    "id": "stn_007",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-007",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn007.webp",
    "maskUrl": "/assets/decor/stencils/stn007_mask.png"
  },
  {
    "id": "stn_008",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-008",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn008.webp",
    "maskUrl": "/assets/decor/stencils/stn008_mask.png"
  },
  {
    "id": "stn_009",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-009",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn009.webp",
    "maskUrl": "/assets/decor/stencils/stn009_mask.png"
  },
  {
    "id": "stn_010",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-010",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn010.webp",
    "maskUrl": "/assets/decor/stencils/stn010_mask.png"
  },
  {
    "id": "stn_011",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-011",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn011.webp",
    "maskUrl": "/assets/decor/stencils/stn011_mask.png"
  },
  {
    "id": "stn_012",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-012",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn012.webp",
    "maskUrl": "/assets/decor/stencils/stn012_mask.png"
  },
  {
    "id": "stn_013",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-013",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn013.webp",
    "maskUrl": "/assets/decor/stencils/stn013_mask.png"
  },
  {
    "id": "stn_014",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_00",
    "subAr": "استنسل مقاس 20 × 30 سم",
    "code": "STN-014",
    "dimensionsAr": "مقاس 20 × 30 سم",
    "imageUrl": "/assets/decor/stencils/stn014.webp",
    "maskUrl": "/assets/decor/stencils/stn014_mask.png"
  },
  {
    "id": "stn_015",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-015",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn015.webp",
    "maskUrl": "/assets/decor/stencils/stn015_mask.png"
  },
  {
    "id": "stn_016",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-016",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn016.webp",
    "maskUrl": "/assets/decor/stencils/stn016_mask.png"
  },
  {
    "id": "stn_017",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-017",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn017.webp",
    "maskUrl": "/assets/decor/stencils/stn017_mask.png"
  },
  {
    "id": "stn_018",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-018",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn018.webp",
    "maskUrl": "/assets/decor/stencils/stn018_mask.png"
  },
  {
    "id": "stn_019",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-019",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn019.webp",
    "maskUrl": "/assets/decor/stencils/stn019_mask.png"
  },
  {
    "id": "stn_020",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-020",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn020.webp",
    "maskUrl": "/assets/decor/stencils/stn020_mask.png"
  },
  {
    "id": "stn_021",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-021",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn021.webp",
    "maskUrl": "/assets/decor/stencils/stn021_mask.png"
  },
  {
    "id": "stn_022",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-022",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn022.webp",
    "maskUrl": "/assets/decor/stencils/stn022_mask.png"
  },
  {
    "id": "stn_023",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-023",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn023.webp",
    "maskUrl": "/assets/decor/stencils/stn023_mask.png"
  },
  {
    "id": "stn_024",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-024",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn024.webp",
    "maskUrl": "/assets/decor/stencils/stn024_mask.png"
  },
  {
    "id": "stn_025",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-025",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn025.webp",
    "maskUrl": "/assets/decor/stencils/stn025_mask.png"
  },
  {
    "id": "stn_026",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-026",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn026.webp",
    "maskUrl": "/assets/decor/stencils/stn026_mask.png"
  },
  {
    "id": "stn_027",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-027",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn027.webp",
    "maskUrl": "/assets/decor/stencils/stn027_mask.png"
  },
  {
    "id": "stn_028",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-028",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn028.webp",
    "maskUrl": "/assets/decor/stencils/stn028_mask.png"
  },
  {
    "id": "stn_029",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-029",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn029.webp",
    "maskUrl": "/assets/decor/stencils/stn029_mask.png"
  },
  {
    "id": "stn_030",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-030",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn030.webp",
    "maskUrl": "/assets/decor/stencils/stn030_mask.png"
  },
  {
    "id": "stn_031",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-031",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn031.webp",
    "maskUrl": "/assets/decor/stencils/stn031_mask.png"
  },
  {
    "id": "stn_032",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-032",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn032.webp",
    "maskUrl": "/assets/decor/stencils/stn032_mask.png"
  },
  {
    "id": "stn_033",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-033",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn033.webp",
    "maskUrl": "/assets/decor/stencils/stn033_mask.png"
  },
  {
    "id": "stn_034",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-034",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn034.webp",
    "maskUrl": "/assets/decor/stencils/stn034_mask.png"
  },
  {
    "id": "stn_035",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-035",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn035.webp",
    "maskUrl": "/assets/decor/stencils/stn035_mask.png"
  },
  {
    "id": "stn_036",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-036",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn036.webp",
    "maskUrl": "/assets/decor/stencils/stn036_mask.png"
  },
  {
    "id": "stn_037",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-037",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn037.webp",
    "maskUrl": "/assets/decor/stencils/stn037_mask.png"
  },
  {
    "id": "stn_038",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-038",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn038.webp",
    "maskUrl": "/assets/decor/stencils/stn038_mask.png"
  },
  {
    "id": "stn_039",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-039",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn039.webp",
    "maskUrl": "/assets/decor/stencils/stn039_mask.png"
  },
  {
    "id": "stn_040",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-040",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn040.webp",
    "maskUrl": "/assets/decor/stencils/stn040_mask.png"
  },
  {
    "id": "stn_041",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-041",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn041.webp",
    "maskUrl": "/assets/decor/stencils/stn041_mask.png"
  },
  {
    "id": "stn_042",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_01",
    "subAr": "استنسل مقاس 40 × 60 سم",
    "code": "STN-042",
    "dimensionsAr": "مقاس 40 × 60 سم",
    "imageUrl": "/assets/decor/stencils/stn042.webp",
    "maskUrl": "/assets/decor/stencils/stn042_mask.png"
  },
  {
    "id": "stn_043",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-043",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn043.webp",
    "maskUrl": "/assets/decor/stencils/stn043_mask.png"
  },
  {
    "id": "stn_044",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-044",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn044.webp",
    "maskUrl": "/assets/decor/stencils/stn044_mask.png"
  },
  {
    "id": "stn_045",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-045",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn045.webp",
    "maskUrl": "/assets/decor/stencils/stn045_mask.png"
  },
  {
    "id": "stn_046",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-046",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn046.webp",
    "maskUrl": "/assets/decor/stencils/stn046_mask.png"
  },
  {
    "id": "stn_047",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-047",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn047.webp",
    "maskUrl": "/assets/decor/stencils/stn047_mask.png"
  },
  {
    "id": "stn_048",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-048",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn048.webp",
    "maskUrl": "/assets/decor/stencils/stn048_mask.png"
  },
  {
    "id": "stn_049",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-049",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn049.webp",
    "maskUrl": "/assets/decor/stencils/stn049_mask.png"
  },
  {
    "id": "stn_050",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-050",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn050.webp",
    "maskUrl": "/assets/decor/stencils/stn050_mask.png"
  },
  {
    "id": "stn_051",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-051",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn051.webp",
    "maskUrl": "/assets/decor/stencils/stn051_mask.png"
  },
  {
    "id": "stn_052",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-052",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn052.webp",
    "maskUrl": "/assets/decor/stencils/stn052_mask.png"
  },
  {
    "id": "stn_053",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-053",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn053.webp",
    "maskUrl": "/assets/decor/stencils/stn053_mask.png"
  },
  {
    "id": "stn_054",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-054",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn054.webp",
    "maskUrl": "/assets/decor/stencils/stn054_mask.png"
  },
  {
    "id": "stn_055",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-055",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn055.webp",
    "maskUrl": "/assets/decor/stencils/stn055_mask.png"
  },
  {
    "id": "stn_056",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-056",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn056.webp",
    "maskUrl": "/assets/decor/stencils/stn056_mask.png"
  },
  {
    "id": "stn_057",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-057",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn057.webp",
    "maskUrl": "/assets/decor/stencils/stn057_mask.png"
  },
  {
    "id": "stn_058",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-058",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn058.webp",
    "maskUrl": "/assets/decor/stencils/stn058_mask.png"
  },
  {
    "id": "stn_059",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-059",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn059.webp",
    "maskUrl": "/assets/decor/stencils/stn059_mask.png"
  },
  {
    "id": "stn_060",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-060",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn060.webp",
    "maskUrl": "/assets/decor/stencils/stn060_mask.png"
  },
  {
    "id": "stn_061",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-061",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn061.webp",
    "maskUrl": "/assets/decor/stencils/stn061_mask.png"
  },
  {
    "id": "stn_062",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-062",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn062.webp",
    "maskUrl": "/assets/decor/stencils/stn062_mask.png"
  },
  {
    "id": "stn_063",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-063",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn063.webp",
    "maskUrl": "/assets/decor/stencils/stn063_mask.png"
  },
  {
    "id": "stn_064",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-064",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn064.webp",
    "maskUrl": "/assets/decor/stencils/stn064_mask.png"
  },
  {
    "id": "stn_065",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-065",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn065.webp",
    "maskUrl": "/assets/decor/stencils/stn065_mask.png"
  },
  {
    "id": "stn_066",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-066",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn066.webp",
    "maskUrl": "/assets/decor/stencils/stn066_mask.png"
  },
  {
    "id": "stn_067",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-067",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn067.webp",
    "maskUrl": "/assets/decor/stencils/stn067_mask.png"
  },
  {
    "id": "stn_068",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-068",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn068.webp",
    "maskUrl": "/assets/decor/stencils/stn068_mask.png"
  },
  {
    "id": "stn_069",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-069",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn069.webp",
    "maskUrl": "/assets/decor/stencils/stn069_mask.png"
  },
  {
    "id": "stn_070",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-070",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn070.webp",
    "maskUrl": "/assets/decor/stencils/stn070_mask.png"
  },
  {
    "id": "stn_071",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-071",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn071.webp",
    "maskUrl": "/assets/decor/stencils/stn071_mask.png"
  },
  {
    "id": "stn_072",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-072",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn072.webp",
    "maskUrl": "/assets/decor/stencils/stn072_mask.png"
  },
  {
    "id": "stn_073",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-073",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn073.webp",
    "maskUrl": "/assets/decor/stencils/stn073_mask.png"
  },
  {
    "id": "stn_074",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-074",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn074.webp",
    "maskUrl": "/assets/decor/stencils/stn074_mask.png"
  },
  {
    "id": "stn_075",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-075",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn075.webp",
    "maskUrl": "/assets/decor/stencils/stn075_mask.png"
  },
  {
    "id": "stn_076",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-076",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn076.webp",
    "maskUrl": "/assets/decor/stencils/stn076_mask.png"
  },
  {
    "id": "stn_077",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-077",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn077.webp",
    "maskUrl": "/assets/decor/stencils/stn077_mask.png"
  },
  {
    "id": "stn_078",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-078",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn078.webp",
    "maskUrl": "/assets/decor/stencils/stn078_mask.png"
  },
  {
    "id": "stn_079",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-079",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn079.webp",
    "maskUrl": "/assets/decor/stencils/stn079_mask.png"
  },
  {
    "id": "stn_080",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-080",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn080.webp",
    "maskUrl": "/assets/decor/stencils/stn080_mask.png"
  },
  {
    "id": "stn_081",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-081",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn081.webp",
    "maskUrl": "/assets/decor/stencils/stn081_mask.png"
  },
  {
    "id": "stn_082",
    "categoryId": "stencils",
    "brandId": "decor_stencils",
    "series": "stencil_02",
    "subAr": "استنسل مقاس 60 × 100 سم",
    "code": "STN-082",
    "dimensionsAr": "مقاس 60 × 100 سم",
    "imageUrl": "/assets/decor/stencils/stn082.webp",
    "maskUrl": "/assets/decor/stencils/stn082_mask.png"
  },
  {
    "id": "sk001",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "LS 001",
    "dimensionsAr": "مقاس 60/90/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk001.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk001_tex.webp"
  },
  {
    "id": "sk002",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "LS 003",
    "dimensionsAr": "مقاس 60/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk002.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk002_tex.webp"
  },
  {
    "id": "sk003",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "LS 004",
    "dimensionsAr": "مقاس 60/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk003.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk003_tex.webp"
  },
  {
    "id": "sk004",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "LS 006",
    "dimensionsAr": "مقاس 60/90/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk004.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk004_tex.webp"
  },
  {
    "id": "sk005",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "LS 007",
    "dimensionsAr": "مقاس 60/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk005.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk005_tex.webp"
  },
  {
    "id": "sk006",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "frosted",
    "subAr": "استيكر زجاج مصنفر",
    "code": "MX 07",
    "dimensionsAr": "مقاس 60/120 سم × 10 متر",
    "imageUrl": "/assets/decor/stickers_frosted/sk006.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk006_tex.webp"
  },
  {
    "id": "sk007",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-007",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk007.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk007_tex.webp"
  },
  {
    "id": "sk008",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-008",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk008.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk008_tex.webp"
  },
  {
    "id": "sk009",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-009",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk009.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk009_tex.webp"
  },
  {
    "id": "sk010",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-010",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk010.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk010_tex.webp"
  },
  {
    "id": "sk011",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-011",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk011.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk011_tex.webp"
  },
  {
    "id": "sk012",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-012",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk012.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk012_tex.webp"
  },
  {
    "id": "sk013",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-013",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk013.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk013_tex.webp"
  },
  {
    "id": "sk014",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-014",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk014.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk014_tex.webp"
  },
  {
    "id": "sk015",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-015",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk015.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk015_tex.webp"
  },
  {
    "id": "sk016",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-016",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk016.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk016_tex.webp"
  },
  {
    "id": "sk017",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-017",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk017.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk017_tex.webp"
  },
  {
    "id": "sk018",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-018",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk018.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk018_tex.webp"
  },
  {
    "id": "sk019",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-019",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk019.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk019_tex.webp"
  },
  {
    "id": "sk020",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-020",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk020.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk020_tex.webp"
  },
  {
    "id": "sk021",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-021",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk021.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk021_tex.webp"
  },
  {
    "id": "sk022",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-022",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk022.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk022_tex.webp"
  },
  {
    "id": "sk023",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-023",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk023.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk023_tex.webp"
  },
  {
    "id": "sk024",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_03",
    "subAr": "استيكر حراري 60سم × 5م",
    "code": "STK-024",
    "dimensionsAr": "استيكر حراري 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk024.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk024_tex.webp"
  },
  {
    "id": "sk025",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_04",
    "subAr": "استيكر حراري ذهبي وفضي 60سم × 5م",
    "code": "STK-025",
    "dimensionsAr": "استيكر حراري ذهبي وفضي 60سم × 5م",
    "imageUrl": "/assets/decor/stickers_frosted/sk025.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk025_tex.webp"
  },
  {
    "id": "sk026",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-026",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk026.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk026_tex.webp"
  },
  {
    "id": "sk027",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-027",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk027.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk027_tex.webp"
  },
  {
    "id": "sk028",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-028",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk028.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk028_tex.webp"
  },
  {
    "id": "sk029",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-029",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk029.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk029_tex.webp"
  },
  {
    "id": "sk030",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-030",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk030.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk030_tex.webp"
  },
  {
    "id": "sk031",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-031",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk031.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk031_tex.webp"
  },
  {
    "id": "sk032",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-032",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk032.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk032_tex.webp"
  },
  {
    "id": "sk033",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-033",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk033.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk033_tex.webp"
  },
  {
    "id": "sk034",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-034",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk034.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk034_tex.webp"
  },
  {
    "id": "sk035",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-035",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk035.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk035_tex.webp"
  },
  {
    "id": "sk036",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-036",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk036.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk036_tex.webp"
  },
  {
    "id": "sk037",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-037",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk037.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk037_tex.webp"
  },
  {
    "id": "sk038",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-038",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk038.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk038_tex.webp"
  },
  {
    "id": "sk039",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-039",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk039.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk039_tex.webp"
  },
  {
    "id": "sk040",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-040",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk040.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk040_tex.webp"
  },
  {
    "id": "sk041",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-041",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk041.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk041_tex.webp"
  },
  {
    "id": "sk042",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-042",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk042.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk042_tex.webp"
  },
  {
    "id": "sk043",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-043",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk043.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk043_tex.webp"
  },
  {
    "id": "sk044",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-044",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk044.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk044_tex.webp"
  },
  {
    "id": "sk045",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-045",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk045.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk045_tex.webp"
  },
  {
    "id": "sk046",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-046",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk046.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk046_tex.webp"
  },
  {
    "id": "sk047",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-047",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk047.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk047_tex.webp"
  },
  {
    "id": "sk048",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-048",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk048.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk048_tex.webp"
  },
  {
    "id": "sk049",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-049",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk049.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk049_tex.webp"
  },
  {
    "id": "sk050",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-050",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk050.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk050_tex.webp"
  },
  {
    "id": "sk051",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-051",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk051.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk051_tex.webp"
  },
  {
    "id": "sk052",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-052",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk052.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk052_tex.webp"
  },
  {
    "id": "sk053",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-053",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk053.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk053_tex.webp"
  },
  {
    "id": "sk054",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-054",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk054.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk054_tex.webp"
  },
  {
    "id": "sk055",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-055",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk055.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk055_tex.webp"
  },
  {
    "id": "sk056",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-056",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk056.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk056_tex.webp"
  },
  {
    "id": "sk057",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-057",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk057.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk057_tex.webp"
  },
  {
    "id": "sk058",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-058",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk058.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk058_tex.webp"
  },
  {
    "id": "sk059",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-059",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk059.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk059_tex.webp"
  },
  {
    "id": "sk060",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-060",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk060.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk060_tex.webp"
  },
  {
    "id": "sk061",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-061",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk061.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk061_tex.webp"
  },
  {
    "id": "sk062",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-062",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk062.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk062_tex.webp"
  },
  {
    "id": "sk063",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-063",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk063.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk063_tex.webp"
  },
  {
    "id": "sk064",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-064",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk064.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk064_tex.webp"
  },
  {
    "id": "sk065",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-065",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk065.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk065_tex.webp"
  },
  {
    "id": "sk066",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-066",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk066.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk066_tex.webp"
  },
  {
    "id": "sk067",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-067",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk067.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk067_tex.webp"
  },
  {
    "id": "sk068",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-068",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk068.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk068_tex.webp"
  },
  {
    "id": "sk069",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-069",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk069.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk069_tex.webp"
  },
  {
    "id": "sk070",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-070",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk070.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk070_tex.webp"
  },
  {
    "id": "sk071",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_05",
    "subAr": "استيكر زجاج وخشابي 45سم × 10م",
    "code": "STK-071",
    "dimensionsAr": "استيكر زجاج وخشابي 45سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk071.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk071_tex.webp"
  },
  {
    "id": "sk072",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-072",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk072.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk072_tex.webp"
  },
  {
    "id": "sk073",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-073",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk073.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk073_tex.webp"
  },
  {
    "id": "sk074",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-074",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk074.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk074_tex.webp"
  },
  {
    "id": "sk075",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-075",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk075.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk075_tex.webp"
  },
  {
    "id": "sk076",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-076",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk076.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk076_tex.webp"
  },
  {
    "id": "sk077",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-077",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk077.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk077_tex.webp"
  },
  {
    "id": "sk078",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_06",
    "subAr": "استيكر زجاج وخشابي 60سم × 10م",
    "code": "STK-078",
    "dimensionsAr": "استيكر زجاج وخشابي 60سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk078.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk078_tex.webp"
  },
  {
    "id": "sk079",
    "categoryId": "stickers_frosted",
    "brandId": "decor_stickers",
    "series": "sticker_07",
    "subAr": "استيكر زجاج وخشابي 90سم × 10م",
    "code": "STK-079",
    "dimensionsAr": "استيكر زجاج وخشابي 90سم × 10م",
    "imageUrl": "/assets/decor/stickers_frosted/sk079.webp",
    "textureUrl": "/assets/decor/stickers_frosted/sk079_tex.webp"
  },
  {
    "id": "t01",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "باغة ورق + ماسك لزق الورق",
    "code": "M18 / M27",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t01.webp"
  },
  {
    "id": "t02",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "زانة دهانات 2 و 3 متر",
    "code": "M4 / M55 / E5",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t02.webp"
  },
  {
    "id": "t03",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "كوتشة تجزيع زرقاء",
    "code": "M23",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t03.webp"
  },
  {
    "id": "t04",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم فرشة لوكس شعر أبيض",
    "code": "M63A - M63E",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t04.webp"
  },
  {
    "id": "t05",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "سكينة معجون ستانلس",
    "code": "M51 / M52",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t05.webp"
  },
  {
    "id": "t06",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "سكينة معجون حوائط 6 بوصة",
    "code": "M73",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t06.webp"
  },
  {
    "id": "t07",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "باغة قطيفة مزدوجة",
    "code": "M50",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t07.webp"
  },
  {
    "id": "t08",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "ماسك صنفرة معدن بيد مبطنة",
    "code": "M100",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t08.webp"
  },
  {
    "id": "t09",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "سكينة معجون حوائط 8 بوصة",
    "code": "M42",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t09.webp"
  },
  {
    "id": "t10",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم سكاكين صلب ألماني",
    "code": "M71",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t10.webp"
  },
  {
    "id": "t11",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم كوتشات تجزيع حمراء",
    "code": "M7 / M11 / M21",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t11.webp"
  },
  {
    "id": "t12",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "ماسك صنفرة كبير وصغير",
    "code": "M49 / M3",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t12.webp"
  },
  {
    "id": "t13",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم مشحاف استانلس (6-8-10)",
    "code": "E1 / E2 / E3",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t13.webp"
  },
  {
    "id": "t14",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "باغة موزيك شفافة",
    "code": "M39",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t14.webp"
  },
  {
    "id": "t15",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "ماكينة لزق تيب وتحديد حوائط",
    "code": "M-TAPE",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t15.webp"
  },
  {
    "id": "t16",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "مشحاف عادي (8 / 10 بوصة)",
    "code": "M67 / M5",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t16.webp"
  },
  {
    "id": "t17",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم رولات وكوتشات تجزيع",
    "code": "M9 / M13 / M17 / M19",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t17.webp"
  },
  {
    "id": "t18",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "قلابة دهان + رولة للزق الورق",
    "code": "M30",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t18.webp"
  },
  {
    "id": "t19",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "مكنة تطبيع واحد لون",
    "code": "M31",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t19.webp"
  },
  {
    "id": "t20",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "رولة وكف سبونش",
    "code": "M33 / M41",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t20.webp"
  },
  {
    "id": "t21",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "فرشة سواحيلي (3 / 4 بوصة)",
    "code": "M1 / M2",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t21.webp"
  },
  {
    "id": "t22",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "باغة معجون بلاستيك برتقالي",
    "code": "M47",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t22.webp"
  },
  {
    "id": "t23",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم صلب يد زرقاء (4 قطع)",
    "code": "M70",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t23.webp"
  },
  {
    "id": "t24",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "مشمع حماية للنقاش 55سم × 30م",
    "code": "M99",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t24.webp"
  },
  {
    "id": "t25",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "مالك يد خشب",
    "code": "E6",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t25.webp"
  },
  {
    "id": "t26",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "طقم فرش دهان اقتصادي (1-3 بوصة)",
    "code": "ECON-BR",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t26.webp"
  },
  {
    "id": "t27",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "رولة طبع 7 بوصة",
    "code": "M32",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t27.webp"
  },
  {
    "id": "t28",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "باغة روشن مثلثة",
    "code": "M22",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t28.webp"
  },
  {
    "id": "t29",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "فرشة روشن شعر ناعم",
    "code": "M15",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t29.webp"
  },
  {
    "id": "t30",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "كوتشة تجزيع خشابي",
    "code": "M20",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t30.webp"
  },
  {
    "id": "t31",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "فرشة 2 لون حرف U",
    "code": "U-BRUSH",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t31.webp"
  },
  {
    "id": "t32",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "tools",
    "subAr": "زانة استلس 3 متر",
    "code": "E4",
    "dimensionsAr": "أدوات ومعدات الديكور والدهانات",
    "imageUrl": "/assets/decor/decor_tools/t32.webp"
  },
  {
    "id": "t33",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "adhesives",
    "subAr": "سيليكون عظم فائق الجودة (رمادي / أبيض)",
    "code": "SIL-400",
    "dimensionsAr": "عبوة 400 جرام — صالح 12 شهر",
    "imageUrl": "/assets/decor/decor_tools/t33.webp"
  },
  {
    "id": "t34",
    "categoryId": "decor_tools",
    "brandId": "decor_tools",
    "series": "adhesives",
    "subAr": "معجون شروخ ACM إيطالي",
    "code": "ACM-PUTTY",
    "dimensionsAr": "عبوة أصلية معبأة",
    "imageUrl": "/assets/decor/decor_tools/t34.webp"
  }
];
