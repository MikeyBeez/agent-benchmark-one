const FrontierBenchmark = require('../index.js');

describe('FrontierBenchmark', () => {
    let benchmark;

    beforeEach(() => {
        benchmark = new FrontierBenchmark();
    });

    test('should initialize with correct number of problems', () => {
        expect(benchmark.problems.length).toBe(10);
    });

    test('should load problems from all categories', () => {
        const categories = [
            'Computational Complexity Theory',
            'Machine Learning Theory', 
            'Mathematics and Logic',
            'Systems and Engineering',
            'Interdisciplinary Problems'
        ];
        
        for (const category of categories) {
            const problemsInCategory = benchmark.getProblemsByCategory(category);
            expect(problemsInCategory.length).toBeGreaterThan(0);
        }
    });

    test('should retrieve problem by ID', () => {
        const problem = benchmark.getProblemById('complexity-1.1');
        expect(problem).toBeDefined();
        expect(problem.title).toBe('Minimal Circuit Depth for 3-SAT');
    });

    test('should filter problems by status', () => {
        const unsolvedProblems = benchmark.getProblemsByStatus('unsolved');
        expect(unsolvedProblems.length).toBe(10);
        
        const solvedProblems = benchmark.getProblemsByStatus('solved');
        expect(solvedProblems.length).toBe(0);
    });

    test('should submit solution attempt', () => {
        const attemptId = benchmark.submitAttempt(
            'complexity-1.1',
            'test-agent',
            'Test solution',
            'Test reasoning'
        );
        
        expect(attemptId).toBeDefined();
        expect(attemptId).toContain('complexity-1.1');
        
        const problem = benchmark.getProblemById('complexity-1.1');
        expect(problem.attempts.length).toBe(1);
        expect(problem.attempts[0].solution).toBe('Test solution');
    });

    test('should generate progress report', () => {
        const report = benchmark.generateReport();
        
        expect(report.totalProblems).toBe(10);
        expect(report.problemsByStatus.unsolved).toBe(10);
        expect(report.totalAttempts).toBe(0);
        expect(report.successfulSolutions).toBe(0);
        expect(report.problemsByCategory).toBeDefined();
        expect(report.problemsByDifficulty).toBeDefined();
    });

    test('should validate problem structure', () => {
        for (const problem of benchmark.problems) {
            expect(problem.id).toBeDefined();
            expect(problem.category).toBeDefined();
            expect(problem.title).toBeDefined();
            expect(problem.question).toBeDefined();
            expect(problem.status).toBe('unsolved');
            expect(problem.difficulty).toMatch(/^(hard|extremely_hard)$/);
            expect(Array.isArray(problem.validationCriteria)).toBe(true);
            expect(Array.isArray(problem.empiricalTests)).toBe(true);
            expect(problem.validationCriteria.length).toBeGreaterThan(0);
            expect(problem.empiricalTests.length).toBeGreaterThan(0);
            expect(problem.answer).toBeNull();
            expect(Array.isArray(problem.attempts)).toBe(true);
        }
    });
});
