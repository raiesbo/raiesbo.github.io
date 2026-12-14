beforeEach(() => {
    cy.visit('http://127.0.0.1:3001/')
})

describe('picture side', () => {
    it('has the hero background image', () => {
        cy.get('#main-picture')
            .invoke('css', 'background-image')
            .should('include', 'hero')
    })
    it('has a single h1 with the name', () => {
        cy.get('h1').should('have.length', 1).and('have.text', 'Raimon Espasa Bou')
    })
    it('offers the CV as a PDF download', () => {
        cy.get('#contact-links a[download]')
            .should('have.attr', 'href', './raimon-espasa-bou-cv.pdf')
            .and('have.attr', 'aria-label', 'Download CV (PDF)')
    })
    it('has a job title', () => {
        cy.get('#title').invoke('text').should('not.be.empty')
    })
    it('has labelled contact links with icons', () => {
        cy.get('#contact-links a').should('have.length.at.least', 3).each(($a) => {
            expect($a.attr('aria-label')).to.not.be.empty
            expect($a.find('svg.icon')).to.have.length(1)
        })
    })
})

describe('information side', () => {
    it('renders every section with content', () => {
        ['#profile', '#skills', '#experience', '#projects', '#education', '#certs', '#languages']
            .forEach((id) => cy.get(id).children().should('have.length.at.least', 1))
    })
    it('only renders project links that exist', () => {
        cy.get('.project-links a').each(($a) => {
            expect($a.attr('href')).to.match(/^https:\/\//)
        })
    })
    it('has a button and access the portfolio with it', () => {
        cy.get('a.btn[href="https://raiesbo.dev/"]').should('exist')
    })
    it('only scrolls the right column on desktop, not the whole page', () => {
        cy.viewport(1440, 900)
        cy.document().then((doc) => {
            expect(doc.scrollingElement.scrollHeight).to.be.at.most(doc.defaultView.innerHeight)
        })
    })
    it('hides print-only text on screen', () => {
        cy.get('.print-only').first().should('not.be.visible')
    })
})

describe('prerendered HTML', () => {
    // cy.request reads the raw HTML without running any JavaScript, like a crawler or link preview.
    it('serves the whole CV in the HTML itself', () => {
        cy.request('http://127.0.0.1:3001/').its('body').then((html) => {
            expect(html).to.include('Raimon Espasa Bou</h1>')
            expect(html).to.include('class="job"')
            expect(html).to.include('class="project"')
            expect(html).to.include('class="edu"')
            expect(html).to.not.include('<!--cv:')
        })
    })
})
