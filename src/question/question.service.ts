import {  Injectable, Options  } from '@nestjs/common';
import { CreateQuestionDto } from './create-question.dto';
import { Question } from './question.entity';

@Injectable()
export class QuestionService {
  private questions: CreateQuestionDto[] = [];
  
  create(dto: CreateQuestionDto) {
    this.questions.push(dto);
    return dto;
  }

  
  getQuestions() {
    return this.questions.map(({ question, options }) => ({
      question,
      options,
    }));
  }

  getQuestionWithAnswers() {
    return this.questions;
  }
}
