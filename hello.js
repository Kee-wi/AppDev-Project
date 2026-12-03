const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
  { name: "Fiddle Leaf Fig", moisture: 30 },
  { name: "Peace Lily", moisture: 18 },
  { name: "ZZ Plant", moisture: 45 },
];

// Changed '>' to '<' so the function filters for plants with moisture below 30 (dry soil) instead of above 30.
// Decision on moisture === 30: A plant at exactly 30 still has adequate moisture, so it does NOT need water yet.
// Keeping '<' (strictly less than 30) excludes 30; use '<=' if you want to water as soon as it hits the 30 threshold.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));
