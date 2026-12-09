import React from 'react';
import { StaticImage } from 'gatsby-plugin-image';

/*
 * Uses `gatsby-plugin-image` to serve optimized, lazy-loaded images.
 * See: https://www.gatsbyjs.com/plugins/gatsby-plugin-image/
 */
const Image = () => <StaticImage src="../images/gatsby-astronaut.png" alt="Gatsby astronaut" width={300} />;

export default Image;
