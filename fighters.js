// UFC Career Companion - Fighter Database
 document.addEventListener('DOMContentLoaded', async () => {
    const input = document.getElementById('opponent');
    const button = document.querySelector('.primary');
    if (!input || !button) return;
    const suggestions = document.createElement('div');
    suggestions.className = 'fighter-suggestions';
    suggestions.hidden = true;
    input.after(suggestions);
    const profile = document.createElement('section');
    profile.className = 'fighter-profile';
    profile.hidden = true;
    suggestions.after(profile);
    const status = document.createElement('small');
    profile.after(status);
    status.textContent = 'Indlæser database...';
    let fighters;
    try {
        const response = await fetch('./fighters.json');
        if (!response.ok) throw new Error('Databasefejl');
        const data = await response.json();
        if (!Array.isArray(data.fighters)) throw new Error('Ugyldig database');
        fighters = data.fighters;
        status.textContent = fighters.length + ' fighters i databasen';
    } catch (error) {
        status.textContent = 'Kunne ikke indlæse databasen.';
        console.error(error);
        return;
    }
    const normalize = text => String(text || '').normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    function add(parent, tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        parent.appendChild(el);
        return el;
    }
    function find(name) {
        const q = normalize(name);
        if (!q) return null;
        const exact = fighters.find(f => normalize(f.name) === q);
        const nick = fighters.filter(f => normalize(f.nickname) === q);
        return exact || (nick.length === 1 ? nick[0] : null);
    }
    function showProfile(fighter) {
        profile.replaceChildren();
        profile.hidden = !fighter;
        if (!fighter) return;
        add(profile, 'small', 'FIGHTER FUNDET');
        add(profile, 'h2', fighter.name);
        if (fighter.nickname) add(profile, 'p', fighter.nickname);
        add(profile, 'p', fighter.division);
        add(profile, 'h3', 'Fighting Style');
        add(profile, 'p', fighter.style);
        function list(title, items) {
            add(profile, 'h3', title);
            const ul = add(profile, 'ul', '');
            (Array.isArray(items) && items.length ? items : ['Ingen verificerede oplysninger endnu.'])
                .forEach(item => add(ul, 'li', item));
        }
        list('Styrker', fighter.strengths);
        list('Signature Moves', fighter.signatureMoves);
        add(profile, 'h3', 'Kampstrategi');
        add(profile, 'p', fighter.strategy);
        list('Invite a Fighter', fighter.inviteMoves);
        add(profile, 'small', 'Foreløbig profil. Ikke verificeret mod UFC 5.');
    }
    function search() {
        const q = normalize(input.value);
        suggestions.replaceChildren();
        suggestions.hidden = true;
        const exact = find(input.value);
        showProfile(exact);
        if (!q || exact) return;
        const matches = fighters.filter(f => normalize(f.name).includes(q) || normalize(f.nickname).includes(q)).slice(0, 8);
        suggestions.hidden = false;
        if (!matches.length) {
            add(suggestions, 'p', 'Ingen fighter fundet. Du kan stadig bruge Game Plan.');
            return;
        }
        matches.forEach(fighter => {
            const item = add(suggestions, 'button', '');
            item.type = 'button';
            item.className = 'fighter-option';
            add(item, 'strong', fighter.name);
            add(item, 'span', fighter.division);
            item.addEventListener('click', () => {
                input.value = fighter.name;
                suggestions.hidden = true;
                showProfile(fighter);
            });
        });
    }
    function appendAdvice() {
        const fighter = find(input.value);
        const result = document.getElementById('analysisResult');
        document.getElementById('fighterDatabaseAdvice')?.remove();
        if (!fighter || !result || result.hidden) return;
        showProfile(fighter);
        const advice = add(result, 'div', '');
        advice.id = 'fighterDatabaseAdvice';
        advice.className = 'fighter-database-advice';
        add(advice, 'h3', 'Fighter Database Strategy');
        add(advice, 'p', fighter.strategy);
        add(advice, 'small', 'Generel profilbaseret strategi.');
    }
    input.addEventListener('input', search);
    input.addEventListener('focus', search);
    document.addEventListener('click', event => {
        if (event.target !== input && !suggestions.contains(event.target)) suggestions.hidden = true;
    });
    button.addEventListener('click', () => {
        suggestions.hidden = true;
        appendAdvice();
    });
    showProfile(find(input.value));
    appendAdvice();
});
