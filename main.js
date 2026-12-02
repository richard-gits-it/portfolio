// ── PROJECT ARTICLE DATA ──────────────────────────────────────────────────────

const articles = {
  altf4: {
    type: 'FEATURED CAPSTONE',
    tags: ['Active Directory', 'Windows Server', 'Security'],
    title: 'ALTF4.local: Enterprise IT Capstone',
    sections: [
      {
        heading: 'Overview',
        content: `<p>Enterprise-style capstone project focused on hardening and modernizing a Windows Server and Active Directory environment.</p>`
      },
      {
        heading: 'What I Did',
        content: `<ul>
          <li>Hardened Active Directory with Semperis DSP, remediating key vulnerabilities and improving the security score from 84% to 92%</li>
          <li>Migrated DNS from Windows Server 2012 R2 to 2022 with zero downtime</li>
          <li>Automated DHCP configuration backups with PowerShell</li>
          <li>Deployed a Read-Only Domain Controller (RODC)</li>
          <li>Enforced Group Policy and AppLocker policies</li>
          <li>Provisioned Active Directory users in bulk from CSV</li>
        </ul>`
      }
    ],
    stack: ['Windows Server 2022', 'Active Directory', 'Semperis DSP', 'Group Policy', 'AppLocker', 'PowerShell', 'RODC']
  },

  homelab: {
    type: 'FEATURED LAB PROJECT',
    tags: ['Windows Server', 'Active Directory', 'Networking'],
    title: 'Mini Enterprise Home Lab',
    sections: [
      {
        heading: 'Overview',
        content: `<p>Designed and deployed a Windows Server domain environment from scratch to simulate an enterprise IT infrastructure. The goal was to build hands-on experience with Active Directory, DNS, DHCP, and Group Policy in a realistic domain-joined setup.</p>`
      },
      {
        heading: 'What I Built',
        content: `<ul>
          <li>Windows Server domain controller deployed and configured from scratch</li>
          <li>Active Directory structure with users, groups, and OUs</li>
          <li>Permissions and role-based access controls configured</li>
          <li>Group Policy Objects (GPOs) applied for enterprise-style policy enforcement</li>
          <li>DNS zones and DHCP scopes set up and managed</li>
          <li>Domain-joined client machines connected and tested</li>
        </ul>`
      },
      {
        heading: 'Troubleshooting',
        content: `<p>Worked through real-world issues including DNS resolution failures, authentication errors on domain-joined clients, and DHCP lease conflicts. Each issue was diagnosed methodically using Event Viewer, nslookup, ipconfig, and PowerShell cmdlets.</p>`
      },
      {
        heading: 'Key Takeaways',
        content: `<p>This project gave me practical, hands-on experience that directly mirrors enterprise IT environments. Every task — from AD user management to DNS troubleshooting — is a skill that translates directly to sysadmin and IT support roles.</p>`
      }
    ],
    stack: ['Windows Server', 'Active Directory', 'DNS', 'DHCP', 'Group Policy', 'PowerShell', 'Event Viewer']
  },

  pihole: {
    type: 'HOME LAB PROJECT',
    tags: ['Pi-hole', 'Proxmox', 'DNS', 'Linux'],
    title: 'Pi-hole Network-Wide Ad Blocker & DNS Server',
    sections: [
      {
        heading: 'Overview',
        content: `<p>Deployed a Pi-hole DNS server inside a Proxmox LXC container to provide network-wide ad blocking, malware domain filtering, and DNS monitoring for all devices on the home network — without any per-device configuration required.</p>
        <p style="margin-top:12px;">GitHub: <a href="https://github.com/richard-gits-it/pi-hole" target="_blank" style="color:var(--cyan);">github.com/richard-gits-it/pi-hole</a></p>`
      },
      {
        heading: 'Architecture',
        content: `<ul>
          <li>Pi-hole deployed as an LXC container on Proxmox VE hypervisor</li>
          <li>Router DHCP configured to automatically distribute Pi-hole DNS to all clients</li>
          <li>No per-device configuration required — all traffic filtered at the DNS level</li>
          <li>300,000+ domain blocklists imported targeting malware, phishing, tracking, and telemetry</li>
        </ul>`
      },
      {
        heading: 'Results',
        content: `<ul>
          <li>Achieved 20–30% DNS query blocking rate across all connected devices</li>
          <li>Monitored query logs in real time to identify suspicious or high-volume domains</li>
          <li>Tuned whitelists to resolve DNS resolution issues without compromising security</li>
          <li>Gained practical experience with DNS infrastructure, LXC containers, and network-level security</li>
        </ul>`
      }
    ],
    stack: ['Pi-hole', 'Proxmox LXC', 'DNS', 'DHCP Integration', 'Linux (Debian)', 'Network Security']
  },

  honeypot: {
    type: 'SECURITY PROJECT',
    tags: ['Cybersecurity', 'Oracle Cloud', 'Threat Monitoring'],
    title: 'Cloud Honeypot Monitoring Lab (OCI)',
    sections: [
      {
        heading: 'Overview',
        content: `<p>Deployed a deliberately exposed cloud-based Linux honeypot on Oracle Cloud Infrastructure (OCI) to observe real-world unauthorized access attempts. The project was designed to study attacker behavior, understand common cloud threats, and document findings for a security portfolio.</p>`
      },
      {
        heading: 'Architecture',
        content: `<ul>
          <li>Provisioned a Linux compute instance on Oracle Cloud Infrastructure (free tier)</li>
          <li>Configured cloud firewall/security groups to expose SSH and common attack-surface ports</li>
          <li>Deployed logging tools to capture authentication attempts and network traffic</li>
          <li>Monitored SSH brute-force, credential stuffing, and port scanning activity</li>
        </ul>`
      },
      {
        heading: 'Findings',
        content: `<p>Within hours of deployment, the instance was receiving automated attack traffic from IPs across multiple countries. Observed patterns included high-volume SSH dictionary attacks using common usernames and passwords, automated port enumeration, and persistent reconnection attempts. All findings were documented and analyzed.</p>`
      },
      {
        heading: 'Key Takeaways',
        content: `<p>This project provided real-world insight into how quickly exposed cloud infrastructure is discovered and targeted. It reinforced the importance of strong authentication, minimal attack surface, and proactive monitoring — all critical skills for a career in IT security and systems administration.</p>`
      }
    ],
    stack: ['Oracle Cloud Infrastructure (OCI)', 'Linux', 'SSH', 'Cloud Networking', 'Security Monitoring', 'Log Analysis']
  },

  // ── LEARNING PATH: IAM, MFA and VPNs (in progress) ──

  'lp-identity': {
    type: 'LEARNING PATH · PLANNED',
    tags: ['Entra ID', 'IAM', 'RBAC'],
    title: 'Project 1: Identity Foundations',
    sections: [
      {
        heading: 'Goal',
        content: `<p>Build the identity layer the rest of this learning path sits on: a clean Entra ID tenant, role-based access, and a hybrid link to my Windows Server lab.</p>`
      },
      {
        heading: 'Planned Labs',
        content: `<ul>
          <li>Tenant baseline: naming standard, test users, groups, and separate admin accounts</li>
          <li>Entra roles versus Azure RBAC, shown with two users who can do different things</li>
          <li>Hybrid sync from a Proxmox-hosted domain controller to Entra</li>
          <li>Single sign-on to a SaaS app, then decoding the token to see which claims drive access</li>
          <li>Break it on purpose: delete a group that holds a role, disable a synced user, and record what happens</li>
        </ul>`
      },
      {
        heading: 'What I Want to Be Able to Explain',
        content: `<ul>
          <li>Authentication versus authorization, and how tokens carry both</li>
          <li>Why least privilege works through groups, not one-off assignments</li>
          <li>Which system is authoritative in a hybrid setup, and what happens when they disagree</li>
        </ul>`
      },
      {
        heading: 'Status',
        content: `<p>Not started. This page will gain a tenant diagram, a role matrix, and a "what went wrong" section as each lab is finished.</p>`
      }
    ],
    stack: ['Microsoft Entra ID', 'Azure RBAC', 'Entra Cloud Sync', 'Windows Server AD', 'SAML / OIDC', 'Proxmox']
  },

  'lp-mfa': {
    type: 'LEARNING PATH · PLANNED',
    tags: ['Entra ID', 'MFA', 'Conditional Access'],
    title: 'Project 2: MFA & Conditional Access',
    sections: [
      {
        heading: 'Goal',
        content: `<p>Start with basic MFA and finish by enforcing phishing-resistant sign-in for administrators, without locking myself out. Along the way I want to understand why not all MFA is equal.</p>`
      },
      {
        heading: 'Planned Labs',
        content: `<ul>
          <li>Baseline with Security Defaults and Microsoft Authenticator, then read the sign-in logs</li>
          <li>Push fatigue on purpose, and what number matching blocks</li>
          <li>Conditional Access policies built in report-only mode first: require MFA, block legacy authentication</li>
          <li>Break-glass accounts with a monitored sign-in alert</li>
          <li>Passkeys and authentication strengths for admin roles, with a Temporary Access Pass to get started</li>
          <li>A paper trace of a real help-desk-style attack against my own controls</li>
          <li>KQL queries over sign-in logs: failed MFA, legacy authentication, policy results</li>
        </ul>`
      },
      {
        heading: 'Reading',
        content: `<ul>
          <li><a href="https://cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf" target="_blank" rel="noopener">CISA: Implementing Phishing-Resistant MFA</a></li>
          <li><a href="https://www.cisa.gov/sites/default/files/publications/fact-sheet-implement-number-matching-in-mfa-applications-508c.pdf" target="_blank" rel="noopener">CISA: Implementing Number Matching</a></li>
          <li><a href="https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths" target="_blank" rel="noopener">Microsoft: Conditional Access authentication strengths</a></li>
        </ul>`
      },
      {
        heading: 'Status',
        content: `<p>Not started. Conditional Access needs a licence tier I will try through a time-boxed trial, so the build is planned on paper first.</p>`
      }
    ],
    stack: ['Microsoft Entra ID', 'Conditional Access', 'Microsoft Authenticator', 'Passkeys / FIDO2', 'KQL', 'Log Analytics']
  },

  'lp-privileged': {
    type: 'LEARNING PATH · PLANNED',
    tags: ['Privileged Access', 'Help Desk', 'Identity Security'],
    title: 'Project 3: Privileged Access & Help Desk Hardening',
    sections: [
      {
        heading: 'Goal',
        content: `<p>Protect the accounts attackers want most, and the human process they actually target: the help desk. The aim is a reset-verification runbook that a new technician could follow.</p>`
      },
      {
        heading: 'Planned Labs',
        content: `<ul>
          <li>Separate cloud-only admin accounts and a least-privilege role review</li>
          <li>Just-in-time admin roles with Privileged Identity Management: MFA, a reason, and a time limit on every activation</li>
          <li>Access reviews of a privileged group</li>
          <li>Scoped helpdesk permissions so support staff cannot reset an admin</li>
          <li>A one-page runbook for password and MFA reset requests, tested by role-playing a suspicious call</li>
          <li>Audit-log queries for role activations and authentication method changes</li>
        </ul>`
      },
      {
        heading: 'Reading',
        content: `<ul>
          <li><a href="https://attack.mitre.org/groups/G1015/" target="_blank" rel="noopener">MITRE ATT&amp;CK: Scattered Spider</a></li>
          <li><a href="https://thehackernews.com/2025/06/scattered-spider-understanding-help.html?hl=en" target="_blank" rel="noopener">The Hacker News: Scattered Spider and help desk scams</a></li>
          <li><a href="https://www.securityweek.com/help-desk-at-risk-scattered-spider-shines-light-on-overlook-threat-vector/amp/" target="_blank" rel="noopener">SecurityWeek: Help Desk at Risk</a></li>
        </ul>`
      },
      {
        heading: 'Status',
        content: `<p>Not started. Planned to run in the same trial window as Project 2.</p>`
      }
    ],
    stack: ['Privileged Identity Management', 'Access Reviews', 'Entra Roles', 'SSPR', 'KQL', 'Runbook Writing']
  },

  'lp-vpn': {
    type: 'LEARNING PATH · PLANNED',
    tags: ['VPN', 'IPsec', 'WireGuard', 'Azure'],
    title: 'Project 4: VPNs, from WireGuard to Azure',
    sections: [
      {
        heading: 'Goal',
        content: `<p>Start with VPNs I fully control on Proxmox, connect them to Azure, then ask whether a VPN is still the right tool compared with zero-trust access.</p>`
      },
      {
        heading: 'Planned Labs',
        content: `<ul>
          <li>A WireGuard remote-access gateway with split tunnelling and Pi-hole for DNS</li>
          <li>A site-to-site IPsec tunnel between two virtual sites, with a packet capture of the encrypted traffic</li>
          <li>An Azure VPN Gateway site-to-site tunnel, built and deleted in a single short session to control cost</li>
          <li>Azure point-to-site VPN with Entra sign-in, so Conditional Access applies to VPN logins</li>
          <li>Deliberate failures: mismatched keys, overlapping subnets, wrong MTU, blocked NAT-T, dead peer</li>
          <li>A balanced write-up: "VPN or ZTNA?"</li>
        </ul>`
      },
      {
        heading: 'Reading',
        content: `<ul>
          <li><a href="https://www.networkworld.com/article/4240378/is-it-time-to-retire-vpns.html" target="_blank" rel="noopener">Network World: Is it time to retire VPNs?</a></li>
          <li><a href="https://www.zscaler.com/blogs/cybersecurity-best-practices/vpn-gatekeepers-dilemma" target="_blank" rel="noopener">Zscaler: The VPN Gatekeeper's Dilemma</a> (vendor-written, so read with that in mind)</li>
        </ul>`
      },
      {
        heading: 'Status',
        content: `<p>Not started. The local WireGuard and IPsec labs come first because they cost nothing to run.</p>`
      }
    ],
    stack: ['WireGuard', 'IPsec / IKEv2', 'Azure VPN Gateway', 'OPNsense', 'VyOS', 'Wireshark', 'Proxmox']
  },

  'lp-capstone': {
    type: 'LEARNING PATH · PLANNED',
    tags: ['Zero Trust', 'IAM', 'VPN', 'Logging'],
    title: 'Capstone: Secure Remote Access, End to End',
    sections: [
      {
        heading: 'Goal',
        content: `<p>Tie the four projects into one scenario: a remote contractor reaches a single internal app over a VPN, only after phishing-resistant sign-in, with every step visible in the logs.</p>`
      },
      {
        heading: 'How It Will Work',
        content: `<ul>
          <li>The contractor sits in a group with no admin roles</li>
          <li>Conditional Access requires phishing-resistant authentication to reach the VPN</li>
          <li>The VPN admits that group to one subnet only</li>
          <li>Sign-ins, policy results, VPN connections and role changes flow into central logging, with alerts for break-glass accounts</li>
          <li>Offboarding removes access, and an access review would catch a missed removal</li>
        </ul>`
      },
      {
        heading: 'How I Will Prove It',
        content: `<p>A written test report with a pass or fail and a screenshot for each case, including the ones that failed first, plus a short narrated demo.</p>`
      },
      {
        heading: 'Status',
        content: `<p>Starts after Projects 1 to 4.</p>`
      }
    ],
    stack: ['Entra ID', 'Conditional Access', 'Azure VPN / WireGuard', 'Log Analytics', 'Wazuh', 'Proxmox']
  }
};


// ── ARTICLE OVERLAY ───────────────────────────────────────────────────────────

let lastFocus = null;

function openArticle(id) {
  const art = articles[id];
  if (!art) return;
  lastFocus = document.activeElement;

  const tagsHtml = art.tags
    .map(t => `<span class="article-tag">${t}</span>`)
    .join('');

  const sectionsHtml = art.sections
    .map(s => `
      <div class="article-section">
        <h3>${s.heading}</h3>
        ${s.content}
      </div>
    `)
    .join('');

  const stackHtml = art.stack
    .map(s => `<span class="stack-tag">${s}</span>`)
    .join('');

  document.getElementById('articleContent').innerHTML = `
    <div class="article-tag-row">
      <span class="article-tag type">${art.type}</span>
      ${tagsHtml}
    </div>
    <div class="article-title" id="articleTitle">${art.title}</div>
    ${sectionsHtml}
    <div class="article-section">
      <h3>Tech Stack</h3>
      <div class="article-stack">${stackHtml}</div>
    </div>
  `;

  const overlay = document.getElementById('articleOverlay');
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  overlay.scrollTop = 0;
  const closeBtn = overlay.querySelector('.article-close');
  if (closeBtn) closeBtn.focus();
}

function closeArticle() {
  const overlay = document.getElementById('articleOverlay');
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}


// ── TABS ──────────────────────────────────────────────────────────────────────

function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const list = group.querySelector('.tab-list');
    const tabs = Array.from(group.querySelectorAll('.tab'));
    const panels = Array.from(group.querySelectorAll('.tab-panel'));

    tabs.forEach(tab => {
      const panel = document.getElementById(tab.dataset.tab);
      tab.id = tab.id || 'tab-' + tab.dataset.tab;
      tab.setAttribute('aria-controls', tab.dataset.tab);
      if (panel) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
      }
    });

    function select(tab, focus) {
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(p => p.classList.toggle('active', p.id === tab.dataset.tab));
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab, false));
      tab.addEventListener('keydown', e => {
        let n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });

    select(tabs.find(t => t.classList.contains('active')) || tabs[0], false);

    // fade hint at the right edge while more tabs are scrolled out of view
    function hint() {
      const more = list.scrollWidth - list.clientWidth - list.scrollLeft > 4;
      list.classList.toggle('has-more', more);
    }
    list.addEventListener('scroll', hint, { passive: true });
    window.addEventListener('resize', hint);
    hint();
  });
}


// ── SIDE OUTLINE (highlights current section) ─────────────────────────────────

function initToc() {
  const links = Array.from(document.querySelectorAll('.toc a'));
  const targets = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function update() {
    const y = window.scrollY + window.innerHeight * 0.3;
    let current = targets[0];
    targets.forEach(t => { if (t.offsetTop <= y) current = t; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}


// ── EVENT LISTENERS ───────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initToc();

  // Close overlay when clicking the backdrop
  document.getElementById('articleOverlay').addEventListener('click', function (e) {
    if (e.target === this) closeArticle();
  });

  // Close overlay with Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeArticle();
  });
});
