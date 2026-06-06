class GridPage {
  visit() {
    cy.visit('https://demoqa.com/selectable');
  }

  clickGridTab() {
    cy.contains('Grid').click();
  }

  clickGridItem(text) {
    cy.get('#demo-tabpane-grid').contains(text).click({force: true});
  }

  validateHighlighted(text) {
    cy.get('#demo-tabpane-grid').contains(text).should('have.class', 'active');
  }

  validateNotHighlighted(text) {
    cy.get('#demo-tabpane-grid').contains(text).should('not.have.class', 'active');
  }
}

export default GridPage;