<template>
  <section id="contact" class="section contact theme-laterite">
    <div class="page contact__grid">
      <div class="contact__intro">
        <p class="node-label">
          <span class="node-label__node" aria-hidden="true" />
          <span class="node-label__wire" aria-hidden="true" />
          <span class="node-label__num">05</span>
          <span class="node-label__text">Contact</span>
        </p>
        <h2 class="section-title" data-split>Un projet, une mission ou un poste à pourvoir ?</h2>
        <p class="section-lead" data-reveal>
          Écrivez-moi en quelques lignes ce que vous cherchez. Je réponds sous 24 h, en semaine.
        </p>

        <ul class="channels">
          <li>
            <span class="channels__label mono">Email</span>
            <a :href="`mailto:${profile.email}`" class="text-link">{{ profile.email }}</a>
          </li>
          <li v-for="s in socialLinks" :key="s.href">
            <span class="channels__label mono">{{ s.label }}</span>
            <a :href="s.href" target="_blank" rel="noopener" class="text-link">
              {{ s.handle }} <ArrowUpRight :size="14" :stroke-width="1.5" aria-hidden="true" />
            </a>
          </li>
          <li>
            <span class="channels__label mono">CV</span>
            <a v-if="profile.cvUrl" :href="profile.cvUrl" class="text-link" download>
              Télécharger le PDF <Download :size="14" :stroke-width="1.5" aria-hidden="true" />
            </a>
            <span v-else class="todo">[À COMPLÉTER] lien du CV en PDF</span>
          </li>
          <li>
            <span class="channels__label mono">Lieu</span>
            <span>{{ profile.city }} · {{ profile.timezone }}</span>
          </li>
        </ul>
      </div>

      <form class="form" novalidate @submit.prevent="submitForm">
        <div class="form__row">
          <div class="field">
            <label for="f-name">Nom</label>
            <input id="f-name" v-model="form.name" type="text" name="name" required autocomplete="name" />
          </div>
          <div class="field">
            <label for="f-email">Email</label>
            <input id="f-email" v-model="form.email" type="email" name="email" required autocomplete="email" />
          </div>
        </div>
        <fieldset class="field field--choices">
          <legend>Vous me contactez pour</legend>
          <div class="choices">
            <label v-for="c in reasons" :key="c" class="choice">
              <input v-model="form.reason" type="radio" name="reason" :value="c" />
              <span>{{ c }}</span>
            </label>
          </div>
        </fieldset>
        <div class="field">
          <label for="f-message">Message</label>
          <textarea id="f-message" v-model="form.message" name="message" rows="5" required />
        </div>

        <div class="form__foot">
          <button type="submit" class="btn btn--primary" :disabled="sending">
            {{ sending ? 'Envoi…' : 'Envoyer le message' }}
            <Send v-if="!sending" :size="16" :stroke-width="1.5" aria-hidden="true" />
          </button>
          <p class="form__feedback" :class="`is-${status}`" role="status" aria-live="polite">{{ feedback }}</p>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight, Download, Send } from 'lucide-vue-next'
import { profile, socialLinks } from '~/data/portfolio'

const FORMSPREE_URL = 'https://formspree.io/f/xovwkdkk'
const reasons = ['Un projet freelance', 'Un poste en CDI', 'Autre chose']

const form = reactive({ name: '', email: '', reason: reasons[0], message: '' })
const sending = ref(false)
const feedback = ref('')
const status = ref<'idle' | 'ok' | 'err'>('idle')

async function submitForm(e: Event) {
  const el = e.target as HTMLFormElement
  if (!el.checkValidity()) {
    status.value = 'err'
    feedback.value = 'Merci de remplir votre nom, un email valide et votre message.'
    el.querySelector<HTMLElement>(':invalid')?.focus()
    return
  }

  sending.value = true
  feedback.value = ''
  status.value = 'idle'

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        _subject: `[Portfolio] ${form.reason} · ${form.name}`,
        'Nom Complet': form.name,
        'Adresse Email': form.email,
        Sujet: form.reason,
        Message: form.message,
        Source: 'Portfolio - Section Contact',
      }),
    })
    if (res.ok) {
      Object.assign(form, { name: '', email: '', reason: reasons[0], message: '' })
      status.value = 'ok'
      feedback.value = 'Message envoyé. Je vous réponds sous 24 h.'
    } else {
      const data = await res.json().catch(() => null)
      status.value = 'err'
      feedback.value = data?.error || `L'envoi a échoué. Écrivez-moi directement à ${profile.email}`
    }
  } catch {
    status.value = 'err'
    feedback.value = `L'envoi a échoué. Écrivez-moi directement à ${profile.email}`
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 80px;
  align-items: start;
}

.contact__intro .section-title {
  margin-bottom: 16px;
}

.channels {
  list-style: none;
  margin: 40px 0 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.channels li {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: 16px;
  align-items: baseline;
  padding: 14px 0;
  border-bottom: 1px solid var(--line);
  font-size: 15px;
  overflow-wrap: anywhere;
}

.channels__label {
  font-size: 12px;
  color: var(--ink-3);
}

.form {
  display: grid;
  gap: 20px;
  padding: 32px;
  border-radius: var(--r-lg);
  border: 1px solid var(--line);
  background: var(--card);
}

.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.field {
  display: grid;
  gap: 8px;
  min-width: 0;
}

.field label,
.field legend {
  font-size: 14px;
  font-weight: 500;
}

.field input,
.field textarea {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  font-size: 16px;
  transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
}

.field textarea {
  resize: vertical;
  min-height: 132px;
}

.field input:hover,
.field textarea:hover {
  border-color: var(--ink-3);
}

.field input:focus-visible,
.field textarea:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 0;
  border-color: var(--accent);
  background: var(--card);
}

.field--choices {
  border: 0;
  margin: 0;
  padding: 0;
}

.field--choices legend {
  margin-bottom: 8px;
  padding: 0;
}

.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.choice {
  position: relative;
}

.choice input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.choice span {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 14px;
  border-radius: var(--r-md);
  border: 1px solid var(--line-strong);
  background: var(--paper);
  font-size: 14px;
  cursor: pointer;
  transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), color var(--t-fast) var(--ease);
}

.choice span:hover {
  background: var(--raised);
}

.choice input:checked + span {
  background: var(--ink);
  border-color: var(--ink);
  color: var(--paper);
}

.choice input:focus-visible + span {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.form__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 4px;
}

.form__foot .btn[disabled] {
  opacity: 0.6;
  cursor: progress;
}

.form__feedback {
  font-size: 14px;
  line-height: 20px;
}

.form__feedback.is-ok {
  color: var(--ink);
}

.form__feedback.is-err {
  color: var(--ink);
  font-weight: 500;
}

@media (max-width: 960px) {
  .contact__grid {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}

@media (max-width: 560px) {
  .form {
    padding: 20px;
  }

  .form__row {
    grid-template-columns: 1fr;
  }

  .form__foot .btn {
    width: 100%;
  }

  .channels li {
    grid-template-columns: 72px 1fr;
  }
}
</style>
