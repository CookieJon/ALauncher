const gameApps = [
  { label: 'Candy Crush', packageId: 'com.king.candycrushsaga', icon: '🍬' },
  { label: 'Angry Birds', packageId: 'com.rovio.angrybirds', icon: '🐦' },
  { label: 'Solitaire', packageId: 'com.android.solitaire', icon: '🃏' },
  { label: 'Mahjong', packageId: 'com.example.mahjong', icon: '🀄' }
];

const photoAlbum = [
  { title: 'Garden', subtitle: 'Day in the garden', color: '#fbbf24' },
  { title: 'Family', subtitle: 'Family time', color: '#38bdf8' },
  { title: 'Holiday', subtitle: 'Beach walk', color: '#a78bfa' },
  { title: 'Pets', subtitle: 'Happy pets', color: '#f97316' }
];

const musicFolders = [
  {
    id: 'favorites',
    label: 'Favorites',
    tracks: ['Morning Sun.mp3', 'Easy Ride.mp3', 'Warm Evening.mp3']
  },
  {
    id: 'oldies',
    label: 'Oldies',
    tracks: ['Golden Days.mp3', 'Slow Dance.mp3', 'Weekend Stroll.mp3']
  },
  {
    id: 'classical',
    label: 'Classical',
    tracks: ['Piano Calm.mp3', 'String Melody.mp3', 'Soft Strings.mp3']
  }
];

let currentFolder = musicFolders[0];
let currentTrackIndex = -1;
let isPlaying = false;

function createGameTile(app) {
  const button = document.createElement('button');
  button.className = 'launcher-card';
  button.innerHTML = `
    <div class="launcher-icon">${app.icon}</div>
    <div class="launcher-label">
      <strong>${app.label}</strong>
      <span>Tap to open</span>
    </div>
  `;
  button.addEventListener('click', () => launchGame(app));
  return button;
}

function launchGame(app) {
  showToast(`Launching ${app.label}`);
  console.log('Launch app package:', app.packageId);
}

function openPhotoAlbum() {
  const modal = document.getElementById('photo-modal');
  const list = document.getElementById('photo-list');
  list.innerHTML = '';

  photoAlbum.forEach(photo => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML = `
      <div class="photo-preview" style="background:${photo.color}"></div>
      <div class="photo-meta">
        <h3>${photo.title}</h3>
        <p>${photo.subtitle}</p>
      </div>
    `;
    list.appendChild(card);
  });

  modal.present();
}

function setMusicFolder(folderId) {
  currentFolder = musicFolders.find(folder => folder.id === folderId) || musicFolders[0];
  currentTrackIndex = -1;
  isPlaying = false;
  renderTrackList();
  updateNowPlaying();
}

function renderTrackList() {
  const list = document.getElementById('track-list');
  list.innerHTML = '';

  currentFolder.tracks.forEach((track, index) => {
    const item = document.createElement('ion-item');
    item.button = true;
    item.className = currentTrackIndex === index ? 'track-item active' : 'track-item';
    item.innerHTML = `
      <ion-label>
        <h3>${track}</h3>
      </ion-label>
      ${currentTrackIndex === index ? '<ion-note slot="end">Playing</ion-note>' : ''}
    `;
    item.addEventListener('click', () => selectTrack(index));
    list.appendChild(item);
  });
}

function selectTrack(index) {
  currentTrackIndex = index;
  isPlaying = true;
  renderTrackList();
  updateNowPlaying();
  showToast(`Playing ${currentFolder.tracks[index]}`);
}

function updateNowPlaying() {
  const title = document.getElementById('now-playing-title');
  title.textContent = currentTrackIndex >= 0 ? currentFolder.tracks[currentTrackIndex] : 'No track selected';
}

function playCurrentTrack() {
  if (currentTrackIndex < 0) {
    selectTrack(0);
    return;
  }
  isPlaying = true;
  renderTrackList();
  updateNowPlaying();
  showToast(`Resuming ${currentFolder.tracks[currentTrackIndex]}`);
}

function stopPlayback() {
  if (currentTrackIndex < 0) {
    showToast('No track is playing');
    return;
  }
  isPlaying = false;
  renderTrackList();
  showToast('Playback stopped');
}

function nextTrack() {
  if (currentFolder.tracks.length === 0) {
    showToast('No tracks available');
    return;
  }
  currentTrackIndex = (currentTrackIndex + 1) % currentFolder.tracks.length;
  isPlaying = true;
  renderTrackList();
  updateNowPlaying();
  showToast(`Next track: ${currentFolder.tracks[currentTrackIndex]}`);
}

function showToast(message) {
  const toast = document.createElement('ion-toast');
  toast.message = message;
  toast.duration = 1400;
  document.body.appendChild(toast);
  toast.present();
}

window.addEventListener('DOMContentLoaded', () => {
  const launcherGrid = document.getElementById('launcher-grid');
  gameApps.forEach(app => launcherGrid.appendChild(createGameTile(app)));

  const select = document.getElementById('music-folder');
  musicFolders.forEach(folder => {
    const option = document.createElement('ion-select-option');
    option.value = folder.id;
    option.textContent = folder.label;
    select.appendChild(option);
  });
  select.value = currentFolder.id;
  select.addEventListener('ionChange', event => setMusicFolder(event.detail.value));

  document.getElementById('open-photos').addEventListener('click', openPhotoAlbum);
  document.getElementById('close-photos').addEventListener('click', () => document.getElementById('photo-modal').dismiss());
  document.getElementById('play-btn').addEventListener('click', playCurrentTrack);
  document.getElementById('stop-btn').addEventListener('click', stopPlayback);
  document.getElementById('next-btn').addEventListener('click', nextTrack);

  renderTrackList();
  updateNowPlaying();
});
