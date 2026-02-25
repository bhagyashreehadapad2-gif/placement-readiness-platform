let output = '';
function log(msg = '') { console.log(msg); }

log("==========================================");
log("       CHECKLIST GATE TESTING             ");
log("==========================================\n");

// Mimic the lock state checking logic used in ShipPage
const checkLockStatus = (storageValue) => {
    if (!storageValue) return false;
    try {
        const arr = JSON.parse(storageValue);
        if (Array.isArray(arr) && arr.filter(Boolean).length === 10) {
            return true;
        }
    } catch (e) { }
    return false;
};

// 1. Initial State (0 items)
const initial = JSON.stringify(Array(10).fill(false));
log(`[Test 1] 0/10 Passed -> Is Unlocked? ${checkLockStatus(initial)}`);

// 2. Partial State (5 items)
const partial = Array(10).fill(false);
for (let i = 0; i < 5; i++) partial[i] = true;
log(`[Test 2] 5/10 Passed -> Is Unlocked? ${checkLockStatus(JSON.stringify(partial))}`);

// 3. Corrupted State
log(`[Test 3] Corrupted JSON -> Is Unlocked? ${checkLockStatus("bad_data")}`);

// 4. Completed State (10 items)
const complete = JSON.stringify(Array(10).fill(true));
log(`[Test 4] 10/10 Passed -> Is Unlocked? ${checkLockStatus(complete)}`);
