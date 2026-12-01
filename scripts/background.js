/*
  Copyright (c) 2026 Joseph Medley. All rights reserved.
  No part of this software may be used, copied, modified, or distributed
  without the express written permission of the author.
*/

import SenderData, { HelpBanner } from '../extensionutils/data.js';

const senderData = new SenderData();
const helpBanner = new HelpBanner();

const defaultSenders = [
    { sender: 'Builtin', address: ['builtin.com'] },
    { sender: 'Dice', address: ['connect.dice.com'] },
    { sender: 'Glassdoor', address: ['glassdoor.com'] },
    { sender: 'Hiring Cafe', address: ['hiring.cafe'] },
    { sender: 'Indeed', address: ['jobalert.indeed.com'] },
    { sender: 'Indeed', address: ['match.indeed.com'] },
    { sender: 'Jobright', address: ['jobright.ai'] },
    { sender: 'LinkedIn', address: ['linkedin.com'] },
    { sender: 'Monster', address: ['monster.com'] },
    { sender: 'ZipRecruiter', address: ['ziprecruiter.com'] }
];

chrome.runtime.onInstalled.addListener(async ({ reason }) => {
    if (reason === 'update') {
        await helpBanner.show();
    }
    for (let sender of defaultSenders) {
        await senderData.add(sender);
    }
});