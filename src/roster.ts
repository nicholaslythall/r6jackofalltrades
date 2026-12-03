import sledge from './assets/operator-icons/sledge.svg';
import thatcher from './assets/operator-icons/thatcher.svg';
import ash from './assets/operator-icons/ash.svg';
import thermite from './assets/operator-icons/thermite.svg';
import twitch from './assets/operator-icons/twitch.svg';
import montagne from './assets/operator-icons/montagne.svg';
import glaz from './assets/operator-icons/glaz.svg';
import fuze from './assets/operator-icons/fuze.svg';
import blitz from './assets/operator-icons/blitz.svg';
import iq from './assets/operator-icons/iq.svg';
import striker from './assets/operator-icons/striker.svg';
import smoke from './assets/operator-icons/smoke.svg';
import mute from './assets/operator-icons/mute.svg';
import castle from './assets/operator-icons/castle.svg';
import pulse from './assets/operator-icons/pulse.svg';
import doc from './assets/operator-icons/doc.svg';
import rook from './assets/operator-icons/rook.svg';
import kapkan from './assets/operator-icons/kapkan.svg';
import tachanka from './assets/operator-icons/tachanka.svg';
import jager from './assets/operator-icons/jager.svg';
import bandit from './assets/operator-icons/bandit.svg';
import sentry from './assets/operator-icons/sentry.svg';

export type Operator = { id: string; name: string; unit: string; icon: string };
export type Team = { title: string; id: 'attack' | 'defence'; ops: Operator[]; recruit: Operator };

export const teams: Team[] = [
  {
    id: 'attack', title: 'Attackers',
    ops: [
      { id: 'sledge', name: 'Sledge', unit: 'SAS', icon: sledge },
      { id: 'thatcher', name: 'Thatcher', unit: 'SAS', icon: thatcher },
      { id: 'ash', name: 'Ash', unit: 'FBI SWAT', icon: ash },
      { id: 'thermite', name: 'Thermite', unit: 'FBI SWAT', icon: thermite },
      { id: 'twitch', name: 'Twitch', unit: 'GIGN', icon: twitch },
      { id: 'montagne', name: 'Montagne', unit: 'GIGN', icon: montagne },
      { id: 'glaz', name: 'Glaz', unit: 'Spetsnaz', icon: glaz },
      { id: 'fuze', name: 'Fuze', unit: 'Spetsnaz', icon: fuze },
      { id: 'blitz', name: 'Blitz', unit: 'GSG 9', icon: blitz },
      { id: 'iq', name: 'IQ', unit: 'GSG 9', icon: iq },
    ],
    recruit: { id: 'striker', name: 'Striker', unit: 'Recruit', icon: striker },
  },
  {
    id: 'defence', title: 'Defenders',
    ops: [
      { id: 'smoke', name: 'Smoke', unit: 'SAS', icon: smoke },
      { id: 'mute', name: 'Mute', unit: 'SAS', icon: mute },
      { id: 'castle', name: 'Castle', unit: 'FBI SWAT', icon: castle },
      { id: 'pulse', name: 'Pulse', unit: 'FBI SWAT', icon: pulse },
      { id: 'doc', name: 'Doc', unit: 'GIGN', icon: doc },
      { id: 'rook', name: 'Rook', unit: 'GIGN', icon: rook },
      { id: 'kapkan', name: 'Kapkan', unit: 'Spetsnaz', icon: kapkan },
      { id: 'tachanka', name: 'Tachanka', unit: 'Spetsnaz', icon: tachanka },
      { id: 'jager', name: 'Jäger', unit: 'GSG 9', icon: jager },
      { id: 'bandit', name: 'Bandit', unit: 'GSG 9', icon: bandit },
    ],
    recruit: { id: 'sentry', name: 'Sentry', unit: 'Recruit', icon: sentry },
  },
];
