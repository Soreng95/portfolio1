export interface Project {
  course: string;
  title: string;
  teaser: string;
  image: {
    src: string;
    alt: string;
  };
  repoUrl: string;
  liveUrl: string;
}
