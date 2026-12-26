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

export type SharedPost = {
    _id: string;
    body?: string;
    image: string | null;
    privacy: string;
    user: {
        _id: string;
        name: string;
        username: string;
        photo: string;
    };
    sharedPost: null;
};

export type TopCommentType = {
    _id: string;
    content: string;
    image?: string | null;
    commentCreator: {
        _id: string;
        name: string;
        photo: string;
    };
};

export type Post = {
    _id: string;
    body: string;
    image: string | null;
    privacy: string;

    user: {
        _id: string;
        name: string;
        username: string;
        photo: string;
    };

    sharedPost: SharedPost | null;
    isShare: boolean;

    likes: string[];
    likesCount: number;
    commentsCount: number;
    sharesCount: number;
    createdAt: string;

    topComment: TopCommentType | null;
};
export interface TopComment {
  _id: string;
  content: string;
  image?: string;
  commentCreator: PostUser;
  createdAt: string;
}