# Monthly Operating Costs

**Project:** Praxis Casion Website  
**Analysis Date:** March 4, 2026  

---

## 💰 Total Monthly Cost Estimate

| Scenario | Monthly Cost | Annual Cost |
|----------|--------------|-------------|
| **Minimal (Hobby/Dev)** | $12 - $28 | $144 - $336 |
| **Standard (Production)** | $75 - $165 | $900 - $1,980 |
| **Enterprise (High Traffic)** | $280 - $600 | $3,360 - $7,200 |

---

## 📊 Cost Breakdown by Service

### 1. Hosting (Vercel)

| Plan | Monthly Cost | Includes |
|------|--------------|----------|
| **Hobby** | $0 | 100GB bandwidth, 600 build minutes |
| **Pro** | $20 | 1TB bandwidth, 1,000 build minutes |
| **Enterprise** | Custom | SLA, SSO, custom limits |

**Smaller codebase = lower build minutes**

---

### 2. CMS Hosting (Strapi)

| Option | Monthly Cost | Notes |
|--------|--------------|-------|
| **Self-Hosted (GCP)** | $8 - $40 | Lower traffic = lower cost |
| **Strapi Cloud Starter** | $9 | 50K API calls |
| **Strapi Cloud Growth** | $29 | 250K API calls |

**Recommendation:** Self-hosted (~$20/month).

---

### 3. Automation (n8n)

| Option | Monthly Cost |
|--------|--------------|
| **Self-Hosted** | $5 - $15 |
| **n8n Cloud Starter** | $20 |
| **n8n Cloud Pro** | $50 |

**Recommendation:** Self-hosted (~$8/month).

---

### 4. Database

| Option | Monthly Cost |
|--------|--------------|
| **Upstash Redis Free** | $0 |
| **Cloud SQL PostgreSQL** | $7 - $20 |

---

### 5. Email (Resend)

| Volume | Monthly Cost |
|--------|--------------|
| **Free (3,000 emails)** | $0 |
| **10,000 emails** | ~$8 |

---

### 6. Monitoring

| Service | Monthly Cost |
|---------|--------------|
| **Vercel Analytics** | $0 (with Pro) |
| **Sentry Developer** | $0 |
| **Sentry Team** | $26 |

---

### 7. Domain

| Item | Monthly Cost |
|------|--------------|
| **.com Domain** | ~$1 |
| **SSL (Let's Encrypt)** | $0 |

---

## 📈 Cost by Scenario

### Scenario A: Development/Hobby

| Service | Monthly Cost |
|---------|--------------|
| Vercel Hobby | $0 |
| Strapi Self-Hosted | $8 |
| n8n Self-Hosted | $5 |
| Upstash Redis Free | $0 |
| Resend Email | $0 |
| Domain | $1 |
| **Total** | **~$14/month** |

---

### Scenario B: Production (Recommended)

| Service | Monthly Cost |
|---------|--------------|
| Vercel Pro | $20 |
| Strapi Cloud Growth | $29 |
| n8n Self-Hosted | $8 |
| Cloud SQL PostgreSQL | $12 |
| Upstash Redis | $8 |
| Resend Email | $3 |
| Sentry Team | $26 |
| Domain | $1 |
| **Total** | **~$107/month** |

---

### Scenario C: High Traffic

| Service | Monthly Cost |
|---------|--------------|
| Vercel Enterprise | $100+ |
| Strapi Cloud Pro | $99 |
| n8n Cloud Pro | $50 |
| Cloud SQL (larger) | $40 |
| Upstash Redis | $25 |
| Resend Email | $15 |
| Sentry Business | $80 |
| Domain + SSL | $8 |
| **Total** | **~$417/month** |

---

## 🔧 Annual Maintenance

| Service | Annual Cost | Monthly Equivalent |
|---------|-------------|-------------------|
| **Security Updates** | $1,500 - $3,000 | $125 - $250 |
| **Dependency Updates** | $800 - $1,500 | $65 - $125 |
| **Feature Additions** | $2,000 - $4,000 | $165 - $330 |
| **Bug Fixes** | $1,000 - $2,000 | $85 - $165 |
| **Total** | **$5,300 - $10,500** | **~$440 - $870/month** |

---

## 💡 Optimization Strategies

1. **Start with Free Tiers**
   - Vercel Hobby: $0
   - Upstash Redis: $0
   - Resend: $0
   - Sentry Developer: $0

2. **Self-Host Where Possible**
   - Save on Strapi Cloud fees
   - Save on n8n Cloud fees

3. **Monitor Usage**
   - Set billing alerts
   - Review monthly
   - Optimize based on data

---

## 📋 Recommended Stack

| Service | Monthly Cost |
|---------|--------------|
| Vercel Pro | $20 |
| Strapi Self-Hosted | $18 |
| n8n Self-Hosted | $8 |
| Cloud SQL | $12 |
| Upstash Redis | $8 |
| Resend | $3 |
| Sentry Team | $26 |
| Domain | $1 |
| **Total** | **~$96/month** |

---

## 🎯 ROI Calculation

| Metric | Value |
|--------|-------|
| Monthly Operating Cost | $96 |
| **Average Consulting Project** | $15,000 |
| **Projects Needed/Year** | 0.08 (1 per 12.5 years) |
| **Projects Needed/Month** | 0.0064 |

**Conclusion:** Extremely low cost relative to potential revenue.

---

*Last Updated: March 4, 2026*
