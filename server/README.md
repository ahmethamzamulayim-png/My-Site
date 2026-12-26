# Running the site on AWS

GitHub Pages stays live until step 6, and going back takes one DNS change.

| File | Where it runs | What it does |
|---|---|---|
| `setup.sh` | server, once | Updates, automatic security patches, swap, Caddy web server |
| `Caddyfile` | server | Web server config; answers URLs the way GitHub Pages does |
| `set-address.sh` | server | Switches between plain IP, test subdomain and the real domain |
| `deploy.sh` | PC | Publishes the last commit, or rolls back |
| `check.sh` | PC | Checks every page and the known traps on a server |

Run the PC commands in **Git Bash** (in VS Code: Terminal → arrow next to `+` → Git Bash). In PowerShell, `bash` can open the wrong program.

## 1. AWS account

The Free plan gives $100 credit, plus $20 for each of up to five small tasks. It ends after **6 months or when the credit runs out**. The account then closes, and its data is deleted 90 days later unless you upgrade. The clock starts at sign-up.

1. Sign up at <https://aws.amazon.com/free/> and choose the **Free** plan, not Paid.
2. Turn on two-step login (MFA) for the root user: account name (top right) → Security credentials.
3. Create a cost budget in AWS Budgets with an email alert. This is also one of the $20 tasks.
4. Put a reminder in your calendar for 5 months from today: upgrade, or move elsewhere.
5. Don't join AWS Organizations. That switches the account to Paid automatically.

## 2. Create the server

In [Lightsail](https://lightsail.aws.amazon.com/):

1. Create instance → region **Frankfurt** → Linux → **OS Only** → **Ubuntu 24.04**.
2. Choose the **$7** plan (1 GB memory). Six months costs about $42 of credit.
3. Networking → create a **static IP** and attach it. It is free while attached and charged when it isn't.
4. Networking → IPv4 firewall → add rule → **HTTPS**. Only SSH and HTTP are open at first.

If Lightsail isn't offered on the Free plan, use EC2 instead: Ubuntu 24.04, type `t3.micro`, an Elastic IP, and a security group that allows SSH, HTTP and HTTPS. Everything below is the same.

A **stopped** Lightsail server still costs money. Only deleting it stops the charge.

## 3. Connect from your PC

1. In Git Bash, make a key if you don't have one, and print the public half:

   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/portfolio
   cat ~/.ssh/portfolio.pub
   ```

   `portfolio` is the private key. Never share or commit it. `portfolio.pub` is safe to paste.

2. In Lightsail, press **Connect using SSH** (a terminal in the browser) and add the printed line:

   ```bash
   echo 'PASTE THE .pub LINE HERE' >> ~/.ssh/authorized_keys
   ```

3. On your PC, add this to `~/.ssh/config`:

   ```
   Host portfolio
       HostName YOUR.STATIC.IP
       User ubuntu
       IdentityFile ~/.ssh/portfolio
   ```

4. `ssh portfolio` should now log you in. The scripts use this name too.

## 4. Set up and publish

From the project folder:

```bash
scp -r server portfolio:
ssh -t portfolio "sudo bash server/setup.sh"
bash server/deploy.sh
bash server/check.sh http://YOUR.STATIC.IP
```

If setup says a restart is needed: `ssh portfolio sudo reboot`, then wait a minute.

`deploy.sh` publishes the last **commit**, not unsaved or uncommitted work.

## 5. Try it with HTTPS on a test address

At name.com, add an **A** record: host `aws`, answer = the static IP. When `nslookup aws.ahmethmzamlym.engineer` shows that IP:

```bash
ssh portfolio sudo set-address test aws.ahmethmzamlym.engineer
bash server/check.sh https://aws.ahmethmzamlym.engineer
```

The certificate is issued and renewed automatically. Search engines are told to ignore the test address. Use it for a week or two, and practise a rollback and a restart.

## 6. Move the real domain

1. A day before, lower the TTL of the root and `www` records at name.com to 300 seconds, or the lowest it allows.
2. Delete the four root **A** records (185.199.108–111.153) and add one with the static IP.
3. Change `www` from a CNAME to an **A** record with the same IP.
4. When `nslookup ahmethmzamlym.engineer 1.1.1.1` shows only the new IP, run this straight away. Until you do, visitors who reach the server can't open the site:

   ```bash
   ssh portfolio sudo set-address live ahmethmzamlym.engineer
   bash server/check.sh https://ahmethmzamlym.engineer
   ```

**To go back:** restore the four A records and point the `www` CNAME at `ahmethamzamulayim-png.github.io`. Leave GitHub Pages and the `CNAME` file alone so this keeps working.

## Everyday commands

| I want to | Command |
|---|---|
| Publish | `bash server/deploy.sh` |
| Undo the last publish | `bash server/deploy.sh --rollback` |
| See if the web server is healthy | `ssh portfolio systemctl status caddy` |
| Read its errors | `ssh portfolio sudo journalctl -u caddy -n 50` |
| Watch visits live | `ssh -t portfolio sudo tail -f /var/log/caddy/access.log` |
| Check memory and disk | `ssh portfolio "free -h; df -h /"` |
| Apply a changed `Caddyfile` | `scp -r server portfolio:`, then `ssh -t portfolio "sudo bash server/setup.sh"` |

The access log contains visitors' IP addresses, which are personal data. It starts a new file every day and deletes files older than 14 days.
