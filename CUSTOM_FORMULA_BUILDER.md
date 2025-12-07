# Custom Formula Builder - Feature Documentation

## ✅ Completion Status: FULLY IMPLEMENTED & TESTED

### Overview
The Custom Formula Builder is a premium feature (Pro+ only) that allows users to create their own scoring models by adjusting weights for 17 different racing factors.

### Features Implemented

#### 1. **Factor Weight Customization**
- 17 customizable factors across 8 categories:
  - **Form Analysis**: Recent form, consistency
  - **Weight**: Weight carried vs field
  - **Connections**: Jockey quality, trainer quality, jockey/trainer combo
  - **Track/Conditions**: Track experience, condition suitability
  - **Race Setup**: Barrier advantage, pace position
  - **Patterns**: Distance suitability, class level, fitness trend
  - **Statistics**: Career record, prize money
  - **Market**: Market confidence, value assessment

- Weight range: 0.0 (disabled) to 2.0 (double importance)
- Default weight: 1.0 for all factors

#### 2. **Formula Management (CRUD)**
- ✅ **Create**: Save custom formulas with name and description
- ✅ **Read**: List all user's saved formulas
- ✅ **Update**: Load and modify existing formulas  
- ✅ **Delete**: Remove formulas

#### 3. **Analysis Integration**
- ✅ Run analysis with custom formulas
- ✅ Test formula with sample data
- ✅ Navigate from Custom Formula page to Analysis page with formula pre-selected
- ✅ Custom system selector appears for Pro+ users

#### 4. **Subscription Gating**
- ✅ Feature locked for Free/Basic users (shows upgrade prompt)
- ✅ Full access for Pro/Enterprise users
- ✅ Backend endpoint protection with `require_subscription("pro")`

### API Endpoints

```
GET  /api/custom-formulas/available-factors  # Get all 17 customizable factors
POST /api/custom-formulas/save               # Save new formula
GET  /api/custom-formulas/list               # List user's formulas
GET  /api/custom-formulas/{formula_id}       # Get specific formula
DELETE /api/custom-formulas/{formula_id}     # Delete formula
POST /api/analysis/run-custom                # Run analysis with custom formula
```

### Files Modified

**Frontend:**
- `/app/frontend/src/pages/CustomFormula.jsx` - Added "Test Formula" and "Use in Analysis" features
- `/app/frontend/src/pages/Analysis.jsx` - Added 4th "Custom" system selector for Pro+ users
- `/app/frontend/src/lib/api.js` - Added `runCustomAnalysis` API method

**Backend:**
- `/app/backend/app/custom_scoring.py` - Comprehensive custom scoring system with 17 factors
- `/app/backend/app/routes.py` - Custom formula CRUD and analysis endpoints (fixed HorseData parsing bug)

### Test Results

✅ **Factor System**: 17 factors across 8 categories loaded successfully
✅ **Save Formula**: "Jockey Focus System" created with custom weights
✅ **List Formulas**: Saved formulas retrieved correctly  
✅ **Custom Analysis**: Formula applied successfully
  - Elite Runner (McDonald/Waller): 77.0 pts → Top Pick
  - Average Joe (Unknown connections): 49.9 pts

The formula correctly emphasized jockey/trainer quality as configured (2.0x and 1.8x weights).

### User Workflow

1. **Pro user** navigates to Custom Formula Builder
2. Adjusts weights for desired factors using sliders
3. Saves formula with name: "My Jockey System"
4. Tests formula with sample race data (optional)
5. Clicks "Use in Analysis" button → redirects to Analysis page
6. Custom system selector shows saved formula name
7. Fills in race details (or uses Auto-Fetch)
8. Runs analysis using custom formula
9. Results show scoring based on their custom weights

### Business Value

- **Premium Feature**: Exclusive to Pro+ tiers, driving upgrades
- **User Customization**: Allows users to create personalized betting strategies
- **Professional Tools**: Industry-leading capability for serious punters
- **Competitive Advantage**: Feature not commonly found in racing analysis platforms

### Known Limitations

- No real-time market data integration (uses static odds)
- Simplified pace analysis (would need running style data)
- Historical combo stats not available (jockey/trainer synergy uses baseline)

### Future Enhancements (Optional)

- Formula comparison tool (test multiple formulas side-by-side)
- Formula marketplace (share/sell formulas)
- Historical backtesting (test formula on past races)
- ML-based weight optimization suggestions
