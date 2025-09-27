/// <reference types="cypress" />

describe('Quote Explorer App', () => {

  beforeEach(() => {
    // Visit your app (adjust port if needed)
    cy.visit('http://127.0.0.1:5500/index.html');
  });

  it('App loads successfully and shows a quote', () => {
    cy.get('#quote').should('not.be.empty');
    cy.get('#author').should('exist');
  });

  it('New Quote button fetches a different quote', () => {
    cy.get('#quote').invoke('text').then((firstQuote) => {
      cy.get('#new-quote').click();
      cy.wait(1000); // wait for API
      cy.get('#quote').invoke('text').should((newQuote) => {
        expect(newQuote).not.to.eq(firstQuote);
      });
    });
  });

  it('Error handling shows a message on failed API call', () => {
    // Intercept API request and force it to fail
    cy.intercept('GET', 'http://api.quotable.io/random', { forceNetworkError: true }).as('failedRequest');

    cy.get('#new-quote').click();
    cy.wait('@failedRequest');
    cy.get('#error').should('contain', 'Failed to fetch');
  });

  it('Copy Quote button copies text to clipboard', () => {
    cy.get('#quote').then(($quote) => {
      const text = $quote.text();

      // Stub clipboard API
      cy.window().then((win) => {
        cy.stub(win.navigator.clipboard, 'writeText').resolves();
      });

      cy.get('#copy-quote').click();

      cy.window().its('navigator.clipboard.writeText').should('have.been.calledWith', text);
    });
  });

});
describe('Quote Explorer', () => {
  it('loads the app and shows the title', () => {
    cy.visit('http://127.0.0.1:5500/index.html')  // adjust if your app runs on a different URL
    cy.contains('Quote Explorer')                 // check the title exists
  })

  it('fetches a new quote when clicking New Quote', () => {
    cy.visit('http://127.0.0.1:5500/index.html')
    cy.get('button').contains('New Quote').click()
    cy.get('#quote').should('not.be.empty')        // make sure a quote appears
  })
})
describe('Quote Explorer', () => {
  it('loads the app and shows the title', () => {
    cy.visit('/index.html')   // notice we only need the path now
    cy.contains('Quote Explorer')
  })

  it('fetches a new quote when clicking New Quote', () => {
    cy.visit('/index.html')
    cy.get('button').contains('New Quote').click()
    cy.get('#quote').should('not.be.empty')
  })
})
