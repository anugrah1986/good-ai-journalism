# Panduan Deployment VPS Node.js & GitHub Actions CI/CD

Dokumen ini menjelaskan langkah-langkah menyiapkan **VPS Node.js (Ubuntu/Debian)** dari awal hingga terhubung otomatis dengan **GitHub Actions CI/CD** ([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)).

---

## 1. Persiapan Awal di Server VPS (Satu Kali Saja)

Login ke VPS Anda via SSH, lalu jalankan langkah berikut:

### 1.1. Instal Node.js 22, PM2, Nginx, dan MySQL

```bash
# Update paket sistem
sudo apt update && sudo apt upgrade -y

# Instal Node.js 22 LTS & PM2
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs git nginx mysql-server certbot python3-certbot-nginx
sudo npm install -g pm2
```

### 1.2. Buat Database & User MySQL Khusus Aplikasi

```bash
sudo mysql -e "
CREATE DATABASE IF NOT EXISTS good_ai_journalism CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'goodai_user'@'127.0.0.1' IDENTIFIED BY 'GantiPasswordKuatDisini123!';
GRANT ALL PRIVILEGES ON good_ai_journalism.* TO 'goodai_user'@'127.0.0.1';
FLUSH PRIVILEGES;
"
```

### 1.3. Clone Repository & Buat File `.env`

```bash
sudo mkdir -p /var/www/good-ai-journalism
sudo chown -R $USER:$USER /var/www/good-ai-journalism

git clone <URL_GITHUB_REPO_ANDA> /var/www/good-ai-journalism
cd /var/www/good-ai-journalism

cp .env.example .env
nano .env
```

Isi file `.env` di VPS:

```env
DATABASE_URL="mysql://goodai_user:GantiPasswordKuatDisini123!@127.0.0.1:3306/good_ai_journalism"
SITE_URL="https://example.com"
PORT="3005"

# Opsional: dipakai `npm run db:seed` untuk membuat akun admin CMS awal
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="GantiPasswordAdminKuatDisini!"
```

Batasi izin akses file `.env`:

```bash
chmod 600 .env
```

### 1.4. Jalankan Deploy Pertama Kali

```bash
chmod +x ./scripts/deploy-vps.sh ./scripts/backup-mysql.sh
./scripts/deploy-vps.sh

# Aktifkan PM2 agar otomatis menyala saat VPS reboot
pm2 startup
pm2 save
```

---

## 2. Konfigurasi Nginx (Reverse Proxy & HTTPS)

Salin template konfigurasi Nginx, ganti `example.com` dengan domain Anda, lalu aktifkan konfigurasi:

```bash
sudo cp /var/www/good-ai-journalism/deploy/nginx.conf /etc/nginx/sites-available/good-ai-journalism.conf
sudo nano /etc/nginx/sites-available/good-ai-journalism.conf
sudo ln -sf /etc/nginx/sites-available/good-ai-journalism.conf /etc/nginx/sites-enabled/good-ai-journalism.conf
sudo nginx -t && sudo systemctl reload nginx
```

Aktifkan HTTPS menggunakan Certbot (Let's Encrypt) atau TLS termination dengan enkripsi end-to-end:

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

---

## 3. Konfigurasi GitHub Actions Secrets (Auto-Deploy)

Setiap kali Anda melakukan `git push origin main`, workflow [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) akan otomatis:

1. Menjalankan **Lint & Build Verification** di GitHub runner.
2. Masuk ke VPS via SSH dan menjalankan [`scripts/deploy-vps.sh`](../scripts/deploy-vps.sh).

Buka repositori GitHub Anda → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**, lalu tambahkan:

| Nama Secret   | Contoh Nilai                             | Keterangan                                                                                              |
| :------------ | :--------------------------------------- | :------------------------------------------------------------------------------------------------------ |
| `VPS_HOST`    | `203.0.113.10`                           | IP publik atau hostname VPS Anda                                                                        |
| `VPS_USER`    | `ubuntu` / `root`                        | Username SSH VPS                                                                                        |
| `VPS_SSH_KEY` | `-----BEGIN OPENSSH PRIVATE KEY-----...` | Isi private key SSH (`~/.ssh/id_ed25519`) yang public key-nya sudah ada di `~/.ssh/authorized_keys` VPS |
| `VPS_PORT`    | `22`                                     | _(Opsional)_ Port SSH VPS, default `22`                                                                 |
| `VPS_APP_DIR` | `/var/www/good-ai-journalism`            | _(Opsional)_ Lokasi direktori project di VPS                                                            |

---

## 4. Mengaktifkan Auto-Backup MySQL Harian

Untuk mencadangkan database MySQL secara otomatis setiap pukul 02:00 pagi (disimpan terkompresi `.sql.gz` di `/var/www/good-ai-journalism/backups/mysql/` dengan retensi 14 hari):

```bash
crontab -e
```

Pastikan kredensial backup (`DB_NAME`, `DB_USER`, `DB_PASS`) disimpan di `/var/www/good-ai-journalism/.env` (dengan izin `chmod 600 .env`) atau di `~/.my.cnf` (`chmod 600 ~/.my.cnf`) — **jangan** menuliskan password database langsung di baris crontab.

Tambahkan baris berikut di paling bawah:

```cron
0 2 * * * /var/www/good-ai-journalism/scripts/backup-mysql.sh >> /var/www/good-ai-journalism/logs/backup.log 2>&1
```
