import { styled } from "@mui/material/styles";
import { Button } from "@mui/material";

const PrimaryButton = styled(Button)(({ theme }) => ({
	padding: '10px 30px',
	textTransform: 'none',
	borderRadius: '10px',
	backgroundColor: theme.palette.common.firstButtonBg,

	"h1, h2, h3, h4, h5, h6, p, span, a": {
		fontWeight: 600,
		color: theme.palette.common.black,
	},

	"&:hover": {
		backgroundColor: theme.palette.common.white,
	}
}))

const SecondaryButton = styled(Button)(({ theme }) => ({
	alignSelf: 'center',
	padding: `${theme.spacing(1.5)} ${theme.spacing(4)}`,

	borderRadius: '12px',
	textTransform: 'none',

	background: `linear-gradient(135deg, 
		${theme.palette.common.firstButtonBg}, 
		${theme.palette.common.secondButtonBg}
	)`,

	"h1, h2, h3, h4, h5, h6, p, span, a": {
		fontWeight: 600,
		color: theme.palette.common.black,
	},

	'&:hover': {
		background: `linear-gradient(135deg, 
			${theme.palette.common.secondButtonBg}, 
			${theme.palette.common.thirdButtonBg}
		)`,
	}
}));

export { PrimaryButton, SecondaryButton }