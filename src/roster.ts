import sledge from 'r6-icon:sledge';
import thatcher from 'r6-icon:thatcher';
import ash from 'r6-icon:ash';
import thermite from 'r6-icon:thermite';
import twitch from 'r6-icon:twitch';
import montagne from 'r6-icon:montagne';
import glaz from 'r6-icon:glaz';
import fuze from 'r6-icon:fuze';
import blitz from 'r6-icon:blitz';
import iq from 'r6-icon:iq';
import striker from 'r6-icon:striker';
import smoke from 'r6-icon:smoke';
import mute from 'r6-icon:mute';
import castle from 'r6-icon:castle';
import pulse from 'r6-icon:pulse';
import doc from 'r6-icon:doc';
import rook from 'r6-icon:rook';
import kapkan from 'r6-icon:kapkan';
import tachanka from 'r6-icon:tachanka';
import jager from 'r6-icon:jager';
import bandit from 'r6-icon:bandit';
import sentry from 'r6-icon:sentry';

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
