import { MenuItem as MuiMenuItem } from "@mui/material";
import { Menu as MuiMenu } from "@mui/material";
import { styled } from "@mui/material/styles";

const Menu = styled(MuiMenu)(() => ({
	".MuiList-root": {
		padding: '5px',
		minWidth: '150px',
	},

	".MuiPaper-root": {
		borderRadius: '10px',
	},

	".MuiButtonBase-root": {
		marginTop: '5px',
	}
}))

const MenuItem = styled(MuiMenuItem)(({ theme }) => ({
	height: '100%',
	minHeight: '40px',

	[theme.breakpoints.down("md")]: {
		padding: "5px 15px"
	}
}))

export { Menu, MenuItem }