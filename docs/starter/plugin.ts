import { guides } from './guides';

export default guides();
export const plugins = [guides({ split: true })];
export const routes: string[] = [];
