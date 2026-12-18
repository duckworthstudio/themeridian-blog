import activityLog from './activityLog';
import comment from './comment';
import errorLog from './errorLog';
import job from './job';
import jobSeeker from './jobSeeker';
import jobSubmission from './jobSubmission';
import post from './post';
import subscriber from './subscriber';
import video from './video';
import visitorLog from './visitorLog';

export const schemaTypes = [
  post,
  video,
  comment,
  activityLog,
  visitorLog,
  errorLog,
  job,
  jobSubmission,
  jobSeeker,
  subscriber,
];
