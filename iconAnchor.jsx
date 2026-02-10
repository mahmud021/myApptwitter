import * as React from "react"
import Svg, { SvgProps, Path, Circle } from "react-native-svg"
const IconAnchor = (props: SvgProps) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        className="lucide lucide-anchor-icon lucide-anchor"
        {...props}
    >
        <Path d="M12 6v16M19 13l2-1a9 9 0 0 1-18 0l2 1M9 11h6" />
        <Circle cx={12} cy={4} r={2} />
    </Svg>
)
export default IconAnchor
