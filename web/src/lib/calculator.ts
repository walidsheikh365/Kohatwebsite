export type JobType = "slab" | "floor" | "plaster" | "wall";

export interface Job {
  id: JobType;
  label: string;
  hint: string;
  /** Default thickness in inches, or null when the thickness is fixed by the job. */
  defaultThicknessIn: number | null;
}

export const JOBS: Job[] = [
  { id: "slab", label: "Roof slab / beams", hint: "Reinforced concrete, mix 1:2:4", defaultThicknessIn: 5 },
  { id: "floor", label: "Floor base", hint: "Plain concrete, mix 1:4:8", defaultThicknessIn: 3 },
  { id: "plaster", label: "Wall plaster", hint: "Cement-sand 1:4, ½ inch thick", defaultThicknessIn: null },
  { id: "wall", label: "Brick wall (9 inch)", hint: "Brickwork with 1:6 mortar", defaultThicknessIn: null },
];

const SQFT_TO_M2 = 0.092903;
const INCH_TO_M = 0.0254;
const CEMENT_DENSITY_KG_M3 = 1440;
const BAG_KG = 50;

/**
 * Rough cement estimate using common site rules of thumb:
 * dry-volume factor 1.54 for concrete and 1.33 for mortar (includes wastage),
 * and roughly 0.3 m³ of mortar per m³ of brickwork.
 */
export function estimateBags(job: JobType, areaSqFt: number, thicknessIn?: number): number {
  if (!Number.isFinite(areaSqFt) || areaSqFt <= 0) return 0;
  const areaM2 = areaSqFt * SQFT_TO_M2;

  let cementM3: number;
  switch (job) {
    case "slab": {
      const t = (thicknessIn ?? 5) * INCH_TO_M;
      cementM3 = (areaM2 * t * 1.54) / 7;
      break;
    }
    case "floor": {
      const t = (thicknessIn ?? 3) * INCH_TO_M;
      cementM3 = (areaM2 * t * 1.54) / 13;
      break;
    }
    case "plaster": {
      cementM3 = (areaM2 * 0.5 * INCH_TO_M * 1.33) / 5;
      break;
    }
    case "wall": {
      const wallM3 = areaM2 * 9 * INCH_TO_M;
      cementM3 = (wallM3 * 0.3 * 1.33) / 7;
      break;
    }
  }

  if (!Number.isFinite(cementM3) || cementM3 <= 0) return 0;
  return Math.ceil((cementM3 * CEMENT_DENSITY_KG_M3) / BAG_KG);
}
