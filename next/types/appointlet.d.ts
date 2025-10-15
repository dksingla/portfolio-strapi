declare module '@appointlet/appointlet.js' {
  export default class Appointlet {
    constructor(schedulingUrl: string);
    openModal(): Promise<any>;
  }
}

