export type HouseId = 1 | 2 | 3 | 4 | 5;

//@ts-ignore
export function houseImage(id: HouseId, season: Season) {
  return `${import.meta.env.BASE_URL}images/${season}/house-${id}.webp`;
}
