const assert = require('assert');
const {
    PriorityContext,
    EmergencyPriorityStrategy,
    AcademicImpactPriorityStrategy,
    StandardPriorityStrategy,
    ReportSubject,
    Observer
} = require('../patterns');

console.log('====================================');
console.log('🧪 RUNNING DESIGN PATTERNS TEST SUITE');
console.log('====================================\n');

let totalTests = 0;
let passedTests = 0;

function it(description, fn) {
    totalTests++;
    try {
        fn();
        console.log(`  ✅ PASS: ${description}`);
        passedTests++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${description}`);
        console.error(`     Error: ${err.message}`);
    }
}

async function itAsync(description, fn) {
    totalTests++;
    try {
        await fn();
        console.log(`  ✅ PASS: ${description}`);
        passedTests++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${description}`);
        console.error(`     Error: ${err.message}`);
    }
}

async function run() {
    console.log('--- 1. Testing Strategy Pattern ---');

    it('EmergencyPriorityStrategy should always produce "high" priority and 2 hours SLA', () => {
        const strategy = new EmergencyPriorityStrategy();
        const priority = strategy.calculatePriority({ severity: 'low' });
        const sla = strategy.getEstimatedSla();

        assert.strictEqual(priority, 'high');
        assert.strictEqual(sla.hours, 2);
    });

    it('AcademicImpactPriorityStrategy should produce "high" for critical and "medium" for normal', () => {
        const strategy = new AcademicImpactPriorityStrategy();
        assert.strictEqual(strategy.calculatePriority({ severity: 'critical' }), 'high');
        assert.strictEqual(strategy.calculatePriority({ severity: 'high' }), 'high');
        assert.strictEqual(strategy.calculatePriority({ severity: 'low' }), 'medium');
    });

    it('StandardPriorityStrategy should produce "low" for minor and "medium" for moderate', () => {
        const strategy = new StandardPriorityStrategy();
        assert.strictEqual(strategy.calculatePriority({ severity: 'low' }), 'low');
        assert.strictEqual(strategy.calculatePriority({ severity: 'medium' }), 'medium');
    });

    it('PriorityContext should allow dynamic strategy switching at runtime (Open-Closed Principle)', () => {
        const context = new PriorityContext(new StandardPriorityStrategy());
        const standardResult = context.evaluate({ severity: 'low' });
        assert.strictEqual(standardResult.priority, 'low');
        assert.strictEqual(standardResult.strategyUsed, 'StandardPriorityStrategy');

        // Ganti strategi secara dinamis
        context.setStrategy(new EmergencyPriorityStrategy());
        const emergencyResult = context.evaluate({ severity: 'low' });
        assert.strictEqual(emergencyResult.priority, 'high');
        assert.strictEqual(emergencyResult.strategyUsed, 'EmergencyPriorityStrategy');
    });

    it('PriorityContext.resolveStrategy should intelligently detect emergency keywords', () => {
        const strategy1 = PriorityContext.resolveStrategy({
            facilityName: 'Gedung Rektorat',
            description: 'Ada korslet listrik dan percikan api di panel'
        });
        assert.strictEqual(strategy1.getStrategyName(), 'EmergencyPriorityStrategy');

        const strategy2 = PriorityContext.resolveStrategy({
            facilityName: 'Lab Komputer 3',
            description: 'Proyektor mati saat kuliah'
        });
        assert.strictEqual(strategy2.getStrategyName(), 'AcademicImpactPriorityStrategy');

        const strategy3 = PriorityContext.resolveStrategy({
            facilityName: 'Taman Depan',
            description: 'Bangku taman kayunya patah'
        });
        assert.strictEqual(strategy3.getStrategyName(), 'StandardPriorityStrategy');
    });

    console.log('\n--- 2. Testing Observer Pattern ---');

    await itAsync('ReportSubject should notify all attached observers when event occurs', async () => {
        const subject = new ReportSubject();
        let observer1Called = false;
        let observer2Called = false;

        class MockObserver1 extends Observer {
            async update(data) {
                observer1Called = true;
                assert.strictEqual(data.event, 'STATUS_CHANGED');
            }
        }

        class MockObserver2 extends Observer {
            async update(data) {
                observer2Called = true;
                assert.strictEqual(data.newStatus, 'in_progress');
            }
        }

        const obs1 = new MockObserver1();
        const obs2 = new MockObserver2();

        subject.attach(obs1);
        subject.attach(obs2);

        await subject.notify({
            event: 'STATUS_CHANGED',
            report: { id: 'test-123', title: 'AC Mati' },
            oldStatus: 'submitted',
            newStatus: 'in_progress'
        });

        assert.strictEqual(observer1Called, true, 'Observer 1 should have been called');
        assert.strictEqual(observer2Called, true, 'Observer 2 should have been called');
    });

    await itAsync('ReportSubject should NOT notify detached observers', async () => {
        const subject = new ReportSubject();
        let activeCount = 0;
        let detachedCount = 0;

        class ActiveObserver extends Observer {
            async update() { activeCount++; }
        }

        class DetachedObserver extends Observer {
            async update() { detachedCount++; }
        }

        const activeObs = new ActiveObserver();
        const detachedObs = new DetachedObserver();

        subject.attach(activeObs);
        subject.attach(detachedObs);

        // Detach observer kedua
        subject.detach(detachedObs);

        await subject.notify({ event: 'TEST' });

        assert.strictEqual(activeCount, 1, 'Active observer must receive notification');
        assert.strictEqual(detachedCount, 0, 'Detached observer must NOT receive notification');
    });

    await itAsync('Observer Pattern loose coupling allows plugging new observers without modifying Subject', async () => {
        const subject = new ReportSubject();
        let auditLogDispatched = false;

        // Custom observer baru yang bisa ditambah kapan saja
        class TelegramBotObserver extends Observer {
            async update(data) {
                auditLogDispatched = true;
                return { telegramSent: true, report: data.report.id };
            }
        }

        subject.attach(new TelegramBotObserver());
        const results = await subject.notify({
            event: 'REPORT_CREATED',
            report: { id: 'rep-999', title: 'Lampu Lab' }
        });

        assert.strictEqual(auditLogDispatched, true);
        assert.strictEqual(results[0].success, true);
        assert.strictEqual(results[0].result.telegramSent, true);
    });

    console.log('\n====================================');
    console.log(`🏁 TEST RESULTS: ${passedTests}/${totalTests} PASSED`);
    console.log('====================================\n');

    if (passedTests !== totalTests) {
        process.exitCode = 1;
    }
}

run();
