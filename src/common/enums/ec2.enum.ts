export enum Ec2InstanceType {
  T2_MICRO = 't2.micro',
  T3_MICRO = 't3.micro',
  T3_SMALL = 't3.small',
  T3_MEDIUM = 't3.medium',
  T3_LARGE = 't3.large',
  M5_LARGE = 'm5.large',
  C5_LARGE = 'c5.large',
}

export enum Ec2InstanceState {
  PENDING = 'pending',
  RUNNING = 'running',
  SHUTTING_DOWN = 'shutting-down',
  TERMINATED = 'terminated',
  STOPPING = 'stopping',
  STOPPED = 'stopped',
}
