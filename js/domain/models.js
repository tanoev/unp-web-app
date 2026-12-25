export const BeverageCategory = {
  classics: 'Classics',
  tropical: 'Tropical',
  mocktails: 'Mocktails',
  spirits: 'Spirits',
  wine: 'Wine',
  seasonal: 'Seasonal'
};

export const EventCategory = {
  masterclass: 'Masterclass',
  tasting: 'Tasting',
  social: 'Social',
  festival: 'Festival',
  brunch: 'Brunch',
  live_music: 'Live Music'
};

export class Beverage {
  constructor(json) {
    this.id = json.id;
    this.name = json.name;
    this.description = json.description;
    this.imageURL = json.imageURL;
    this.ingredients = json.ingredients || [];
    this.steps = json.steps || [];
    this.category = json.category;
    this.rating = json.rating;
    this.isAmbassadorUpload = json.isAmbassadorUpload || false;
    this.authorId = json.authorId;
  }

  get categoryDisplay() {
    return BeverageCategory[this.category] || this.category;
  }

  get tags() {
    const t = [];
    if (this.ingredients.length > 0) {
      const spirit = this.ingredients[0].replace(/^[\d./]+\s*\w*\s+/, '');
      t.push(spirit);
    }
    t.push(this.categoryDisplay);
    return t.slice(0, 2);
  }
}

export class Event {
  constructor(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;
    this.venueName = json.venueName;
    this.venueAddress = json.venueAddress;
    this.date = json.date;
    this.imageURL = json.imageURL;
    this.category = json.category;
    this.attendeeCount = json.attendeeCount;
    this.isFeatured = json.isFeatured || false;
  }

  get categoryDisplay() {
    return EventCategory[this.category] || this.category;
  }
}

export class Venue {
  constructor(json) {
    this.id = json.id;
    this.name = json.name;
    this.address = json.address;
    this.imageURL = json.imageURL;
    this.rating = json.rating;
    this.category = json.category;
    this.distanceMiles = json.distanceMiles;
    this.isOpen = json.isOpen;
  }
}

export class Circle {
  constructor(json) {
    this.id = json.id;
    this.name = json.name;
    this.description = json.description;
    this.memberCount = json.memberCount;
    this.imageURL = json.imageURL;
    this.lastActivity = json.lastActivity;
    this.isMember = json.isMember || false;
  }
}

export class CommunityMessage {
  constructor(json) {
    this.id = json.id;
    this.senderId = json.senderId || json.userId;
    this.senderName = json.senderName || json.userName;
    this.senderAvatarURL = json.senderAvatarURL;
    this.content = json.content || json.text;
    this.timestamp = json.timestamp;
    this.eventId = json.eventId || json.circleId;
  }
}

export class Reward {
  constructor(json) {
    this.id = json.id;
    this.userId = json.userId;
    this.tier = json.tier;
    this.points = json.points;
    this.history = (json.history || []).map(h => ({
      id: h.id,
      description: h.description,
      points: h.points,
      date: h.date
    }));
  }

  get tierDisplay() {
    return this.tier ? this.tier.charAt(0).toUpperCase() + this.tier.slice(1) : '';
  }

  get tierColor() {
    const colors = { bronze: 'var(--color-bronze)', silver: 'var(--color-silver)', gold: 'var(--color-gold)' };
    return colors[this.tier] || 'var(--color-copper)';
  }

  get tierIcon() {
    const icons = { bronze: 'sparkle', silver: 'star', gold: 'crown' };
    return icons[this.tier] || 'sparkle';
  }

  get nextTierPoints() {
    const thresholds = { bronze: 500, silver: 1500, gold: 999999 };
    return thresholds[this.tier] || 500;
  }

  get nextTierDisplay() {
    const next = { bronze: 'Silver', silver: 'Gold', gold: null };
    return next[this.tier] || null;
  }

  get ptsNeeded() {
    if (this.tier === 'gold') return null;
    return Math.max(0, this.nextTierPoints - this.points);
  }

  static get tiers() {
    return [
      { key: 'bronze', name: 'Bronze', icon: 'sparkle', color: 'var(--color-bronze)', min: 0 },
      { key: 'silver', name: 'Silver', icon: 'star', color: 'var(--color-silver)', min: 500 },
      { key: 'gold', name: 'Gold', icon: 'crown', color: 'var(--color-gold)', min: 1500 },
    ];
  }

  static get earnActions() {
    return [
      { icon: 'building', label: 'Visit a participating venue', pts: '+50 pts', color: 'var(--color-azure)' },
      { icon: 'calendarBadgeCheckmark', label: 'Attend an event', pts: '+100 pts', color: 'var(--color-ember)' },
      { icon: 'bookmarkFill', label: 'Save a recipe', pts: '+25 pts', color: 'var(--color-neon)' },
      { icon: 'squareAndArrowUp', label: 'Share an event', pts: '+15 pts', color: 'var(--color-copper)' },
      { icon: 'personGroup', label: 'Join a Pour Circle', pts: '+30 pts', color: 'var(--color-azure)' },
      { icon: 'checkmarkSealFill', label: 'Complete a journey', pts: '+50 pts', color: 'var(--color-ember)' },
      { icon: 'starBubbleFill', label: 'Leave a venue review', pts: '+20 pts', color: 'var(--color-neon)' },
      { icon: 'personBadgePlus', label: 'Refer a friend', pts: '+75 pts', color: 'var(--color-gold)' },
    ];
  }
}

export class RewardCatalogItem {
  constructor(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;
    this.pointsCost = json.pointsCost;
    this.hostName = json.hostName;
    this.hostType = json.hostType;
    this.category = json.category;
  }
}

export class User {
  constructor(json) {
    this.id = json.id;
    this.name = json.name;
    this.email = json.email;
    this.role = json.role;
    this.avatarURL = json.avatarURL;
    this.bio = json.bio;
    this.isAmbassador = json.isAmbassador || false;
    this.rewardPoints = json.rewardPoints;
    this.rewardTier = json.rewardTier;
  }

  get roleDisplay() {
    return this.role ? this.role.charAt(0).toUpperCase() + this.role.slice(1) : '';
  }
}

export class Post {
  constructor(json) {
    this.id = json.id;
    this.authorId = json.authorId || json.userId;
    this.authorName = json.authorName || json.userName;
    this.authorAvatarURL = json.authorAvatarURL;
    this.content = json.content;
    this.imageURL = json.imageURL;
    this.likeCount = json.likeCount || json.likes || 0;
    this.commentCount = json.commentCount || 0;
    this.timestamp = json.timestamp;
    this.circleTag = json.circleTag;
    this.isLiked = json.isLiked || false;
  }

  get timeAgo() {
    const ms = Date.now() - new Date(this.timestamp).getTime();
    const mins = Math.floor(ms / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    return `${days}d ago`;
  }
}

export class Bartender {
  constructor(json) {
    this.id = json.id;
    this.name = json.name;
    this.specialties = json.specialties || [];
    this.rating = json.rating;
    this.imageURL = json.imageURL;
    this.isVerified = json.isVerified || false;
    this.bio = json.bio || '';
    this.yearsExperience = json.yearsExperience || 0;
  }
}

export class BartenderClass {
  constructor(json) {
    this.id = json.id;
    this.title = json.title;
    this.description = json.description;
    this.instructorName = json.instructorName || json.bartenderName;
    this.durationMinutes = json.durationMinutes;
    this.isLocked = json.isLocked || false;
    this.attendeeCount = json.attendeeCount;
    this.imageURL = json.imageURL;
    this.category = json.category;
  }
}

export class Nudge {
  constructor(json) {
    this.id = json.id;
    this.question = json.question;
    this.options = (json.options || []).map(o => ({
      id: o.id,
      text: o.text,
      voteCount: o.voteCount || 0
    }));
    this.expiresAt = json.expiresAt;
  }
}
