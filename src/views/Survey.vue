<template>
  <div class="survey">
    <div class="container">
      <h1 class="page-title">{{ $t('survey.title') }}</h1>
      
      <!-- Gender Selection -->
      <div class="gender-selection">
        <h2>{{ $t('survey.genderSelect') }}</h2>
        <div class="gender-buttons">
          <button 
            :class="{ active: selectedGender === 'male' }" 
            @click="selectedGender = 'male'"
          >
            {{ $t('survey.male') }}
          </button>
          <button 
            :class="{ active: selectedGender === 'female' }" 
            @click="selectedGender = 'female'"
          >
            {{ $t('survey.female') }}
          </button>
        </div>
      </div>
      
      <!-- Survey Content -->
      <div v-if="selectedGender" class="survey-content">
        <!-- Male Survey -->
        <div v-if="selectedGender === 'male'" class="male-survey">
          <div class="survey-header">
            <h2>{{ $t('survey.maleTitle') }}</h2>
            <p class="survey-intro">{{ $t('survey.intro') }}</p>
          </div>
          
          <form @submit.prevent="submitSurvey">
            <!-- Basic Info -->
            <section class="survey-section">
              <h3>{{ $t('survey.basicInfo') }}</h3>
              
              <div class="question">
                <p class="question-text">1. {{ $t('survey.ageRange') }}</p>
                <div class="options">
                  <label v-for="(option, index) in ageOptions" :key="index" class="option">
                    <input type="radio" v-model="maleForm.age" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">2. {{ $t('survey.maritalStatus') }}</p>
                <div class="options">
                  <label v-for="(option, index) in maritalOptions" :key="index" class="option">
                    <input type="radio" v-model="maleForm.maritalStatus" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
            </section>
            
            <!-- Product Preferences -->
            <section class="survey-section">
              <h3>{{ $t('survey.productPreferences') }}</h3>
              
              <div class="question">
                <p class="question-text">3. {{ $t('survey.usageExperience') }}</p>
                <div class="options">
                  <label v-for="(option, index) in usageOptions" :key="index" class="option">
                    <input type="radio" v-model="maleForm.usageExperience" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">4. {{ $t('survey.productTypes') }} ({{ $t('survey.multipleChoice') }})</p>
                <div class="options">
                  <label v-for="(option, index) in maleProductTypes" :key="index" class="option">
                    <input type="checkbox" v-model="maleForm.productTypes" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                  <div class="other-option">
                    <label>
                      <input type="checkbox" v-model="maleForm.otherProductType" />
                      <span>{{ $t('survey.other') }}</span>
                      <input type="text" v-model="maleForm.otherProductTypeText" v-if="maleForm.otherProductType" />
                    </label>
                  </div>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">5. {{ $t('survey.aiInteraction') }} ({{ $t('survey.multipleChoice') }})</p>
                <div class="options">
                  <label v-for="(option, index) in aiInteractionOptions" :key="index" class="option">
                    <input type="checkbox" v-model="maleForm.aiInteraction" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                  <div class="other-option">
                    <label>
                      <input type="checkbox" v-model="maleForm.otherAiInteraction" />
                      <span>{{ $t('survey.other') }}</span>
                      <input type="text" v-model="maleForm.otherAiInteractionText" v-if="maleForm.otherAiInteraction" />
                    </label>
                  </div>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">6. {{ $t('survey.purchaseFactors') }} ({{ $t('survey.limit3') }})</p>
                <div class="options">
                  <label v-for="(option, index) in purchaseFactors" :key="index" class="option">
                    <input type="checkbox" v-model="maleForm.purchaseFactors" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">6. {{ $t('survey.purchaseChannels') }}</p>
                <div class="options">
                  <label v-for="(option, index) in purchaseChannels" :key="index" class="option">
                    <input type="radio" v-model="maleForm.purchaseChannel" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
            </section>
            
            <!-- Price Acceptance -->
            <section class="survey-section">
              <h3>{{ $t('survey.priceAcceptance') }}</h3>
              
              <div class="question">
                <p class="question-text">7. {{ $t('survey.priceRange') }}</p>
                <div class="options">
                  <label v-for="(option, index) in malePriceOptions" :key="index" class="option">
                    <input type="radio" v-model="maleForm.priceRange" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">8. {{ $t('survey.premiumWillingness') }}</p>
                <div class="options">
                  <label v-for="(option, index) in premiumOptions" :key="index" class="option">
                    <input type="radio" v-model="maleForm.premiumWillingness" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">9. {{ $t('survey.otherSuggestions') }}</p>
                <textarea v-model="maleForm.otherSuggestions" placeholder="{{ $t('survey.optional') }}"></textarea>
              </div>
            </section>
            
            <div class="submit-section">
              <button type="submit" class="btn btn-primary">{{ $t('survey.submit') }}</button>
            </div>
          </form>
        </div>
        
        <!-- Female Survey -->
        <div v-if="selectedGender === 'female'" class="female-survey">
          <div class="survey-header">
            <h2>{{ $t('survey.femaleTitle') }}</h2>
            <p class="survey-intro">{{ $t('survey.intro') }}</p>
          </div>
          
          <form @submit.prevent="submitSurvey">
            <!-- Basic Info -->
            <section class="survey-section">
              <h3>{{ $t('survey.basicInfo') }}</h3>
              
              <div class="question">
                <p class="question-text">1. {{ $t('survey.ageRange') }}</p>
                <div class="options">
                  <label v-for="(option, index) in ageOptions" :key="index" class="option">
                    <input type="radio" v-model="femaleForm.age" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">2. {{ $t('survey.relationshipStatus') }}</p>
                <div class="options">
                  <label v-for="(option, index) in relationshipOptions" :key="index" class="option">
                    <input type="radio" v-model="femaleForm.relationshipStatus" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
            </section>
            
            <!-- Usage and Preferences -->
            <section class="survey-section">
              <h3>{{ $t('survey.usagePreferences') }}</h3>
              
              <div class="question">
                <p class="question-text">3. {{ $t('survey.usageExperience') }}</p>
                <div class="options">
                  <label v-for="(option, index) in femaleUsageOptions" :key="index" class="option">
                    <input type="radio" v-model="femaleForm.usageExperience" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">4. {{ $t('survey.productTypes') }} ({{ $t('survey.multipleChoice') }})</p>
                <div class="options">
                  <label v-for="(option, index) in femaleProductTypes" :key="index" class="option">
                    <input type="checkbox" v-model="femaleForm.productTypes" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">5. {{ $t('survey.aiInteraction') }} ({{ $t('survey.multipleChoice') }})</p>
                <div class="options">
                  <label v-for="(option, index) in aiInteractionOptions" :key="index" class="option">
                    <input type="checkbox" v-model="femaleForm.aiInteraction" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">6. {{ $t('survey.purchaseFactors') }} ({{ $t('survey.multipleChoice') }})</p>
                <div class="options">
                  <label v-for="(option, index) in femalePurchaseFactors" :key="index" class="option">
                    <input type="checkbox" v-model="femaleForm.purchaseFactors" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
              
              <div class="question">
                <p class="question-text">7. {{ $t('survey.purchaseChannels') }}</p>
                <div class="options">
                  <label v-for="(option, index) in purchaseChannels" :key="index" class="option">
                    <input type="radio" v-model="femaleForm.purchaseChannel" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
            </section>
            
            <!-- Price Acceptance -->
            <section class="survey-section">
              <h3>{{ $t('survey.priceAcceptance') }}</h3>
              
              <div class="question">
                <p class="question-text">8. {{ $t('survey.femalePriceRange') }}</p>
                <div class="options">
                  <label v-for="(option, index) in femalePriceOptions" :key="index" class="option">
                    <input type="radio" v-model="femaleForm.priceRange" :value="option" />
                    <span>{{ option }}</span>
                  </label>
                </div>
              </div>
            </section>
            
            <!-- Other Suggestions -->
            <section class="survey-section">
              <h3>{{ $t('survey.otherSuggestions') }}</h3>
              
              <div class="question">
                <p class="question-text">8. {{ $t('survey.femaleOtherSuggestions') }}</p>
                <textarea v-model="femaleForm.otherSuggestions" placeholder="{{ $t('survey.optional') }}"></textarea>
              </div>
            </section>
            
            <div class="submit-section">
              <button type="submit" class="btn btn-primary">{{ $t('survey.submit') }}</button>
            </div>
          </form>
        </div>
      </div>
      
      <!-- Success Message -->
      <div v-if="submitted" class="success-message">
        <h2>{{ $t('survey.successTitle') }}</h2>
        <p>{{ $t('survey.successMessage') }}</p>
        <router-link to="/" class="btn btn-primary">{{ $t('survey.backHome') }}</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Gender selection
const selectedGender = ref('')
const submitted = ref(false)

// Male form data
const maleForm = ref({
  age: '',
  maritalStatus: '',
  usageExperience: '',
  productTypes: [],
  otherProductType: false,
  otherProductTypeText: '',
  aiInteraction: [],
  otherAiInteraction: false,
  otherAiInteractionText: '',
  purchaseFactors: [],
  purchaseChannel: '',
  priceRange: '',
  premiumWillingness: '',
  otherSuggestions: ''
})

// Female form data
const femaleForm = ref({
  age: '',
  relationshipStatus: '',
  usageExperience: '',
  productTypes: [],
  aiInteraction: [],
  purchaseFactors: [],
  purchaseChannel: '',
  priceRange: '',
  otherSuggestions: ''
})

// Options
const ageOptions = [
  '18-25岁',
  '26-35岁',
  '36-45岁',
  '45岁以上'
]

const maritalOptions = [
  '单身',
  '恋爱中',
  '已婚',
  '其他'
]

const relationshipOptions = [
  '单身',
  '恋爱中',
  '已婚/稳定伴侣',
  '其他'
]

const usageOptions = [
  '从未使用，不考虑',
  '从未使用，但感兴趣',
  '偶尔使用',
  '经常使用'
]

const femaleUsageOptions = [
  '从未使用，也不考虑',
  '未使用，但好奇愿意尝试',
  '偶尔使用',
  '经常使用'
]

const maleProductTypes = [
  '手动基础款（简约便携）',
  '电动震动/伸缩款（功能型）',
  '仿真人体模型（高还原度）',
  'AI智能互动款（APP/语音/恒温/视频）'
]

const femaleProductTypes = [
  '基础静音按摩类',
  '吮吸/震动类',
  '小巧便携、外观隐蔽（像美妆/饰品）',
  '温柔舒缓型，不刺激过度',
  '双人互动/情侣共用玩具',
  '仿真造型类',
  '视频即时互动类'
]

const aiInteractionOptions = [
  'AI视频同步互动',
  'AI音频同步互动',
  'AI文字同步互动',
  '远距离双人多人互动',
  'AI合成视频图片',
  'AI亲密聊天'
]

const purchaseFactors = [
  '外观颜值/隐蔽性',
  '智能体验',
  '材质安全（食品级/硅胶）',
  '静音效果',
  '防水易清洁',
  '品牌口碑',
  '价格亲民',
  '尺寸舒适度',
  '隐私包装',
  '售后保障'
]

const femalePurchaseFactors = [
  '材质安全亲肤',
  '智能程度高',
  '静音不尴尬外观隐蔽不社死',
  '操作简单',
  '防水易清洁',
  '品牌正规可靠',
  '包装隐私保密',
  '价格适中',
  '舒适度优先，功能其次'
]

const purchaseChannels = [
  '独立网站',
  '线上电商平台',
  '线下成人用品店',
  '直播/代购',
  '私密小程序商城'
]

const malePriceOptions = [
  '200-500元',
  '500-800元',
  '800-1000元',
  '1000-1500元',
  '1500元以上'
]

const femalePriceOptions = [
  '300元以下',
  '300-500元',
  '500-800元',
  '800元以上'
]

const premiumOptions = [
  '不愿意，只看性价比',
  '愿意小幅溢价（≤100元）',
  '愿意中等溢价（100-500元）',
  '愿意高溢价，优先品质体验'
]

// Submit function
const submitSurvey = () => {
  // Here you would typically send the form data to your backend
  console.log('Survey submitted:', selectedGender.value === 'male' ? maleForm.value : femaleForm.value)
  
  // Show success message
  submitted.value = true
}
</script>

<style scoped>
.survey {
  padding: 60px 0;
  background: #f8f9fa;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.page-title {
  text-align: center;
  font-size: 36px;
  color: #1a1a2e;
  margin-bottom: 40px;
}

.gender-selection {
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  margin-bottom: 40px;
  text-align: center;
}

.gender-selection h2 {
  margin-bottom: 30px;
  color: #1a1a2e;
}

.gender-buttons {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.gender-buttons button {
  padding: 15px 40px;
  border: 2px solid #e94560;
  background: transparent;
  color: #e94560;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.gender-buttons button:hover {
  background: #e94560;
  color: #fff;
}

.gender-buttons button.active {
  background: #e94560;
  color: #fff;
}

.survey-content {
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.survey-header {
  margin-bottom: 40px;
  text-align: center;
}

.survey-header h2 {
  color: #1a1a2e;
  margin-bottom: 15px;
}

.survey-intro {
  color: #666;
  font-size: 16px;
  line-height: 1.6;
  max-width: 800px;
  margin: 0 auto;
}

.survey-section {
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid #eee;
}

.survey-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.survey-section h3 {
  color: #1a1a2e;
  margin-bottom: 20px;
  font-size: 20px;
}

.question {
  margin-bottom: 30px;
}

.question-text {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  font-weight: 500;
}

.options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
}

.option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.option:hover {
  background-color: #f0f0f0;
}

.option input[type="checkbox"],
.option input[type="radio"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.option input[type="text"] {
  margin-left: 10px;
  padding: 5px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  flex: 1;
}

.other-option {
  grid-column: 1 / -1;
}

textarea {
  width: 100%;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: vertical;
  min-height: 120px;
  font-size: 16px;
  font-family: inherit;
}

.submit-section {
  text-align: center;
  margin-top: 40px;
}

.submit-section .btn {
  padding: 15px 40px;
  font-size: 18px;
  font-weight: 600;
}

.success-message {
  background: #fff;
  padding: 60px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}

.success-message h2 {
  color: #28a745;
  margin-bottom: 20px;
}

.success-message p {
  color: #666;
  font-size: 18px;
  margin-bottom: 30px;
}

@media (max-width: 768px) {
  .survey {
    padding: 40px 0;
  }
  
  .container {
    padding: 0 15px;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .gender-selection,
  .survey-content {
    padding: 30px 20px;
  }
  
  .gender-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .gender-buttons button {
    width: 100%;
    max-width: 250px;
  }
  
  .options {
    grid-template-columns: 1fr;
  }
}
</style>