import {
  Beverage, Event, Venue, Circle, CommunityMessage,
  Reward, RewardCatalogItem, User, Post,
  Bartender, BartenderClass, Nudge
} from '../domain/models.js';

const cache = {};

async function fetchJSON(filename, ModelClass) {
  if (cache[filename]) return cache[filename];
  const res = await fetch(`data/${filename}`);
  const json = await res.json();
  const items = json.map(item => new ModelClass(item));
  cache[filename] = items;
  return items;
}

export async function fetchBeverages() {
  return fetchJSON('beverages.json', Beverage);
}

export async function fetchEvents() {
  return fetchJSON('events.json', Event);
}

export async function fetchVenues() {
  return fetchJSON('venues.json', Venue);
}

export async function fetchCircles() {
  return fetchJSON('circles.json', Circle);
}

export async function fetchCommunityMessages() {
  return fetchJSON('community_messages.json', CommunityMessage);
}

export async function fetchRewards() {
  return fetchJSON('rewards.json', Reward);
}

export async function fetchRewardCatalog() {
  return fetchJSON('reward_catalog.json', RewardCatalogItem);
}

export async function fetchUsers() {
  return fetchJSON('users.json', User);
}

export async function fetchPosts() {
  return fetchJSON('posts.json', Post);
}

export async function fetchBartenders() {
  return fetchJSON('bartenders.json', Bartender);
}

export async function fetchBartenderClasses() {
  return fetchJSON('bartender_classes.json', BartenderClass);
}

export async function fetchNudges() {
  return fetchJSON('nudges.json', Nudge);
}
