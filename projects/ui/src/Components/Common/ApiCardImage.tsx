import styled from "@emotion/styled";

// The skygate plane glyph, drawn in a 24px box with its nose pointing up.
const PLANE_PATH =
  "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2.5 1.5V22l4-1 4 1v-1.5L13 19v-5.5l8 2.5z";

// A globe seen from the equator: meridians are ellipses and parallels are straight chords.
const GLOBE = { cx: 210, cy: 250, radius: 230 };
const GRATICULE_STEPS = [15, 30, 45, 60, 75];
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

// One route across the globe, as a quadratic curve, and the point halfway along it.
const ROUTE = { from: [86, 150], control: [200, 40], to: [338, 112] };
const PLANE = { x: 206, y: 85.5, heading: 81 };

const Placeholder = styled.svg`
  display: block;
  width: 100%;
  height: 100%;
  background: var(--ocean);

  .globe {
    fill: var(--land);
    stroke: var(--coast);
  }
  .graticule {
    fill: none;
    stroke: var(--coast);
    stroke-opacity: 0.45;
  }
  .route {
    fill: none;
    stroke: var(--status-airborne);
    stroke-width: 1.4;
    stroke-opacity: 0.6;
  }
  .plane {
    fill: var(--status-airborne);
  }
  .airport {
    fill: var(--apt);
    stroke: var(--land);
    stroke-width: 1.5;
  }
`;

/** The stand-in for an API without an image: a globe, one route and a plane, in theme colors. */
function ApiCardPlaceholder() {
  const { cx, cy, radius } = GLOBE;
  return (
    <Placeholder
      viewBox="0 0 420 225"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle className="globe" cx={cx} cy={cy} r={radius} />
      <line className="graticule" x1={cx} y1={cy - radius} x2={cx} y2={cy} />
      {GRATICULE_STEPS.map((degrees) => (
        <ellipse
          key={`meridian-${degrees}`}
          className="graticule"
          cx={cx}
          cy={cy}
          rx={radius * Math.sin(toRadians(degrees))}
          ry={radius}
        />
      ))}
      {GRATICULE_STEPS.map((degrees) => {
        const y = cy - radius * Math.sin(toRadians(degrees));
        const halfWidth = radius * Math.cos(toRadians(degrees));
        return (
          <line
            key={`parallel-${degrees}`}
            className="graticule"
            x1={cx - halfWidth}
            y1={y}
            x2={cx + halfWidth}
            y2={y}
          />
        );
      })}
      <path
        className="route"
        d={`M${ROUTE.from} Q${ROUTE.control} ${ROUTE.to}`}
      />
      <circle className="airport" cx={ROUTE.from[0]} cy={ROUTE.from[1]} r="3" />
      <circle className="airport" cx={ROUTE.to[0]} cy={ROUTE.to[1]} r="3" />
      <path
        className="plane"
        d={PLANE_PATH}
        transform={`translate(${PLANE.x} ${PLANE.y}) rotate(${PLANE.heading}) scale(0.75) translate(-12 -12)`}
      />
    </Placeholder>
  );
}

/**
 * The picture on an API card.
 * @param imageURL the API's own image, from its `imageURL` metadata. Without one the card
 * shows a themed placeholder, so it never depends on an image hosted elsewhere.
 */
export function ApiCardImage({ imageURL }: { imageURL: string | undefined }) {
  if (!imageURL) {
    return <ApiCardPlaceholder />;
  }
  return <img src={imageURL} alt="API thumbnail" />;
}
