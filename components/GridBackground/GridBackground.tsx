import Box from '@mui/material/Box';

type GridBackgroundProps = {
	children: React.ReactNode;
};

// OSG orange (#F6A32A) as RGB, for the translucent layers below.
const ORANGE = '246 163 42';
const GRID_SIZE = 40;

/**
 * Fills its area with a warm off-white field, a faint orange grid that fades
 * out toward the edges, and a soft orange glow behind the content. Pure CSS
 * backgrounds, so there is nothing for assistive technology to announce.
 */
const GridBackground = ({ children }: GridBackgroundProps) => (
	<Box
		sx={{
			position: 'relative',
			flexGrow: 1,
			// Centre the content both ways in whatever space the page leaves.
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			overflow: 'hidden',
			// Own stacking context, so the grid below can sit at z-index -1:
			// behind the content but still above this box's own background.
			isolation: 'isolate',
			bgcolor: '#fffaf2',
			// The glow: a large, very soft orange bloom centred behind the card.
			backgroundImage: `radial-gradient(ellipse 60% 55% at 50% 50%, rgb(${ORANGE} / 0.22), transparent 70%)`,
			// The grid, faded at the edges by a radial mask.
			'&::before': {
				content: '""',
				position: 'absolute',
				inset: 0,
				zIndex: -1,
				backgroundImage: `
					linear-gradient(to right, rgb(${ORANGE} / 0.28) 1px, transparent 1px),
					linear-gradient(to bottom, rgb(${ORANGE} / 0.28) 1px, transparent 1px)
				`,
				backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
				backgroundPosition: 'center center',
				maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)',
				pointerEvents: 'none',
			},
		}}
	>
		{/*
		  Not positioned, so an absolutely positioned child (like a logo pinned
		  to the bottom) is placed against the whole background, not this box.
		*/}
		<Box sx={{ width: '100%' }}>{children}</Box>
	</Box>
);

export default GridBackground;
