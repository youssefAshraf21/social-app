export interface Friend {
  _id: string;
  name: string;
  username: string;
  photo: string;
  mutualFollowersCount: number;
  followersCount: number;
}


export interface PostUser {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

export interface Post {
  _id: string;
  id: string;
  body: string;
  image?: string; // not in your sample, but posts with a picture will probably have it
  privacy: "public" | "private";
  user: PostUser;
  sharedPost: Post | null;
  likes: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  topComment: TopComment | null;
  isShare: boolean;
  bookmarked: boolean;
  createdAt: string; // ISO date string
}

export interface TopComment {
  _id: string;
  content: string;
  image?: string;
  commentCreator: PostUser;
  createdAt: string;
}