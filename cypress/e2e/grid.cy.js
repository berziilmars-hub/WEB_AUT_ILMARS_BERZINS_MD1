import GridPage from '../pages/GridPage';

const gridPage = new GridPage();

describe('Selectable Grid', () => {
  beforeEach(() => {
    gridPage.visit();
    gridPage.clickGridTab();
  });

  it('Should highlight Two, Four, Six, Eight and not highlight One, Three, Five, Seven, Nine', () => {
    gridPage.clickGridItem('Two');
    gridPage.clickGridItem('Four');
    gridPage.clickGridItem('Six');
    gridPage.clickGridItem('Eight');

    gridPage.validateHighlighted('Two');
    gridPage.validateHighlighted('Four');
    gridPage.validateHighlighted('Six');
    gridPage.validateHighlighted('Eight');

  
    gridPage.validateNotHighlighted('One');
    gridPage.validateNotHighlighted('Three');
    gridPage.validateNotHighlighted('Five');
    gridPage.validateNotHighlighted('Seven');
    gridPage.validateNotHighlighted('Nine');
  });
});