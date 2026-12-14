const radians = Math.PI / 180;
const latitude = 40.73 * radians;
const longitude = -74;
const day = 86_400_000;

// Approximate solar position in Greenwich Village. Use the UTC instant so
// the visitor's time zone and daylight saving changes need no adjustments.
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
export function isNewYorkDaylight(now: Date): boolean {
  const year = now.getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const elapsed = now.getTime() - start;
  const yearLength = Date.UTC(year + 1, 0, 1) - start;
  const angle = 2 * Math.PI * (elapsed - day / 2) / yearLength;
  const { sin, cos } = Math;
  const equationOfTime = 229.18 * (
    0.000075 + 0.001868 * cos(angle) - 0.032077 * sin(angle)
    - 0.014615 * cos(2 * angle) - 0.040849 * sin(2 * angle)
  );
  const declination = 0.006918
    - 0.399912 * cos(angle) + 0.070257 * sin(angle)
    - 0.006758 * cos(2 * angle) + 0.000907 * sin(2 * angle)
    - 0.002697 * cos(3 * angle) + 0.00148 * sin(3 * angle);

  const solarMinutes = (elapsed % day) / 60_000 + 4 * longitude + equationOfTime;
  const hourAngle = (solarMinutes / 4 - 180) * radians;
  const elevationSine = sin(latitude) * sin(declination)
    + cos(latitude) * cos(declination) * cos(hourAngle);
  // The sun's upper edge is visible before its center clears the horizon.
  return elevationSine >= sin(-0.833 * radians);
}
