import {makeProject} from '@motion-canvas/core';

import scene01 from './scenes/scene01_time_lapse_trace?scene';
import scene02 from './scenes/scene02_season_pendulum?scene';
import scene03 from './scenes/scene03_axis_unfolding?scene';
import scene04 from './scenes/scene04_gnomon_shadow?scene';
import scene05 from './scenes/scene05_elastic_loop?scene';
import scene06 from './scenes/scene06_four_extremes?scene';
import scene07 from './scenes/scene07_equation_wave?scene';
import scene08 from './scenes/scene08_solar_pulse?scene';
import scene09 from './scenes/scene09_morphological_sketch?scene';
import scene10 from './scenes/scene10_cosmic_zoom?scene';

export default makeProject({
  name: 'sun_matters_analemma',
  scenes: [
    scene01,
    scene02,
    scene03,
    scene04,
    scene05,
    scene06,
    scene07,
    scene08,
    scene09,
    scene10,
  ],
});
