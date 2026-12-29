# Send the site's emails for free

Render's free plan blocks normal email sending, so `GMAIL_APP_PASS` does not work there. Use this instead. It sends from your own Gmail and takes about 5 minutes.

## 1. Make the script

1. Sign in to the Gmail account that should send the emails.
2. Open https://script.google.com and choose **New project**.
3. Delete everything in the editor. Paste all of `tools/gmail-relay.gs`. Save.
4. At the top, choose the function **setup** and press **Run**.
5. Google asks for permission to send email as you. It also warns that the app is not verified, because you wrote it yourself. Choose **Advanced**, then **Go to (project name)**, then **Allow**.
6. The log at the bottom shows a long secret. Keep the page open.

## 2. Put it online

1. Choose **Deploy**, then **New deployment**, then the type **Web app**.
2. **Execute as:** Me. **Who has access:** Anyone. The secret keeps strangers out.
3. Press **Deploy** and copy the web app address. It ends in `/exec`.

## 3. Tell Render

In your Render service, open **Environment**:

| Key | Value |
|---|---|
| `GMAIL_RELAY_URL` | the address ending in `/exec` |
| `GMAIL_RELAY_SECRET` | the long secret from the log |

Delete `GMAIL_USER` and `GMAIL_APP_PASS`. Save, and wait for the site to restart.

## 4. Check it

Sign up with a second address. The code should arrive within a minute.

If it does not, open **Logs** in Render and look for `[mailer]`:

| Log says | Fix |
|---|---|
| `relay failed: secret` | The secret in Render is different. Run `setup` again and copy the new one |
| `relay failed: not JSON` | Access is not set to **Anyone**, or the address does not end in `/exec` |
| `relay failed: quota` | About 100 emails were sent today. Wait a day |
| `smtp failed: ETIMEDOUT` | Render is blocking the old method. Delete `GMAIL_USER` and `GMAIL_APP_PASS` |

Never share the secret or put it on GitHub. If it leaks, run `setup` again and update Render.

When you have your own domain, use Resend with that domain. It allows more emails and looks more professional.
