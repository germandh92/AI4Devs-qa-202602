const positionId = 1;

const positionsResponse = [
  {
    id: 1,
    title: 'Senior Full-Stack Engineer',
    contactInfo: 'hr@lti.com',
    applicationDeadline: '2024-12-31T00:00:00.000Z',
    status: 'Open'
  }
];

const interviewFlowResponse = {
  interviewFlow: {
    positionName: 'Senior Full-Stack Engineer',
    interviewFlow: {
      interviewSteps: [
        { id: 11, name: 'Initial Screening', orderIndex: 1 },
        { id: 12, name: 'Technical Interview', orderIndex: 2 },
        { id: 13, name: 'Manager Interview', orderIndex: 3 }
      ]
    }
  }
};

const candidatesResponse = [
  {
    candidateId: 101,
    applicationId: 1001,
    fullName: 'Carlos Garcia',
    currentInterviewStep: 'Initial Screening',
    averageScore: 3
  },
  {
    candidateId: 102,
    applicationId: 1002,
    fullName: 'Jane Smith',
    currentInterviewStep: 'Technical Interview',
    averageScore: 4
  }
];

const visitPositionPage = () => {
  cy.intercept('GET', 'http://localhost:3010/positions', positionsResponse).as('getPositions');
  cy.intercept('GET', `http://localhost:3010/positions/${positionId}/interviewFlow`, interviewFlowResponse).as('getInterviewFlow');
  cy.intercept('GET', `http://localhost:3010/positions/${positionId}/candidates`, candidatesResponse).as('getCandidates');
  cy.visit('/');
  cy.contains('button', 'Ir a Posiciones').click();
  cy.wait('@getPositions');
  cy.contains('button', 'Ver proceso').click();
  cy.wait('@getInterviewFlow');
  cy.wait('@getCandidates');
};

describe('Position page', () => {
  it('shows the title, stages and candidates in the expected columns', () => {
    visitPositionPage();

    cy.get('[data-testid="position-title"]').should('contain', 'Senior Full-Stack Engineer');

    cy.get('[data-testid="stage-column-11"]').should('contain', 'Initial Screening');
    cy.get('[data-testid="stage-column-12"]').should('contain', 'Technical Interview');
    cy.get('[data-testid="stage-column-13"]').should('contain', 'Manager Interview');

    cy.get('[data-testid="stage-column-11"]').should('contain', 'Carlos Garcia');
    cy.get('[data-testid="stage-column-12"]').should('contain', 'Jane Smith');
    cy.get('[data-testid="stage-column-13"]').should('not.contain', 'Carlos Garcia');
  });

  it('moves a candidate to a new stage and sends the backend update', () => {
    visitPositionPage();

    cy.intercept('PUT', 'http://localhost:3010/candidates/101', (req) => {
      expect(req.body).to.deep.equal({
        applicationId: 1001,
        currentInterviewStep: 12
      });

      req.reply({
        statusCode: 200,
        body: {
          message: 'Candidate stage updated successfully'
        }
      });
    }).as('updateCandidateStage');

    cy.get('[data-testid="candidate-card-101"]').focus()
      .trigger('keydown', { keyCode: 32, which: 32, code: 'Space', key: ' ', force: true })
      .trigger('keydown', { keyCode: 39, which: 39, code: 'ArrowRight', key: 'ArrowRight', force: true })
      .trigger('keydown', { keyCode: 32, which: 32, code: 'Space', key: ' ', force: true });

    cy.wait('@updateCandidateStage');

    cy.get('[data-testid="stage-column-11"]').should('not.contain', 'Carlos Garcia');
    cy.get('[data-testid="stage-column-12"]').should('contain', 'Carlos Garcia');
  });
});
