export class Message {
  id = null;
  parents = [];
  author = null;
  message = null;
  ts = 0;
}

export class ChannelMessages {
  channelId = '';
  messages = new Map();

  merge(message) {
    this.messages.set(message.id, message);
  }

  ordered() {
    // TODO: use parents to order messages
    return [...this.messages.values()].sort(
      (a, b) => a.ts - b.ts || a.id.localeCompare(b.id),
    );
  }
}
