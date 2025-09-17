<template>
  <footer class="py-5 bg-black text-light">
    <div class="container">
      <div>
        <p>Questions? Call <a href="tel:+0900900900">0900900900</a></p>
      </div>
      <div class="row">
        <div class="col-12 col-sm-4">
          <ul>
            <li class="mb-2"><a href="#">FAQ</a></li>
            <li class="mb-2"><a href="#">Media Center</a></li>
            <li class="mb-2"><a href="#">Netflix Shop</a></li>
            <li class="mb-2"><a href="#">Ways to Watch</a></li>
            <li class="mb-2"><a href="#">Cookie Preferences</a></li>
            <li class="mb-2"><a href="#">Speed Test</a></li>
            <li class="mb-2"><a href="#">Only on Netflix</a></li>
          </ul>
        </div>
        <div class="col-12 col-sm-4">
          <ul>
            <li class="mb-2"><a href="#">Help Center</a></li>
            <li class="mb-2"><a href="#">Investor Relations</a></li>
            <li class="mb-2"><a href="#">Redeem gift cards</a></li>
            <li class="mb-2"><a href="#">Terms of Use</a></li>
            <li class="mb-2"><a href="#">Corporate Information</a></li>
            <li class="mb-2"><a href="#">Legal Guarantee</a></li>
            <li class="mb-2"><a href="#">Ad Choices</a></li>
          </ul>
        </div>
        <div class="col-12 col-sm-4">
          <ul>
            <li class="mb-2"><a href="#">Account</a></li>
            <li class="mb-2"><a href="#">Jobs</a></li>
            <li class="mb-2"><a href="#">Buy Gift Cards</a></li>
            <li class="mb-2"><a href="#">Privacy</a></li>
            <li class="mb-2"><a href="#">Contact us</a></li>
            <li class="mb-2"><a href="#">Legal Notices</a></li>
          </ul>
        </div>
      </div>
      <div class="py-3">
        <div class="position-relative">
          <img class="position-absolute" width="17" src="@/assets/img/globe-icon.png" alt="globe">
        </div>
        <div class="position-relative">
          <div class="arrow-down position-absolute"></div>
          <select class="position-relative py-1" v-model="selectedLanguage">
            <option value="en">English</option>
            <!-- Add more language options as needed -->
          </select>
        </div>
      </div>
      <p>Netflix United Kingdom</p>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'FooterContent',
  data() {
    return {
      selectedLanguage: 'en'
    };
  }
});
</script>

<style scoped>
  footer {
    border-top: 5px solid #232323;
  }

    footer p,
    footer a {
      color: rgba(255, 255, 255, 0.7);
      font-size: 0.875rem;
      font-weight: 400;
    }

    footer ul {
      padding-left: 0;
    }

    footer li {
      list-style-type: none;
    }

    footer select {
      background: transparent;
      color: #fff;
      padding-left: 40px;
      padding-right: 40px;
      appearance: none;
      border-radius: 5px;
    }

    footer img {
      filter: invert();
      top: 8px;
      left: 12px;
    }

    footer .arrow-down {
      width: 0;
      height: 0;
      border-left: 5px solid transparent;
      border-right: 5px solid transparent;
      border-top: 5px solid #fff;
      top: 15px;
      right: -115px;
    }
</style>
