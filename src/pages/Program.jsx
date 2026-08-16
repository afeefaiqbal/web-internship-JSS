import React from 'react';
import { useParams } from 'react-router-dom';
import ITSupportProgram from './ITSupportProgram';
import CybersecurityProgram from './CybersecurityProgram';
import SystemsEngineerProgram from './SystemsEngineerProgram';
import AzureCloudProgram from './AzureCloudProgram';
import AWSCloudProgram from './AWSCloudProgram';
import CiscoNetworkProgram from './CiscoNetworkProgram';
import FreelancerProgram from './FreelancerProgram';
import AIEngineeringProgram from './AIEngineeringProgram';

const Program = () => {
  const { programId } = useParams();
  const id = programId ? programId.toLowerCase() : '';

  if (id.includes('cyber')) {
    return <CybersecurityProgram />;
  }
  if (id.includes('aws')) {
    return <AWSCloudProgram />;
  }
  if (id.includes('cisco')) {
    return <CiscoNetworkProgram />;
  }
  if (id.includes('freelance')) {
    return <FreelancerProgram />;
  }
  if (id.includes('ai')) {
    return <AIEngineeringProgram />;
  }
  if (id.includes('systems') || id.includes('sysadmin') || id.includes('networking')) {
    return <SystemsEngineerProgram />;
  }
  if (id.includes('azure') || id.includes('cloud')) {
    return <AzureCloudProgram />;
  }

  return <ITSupportProgram />;
};

export default Program;
