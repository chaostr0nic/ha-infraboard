// Templates suggest a label and unit; only the user selects an HA data source.
export const metricTemplates:Record<string,{label:string;unit?:string}[]> = {
  router:[{label:'Throughput',unit:'Mbit/s'}], switch:[{label:'Active ports'}],
  'access-point':[{label:'Clients'}], ups:[{label:'Battery',unit:'%'},{label:'Runtime',unit:'min'}],
  server:[{label:'CPU',unit:'%'},{label:'Memory',unit:'%'}], vm:[{label:'CPU',unit:'%'}],
  container:[{label:'Memory',unit:'%'}], nas:[{label:'Storage',unit:'%'}], phone:[{label:'Battery',unit:'%'}]
};
