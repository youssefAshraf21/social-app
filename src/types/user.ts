// types/user.ts
export type User = {
  _id: string;
  id: string;
  name: string;
  username: string;
  email: string;
  dateOfBirth: string;
  gender: string;
  photo: string;
  cover: string;
  bookmarks: string[];
  followers: string[];
  following: string[];
  createdAt: string;
  followersCount: number;
  followingCount: number;
  bookmarksCount: number;
};

export type UserResponse = {
  success: boolean;
  message: string;
  data: {
    user: User;
  };
};