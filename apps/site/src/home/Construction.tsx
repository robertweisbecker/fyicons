import {
  IconBoundingBox,
  IconEasel,
  IconBezier,
  IconVectorPath,
} from 'fyicons';
import {
  guideDimensions,
  guides,
  guideShapes,
  GuideCaption,
  GuideShape,
  PixelGrid,
} from '@/home/construction-guides';

const constructionIcons = {
  circle: { Icon: IconVectorPath, name: 'VectorPath' },
  square: { Icon: IconBoundingBox, name: 'BoundingBox' },
  horizontal: { Icon: IconBezier, name: 'Bezier' },
  vertical: { Icon: IconEasel, name: 'Easel' },
} as const;

export function Construction() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
      {guideShapes.map((shape) => {
        const { label, color } = guides[shape];
        const { Icon: ExampleIcon, name } = constructionIcons[shape];
        const dimensions = guideDimensions(shape);
        return (
          <figure key={shape} className="min-w-0 space-y-3">
            <div className="grid aspect-square place-items-center rounded-2xl bg-surface p-6 sm:p-8">
              <svg
                viewBox="0 0 16 16"
                className="w-full max-w-40 overflow-visible"
                role="img"
                aria-label={`${name} with a ${dimensions} pixel ${label.toLowerCase()} guide on a 16 × 16 pixel grid`}
              >
                <PixelGrid emphasized />
                <ExampleIcon
                  size={16}
                  aria-hidden="true"
                  className="**:stroke-current **:[fill-opacity:0.25]"
                  strokeDasharray="0.5 .25"
                  strokeWidth="0.125"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g
                  stroke={color}
                  strokeWidth="0.25"
                  fill={color}
                  fillOpacity="0.1"
                  aria-hidden="true"
                >
                  <GuideShape shape={shape} outerBounds />
                </g>
              </svg>
            </div>
            <GuideCaption shape={shape} />
          </figure>
        );
      })}
    </div>
  );
}
