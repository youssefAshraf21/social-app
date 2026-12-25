export interface Notification {
  _id: string;
  actor: {
    _id: string;
    name: string;
    photo: string;
  };
  recipient: {
    _id: string;
    name: string;
    photo: string;
  };
  type: string;
  entityType: string;
  entityId: string;
  entity: {
    _id: string;
    body?: string;
  };
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}