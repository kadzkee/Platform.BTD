(() => {
  const intro = document.getElementById('intro');
  const navbar = document.getElementById('navbar');
  const main = document.getElementById('main');
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  // 🌙 Theme
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem('btd_theme');
  document.body.classList.add(savedTheme || (prefersDark ? 'dark' : 'light'));

  const updateThemeUI = () => {
    const dark = document.body.classList.contains('dark');
    themeLabel.textContent = dark ? 'Dark' : 'Light';
    themeToggle.textContent = dark ? '☀️' : '🌙';
  };
  updateThemeUI();

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    document.body.classList.toggle('light');
    localStorage.setItem('btd_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    updateThemeUI();
  });

  // 🕐 Intro
  setTimeout(() => {
    intro.classList.add('fade-out');
    setTimeout(() => {
      intro.style.display = 'none';
      navbar.classList.remove('hidden');
      main.classList.remove('hidden');
      main.classList.add('visible');
    }, 800);
  }, 2000);

  // 📂 Données des matières
  const data = {
    chimie: {
      Cours: ["Chap_1_Atoms_Ions_and_Isotopes_1.pdf","Chap_2_Atom_Stability_and_Energy.pdf","Chap_3_Radioactivity_and_Nuclear_Chemistry.pdf"],
      TD: ["TD_1_1.pdf","TD_2_1.pdf","TD_3.pdf"],
      TP: ["TP_00_Laboratory_Equipment.pdf","TP_01.pdf","TP_02.pdf","TP_03.pdf"],
      Glossary: ["Glossary_1_1.pdf","Glossary_2.pdf","Glossary_3.pdf"]
    },
    "Biologie Cellulaire": {
      Cours: ["Cells and the Cell Theory.pdf","Introduction to Biology cellular lesson.pdf","Presentation 1 Introduction-to-Cell-Biology 2024 2025.pdf","Présentation 1st lesson bio cells.pdf"],
      TD: ["4_6039350688264231846.pdf","4_6039350688264232144.pdf","Fiche TD 1 BIOL Cell.pdf","presentation of TD 1 BIOL CELL.pdf"],
      TP: [],
    },
    geologie: {
      Cours: ["4_5857470449755100325.pdf"],
      TD: [],
    },
    tech: {
      Cours: ["cours1.docx","cours2.pdf"],
      TD: ["td1.pdf","td2.pdf"],
    }
  };

  // 🧭 Interaction principale
  document.querySelectorAll('.subject').forEach(subject => {
    subject.addEventListener('click', () => {
      if (subject.classList.contains('open')) return;

      const name = subject.dataset.subject;
      const matiere = data[name];
      const content = subject.querySelector('.subject-content');

      document.querySelectorAll('.subject').forEach(s => { if (s !== subject) s.style.display = 'none'; });

      content.innerHTML = '';
      subject.classList.add('open');

      const backBtn = document.createElement('button');
      backBtn.textContent = '← Retour aux matières';
      backBtn.className = 'back-btn';
      content.appendChild(backBtn);

      const tabs = document.createElement('div');
      tabs.className = 'subject-tabs';
      content.appendChild(tabs);

      const filesContainer = document.createElement('div');
      content.appendChild(filesContainer);

      const types = ['Cours','TD','TP','Glossary'];

      const showFiles = (type) => {
        filesContainer.innerHTML = '';
        if (!matiere[type] || matiere[type].length === 0) {
          filesContainer.innerHTML = '<p style="opacity:0.6;">Aucun fichier disponible.</p>';
          return;
        }

        const grid = document.createElement('div');
        grid.className = 'files-grid';

        matiere[type].forEach(f => {
          const div = document.createElement('div');
          div.className = 'file-item';
          // تعديل المسار بدون encodeURIComponent
          const fileURL = `uploads/${name}/${f}`;
          div.innerHTML = `<a href="#" data-file="${fileURL}">${f}</a>`;
          grid.appendChild(div);

          div.querySelector('a').addEventListener('click', e => {
            e.preventDefault();
            const ext = f.split('.').pop().toLowerCase();
            if(ext === "pdf") {
              const modal = document.getElementById('pdf-modal');
              const frame = document.getElementById('pdf-frame');
              frame.src = fileURL;
              modal.classList.add('active');
            } else {
              window.open(fileURL,'_blank'); // DOCX أو غير PDF
            }
          });
        });

        filesContainer.appendChild(grid);
      };

      types.forEach((type,i) => {
        const btn = document.createElement('button');
        btn.className = 'tab-btn'+(i===0?' active':'');
        btn.textContent = type;
        tabs.appendChild(btn);
        btn.addEventListener('click',()=>{
          tabs.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
          btn.classList.add('active');
          showFiles(type);
        });
      });

      showFiles(types[0]);
    });
  });

  // 🔙 Retour aux matières
  document.addEventListener('click', e=>{
    if(e.target.classList.contains('back-btn')){
      const pdfModal = document.getElementById('pdf-modal');
      pdfModal.classList.remove('active');
      document.getElementById('pdf-frame').src="";

      const subjects = document.querySelectorAll('.subject');
      subjects.forEach(s=>{
        s.style.display='block';
        s.style.opacity='1';
        s.style.transform='translateY(0)';
      });

      const openSubject = document.querySelector('.subject.open');
      if(openSubject){
        openSubject.classList.remove('open');
        openSubject.querySelector('.subject-content').innerHTML='';
      }
    }
  });

  // 🧾 Modal PDF
  const pdfModal = document.getElementById('pdf-modal');
  const closePdf = document.getElementById('close-pdf');
  closePdf.addEventListener('click',()=>{
    pdfModal.classList.remove('active');
    document.getElementById('pdf-frame').src="";
  });
  pdfModal.addEventListener('click', e=>{
    if(e.target===pdfModal){
      pdfModal.classList.remove('active');
      document.getElementById('pdf-frame').src="";
    }
  });

})();
