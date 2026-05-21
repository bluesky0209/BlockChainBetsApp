import { styled } from "@mui/material/styles";
import { Typography } from "@mui/material";

const HeaderTitle = styled(Typography)(({ theme }) => ({
	fontWeight: 800,
	lineHeight: 1.2,
	letterSpacing: '-0.02em',
	background: `linear-gradient(135deg, 
		${theme.palette.common.thirdTypography}, 
		${theme.palette.common.fourthTypography}
	)`,
	WebkitBackgroundClip: 'text',
	WebkitTextFillColor: 'transparent',
	whiteSpace: 'pre-line',
}))

export { HeaderTitle }