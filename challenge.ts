/**
 * Solving Gemini's challenge of structuring out the entire nightmare-
 * -undocumented API JSON for my team.
 *
 * @author Tegar Wijaya Kusuma
 * @date 16 - 19 November 2025
 */

const PLAYLIST = {
  id: "37i9dQZF1DXcBWIGoYBM5M",
  name: "Today's Top Hits",
  description: "The biggest songs of the moment. Updated daily.",
  owner: {
    display_name: "Spotify",
    href: "https://api.spotify.com/v1/users/spotify",
  },
  followers: {
    total: 34512345,
  },
  tracks: [
    {
      added_at: "2025-11-15T14:00:00Z",
      track: {
        id: "1xQ6trAsedVPCdYjXGmM3k",
        name: "Blinding Lights",
        duration_ms: 200067,
        explicit: false,
        album: {
          album_type: "album",
          name: "After Hours",
          release_date: "2020-03-20",
        },
        artists: [
          {
            id: "1Xyo4u8uXC1ZmMpatF05PJ",
            name: "The Weeknd",
          },
        ],
      },
    },
    {
      added_at: "2025-11-15T15:00:00Z",
      track: {
        id: "4CiANd0E2Z2dypN0Wp2L5s",
        name: "good 4 u",
        duration_ms: 178147,
        explicit: true,
        album: {
          album_type: "album",
          name: "SOUR",
          release_date: "2021-05-21",
        },
        artists: [
          {
            id: "1McMsnEElThX1knmY4oliG",
            name: "Olivia Rodrigo",
          },
        ],
      },
    },
    {
      added_at: "2025-11-15T16:00:00Z",
      track: {
        id: "5YaskwnGDjE2x3hT0j2e2w",
        name: "STAY (with Justin Bieber)",
        duration_ms: 141806,
        explicit: true,
        album: {
          album_type: "single",
          name: "STAY (with Justin Bieber)",
          release_date: "2021-07-09",
        },
        artists: [
          {
            id: "5YGY8feqx7naU7z4HrwZM6",
            name: "The Kid LAROI",
          },
          {
            id: "1uNFoZAHBGtllmzznpCI3s",
            name: "Justin Bieber",
          },
        ],
      },
    },
  ],
};

interface Artist {
  id: string;
  name: string;
}

interface Album {
  album_type: string;
  name: string;
  release_date: string;
}

// Splitting Owner and Follower interface make sense here.
// Besides separation of concern, remember to ask:
// "Does this piece of data represent its own THING (entity/concept)?"
interface Owner {
  display_name: string;
  href: string;
}

// We could definitely inline Follower here.
// But separating is way better.
interface Followers {
  total: number;
}

// We made it Track because of plural.
// Since there's a duplicate track, I'll be initializing it as TrackItem
interface TrackItem {
  id: string;
  name: string;
  duration_ms: number;
  explicit: boolean;
  album: Album;
  // One TrackItem could have many artist in it.
  artists: Artist[];
}

// Fixed the `TrackItem` to be an object instead of an array.
// I we shouldn't make it an array because the added_at
// logged the date and time so even if its in the same day and hour
// it'll likely be a different time.
interface Track {
  added_at: string;
  track: TrackItem;
}

interface Playlist {
  id: string;
  name: string;
  description: string;
  // In Spotify, one Playlist could be managed by multiple account.
  // But in this instance, let's keep it simple with an object.
  owner: Owner;
  followers: Followers;
  tracks: Track[];
}

// Let's test the whole thing mirroring the JSON example.
const testPlaylist: Playlist = {
  id: "37i9dQZF1DXcBWIGoYBM5M",
  name: "Today's Top Hits",
  description: "The biggest songs of the moment. Updated daily.",
  owner: {
    display_name: "Spotify",
    href: "https://api.spotify.com/v1/users/spotify",
  },
  followers: {
    total: 121281,
  },
  tracks: [
    {
      added_at: "2025-11-15T14:00:00Z",
      track: {
        id: "1xQ6trAsedVPCdYjXGmM3k",
        name: "Blinding Lights",
        duration_ms: 200067,
        explicit: false,
        album: {
          album_type: "album",
          name: "After Hours",
          release_date: "2020-03-20",
        },
        artists: [
          {
            id: "1Xyo4u8uXC1ZmMpatF05PJ",
            name: "The Weeknd",
          },
        ],
      },
    },
    {
      added_at: "2025-11-15T15:00:00Z",
      track: {
        id: "4CiANd0E2Z2dypN0Wp2L5s",
        name: "good 4 u",
        duration_ms: 178147,
        explicit: true,
        album: {
          album_type: "album",
          name: "SOUR",
          release_date: "2021-05-21",
        },
        artists: [
          {
            id: "1McMsnEElThX1knmY4oliG",
            name: "Olivia Rodrigo",
          },
        ],
      },
    },
    {
      added_at: "2025-11-15T16:00:00Z",
      track: {
        id: "5YaskwnGDjE2x3hT0j2e2w",
        name: "STAY (with Justin Bieber)",
        duration_ms: 141806,
        explicit: true,
        album: {
          album_type: "album",
          name: "STAY (with Justin Bieber)",
          release_date: "2021-07-09",
        },
        artists: [
          {
            id: "5YGY8feqx7naU7z4HrwZM6",
            name: "The Kid LAROI",
          },
          {
            id: "1uNFoZAHBGtllmzznpCI3s",
            name: "Justin Bieber",
          },
        ],
      },
    },
  ],
};

console.log("=== API Type-Safe Guard ===");
console.dir(testPlaylist, { depth: null });
