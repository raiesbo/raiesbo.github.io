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
})
